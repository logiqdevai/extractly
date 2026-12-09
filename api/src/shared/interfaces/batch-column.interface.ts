import type { ColumnSemantic, ColumnType } from 'generated/prisma';

/** A template column as frozen into a batch (Batch.columns JSON). `key` is the template column id. */
export interface BatchColumn {
  key: string;
  name: string;
  type: ColumnType;
  semantic: ColumnSemantic;
  required: boolean;
  description: string | null;
  position: number;
}

export const IssueSeverities = {
  ERROR: 'error',
  WARNING: 'warning',
} as const;

export type IssueSeverity =
  (typeof IssueSeverities)[keyof typeof IssueSeverities];

export const IssueCodes = {
  REQUIRED_MISSING: 'REQUIRED_MISSING',
  INVALID_DATE: 'INVALID_DATE',
  INVALID_NUMBER: 'INVALID_NUMBER',
  INVALID_AMOUNT: 'INVALID_AMOUNT',
  INVALID_VAT_NUMBER: 'INVALID_VAT_NUMBER',
  TOTAL_MISMATCH: 'TOTAL_MISMATCH',
  LOW_CONFIDENCE: 'LOW_CONFIDENCE',
  UNCERTAIN_MAPPING: 'UNCERTAIN_MAPPING',
  DUPLICATE_INVOICE_NUMBER: 'DUPLICATE_INVOICE_NUMBER',
  POSSIBLE_DUPLICATE: 'POSSIBLE_DUPLICATE',
  DUPLICATE_FILE: 'DUPLICATE_FILE',
} as const;

export type IssueCode = (typeof IssueCodes)[keyof typeof IssueCodes];

export interface DocumentIssue {
  code: IssueCode;
  severity: IssueSeverity;
  column_key: string | null;
  message: string;
  /** Other files (DUPLICATE_FILE). */
  related_document_ids?: string[];
  /** Other records (duplicate invoice checks). */
  related_record_ids?: string[];
}
