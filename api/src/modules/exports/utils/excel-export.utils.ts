import { ColumnType, DateFormat } from 'generated/prisma';
import * as XLSX from 'xlsx';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';
import {
  parseDate,
  parseNumber,
} from '@/shared/utils/values/value-parsing.utils';

export type SnapshotCell = string | number | null;

export interface SnapshotColumn {
  name: string;
  type: ColumnType;
}

export interface ExportSnapshot {
  columns: SnapshotColumn[];
  rows: SnapshotCell[][];
  date_format: DateFormat;
}

export interface DocumentValues {
  values: Record<string, string | null>;
}

export const EXCEL_DATE_FORMATS: Record<DateFormat, string> = {
  [DateFormat.DD_MM_YYYY]: 'dd/mm/yyyy',
  [DateFormat.MM_DD_YYYY]: 'mm/dd/yyyy',
  [DateFormat.YYYY_MM_DD]: 'yyyy-mm-dd',
};

const AMOUNT_FORMAT = '#,##0.00';
const PERCENT_FORMAT = '0.00%';
const EXCEL_EPOCH = Date.UTC(1899, 11, 30);
const DAY_MS = 86_400_000;

/** Converts stored values to typed snapshot cells, in the template's exact column order. */
export function buildSnapshotRows(
  columns: BatchColumn[],
  documents: DocumentValues[],
  dateFormat: DateFormat,
): SnapshotCell[][] {
  return documents.map((document) =>
    columns.map((column): SnapshotCell => {
      const value = document.values[column.key];
      if (value === null || value === undefined || value.trim() === '')
        return null;
      switch (column.type) {
        case ColumnType.DATE: {
          const parsed = parseDate(value, dateFormat);
          return parsed.ok ? parsed.value : value;
        }
        case ColumnType.NUMBER:
        case ColumnType.AMOUNT:
        case ColumnType.PERCENTAGE: {
          const parsed = parseNumber(
            column.type === ColumnType.PERCENTAGE
              ? value.replace(/%$/, '')
              : value,
          );
          return parsed.ok ? parsed.value : value;
        }
        default:
          return value;
      }
    }),
  );
}

function isoToExcelSerial(iso: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  return (
    (Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) -
      EXCEL_EPOCH) /
    DAY_MS
  );
}

function toCell(
  column: SnapshotColumn,
  value: SnapshotCell,
  dateFormat: DateFormat,
): XLSX.CellObject | null {
  if (value === null) return null;
  if (typeof value === 'number') {
    switch (column.type) {
      case ColumnType.AMOUNT:
        return { t: 'n', v: Math.round(value * 100) / 100, z: AMOUNT_FORMAT };
      case ColumnType.PERCENTAGE:
        return { t: 'n', v: value / 100, z: PERCENT_FORMAT };
      default:
        return { t: 'n', v: value };
    }
  }
  if (column.type === ColumnType.DATE) {
    const serial = isoToExcelSerial(value);
    if (serial !== null)
      return { t: 'n', v: serial, z: EXCEL_DATE_FORMATS[dateFormat] };
  }
  return { t: 's', v: value };
}

/** Generates the .xlsx bytes for a snapshot: header row + one row per approved record, no AI/OCR metadata. */
export function buildWorkbook(
  snapshot: ExportSnapshot,
  sheetName = 'Data',
): Buffer {
  const sheet: XLSX.WorkSheet = {};
  const columnCount = snapshot.columns.length;

  snapshot.columns.forEach((column, columnIndex) => {
    sheet[XLSX.utils.encode_cell({ r: 0, c: columnIndex })] = {
      t: 's',
      v: column.name,
    };
  });

  snapshot.rows.forEach((row, rowIndex) => {
    snapshot.columns.forEach((column, columnIndex) => {
      const cell = toCell(
        column,
        row[columnIndex] ?? null,
        snapshot.date_format,
      );
      if (cell)
        sheet[XLSX.utils.encode_cell({ r: rowIndex + 1, c: columnIndex })] =
          cell;
    });
  });

  sheet['!ref'] = XLSX.utils.encode_range({
    s: { r: 0, c: 0 },
    e: {
      r: Math.max(snapshot.rows.length, 0),
      c: Math.max(columnCount - 1, 0),
    },
  });
  sheet['!cols'] = snapshot.columns.map((column, columnIndex) => {
    const longest = Math.max(
      column.name.length,
      ...snapshot.rows
        .slice(0, 500)
        .map((row) => String(row[columnIndex] ?? '').length),
    );
    return {
      wch: Math.min(
        Math.max(longest + 2, column.type === ColumnType.DATE ? 12 : 10),
        60,
      ),
    };
  });

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    workbook,
    sheet,
    sheetName.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31) || 'Data',
  );
  return XLSX.write(workbook, {
    type: 'buffer',
    bookType: 'xlsx',
    compression: true,
  }) as Buffer;
}

export function exportFileName(batchName: string, createdAt: Date): string {
  const safe =
    batchName
      .replace(/[\\/:*?"<>|]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80) || 'export';
  const stamp = createdAt
    .toISOString()
    .slice(0, 16)
    .replace('T', ' ')
    .replace(':', '-');
  return `${safe} ${stamp}.xlsx`;
}
