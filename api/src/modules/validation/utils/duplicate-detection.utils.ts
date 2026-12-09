import { ColumnSemantic } from 'generated/prisma';
import {
  type BatchColumn,
  type DocumentIssue,
  IssueCodes,
  IssueSeverities,
} from '@/shared/interfaces/batch-column.interface';
import {
  parseNumber,
  stripAccents,
} from '@/shared/utils/values/value-parsing.utils';
import { cleanVatNumber } from '@/shared/utils/values/vat-number.utils';

export interface FileForDuplicates {
  id: string;
  file_name: string;
  content_hash: string;
}

export interface RecordForDuplicates {
  id: string;
  /** How the record is named in messages, e.g. "invoices.xlsx · row 4". */
  name: string;
  values: Record<string, string | null>;
}

function normalizeText(value: string | null | undefined): string {
  if (!value) return '';
  return stripAccents(value.toLowerCase())
    .replace(/[^\p{L}\p{N}]/gu, '')
    .trim();
}

function supplierKey(
  columns: BatchColumn[],
  values: Record<string, string | null>,
): string {
  const vatColumn = columns.find(
    (column) => column.semantic === ColumnSemantic.SUPPLIER_VAT,
  );
  const vat = vatColumn ? values[vatColumn.key] : null;
  if (vat) return `vat:${cleanVatNumber(vat).replace(/^(EL|GR)/, '')}`;
  const nameColumn = columns.find(
    (column) => column.semantic === ColumnSemantic.SUPPLIER_NAME,
  );
  const name = nameColumn ? normalizeText(values[nameColumn.key]) : '';
  return name ? `name:${name}` : '';
}

function invoiceKey(
  columns: BatchColumn[],
  values: Record<string, string | null>,
): string {
  const column = columns.find(
    (candidate) => candidate.semantic === ColumnSemantic.INVOICE_NUMBER,
  );
  return column ? normalizeText(values[column.key]) : '';
}

function totalKey(
  columns: BatchColumn[],
  values: Record<string, string | null>,
): string {
  const column = columns.find(
    (candidate) => candidate.semantic === ColumnSemantic.TOTAL_AMOUNT,
  );
  if (!column) return '';
  const parsed = parseNumber(values[column.key]);
  return parsed.ok ? parsed.value.toFixed(2) : '';
}

function groupBy<T>(items: T[], keyOf: (item: T) => string): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = keyOf(item);
    if (!key) continue;
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }
  return groups;
}

function namesOf(items: { name: string }[]): string {
  const names = items.slice(0, 3).map((item) => item.name);
  return items.length > 3
    ? `${names.join(', ')} and ${items.length - 3} more`
    : names.join(', ');
}

/** The same file uploaded more than once in a batch (same content hash). Only warns. */
export function detectDuplicateFiles(
  files: FileForDuplicates[],
): Map<string, DocumentIssue[]> {
  const issues = new Map<string, DocumentIssue[]>(
    files.map((file) => [file.id, []]),
  );
  for (const group of groupBy(files, (file) => file.content_hash).values()) {
    if (group.length < 2) continue;
    for (const file of group) {
      const others = group.filter((other) => other.id !== file.id);
      issues.get(file.id)?.push({
        code: IssueCodes.DUPLICATE_FILE,
        severity: IssueSeverities.WARNING,
        column_key: null,
        message: `The same file was uploaded more than once (also: ${namesOf(others.map((other) => ({ name: other.file_name })))}).`,
        related_document_ids: others.map((other) => other.id),
      });
    }
  }
  return issues;
}

/**
 * Finds records (rows) that look like duplicates of each other anywhere in a batch, in the same file or in
 * different files. Only warns; never removes anything.
 * - same supplier + invoice number + total → possible duplicate record
 * - same invoice number (same supplier when known) → duplicate invoice number
 */
export function detectDuplicateRecords(
  columns: BatchColumn[],
  records: RecordForDuplicates[],
): Map<string, DocumentIssue[]> {
  const issues = new Map<string, DocumentIssue[]>(
    records.map((record) => [record.id, []]),
  );
  const add = (recordId: string, issue: DocumentIssue) =>
    issues.get(recordId)?.push(issue);
  const flaggedPairs = new Set<string>();
  const pairKey = (a: string, b: string) => [a, b].sort().join('|');

  const recordGroups = groupBy(records, (record) => {
    const supplier = supplierKey(columns, record.values);
    const invoice = invoiceKey(columns, record.values);
    const total = totalKey(columns, record.values);
    return supplier && invoice && total
      ? `${supplier}#${invoice}#${total}`
      : '';
  });
  for (const group of recordGroups.values()) {
    if (group.length < 2) continue;
    for (const record of group) {
      const others = group.filter((other) => other.id !== record.id);
      others.forEach((other) => flaggedPairs.add(pairKey(record.id, other.id)));
      add(record.id, {
        code: IssueCodes.POSSIBLE_DUPLICATE,
        severity: IssueSeverities.WARNING,
        column_key: null,
        message: `Possible duplicate: same supplier, invoice number and total as ${namesOf(others)}.`,
        related_record_ids: others.map((other) => other.id),
      });
    }
  }

  const invoiceColumn = columns.find(
    (column) => column.semantic === ColumnSemantic.INVOICE_NUMBER,
  );
  if (invoiceColumn) {
    const invoiceGroups = groupBy(records, (record) => {
      const invoice = invoiceKey(columns, record.values);
      return invoice ? `${supplierKey(columns, record.values)}#${invoice}` : '';
    });
    for (const group of invoiceGroups.values()) {
      if (group.length < 2) continue;
      for (const record of group) {
        const others = group.filter(
          (other) =>
            other.id !== record.id &&
            !flaggedPairs.has(pairKey(record.id, other.id)),
        );
        if (others.length === 0) continue;
        add(record.id, {
          code: IssueCodes.DUPLICATE_INVOICE_NUMBER,
          severity: IssueSeverities.WARNING,
          column_key: invoiceColumn.key,
          message: `${invoiceColumn.name} "${record.values[invoiceColumn.key]}" also appears in ${namesOf(others)}.`,
          related_record_ids: others.map((other) => other.id),
        });
      }
    }
  }

  return issues;
}
