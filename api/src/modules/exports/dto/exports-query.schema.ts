import { z } from 'zod';
import { paginationQueryShape } from '@/shared/utils/pagination.utils';

export const ExportsQuerySchema = z.object({ ...paginationQueryShape });

export type ExportsQueryType = z.infer<typeof ExportsQuerySchema>;
