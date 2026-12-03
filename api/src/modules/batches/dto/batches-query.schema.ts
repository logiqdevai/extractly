import { z } from 'zod';
import { paginationQueryShape } from '@/shared/utils/pagination.utils';

export const BatchesQuerySchema = z.object({
  ...paginationQueryShape,
  search: z.string().trim().max(120).optional(),
});

export type BatchesQueryType = z.infer<typeof BatchesQuerySchema>;

export const EventStreamQuerySchema = z.object({
  token: z.string().min(10).max(2000),
});

export type EventStreamQueryType = z.infer<typeof EventStreamQuerySchema>;
