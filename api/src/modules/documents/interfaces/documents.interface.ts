import type {
  DocumentStatus,
  FieldChangeSource,
  PageTextSource,
} from 'generated/prisma';
import type { DocumentIssue } from '@/shared/interfaces/batch-column.interface';

export interface FieldView {
  column_key: string;
  value: string | null;
  ai_value: string | null;
  confidence: number | null;
  page_number: number | null;
  source_label: string | null;
  mapping_uncertain: boolean;
  is_edited: boolean;
}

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
  approved_at: Date | null;
  processed_at: Date | null;
  created_at: Date;
  issues: DocumentIssue[];
  error_count: number;
  warning_count: number;
  missing_count: number;
  low_confidence_count: number;
  is_duplicate: boolean;
  fields: FieldView[];
}

export interface PageView {
  page_number: number;
  text: string;
  source: PageTextSource;
}

export interface DocumentDetail extends DocumentRow {
  pages: PageView[];
  extraction_runs: number;
}

export interface FieldChangeView {
  id: string;
  column_key: string;
  column_name: string;
  old_value: string | null;
  new_value: string | null;
  source: FieldChangeSource;
  changed_by: string | null;
  created_at: Date;
}

export const UploadOutcomes = {
  CREATED: 'created',
  REATTACHED: 'reattached',
  REJECTED: 'rejected',
} as const;

export type UploadOutcome =
  (typeof UploadOutcomes)[keyof typeof UploadOutcomes];

/** One entry per uploaded file, in the order the files were sent. */
export interface UploadResultItem {
  file_name: string;
  outcome: UploadOutcome;
  document_id: string | null;
  duplicate_of: string | null;
  error: string | null;
  /** Review rows created from this file: more than 1 for a spreadsheet with several data rows. */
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
