import { Injectable } from '@nestjs/common';
import { DocumentStatus } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import type { BatchCounts } from '../interfaces/batches.interface';

export function emptyCounts(): BatchCounts {
  return {
    total: 0,
    uploaded: 0,
    processing: 0,
    completed: 0,
    needs_review: 0,
    failed: 0,
    processed: 0,
    approved: 0,
    duplicates: 0,
    with_errors: 0,
    records: 0,
    approved_records: 0,
  };
}

@Injectable()
export class BatchStatsService {
  constructor(private readonly prisma: PrismaService) {}

  async countsFor(batchIds: string[]): Promise<Map<string, BatchCounts>> {
    const result = new Map<string, BatchCounts>(
      batchIds.map((id) => [id, emptyCounts()]),
    );
    if (batchIds.length === 0) return result;

    const where = { batch_id: { in: batchIds } };
    const [byStatus, approved, duplicates, withErrors] = await Promise.all([
      this.prisma.document.groupBy({
        by: ['batch_id', 'status'],
        where,
        _count: { _all: true },
        _sum: { record_count: true },
      }),
      this.prisma.document.groupBy({
        by: ['batch_id'],
        where: { ...where, approved_at: { not: null } },
        _count: { _all: true },
        _sum: { record_count: true },
      }),
      this.prisma.document.groupBy({
        by: ['batch_id'],
        where: { ...where, is_duplicate: true },
        _count: { _all: true },
      }),
      this.prisma.document.groupBy({
        by: ['batch_id'],
        where: { ...where, error_count: { gt: 0 } },
        _count: { _all: true },
      }),
    ]);

    for (const row of byStatus) {
      const counts = result.get(row.batch_id);
      if (!counts) continue;
      const count = row._count._all;
      counts.total += count;
      counts.records += row._sum.record_count ?? 0;
      switch (row.status) {
        case DocumentStatus.UPLOADED:
          counts.uploaded += count;
          break;
        case DocumentStatus.PROCESSING:
          counts.processing += count;
          break;
        case DocumentStatus.COMPLETED:
          counts.completed += count;
          break;
        case DocumentStatus.NEEDS_REVIEW:
          counts.needs_review += count;
          break;
        case DocumentStatus.FAILED:
          counts.failed += count;
          break;
      }
    }
    for (const counts of result.values()) {
      counts.processed = counts.completed + counts.needs_review + counts.failed;
    }
    for (const row of approved) {
      const counts = result.get(row.batch_id)!;
      counts.approved = row._count._all;
      counts.approved_records = row._sum.record_count ?? 0;
    }
    for (const row of duplicates)
      result.get(row.batch_id)!.duplicates = row._count._all;
    for (const row of withErrors)
      result.get(row.batch_id)!.with_errors = row._count._all;

    return result;
  }

  async countsForBatch(batchId: string): Promise<BatchCounts> {
    return (await this.countsFor([batchId])).get(batchId) ?? emptyCounts();
  }
}
