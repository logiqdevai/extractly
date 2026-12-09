export const DocumentStatuses = {
  UPLOADED: "UPLOADED",
  PROCESSING: "PROCESSING",
  COMPLETED: "COMPLETED",
  NEEDS_REVIEW: "NEEDS_REVIEW",
  FAILED: "FAILED",
} as const;
export type DocumentStatus = (typeof DocumentStatuses)[keyof typeof DocumentStatuses];

export const DocumentFilters = {
  ALL: "all",
  NEEDS_REVIEW: "needs_review",
  MISSING: "missing",
  LOW_CONFIDENCE: "low_confidence",
  ERRORS: "errors",
  DUPLICATES: "duplicates",
  FAILED: "failed",
  PROCESSING: "processing",
  READY: "ready",
  APPROVED: "approved",
  NOT_APPROVED: "not_approved",
} as const;
export type DocumentFilter = (typeof DocumentFilters)[keyof typeof DocumentFilters];

export const IssueCodes = {
  REQUIRED_MISSING: "REQUIRED_MISSING",
  INVALID_DATE: "INVALID_DATE",
  INVALID_NUMBER: "INVALID_NUMBER",
  INVALID_AMOUNT: "INVALID_AMOUNT",
  INVALID_VAT_NUMBER: "INVALID_VAT_NUMBER",
  TOTAL_MISMATCH: "TOTAL_MISMATCH",
  LOW_CONFIDENCE: "LOW_CONFIDENCE",
  UNCERTAIN_MAPPING: "UNCERTAIN_MAPPING",
  DUPLICATE_INVOICE_NUMBER: "DUPLICATE_INVOICE_NUMBER",
  POSSIBLE_DUPLICATE: "POSSIBLE_DUPLICATE",
  DUPLICATE_FILE: "DUPLICATE_FILE",
} as const;
export type IssueCode = (typeof IssueCodes)[keyof typeof IssueCodes];

export const IssueSeverities = {
  ERROR: "error",
  WARNING: "warning",
} as const;
export type IssueSeverity = (typeof IssueSeverities)[keyof typeof IssueSeverities];

export interface DocumentIssue {
  code: IssueCode;
  severity: IssueSeverity;
  column_key: string | null;
  message: string;
  /** Other files (same file uploaded twice). */
  related_document_ids?: string[];
  /** Other rows (duplicate invoice checks). */
  related_record_ids?: string[];
}

export interface DocumentField {
  column_key: string;
  value: string | null;
  ai_value: string | null;
  confidence: number | null;
  page_number: number | null;
  source_label: string | null;
  mapping_uncertain: boolean;
  is_edited: boolean;
}

/** One uploaded file. Its data rows are its records. */
export interface DocumentRow {
  id: string;
  batch_id: string;
  file_name: string;
  file_type: string;
  size_bytes: number;
  page_count: number | null;
  content_hash: string;
  status: DocumentStatus;
  attempts: number;
  last_error: string | null;
  needs_file: boolean;
  has_text: boolean;
  approved_at: string | null;
  processed_at: string | null;
  created_at: string;
  /** Data rows found in the file (one per invoice / spreadsheet line). */
  record_count: number;
  /** File-level issues only (same file uploaded twice). */
  issues: DocumentIssue[];
  /** Totals over the file and all its rows. */
  error_count: number;
  warning_count: number;
  missing_count: number;
  low_confidence_count: number;
  is_duplicate: boolean;
}

/** One data row of a document: one row of the export. */
export interface DocumentRecord {
  id: string;
  document_id: string;
  position: number;
  /** Where it came from: "Row 5", "Sheet2 · row 3", "Record 2". */
  label: string;
  page_number: number | null;
  issues: DocumentIssue[];
  error_count: number;
  warning_count: number;
  missing_count: number;
  low_confidence_count: number;
  is_duplicate: boolean;
  fields: DocumentField[];
}

export const RecordFilters = {
  ALL: "all",
  ISSUES: "issues",
  ERRORS: "errors",
} as const;
export type RecordFilter = (typeof RecordFilters)[keyof typeof RecordFilters];

export interface RecordsQuery {
  page?: number;
  limit?: number;
  filter?: RecordFilter;
}

export const PageTextSources = {
  TEXT_LAYER: "TEXT_LAYER",
  OCR: "OCR",
  SPREADSHEET: "SPREADSHEET",
} as const;
export type PageTextSource = (typeof PageTextSources)[keyof typeof PageTextSources];

export interface DocumentPage {
  page_number: number;
  text: string;
  source: PageTextSource;
}

export interface DocumentDetail extends DocumentRow {
  pages: DocumentPage[];
  extraction_runs: number;
}

export const FieldChangeSources = {
  AI_EXTRACTION: "AI_EXTRACTION",
  AI_REEXTRACTION: "AI_REEXTRACTION",
  USER_EDIT: "USER_EDIT",
} as const;
export type FieldChangeSource = (typeof FieldChangeSources)[keyof typeof FieldChangeSources];

export interface FieldChange {
  id: string;
  record_id: string | null;
  /** Row number at the time of the change (still shown after the row is removed). */
  record_position: number | null;
  column_key: string;
  column_name: string;
  old_value: string | null;
  new_value: string | null;
  source: FieldChangeSource;
  changed_by: string | null;
  created_at: string;
}

export const UploadOutcomes = {
  CREATED: "created",
  REATTACHED: "reattached",
  REJECTED: "rejected",
} as const;
export type UploadOutcome = (typeof UploadOutcomes)[keyof typeof UploadOutcomes];

export interface UploadResultItem {
  file_name: string;
  outcome: UploadOutcome;
  document_id: string | null;
  duplicate_of: string | null;
  error: string | null;
  /** Rows already read from this file (a spreadsheet mapped on upload); 0 when it is read later. */
  row_count: number;
}

export interface UploadResult {
  results: UploadResultItem[];
  created: number;
  reattached: number;
  rejected: number;
}

export interface UploadLimits {
  max_file_size_mb: number;
  max_files_per_request: number;
  max_request_size_mb: number;
  accepted_types: string[];
}

export interface DocumentsQuery {
  page?: number;
  limit?: number;
  filter?: DocumentFilter;
  search?: string;
}

export const ApproveScopes = {
  READY: "ready",
  NO_ERRORS: "no_errors",
  SELECTED: "selected",
} as const;
export type ApproveScope = (typeof ApproveScopes)[keyof typeof ApproveScopes];

export interface ApproveDocumentsDto {
  scope: ApproveScope;
  document_ids?: string[];
}
