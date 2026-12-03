import { z } from 'zod';
import { paginationQueryShape } from '@/shared/utils/pagination.utils';

export const TemplatesQuerySchema = z.object({
  ...paginationQueryShape,
  search: z.string().trim().max(120).optional(),
});

export type TemplatesQueryType = z.infer<typeof TemplatesQuerySchema>;

export const ColumnSuggestionQuerySchema = z.object({
  name: z.string().trim().min(1).max(100),
});

export type ColumnSuggestionQueryType = z.infer<
  typeof ColumnSuggestionQuerySchema
>;
