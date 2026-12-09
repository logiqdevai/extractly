import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import {
  ColumnType,
  DateFormat,
  DocumentStatus,
  type Prisma,
} from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { parseBatchColumns, toJson } from '@/shared/utils/batch-columns.utils';
import {
  buildPagination,
  type Paginated,
  paginationArgs,
} from '@/shared/utils/pagination.utils';
import { BatchesService } from '@/modules/batches/services/batches.service';
import { BatchEventsService } from '@/modules/batches/services/batch-events.service';
import { BatchEventTypes } from '@/modules/batches/interfaces/batches.interface';
import type { ExportsQueryType } from './dto/exports-query.schema';
import {
  buildSnapshotRows,
  buildWorkbook,
  exportFileName,
  type ExportSnapshot,
  type SnapshotCell,
  type SnapshotColumn,
} from './utils/excel-export.utils';

export interface ExportView {
  id: string;
  batch_id: string;
  batch_name: string;
  file_name: string;
  record_count: number;
  created_at: Date;
}

const COLUMN_TYPES = new Set<string>(Object.values(ColumnType));

@Injectable()
export class ExportsService {
  private readonly logger = new Logger(ExportsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly batches: BatchesService,
    private readonly events: BatchEventsService,
  ) {}

  /**
   * Validates and snapshots every record (row) of the approved documents, in upload order and row order.
   * No file is stored; it is generated on download.
   */
  async create(userId: string, batchId: string): Promise<ExportView> {
    const batch = await this.batches.getOwned(userId, batchId);
    const columns = parseBatchColumns(batch.columns);

    const documents = await this.prisma.document.findMany({
      where: {
        batch_id: batchId,
        approved_at: { not: null },
        status: { in: [DocumentStatus.COMPLETED, DocumentStatus.NEEDS_REVIEW] },
      },
      orderBy: [{ created_at: 'asc' }, { id: 'asc' }],
      select: {
        id: true,
        error_count: true,
        records: {
          orderBy: { position: 'asc' },
          select: { fields: { select: { column_key: true, value: true } } },
        },
      },
    });

    const records = documents.flatMap((document) => document.records);
    if (records.length === 0) {
      throw new BadRequestException(
        'Approve at least one document with data before exporting.',
      );
    }
    const withErrors = documents.filter(
      (document) => document.error_count > 0,
    ).length;
    if (withErrors > 0) {
      throw new BadRequestException(
        `${withErrors} approved document(s) have validation errors. Fix them before exporting.`,
      );
    }

    const snapshotColumns: SnapshotColumn[] = columns.map((column) => ({
      name: column.name,
      type: column.type,
    }));
    const rows = buildSnapshotRows(
      columns,
      records.map((record) => ({
        values: Object.fromEntries(
          record.fields.map((field) => [field.column_key, field.value]),
        ),
      })),
      batch.date_format,
    );
    const createdAt = new Date();

    const created = await this.prisma.export.create({
      data: {
        batch_id: batchId,
        user_id: userId,
        file_name: exportFileName(batch.name, createdAt),
        record_count: rows.length,
        columns: toJson(snapshotColumns),
        rows: toJson(rows),
        date_format: batch.date_format,
        created_at: createdAt,
      },
    });

    this.logger.log({
      event: 'export.created',
      export_id: created.id,
      batch_id: batchId,
      records: rows.length,
    });
    this.events.emit(userId, batchId, BatchEventTypes.EXPORT_READY, {
      export_id: created.id,
      record_count: rows.length,
    });

    return this.toView({ ...created, batch: { name: batch.name } });
  }

  async findForBatch(
    userId: string,
    batchId: string,
    query: ExportsQueryType,
  ): Promise<Paginated<ExportView>> {
    await this.batches.getOwned(userId, batchId);
    return this.list({ user_id: userId, batch_id: batchId }, query);
  }

  async findAll(
    userId: string,
    query: ExportsQueryType,
  ): Promise<Paginated<ExportView>> {
    return this.list({ user_id: userId }, query);
  }

  /** Re-generates the Excel file from the stored snapshot. */
  async download(
    userId: string,
    id: string,
  ): Promise<{ file_name: string; buffer: Buffer }> {
    const record = await this.prisma.export.findFirst({
      where: { id, user_id: userId },
    });
    if (!record) throw new NotFoundException('Export not found');

    const snapshot: ExportSnapshot = {
      columns: this.readColumns(record.columns),
      rows: Array.isArray(record.rows) ? (record.rows as SnapshotCell[][]) : [],
      date_format: record.date_format ?? DateFormat.DD_MM_YYYY,
    };
    return { file_name: record.file_name, buffer: buildWorkbook(snapshot) };
  }

  private async list(
    where: Prisma.ExportWhereInput,
    query: ExportsQueryType,
  ): Promise<Paginated<ExportView>> {
    const [records, total] = await Promise.all([
      this.prisma.export.findMany({
        where,
        orderBy: { created_at: 'desc' },
        select: {
          id: true,
          batch_id: true,
          file_name: true,
          record_count: true,
          created_at: true,
          batch: { select: { name: true } },
        },
        ...paginationArgs(query.page, query.limit),
      }),
      this.prisma.export.count({ where }),
    ]);
    return {
      data: records.map((record) => this.toView(record)),
      pagination: buildPagination(total, query.page, query.limit),
    };
  }

  private readColumns(json: Prisma.JsonValue): SnapshotColumn[] {
    if (!Array.isArray(json)) return [];
    return json.map((item) => {
      const column = (item ?? {}) as Record<string, unknown>;
      return {
        name: String(column.name ?? ''),
        type: (COLUMN_TYPES.has(String(column.type))
          ? column.type
          : ColumnType.TEXT) as ColumnType,
      };
    });
  }

  private toView(record: {
    id: string;
    batch_id: string;
    file_name: string;
    record_count: number;
    created_at: Date;
    batch: { name: string };
  }): ExportView {
    return {
      id: record.id,
      batch_id: record.batch_id,
      batch_name: record.batch.name,
      file_name: record.file_name,
      record_count: record.record_count,
      created_at: record.created_at,
    };
  }
}
