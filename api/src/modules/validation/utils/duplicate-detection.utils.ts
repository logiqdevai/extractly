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

export interface DocumentForDuplicates {
  id: string;
  file_name: string;
  content_hash: string;
  /** Only documents whose data has been extracted take part in record-level checks. */
  has_data: boolean;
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

function namesOf(documents: DocumentForDuplicates[]): string {
  const names = documents.slice(0, 3).map((document) => document.file_name);
  return documents.length > 3
    ? `${names.join(', ')} and ${documents.length - 3} more`
    : names.join(', ');
}

/**
 * Finds documents that look like duplicates of each other inside a batch. Only warns; never removes anything.
 * - same file uploaded twice (content hash)
 * - same supplier + invoice number + total → possible duplicate record
 * - same invoice number (same supplier when known) → duplicate invoice number
 */
export function detectDuplicates(
  columns: BatchColumn[],
  documents: DocumentForDuplicates[],
): Map<string, DocumentIssue[]> {
  const issues = new Map<string, DocumentIssue[]>(
    documents.map((document) => [document.id, []]),
  );
  const add = (documentId: string, issue: DocumentIssue) =>
    issues.get(documentId)?.push(issue);

  for (const group of groupBy(
    documents,
    (document) => document.content_hash,
  ).values()) {
    if (group.length < 2) continue;
    for (const document of group) {
      const others = group.filter((other) => other.id !== document.id);
      add(document.id, {
        code: IssueCodes.DUPLICATE_FILE,
        severity: IssueSeverities.WARNING,
        column_key: null,
        message: `The same file was uploaded more than once (also: ${namesOf(others)}).`,
        related_document_ids: others.map((other) => other.id),
      });
    }
  }

  const withData = documents.filter((document) => document.has_data);
  const flaggedPairs = new Set<string>();
  const pairKey = (a: string, b: string) => [a, b].sort().join('|');

  const recordGroups = groupBy(withData, (document) => {
    const supplier = supplierKey(columns, document.values);
    const invoice = invoiceKey(columns, document.values);
    const total = totalKey(columns, document.values);
    return supplier && invoice && total
      ? `${supplier}#${invoice}#${total}`
      : '';
  });
  for (const group of recordGroups.values()) {
    if (group.length < 2) continue;
    for (const document of group) {
      const others = group.filter((other) => other.id !== document.id);
      others.forEach((other) =>
        flaggedPairs.add(pairKey(document.id, other.id)),
      );
      add(document.id, {
        code: IssueCodes.POSSIBLE_DUPLICATE,
        severity: IssueSeverities.WARNING,
        column_key: null,
        message: `Possible duplicate: same supplier, invoice number and total as ${namesOf(others)}.`,
        related_document_ids: others.map((other) => other.id),
      });
    }
  }

  const invoiceColumn = columns.find(
    (column) => column.semantic === ColumnSemantic.INVOICE_NUMBER,
  );
  if (invoiceColumn) {
    const invoiceGroups = groupBy(withData, (document) => {
      const invoice = invoiceKey(columns, document.values);
      return invoice
        ? `${supplierKey(columns, document.values)}#${invoice}`
        : '';
    });
    for (const group of invoiceGroups.values()) {
      if (group.length < 2) continue;
      for (const document of group) {
        const others = group.filter(
          (other) =>
            other.id !== document.id &&
            !flaggedPairs.has(pairKey(document.id, other.id)),
        );
        if (others.length === 0) continue;
        add(document.id, {
          code: IssueCodes.DUPLICATE_INVOICE_NUMBER,
          severity: IssueSeverities.WARNING,
          column_key: invoiceColumn.key,
          message: `${invoiceColumn.name} "${document.values[invoiceColumn.key]}" also appears in ${namesOf(others)}.`,
          related_document_ids: others.map((other) => other.id),
        });
      }
    }
  }

  return issues;
}
