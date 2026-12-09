import type { ColumnSemantic, ColumnType, DateFormat } from "@/features/templates/interfaces/templates.interfaces";

export interface BatchCounts {
  total: number;
  uploaded: number;
  processing: number;
  completed: number;
  needs_review: number;
  failed: number;
  /** Finished documents (completed + needs review + failed). */
  processed: number;
  approved: number;
  duplicates: number;
  with_errors: number;
  /** Data rows in all documents, and in the approved ones (what an export contains). */
  records: number;
  approved_records: number;
}

/** A template column frozen into the batch. `key` identifies the column in extracted fields. */
export interface BatchColumn {
  key: string;
  name: string;
  type: ColumnType;
  semantic: ColumnSemantic;
  required: boolean;
  description: string | null;
  position: number;
}

export interface Batch {
  id: string;
  name: string;
  template_id: string | null;
  template_name: string;
  date_format: DateFormat;
  processing_completed_at: string | null;
  created_at: string;
  updated_at: string;
  counts: BatchCounts;
  export_count: number;
  last_exported_at: string | null;
}

export interface BatchDetail extends Batch {
  columns: BatchColumn[];
}

export interface ValidationSummary {
  counts: BatchCounts;
  ready_to_approve: number;
  unapproved_with_errors: number;
  issues_by_code: Record<string, number>;
  can_export: boolean;
}

export interface CreateBatchDto {
  name: string;
  template_id: string;
}

export interface UpdateBatchDto {
  name?: string;
}

export interface EventStreamToken {
  token: string;
  expires_in: number;
}

export const BatchEventTypes = {
  READY: "ready",
  DOCUMENT_STATUS: "document.status",
  DOCUMENTS_CHANGED: "documents.changed",
  BATCH_PROGRESS: "batch.progress",
  BATCH_COMPLETED: "batch.completed",
  EXPORT_READY: "export.ready",
  PING: "ping",
} as const;
export type BatchEventType = (typeof BatchEventTypes)[keyof typeof BatchEventTypes];

export const StreamStates = {
  CONNECTING: "connecting",
  LIVE: "live",
  RECONNECTING: "reconnecting",
} as const;
export type StreamState = (typeof StreamStates)[keyof typeof StreamStates];
