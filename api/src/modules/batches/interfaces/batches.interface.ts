import type { DateFormat } from 'generated/prisma';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';

export interface BatchCounts {
  total: number;
  uploaded: number;
  processing: number;
  completed: number;
  needs_review: number;
  failed: number;
  /** Documents whose processing has finished (completed + needs review + failed). */
  processed: number;
  approved: number;
  duplicates: number;
  with_errors: number;
  /** Data rows found in all documents, and in the approved ones (what an export would contain). */
  records: number;
  approved_records: number;
}

export interface BatchSummary {
  id: string;
  name: string;
  template_id: string | null;
  template_name: string;
  date_format: DateFormat;
  processing_completed_at: Date | null;
  created_at: Date;
  updated_at: Date;
  counts: BatchCounts;
  export_count: number;
  last_exported_at: Date | null;
}

export interface BatchDetail extends BatchSummary {
  columns: BatchColumn[];
}

export interface ValidationSummary {
  counts: BatchCounts;
  ready_to_approve: number;
  unapproved_with_errors: number;
  issues_by_code: Record<string, number>;
  can_export: boolean;
}

export const BatchEventTypes = {
  READY: 'ready',
  DOCUMENT_STATUS: 'document.status',
  DOCUMENTS_CHANGED: 'documents.changed',
  BATCH_PROGRESS: 'batch.progress',
  BATCH_COMPLETED: 'batch.completed',
  EXPORT_READY: 'export.ready',
  PING: 'ping',
} as const;

export type BatchEventType =
  (typeof BatchEventTypes)[keyof typeof BatchEventTypes];

export type BatchEventData = Record<
  string,
  string | number | boolean | null | BatchCounts
>;

/** Internal event bus payload. Only ids, statuses and counts — never document content. */
export interface BatchEvent {
  user_id: string;
  batch_id: string;
  type: BatchEventType;
  data: BatchEventData;
}

export const BATCH_EVENT = 'batch.event';
export const DOCUMENTS_QUEUED_EVENT = 'documents.queued';
