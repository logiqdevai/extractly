import { Injectable } from '@nestjs/common';
import { DocumentStatus } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { BatchesService } from '@/modules/batches/services/batches.service';
import type { BatchSummary } from '@/modules/batches/interfaces/batches.interface';

export interface DashboardStats {
  templates: number;
  batches: number;
  documents: number;
  processing: number;
  processed: number;
  needs_review: number;
  failed: number;
  approved: number;
  exports: number;
  recent_batches: BatchSummary[];
}

@Injectable()
export class DashboardService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly batches: BatchesService,
  ) {}

  async stats(userId: string): Promise<DashboardStats> {
    const [templates, batches, byStatus, approved, exports, recent] =
      await Promise.all([
        this.prisma.template.count({ where: { user_id: userId } }),
        this.prisma.batch.count({ where: { user_id: userId } }),
        this.prisma.document.groupBy({
          by: ['status'],
          where: { user_id: userId },
          _count: { _all: true },
        }),
        this.prisma.document.count({
          where: { user_id: userId, approved_at: { not: null } },
        }),
        this.prisma.export.count({ where: { user_id: userId } }),
        this.batches.recent(userId, 5),
      ]);

    const count = (status: DocumentStatus) =>
      byStatus.find((row) => row.status === status)?._count._all ?? 0;
    const documents = byStatus.reduce((sum, row) => sum + row._count._all, 0);

    return {
      templates,
      batches,
      documents,
      processing:
        count(DocumentStatus.UPLOADED) + count(DocumentStatus.PROCESSING),
      processed:
        count(DocumentStatus.COMPLETED) +
        count(DocumentStatus.NEEDS_REVIEW) +
        count(DocumentStatus.FAILED),
      needs_review: count(DocumentStatus.NEEDS_REVIEW),
      failed: count(DocumentStatus.FAILED),
      approved,
      exports,
      recent_batches: recent,
    };
  }
}
