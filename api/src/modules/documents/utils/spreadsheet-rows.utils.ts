import { ColumnSemantic, ColumnType, type DateFormat } from 'generated/prisma';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';
import type { SupportedFileType } from '@/shared/utils/files/file-type.utils';
import {
  type CellValue,
  cellToText,
  readWorkbook,
  sheetRows,
} from '@/shared/utils/files/spreadsheet.utils';
import {
  detectSemantic,
  normalizeColumnName,
} from '@/shared/utils/values/column-detection.utils';
import { normalizeValue } from '@/shared/utils/values/value-parsing.utils';
import { findHeaderRow } from '@/modules/templates/utils/template-import.utils';

export const MAX_SHEETS = 20;
/** One spreadsheet can become at most this many review rows. */
export const MAX_ROWS_PER_FILE = 5000;
const HEADER_SCAN_ROWS = 20;

export interface SpreadsheetRowField {
  column_key: string;
  ai_value: string | null;
  value: string | null;
  confidence: number | null;
  source_label: string | null;
}

export interface SpreadsheetRow {
  sheet_name: string;
  /** 1-based position of this data row within its sheet (blank rows are not counted). */
  row_number: number;
  /** The page (sheet) of the document this row is on. */
  page_number: number;
  fields: SpreadsheetRowField[];
}

/** One page per used sheet: its header and data lines as text, for the review preview and re-reading. */
export interface SpreadsheetPage {
  page_number: number;
  text: string;
}

export interface SpreadsheetSplit {
  rows: SpreadsheetRow[];
  pages: SpreadsheetPage[];
  sheet_count: number;
}

export class SpreadsheetTooLargeError extends Error {}

/**
 * Maps template columns to spreadsheet headers: first by identical name, then by the same meaning
 * (so "ΑΦΜ Εκδότη" fills a "Supplier VAT" column). Returns column key → header index.
 */
export function mapHeaders(
  headers: string[],
  columns: BatchColumn[],
): Map<string, number> {
  const normalized = headers.map((header) => normalizeColumnName(header));
  const used = new Set<number>();
  const mapping = new Map<string, number>();

  for (const column of columns) {
    const target = normalizeColumnName(column.name);
    const index = normalized.findIndex(
      (name, i) => name !== '' && name === target && !used.has(i),
    );
    if (index >= 0) {
      mapping.set(column.key, index);
      used.add(index);
    }
  }
  for (const column of columns) {
    if (mapping.has(column.key) || column.semantic === ColumnSemantic.GENERIC)
      continue;
    const index = headers.findIndex(
      (header, i) =>
        !used.has(i) &&
        normalized[i] !== '' &&
        detectSemantic(header) === column.semantic,
    );
    if (index >= 0) {
      mapping.set(column.key, index);
      used.add(index);
    }
  }
  return mapping;
}

function rawText(cell: CellValue, type: ColumnType): string | null {
  // Excel stores 24% as 0.24; VAT rates below 1% do not exist on invoices, so read it as a percentage.
  if (
    type === ColumnType.PERCENTAGE &&
    typeof cell === 'number' &&
    cell > 0 &&
    cell < 1
  ) {
    return String(Math.round(cell * 10000) / 100);
  }
  const text = cellToText(cell);
  return text === '' ? null : text.slice(0, 2000);
}

/**
 * Splits a spreadsheet into one row per data line, mapping its headers onto the template columns.
 * Returns null when no sheet has headers that match the template (e.g. a single invoice laid out as
 * a form); the caller then reads the file as one document with the AI instead.
 */
export function splitSpreadsheet(
  buffer: Buffer,
  fileType: SupportedFileType,
  columns: BatchColumn[],
  dateFormat: DateFormat,
): SpreadsheetSplit | null {
  const workbook = readWorkbook(buffer, fileType);
  const rows: SpreadsheetRow[] = [];
  const pages: SpreadsheetPage[] = [];

  for (const sheetName of workbook.SheetNames.slice(0, MAX_SHEETS)) {
    const sheet = workbook.Sheets[sheetName];
    const all = sheetRows(sheet, MAX_ROWS_PER_FILE + HEADER_SCAN_ROWS + 1);
    const headerIndex = findHeaderRow(all);
    if (headerIndex < 0) continue;

    const headers = all[headerIndex].map((cell) => cellToText(cell));
    const mapping = mapHeaders(headers, columns);
    if (mapping.size === 0) continue;

    const headerLine = headers.filter(Boolean).join(' | ');
    const pageNumber = pages.length + 1;
    const lines: string[] = [];
    let sequence = 0;
    for (let i = headerIndex + 1; i < all.length; i += 1) {
      const cells = all[i];
      if (cells.every((cell) => cellToText(cell) === '')) continue;
      const fields: SpreadsheetRowField[] = columns.map((column) => {
        const index = mapping.get(column.key);
        const raw =
          index === undefined
            ? null
            : rawText(cells[index] ?? null, column.type);
        const normalized = normalizeValue(column.type, raw, dateFormat);
        return {
          column_key: column.key,
          ai_value: raw,
          value: normalized.value,
          confidence: raw === null ? null : 1,
          source_label:
            index !== undefined && headers[index] ? headers[index] : null,
        };
      });
      // A row whose mapped cells are all empty carries nothing (e.g. a stray note in an unmapped column).
      if (fields.every((field) => field.value === null)) continue;

      if (rows.length >= MAX_ROWS_PER_FILE)
        throw new SpreadsheetTooLargeError();
      sequence += 1;
      lines.push(
        cells
          .map((cell) => cellToText(cell))
          .join(' | ')
          .replace(/( \| )+$/, ''),
      );
      rows.push({
        sheet_name: sheetName,
        row_number: sequence,
        page_number: pageNumber,
        fields,
      });
    }
    if (lines.length > 0) {
      pages.push({
        page_number: pageNumber,
        text: [`Sheet: ${sheetName}`, headerLine, ...lines].join('\n'),
      });
    }
  }

  return rows.length > 0 ? { rows, pages, sheet_count: pages.length } : null;
}
