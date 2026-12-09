import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { type Batch, DocumentStatus, type Prisma } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { FileBufferStore } from '@/core/file-buffers/file-buffer.store';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';
import {
  parseBatchColumns,
  parseIssues,
  toJson,
} from '@/shared/utils/batch-columns.utils';
import {
  buildPagination,
  type Paginated,
  paginationArgs,
} from '@/shared/utils/pagination.utils';
import { TemplatesService } from '@/modules/templates/templates.service';
import { CreateBatchDto } from '../dto/create-batch.dto';
import {
  ChangeBatchTemplateDto,
  UpdateBatchDto,
} from '../dto/update-batch.dto';
import type { BatchesQueryType } from '../dto/batches-query.schema';
import {
  type BatchDetail,
  type BatchSummary,
  DOCUMENTS_QUEUED_EVENT,
  BatchEventTypes,
  type ValidationSummary,
} from '../interfaces/batches.interface';
import { BatchStatsService, emptyCounts } from './batch-stats.service';
import { BatchEventsService } from './batch-events.service';

@Injectable()
export class BatchesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly templates: TemplatesService,
    private readonly stats: BatchStatsService,
    private readonly events: BatchEventsService,
    private readonly emitter: EventEmitter2,
    private readonly fileBuffers: FileBufferStore,
  ) {}

  async findAll(
    userId: string,
    query: BatchesQueryType,
  ): Promise<Paginated<BatchSummary>> {
    const where: Prisma.BatchWhereInput = {
      user_id: userId,
      ...(query.search && {
        name: { contains: query.search, mode: 'insensitive' },
      }),
    };
    const [batches, total] = await Promise.all([
      this.prisma.batch.findMany({
        where,
        orderBy: { created_at: 'desc' },
        ...paginationArgs(query.page, query.limit),
      }),
      this.prisma.batch.count({ where }),
    ]);
    return {
      data: await this.summarize(batches),
      pagination: buildPagination(total, query.page, query.limit),
    };
  }

  async recent(userId: string, take: number): Promise<BatchSummary[]> {
    const batches = await this.prisma.batch.findMany({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
      take,
    });
    return this.summarize(batches);
  }

  async findOne(userId: string, id: string): Promise<BatchDetail> {
    const batch = await this.getOwned(userId, id);
    const [summary] = await this.summarize([batch]);
    return { ...summary, columns: parseBatchColumns(batch.columns) };
  }

  async create(userId: string, dto: CreateBatchDto): Promise<BatchDetail> {
    const template = await this.templates.getOwned(userId, dto.template_id);
    if (template.columns.length === 0) {
      throw new BadRequestException(
        'This template has no columns. Add columns before using it.',
      );
    }
    const batch = await this.prisma.batch.create({
      data: {
        user_id: userId,
        name: dto.name,
        template_id: template.id,
        template_name: template.name,
        date_format: template.date_format,
        columns: toJson(this.snapshotColumns(template.columns)),
      },
    });
    return this.findOne(userId, batch.id);
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateBatchDto,
  ): Promise<BatchDetail> {
    await this.getOwned(userId, id);
    await this.prisma.batch.update({
      where: { id },
      data: { ...(dto.name !== undefined && { name: dto.name }) },
    });
    return this.findOne(userId, id);
  }

  async remove(userId: string, id: string): Promise<{ id: string }> {
    await this.getOwned(userId, id);
    const documents = await this.prisma.document.findMany({
      where: { batch_id: id },
      select: { id: true },
    });
    this.fileBuffers.releaseMany(documents.map((document) => document.id));
    await this.prisma.batch.delete({ where: { id } });
    return { id };
  }

  /**
   * Switches the batch to another template and re-runs AI extraction for every document from its stored
   * page text (no files needed). Earlier extraction runs and change history are kept.
   */
  async changeTemplate(
    userId: string,
    id: string,
    dto: ChangeBatchTemplateDto,
  ): Promise<BatchDetail> {
    const batch = await this.getOwned(userId, id);
    const template = await this.templates.getOwned(userId, dto.template_id);
    if (template.columns.length === 0) {
      throw new BadRequestException(
        'This template has no columns. Add columns before using it.',
      );
    }
    const columns = this.snapshotColumns(template.columns);

    const busy = await this.prisma.document.count({
      where: { batch_id: id, status: DocumentStatus.PROCESSING },
    });
    if (busy > 0) {
      throw new BadRequestException(
        'Some documents are still processing. Try again when they finish.',
      );
    }

    await this.prisma.$transaction([
      this.prisma.batch.update({
        where: { id },
        data: {
          template_id: template.id,
          template_name: template.name,
          date_format: template.date_format,
          columns: toJson(columns),
          processing_completed_at: null,
        },
      }),
      this.prisma.extractedField.deleteMany({
        where: {
          record: { batch_id: id },
          column_key: { notIn: columns.map((column) => column.key) },
        },
      }),
      this.prisma.document.updateMany({
        where: { batch_id: id, text_extracted_at: { not: null } },
        data: {
          status: DocumentStatus.UPLOADED,
          attempts: 0,
          last_error: null,
          next_attempt_at: null,
          approved_at: null,
          needs_file: false,
        },
      }),
    ]);

    this.emitter.emit(DOCUMENTS_QUEUED_EVENT);
    this.events.emit(userId, batch.id, BatchEventTypes.DOCUMENTS_CHANGED, {
      reason: 'template_changed',
    });
    await this.events.emitProgress(userId, batch.id);
    return this.findOne(userId, id);
  }

  async validationSummary(
    userId: string,
    id: string,
  ): Promise<ValidationSummary> {
    await this.getOwned(userId, id);
    const [
      counts,
      readyToApprove,
      unapprovedWithErrors,
      withIssues,
      recordsWithIssues,
    ] = await Promise.all([
      this.stats.countsForBatch(id),
      this.prisma.document.count({
        where: {
          batch_id: id,
          approved_at: null,
          error_count: 0,
          status: {
            in: [DocumentStatus.COMPLETED, DocumentStatus.NEEDS_REVIEW],
          },
        },
      }),
      this.prisma.document.count({
        where: { batch_id: id, approved_at: null, error_count: { gt: 0 } },
      }),
      this.prisma.document.findMany({
        where: {
          batch_id: id,
          OR: [{ error_count: { gt: 0 } }, { warning_count: { gt: 0 } }],
        },
        select: { issues: true },
      }),
      this.prisma.documentRecord.findMany({
        where: {
          batch_id: id,
          OR: [{ error_count: { gt: 0 } }, { warning_count: { gt: 0 } }],
        },
        select: { issues: true },
      }),
    ]);

    const issuesByCode: Record<string, number> = {};
    for (const item of [...withIssues, ...recordsWithIssues]) {
      for (const issue of parseIssues(item.issues)) {
        issuesByCode[issue.code] = (issuesByCode[issue.code] ?? 0) + 1;
      }
    }

    return {
      counts,
      ready_to_approve: readyToApprove,
      unapproved_with_errors: unapprovedWithErrors,
      issues_by_code: issuesByCode,
      can_export: counts.approved > 0,
    };
  }

  async getOwned(userId: string, id: string): Promise<Batch> {
    const batch = await this.prisma.batch.findFirst({
      where: { id, user_id: userId },
    });
    if (!batch) throw new NotFoundException('Batch not found');
    return batch;
  }

  private snapshotColumns(
    columns: {
      id: string;
      name: string;
      type: BatchColumn['type'];
      semantic: BatchColumn['semantic'];
      required: boolean;
      description: string | null;
      position: number;
    }[],
  ): BatchColumn[] {
    return columns
      .slice()
      .sort((a, b) => a.position - b.position)
      .map((column, position) => ({
        key: column.id,
        name: column.name,
        type: column.type,
        semantic: column.semantic,
        required: column.required,
        description: column.description,
        position,
      }));
  }

  private async summarize(batches: Batch[]): Promise<BatchSummary[]> {
    const ids = batches.map((batch) => batch.id);
    const [counts, exports] = await Promise.all([
      this.stats.countsFor(ids),
      ids.length
        ? this.prisma.export.groupBy({
            by: ['batch_id'],
            where: { batch_id: { in: ids } },
            _count: { _all: true },
            _max: { created_at: true },
          })
        : Promise.resolve([]),
    ]);
    const exportsByBatch = new Map(exports.map((row) => [row.batch_id, row]));

    return batches.map((batch) => ({
      id: batch.id,
      name: batch.name,
      template_id: batch.template_id,
      template_name: batch.template_name,
      date_format: batch.date_format,
      processing_completed_at: batch.processing_completed_at,
      created_at: batch.created_at,
      updated_at: batch.updated_at,
      counts: counts.get(batch.id) ?? emptyCounts(),
      export_count: exportsByBatch.get(batch.id)?._count._all ?? 0,
      last_exported_at: exportsByBatch.get(batch.id)?._max.created_at ?? null,
    }));
  }
}
