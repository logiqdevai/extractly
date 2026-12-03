import { ColumnSemantic, ColumnType } from 'generated/prisma';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';

/** A typical Greek invoice template, used by unit and e2e tests. */
export const INVOICE_COLUMNS: BatchColumn[] = [
  {
    key: 'c-date',
    name: 'Ημερομηνία',
    type: ColumnType.DATE,
    semantic: ColumnSemantic.DOCUMENT_DATE,
    required: true,
  },
  {
    key: 'c-number',
    name: 'Αριθμός τιμολογίου',
    type: ColumnType.TEXT,
    semantic: ColumnSemantic.INVOICE_NUMBER,
    required: true,
  },
  {
    key: 'c-supplier',
    name: 'Προμηθευτής',
    type: ColumnType.TEXT,
    semantic: ColumnSemantic.SUPPLIER_NAME,
    required: false,
  },
  {
    key: 'c-vat-no',
    name: 'ΑΦΜ',
    type: ColumnType.TEXT,
    semantic: ColumnSemantic.SUPPLIER_VAT,
    required: false,
  },
  {
    key: 'c-net',
    name: 'Καθαρή αξία',
    type: ColumnType.AMOUNT,
    semantic: ColumnSemantic.NET_AMOUNT,
    required: false,
  },
  {
    key: 'c-vat',
    name: 'ΦΠΑ',
    type: ColumnType.AMOUNT,
    semantic: ColumnSemantic.VAT_AMOUNT,
    required: false,
  },
  {
    key: 'c-total',
    name: 'Σύνολο',
    type: ColumnType.AMOUNT,
    semantic: ColumnSemantic.TOTAL_AMOUNT,
    required: true,
  },
  {
    key: 'c-rate',
    name: 'Συντελεστής ΦΠΑ',
    type: ColumnType.PERCENTAGE,
    semantic: ColumnSemantic.VAT_RATE,
    required: false,
  },
].map((column, position) => ({ ...column, description: null, position }));

/** Values for a valid invoice keyed by column key. */
export const VALID_INVOICE: Record<string, string> = {
  'c-date': '2026-11-15',
  'c-number': 'ΤΙΜ-1001',
  'c-supplier': 'Παπαδόπουλος ΑΕ',
  'c-vat-no': 'EL094014201',
  'c-net': '100.00',
  'c-vat': '24.00',
  'c-total': '124.00',
  'c-rate': '24',
};
