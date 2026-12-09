import { z } from 'zod';
import { paginationQueryShape } from '@/shared/utils/pagination.utils';

export const DocumentFilters = {
  ALL: 'all',
  NEEDS_REVIEW: 'needs_review',
  MISSING: 'missing',
  LOW_CONFIDENCE: 'low_confidence',
  ERRORS: 'errors',
  DUPLICATES: 'duplicates',
  FAILED: 'failed',
  PROCESSING: 'processing',
  READY: 'ready',
  APPROVED: 'approved',
  NOT_APPROVED: 'not_approved',
} as const;

export type DocumentFilter =
  (typeof DocumentFilters)[keyof typeof DocumentFilters];

export const DocumentsQuerySchema = z.object({
  ...paginationQueryShape,
  limit: z.coerce.number().int().min(1).max(200).default(50),
  filter: z
    .enum(
      Object.values(DocumentFilters) as [DocumentFilter, ...DocumentFilter[]],
    )
    .default(DocumentFilters.ALL),
  search: z.string().trim().max(255).optional(),
});

export type DocumentsQueryType = z.infer<typeof DocumentsQuerySchema>;

export const HistoryQuerySchema = z.object({
  ...paginationQueryShape,
  limit: z.coerce.number().int().min(1).max(200).default(50),
});

export type HistoryQueryType = z.infer<typeof HistoryQuerySchema>;

export const RecordFilters = {
  ALL: 'all',
  /** Rows with errors or warnings. */
  ISSUES: 'issues',
  ERRORS: 'errors',
} as const;

export type RecordFilter = (typeof RecordFilters)[keyof typeof RecordFilters];

export const RecordsQuerySchema = z.object({
  ...paginationQueryShape,
  limit: z.coerce.number().int().min(1).max(500).default(100),
  filter: z
    .enum(Object.values(RecordFilters) as [RecordFilter, ...RecordFilter[]])
    .default(RecordFilters.ALL),
});

export type RecordsQueryType = z.infer<typeof RecordsQuerySchema>;
