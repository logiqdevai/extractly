import { ColumnType } from 'generated/prisma';
import type { SupportedFileType } from '@/shared/utils/files/file-type.utils';
import {
  type CellValue,
  cellToText,
  readWorkbook,
  sheetRows,
} from '@/shared/utils/files/spreadsheet.utils';
import {
  decimalPlaces,
  parseDate,
  parseNumber,
} from '@/shared/utils/values/value-parsing.utils';
import {
  suggestColumn,
  typeForSemantic,
} from '@/shared/utils/values/column-detection.utils';
import type {
  TemplateDraft,
  TemplateDraftColumn,
} from '../interfaces/templates.interface';

export const MAX_TEMPLATE_COLUMNS = 80;
const HEADER_SCAN_ROWS = 20;
const SAMPLE_ROWS = 50;

function nonEmptyCount(row: CellValue[]): number {
  return row.filter((cell) => cellToText(cell) !== '').length;
}

/** The header is the first row that has at least half as many filled cells as the fullest row near the top. */
export function findHeaderRow(rows: CellValue[][]): number {
  const scanned = rows.slice(0, HEADER_SCAN_ROWS);
  const widest = Math.max(0, ...scanned.map(nonEmptyCount));
  if (widest === 0) return -1;
  const needed = Math.max(1, Math.ceil(widest / 2));
  return scanned.findIndex((row) => nonEmptyCount(row) >= needed);
}

function inferType(samples: CellValue[]): ColumnType | null {
  const values = samples.filter((cell) => cellToText(cell) !== '');
  if (values.length === 0) return null;
  const share = (predicate: (cell: CellValue) => boolean) =>
    values.filter(predicate).length / values.length;

  const isDate = (cell: CellValue) =>
    cell instanceof Date ||
    (typeof cell === 'string' &&
      /\d/.test(cell) &&
      /[-/.]/.test(cell) &&
      parseDate(cell).ok);
  if (share(isDate) >= 0.6) return ColumnType.DATE;

  const numbers = values
    .map((cell) =>
      typeof cell === 'number'
        ? cell
        : typeof cell === 'string'
          ? parseNumber(cell)
          : { ok: false as const },
    )
    .map((parsed) =>
      typeof parsed === 'number' ? parsed : parsed.ok ? parsed.value : null,
    )
    .filter((value): value is number => value !== null);
  if (numbers.length / values.length >= 0.6) {
    return numbers.some((value) => decimalPlaces(value) > 0)
      ? ColumnType.AMOUNT
      : ColumnType.NUMBER;
  }
  return ColumnType.TEXT;
}

function uniqueName(name: string, used: Set<string>): string {
  let candidate = name;
  let suffix = 2;
  while (used.has(candidate.toLowerCase())) {
    candidate = `${name} (${suffix})`;
    suffix += 1;
  }
  used.add(candidate.toLowerCase());
  return candidate;
}

/** Reads the column structure of an existing Excel/CSV file. The file itself is not kept. */
export function readTemplateFromSpreadsheet(
  buffer: Buffer,
  fileName: string,
  fileType: SupportedFileType,
): TemplateDraft {
  const workbook = readWorkbook(buffer, fileType);
  const warnings: string[] = [];

  let rows: CellValue[][] = [];
  let sheetName = '';
  for (const name of workbook.SheetNames) {
    const candidate = sheetRows(
      workbook.Sheets[name],
      HEADER_SCAN_ROWS + SAMPLE_ROWS + 1,
    );
    if (candidate.some((row) => nonEmptyCount(row) > 0)) {
      rows = candidate;
      sheetName = name;
      break;
    }
  }

  const headerIndex = findHeaderRow(rows);
  if (headerIndex < 0) {
    return {
      name: baseName(fileName),
      sheet_name: sheetName || null,
      columns: [],
      warnings: ['No column headers were found in this file.'],
    };
  }

  const header = rows[headerIndex];
  const dataRows = rows.slice(headerIndex + 1, headerIndex + 1 + SAMPLE_ROWS);
  const used = new Set<string>();
  const columns: TemplateDraftColumn[] = [];

  header.forEach((cell, index) => {
    const rawName = cellToText(cell).replace(/\s+/g, ' ');
    if (!rawName) return;
    const name = uniqueName(rawName.slice(0, 100), used);
    const suggestion = suggestColumn(name);
    const inferred = inferType(dataRows.map((row) => row[index] ?? null));
    // A recognised meaning fixes the type (dates, amounts, and text identifiers such as VAT numbers);
    // only generic columns are typed from their sample values.
    const type =
      typeForSemantic(suggestion.semantic) ?? inferred ?? suggestion.type;
    columns.push({
      name,
      type,
      semantic: suggestion.semantic,
      required: false,
      description: suggestion.description || null,
    });
  });

  if (columns.length > MAX_TEMPLATE_COLUMNS) {
    warnings.push(
      `Only the first ${MAX_TEMPLATE_COLUMNS} of ${columns.length} columns were kept.`,
    );
    columns.length = MAX_TEMPLATE_COLUMNS;
  }
  if (workbook.SheetNames.length > 1) {
    warnings.push(`Columns were read from the sheet "${sheetName}".`);
  }

  return {
    name: baseName(fileName),
    sheet_name: sheetName || null,
    columns,
    warnings,
  };
}

function baseName(fileName: string): string {
  return (fileName.replace(/\.[^.]+$/, '').trim() || 'Imported template').slice(
    0,
    120,
  );
}
