import * as XLSX from 'xlsx';
import { ColumnSemantic, ColumnType, DateFormat } from 'generated/prisma';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';
import {
  mapHeaders,
  MAX_ROWS_PER_FILE,
  splitSpreadsheet,
  SpreadsheetTooLargeError,
} from './spreadsheet-rows.utils';

const column = (
  key: string,
  name: string,
  type: ColumnType,
  semantic: ColumnSemantic,
): BatchColumn => ({
  key,
  name,
  type,
  semantic,
  required: false,
  description: null,
  position: 0,
});

const COLUMNS = [
  column(
    'inv',
    'Invoice Number',
    ColumnType.TEXT,
    ColumnSemantic.INVOICE_NUMBER,
  ),
  column('vat', 'Supplier VAT', ColumnType.TEXT, ColumnSemantic.SUPPLIER_VAT),
  column('date', 'Invoice Date', ColumnType.DATE, ColumnSemantic.DOCUMENT_DATE),
  column('net', 'Net Amount', ColumnType.AMOUNT, ColumnSemantic.NET_AMOUNT),
  column('rate', 'VAT Rate', ColumnType.PERCENTAGE, ColumnSemantic.VAT_RATE),
  column('note', 'Cost center', ColumnType.TEXT, ColumnSemantic.GENERIC),
];

function xlsx(rows: unknown[][], sheet = 'Sheet1'): Buffer {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), sheet);
  return XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
}

const valueOf = (
  row: { fields: { column_key: string; value: string | null }[] },
  key: string,
) => row.fields.find((field) => field.column_key === key)?.value;

describe('mapHeaders', () => {
  it('matches by name first, then by meaning, using each header once', () => {
    const mapping = mapHeaders(
      ['Cost center', 'ΑΦΜ Εκδότη', 'Α/Α', 'Ημερομηνία'],
      COLUMNS,
    );
    expect(mapping.get('note')).toBe(0);
    expect(mapping.get('vat')).toBe(1);
    expect(mapping.get('inv')).toBe(2);
    expect(mapping.get('date')).toBe(3);
    expect(mapping.has('net')).toBe(false);
  });
});

describe('splitSpreadsheet', () => {
  it('creates one row per data line', () => {
    const result = splitSpreadsheet(
      xlsx([
        ['Title row'],
        ['Α/Α', 'ΑΦΜ', 'Ημερομηνία', 'Καθαρή αξία', 'Συντελεστής ΦΠΑ'],
        ['A-1', '094019245', '15/01/2026', '100,50', 0.24],
        [],
        ['A-2', '801234567', '16/01/2026', '20', 24],
        [null, null, null, null, null],
      ]),
      'xlsx',
      COLUMNS,
      DateFormat.DD_MM_YYYY,
    );
    expect(result?.rows).toHaveLength(2);
    const [first, second] = result!.rows;
    expect(valueOf(first, 'inv')).toBe('A-1');
    expect(valueOf(first, 'vat')).toBe('094019245');
    expect(valueOf(first, 'date')).toBe('2026-01-15');
    expect(valueOf(first, 'net')).toBe('100.50');
    expect(valueOf(first, 'rate')).toBe('24');
    expect(valueOf(second, 'rate')).toBe('24');
    expect(second.row_number).toBe(2);
    expect(valueOf(first, 'note')).toBeNull();
  });

  it('reads CSV text as written (Greek decimals, leading zeros, day-first dates)', () => {
    const csv = Buffer.from(
      'Α/Α;ΑΦΜ;Ημερομηνία;Καθαρή αξία\nΤ-1;094019245;03/04/2026;1.234,50\n',
    );
    const result = splitSpreadsheet(csv, 'csv', COLUMNS, DateFormat.DD_MM_YYYY);
    const row = result!.rows[0];
    expect(valueOf(row, 'vat')).toBe('094019245');
    expect(valueOf(row, 'date')).toBe('2026-04-03');
    expect(valueOf(row, 'net')).toBe('1234.50');
  });

  it('returns null when no header matches the template', () => {
    const buffer = xlsx([
      ['Foo', 'Bar'],
      ['1', '2'],
    ]);
    expect(
      splitSpreadsheet(buffer, 'xlsx', COLUMNS, DateFormat.DD_MM_YYYY),
    ).toBeNull();
  });

  it('returns null when there are headers but no data rows', () => {
    const buffer = xlsx([['Invoice Number', 'Net Amount']]);
    expect(
      splitSpreadsheet(buffer, 'xlsx', COLUMNS, DateFormat.DD_MM_YYYY),
    ).toBeNull();
  });

  it('skips sheets that do not match and numbers rows per sheet', () => {
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.aoa_to_sheet([['Notes'], ['hello']]),
      'Cover',
    );
    XLSX.utils.book_append_sheet(
      wb,
      XLSX.utils.aoa_to_sheet([['Invoice Number'], ['X-1'], ['X-2']]),
      'Data',
    );
    const buffer = XLSX.write(wb, {
      type: 'buffer',
      bookType: 'xlsx',
    }) as Buffer;
    const result = splitSpreadsheet(
      buffer,
      'xlsx',
      COLUMNS,
      DateFormat.DD_MM_YYYY,
    );
    expect(result?.rows.map((row) => [row.sheet_name, row.row_number])).toEqual(
      [
        ['Data', 1],
        ['Data', 2],
      ],
    );
  });

  it('refuses a file with too many rows', () => {
    const rows: unknown[][] = [['Invoice Number']];
    for (let i = 0; i <= MAX_ROWS_PER_FILE; i += 1) rows.push([`R-${i}`]);
    expect(() =>
      splitSpreadsheet(xlsx(rows), 'xlsx', COLUMNS, DateFormat.DD_MM_YYYY),
    ).toThrow(SpreadsheetTooLargeError);
  });
});
