import { ColumnType, DateFormat } from 'generated/prisma';
import * as XLSX from 'xlsx';
import { INVOICE_COLUMNS, VALID_INVOICE } from '@/test-support/columns.fixture';
import {
  buildSnapshotRows,
  buildWorkbook,
  exportFileName,
} from './excel-export.utils';

describe('buildSnapshotRows', () => {
  it('keeps the template column order and converts types', () => {
    const [row] = buildSnapshotRows(
      INVOICE_COLUMNS,
      [{ values: VALID_INVOICE }],
      DateFormat.DD_MM_YYYY,
    );
    expect(row).toEqual([
      '2026-11-15',
      'ΤΙΜ-1001',
      'Παπαδόπουλος ΑΕ',
      'EL094014201',
      100,
      24,
      124,
      24,
    ]);
  });

  it('uses empty cells for missing values', () => {
    const [row] = buildSnapshotRows(
      INVOICE_COLUMNS,
      [{ values: { 'c-total': '5' } }],
      DateFormat.DD_MM_YYYY,
    );
    expect(row.filter((cell) => cell !== null)).toEqual([5]);
  });
});

describe('buildWorkbook', () => {
  const snapshot = {
    columns: INVOICE_COLUMNS.map(({ name, type }) => ({ name, type })),
    rows: buildSnapshotRows(
      INVOICE_COLUMNS,
      [{ values: VALID_INVOICE }],
      DateFormat.DD_MM_YYYY,
    ),
    date_format: DateFormat.DD_MM_YYYY,
  };

  const read = (buffer: Buffer) => {
    const workbook = XLSX.read(buffer, { type: 'buffer', cellNF: true });
    return workbook.Sheets[workbook.SheetNames[0]];
  };

  it('writes a header row with the template column names', () => {
    const sheet = read(buildWorkbook(snapshot));
    const header = INVOICE_COLUMNS.map(
      (_, column) => sheet[XLSX.utils.encode_cell({ r: 0, c: column })]?.v,
    );
    expect(header).toEqual(INVOICE_COLUMNS.map((column) => column.name));
  });

  it('writes real Excel dates, numbers and percentages with formats', () => {
    const sheet = read(buildWorkbook(snapshot));
    const date = sheet['A2'];
    expect(date.t).toBe('n');
    expect(date.z).toBe('dd/mm/yyyy');
    expect(XLSX.SSF.format('yyyy-mm-dd', date.v)).toBe('2026-11-15');
    expect(sheet['G2']).toMatchObject({ t: 'n', v: 124, z: '#,##0.00' });
    expect(sheet['H2']).toMatchObject({ t: 'n', v: 0.24, z: '0.00%' });
    expect(sheet['B2']).toMatchObject({ t: 's', v: 'ΤΙΜ-1001' });
  });

  it('uses the batch date format', () => {
    const sheet = read(
      buildWorkbook({ ...snapshot, date_format: DateFormat.YYYY_MM_DD }),
    );
    expect(sheet['A2'].z).toBe('yyyy-mm-dd');
  });

  it('keeps unparseable values as text', () => {
    const sheet = read(
      buildWorkbook({
        columns: [{ name: 'Amount', type: ColumnType.AMOUNT }],
        rows: [['n/a']],
        date_format: DateFormat.DD_MM_YYYY,
      }),
    );
    expect(sheet['A2']).toMatchObject({ t: 's', v: 'n/a' });
  });

  it('writes only a header for an empty export', () => {
    const sheet = read(buildWorkbook({ ...snapshot, rows: [] }));
    expect(sheet['A2']).toBeUndefined();
  });
});

describe('exportFileName', () => {
  it('makes a safe file name with a timestamp', () => {
    expect(
      exportFileName('Νοέμβριος: 2026/Α', new Date('2026-12-03T10:15:00Z')),
    ).toBe('Νοέμβριος 2026 Α 2026-12-03 10-15.xlsx');
  });
});
