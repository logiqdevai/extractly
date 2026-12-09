import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { randomUUID } from 'crypto';
import {
  type DateFormat,
  DocumentStatus,
  FieldChangeSource,
  PageTextSource,
  Prisma,
} from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import {
  FileBufferStore,
  MemoryLimitError,
} from '@/core/file-buffers/file-buffer.store';
import { typedConfig } from '@/shared/config/app-config';
import {
  parseBatchColumns,
  parseIssues,
} from '@/shared/utils/batch-columns.utils';
import {
  buildPagination,
  type Paginated,
  paginationArgs,
} from '@/shared/utils/pagination.utils';
import {
  DOCUMENT_FILE_TYPES,
  detectFileType,
  sanitizeFileName,
  SPREADSHEET_FILE_TYPES,
  sha256,
  type DetectedFile,
} from '@/shared/utils/files/file-type.utils';
import {
  MAX_ROWS_PER_FILE,
  splitSpreadsheet,
  SpreadsheetTooLargeError,
  type SpreadsheetSplit,
} from './utils/spreadsheet-rows.utils';
import { normalizeValue } from '@/shared/utils/values/value-parsing.utils';
import { BatchesService } from '@/modules/batches/services/batches.service';
import { BatchEventsService } from '@/modules/batches/services/batch-events.service';
import {
  BatchEventTypes,
  DOCUMENTS_QUEUED_EVENT,
} from '@/modules/batches/interfaces/batches.interface';
import { ValidationService } from '@/modules/validation/validation.service';
import {
  DocumentFilters,
  type DocumentsQueryType,
  type HistoryQueryType,
  RecordFilters,
  type RecordsQueryType,
} from './dto/documents-query.schema';
import { UpdateFieldDto } from './dto/update-field.dto';
import {
  ApproveDocumentsDto,
  ApproveScopes,
} from './dto/approve-documents.dto';
import {
  type DocumentDetail,
  type DocumentRow,
  type FieldChangeView,
  type RecordView,
  type UploadLimits,
  type UploadResult,
  type UploadResultItem,
  UploadOutcomes,
} from './interfaces/documents.interface';

const EXTRACTED: DocumentStatus[] = [
  DocumentStatus.COMPLETED,
  DocumentStatus.NEEDS_REVIEW,
];
const UNSUPPORTED_FILE =
  'Unsupported file. Upload PDF, JPG, PNG, WEBP, XLS, XLSX or CSV files.';
export const FILE_REQUIRED_CODE = 'FILE_REQUIRED';

const rowSelect = {
  id: true,
  batch_id: true,
  file_name: true,
  file_type: true,
  size_bytes: true,
  page_count: true,
  content_hash: true,
  status: true,
  attempts: true,
  last_error: true,
  needs_file: true,
  text_extracted_at: true,
  approved_at: true,
  processed_at: true,
  created_at: true,
  record_count: true,
  issues: true,
  error_count: true,
  warning_count: true,
  missing_count: true,
  low_confidence_count: true,
  is_duplicate: true,
} satisfies Prisma.DocumentSelect;

type RowRecord = Prisma.DocumentGetPayload<{ select: typeof rowSelect }>;

const recordSelect = {
  id: true,
  document_id: true,
  position: true,
  label: true,
  page_number: true,
  issues: true,
  error_count: true,
  warning_count: true,
  missing_count: true,
  low_confidence_count: true,
  is_duplicate: true,
  fields: {
    select: {
      column_key: true,
      value: true,
      ai_value: true,
      confidence: true,
      page_number: true,
      source_label: true,
      mapping_uncertain: true,
      is_edited: true,
    },
  },
} satisfies Prisma.DocumentRecordSelect;

type RecordRow = Prisma.DocumentRecordGetPayload<{
  select: typeof recordSelect;
}>;

interface PreparedFile {
  index: number;
  file_name: string;
  buffer: Buffer;
  detected: DetectedFile | null;
  hash: string;
}

@Injectable()
export class DocumentsService {
  private readonly logger = new Logger(DocumentsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly batches: BatchesService,
    private readonly events: BatchEventsService,
    private readonly validation: ValidationService,
    private readonly fileBuffers: FileBufferStore,
    private readonly emitter: EventEmitter2,
    private readonly config: ConfigService,
  ) {}

  uploadLimits(): UploadLimits {
    const typed = typedConfig(this.config);
    return {
      max_file_size_mb: typed.get('UPLOAD_MAX_FILE_SIZE_MB', { infer: true }),
      max_files_per_request: typed.get('UPLOAD_MAX_FILES_PER_REQUEST', {
        infer: true,
      }),
      max_request_size_mb: typed.get('UPLOAD_MAX_REQUEST_SIZE_MB', {
        infer: true,
      }),
      accepted_types: DOCUMENT_FILE_TYPES,
    };
  }

  /**
   * Registers uploaded files as documents (status Uploaded) and returns immediately; the worker does
   * OCR and AI later. Bytes are kept in memory only until their text is read. A file whose content hash
   * matches a document that is waiting for its file is re-attached to that document instead.
   */
  async upload(
    userId: string,
    batchId: string,
    files: Express.Multer.File[],
  ): Promise<UploadResult> {
    const batch = await this.batches.getOwned(userId, batchId);
    if (files.length === 0)
      throw new BadRequestException('Choose at least one file to upload.');

    const prepared: PreparedFile[] = files.map((file, index) => {
      const fileName = sanitizeFileName(file.originalname);
      return {
        index,
        file_name: fileName,
        buffer: file.buffer,
        detected: detectFileType(file.buffer, fileName),
        hash: sha256(file.buffer),
      };
    });
    const accepted = prepared.filter((file) => file.detected);
    const acceptedBytes = accepted.reduce(
      (sum, file) => sum + file.buffer.length,
      0,
    );

    try {
      this.fileBuffers.assertCapacity(batch.id, acceptedBytes);
    } catch (error) {
      if (error instanceof MemoryLimitError)
        throw new ServiceUnavailableException(error.message);
      throw error;
    }

    const existing = await this.prisma.document.findMany({
      where: {
        batch_id: batch.id,
        content_hash: { in: accepted.map((file) => file.hash) },
      },
      select: {
        id: true,
        content_hash: true,
        status: true,
        needs_file: true,
        text_extracted_at: true,
      },
      orderBy: { created_at: 'asc' },
    });
    const reattached = new Set<string>();
    const seenHashes = new Map<string, string>(
      existing.map((document) => [document.content_hash, document.id]),
    );
    const results: UploadResultItem[] = [];
    let mappedSpreadsheets = 0;

    for (const file of prepared) {
      if (!file.detected) {
        results.push({
          file_name: file.file_name,
          outcome: UploadOutcomes.REJECTED,
          document_id: null,
          duplicate_of: null,
          error: UNSUPPORTED_FILE,
          row_count: 0,
        });
        continue;
      }

      // A spreadsheet whose headers match the template is mapped directly (no AI): one document with a
      // record per data row. Anything else falls through to the path below, where the AI reads it.
      if (SPREADSHEET_FILE_TYPES.includes(file.detected.file_type)) {
        const split = this.trySplitSpreadsheet(batch, file, results);
        if (split === 'rejected') continue;
        if (split) {
          try {
            const documentId = await this.createSpreadsheetDocument(
              userId,
              batch.id,
              file,
              file.detected,
              split,
            );
            results.push({
              file_name: file.file_name,
              outcome: UploadOutcomes.CREATED,
              document_id: documentId,
              duplicate_of: seenHashes.get(file.hash) ?? null,
              error: null,
              row_count: split.rows.length,
            });
            if (!seenHashes.has(file.hash))
              seenHashes.set(file.hash, documentId);
            mappedSpreadsheets += 1;
          } catch {
            results.push({
              file_name: file.file_name,
              outcome: UploadOutcomes.REJECTED,
              document_id: null,
              duplicate_of: null,
              error: 'This file could not be saved. Please try again.',
              row_count: 0,
            });
          }
          continue;
        }
      }

      const waiting = existing.find(
        (document) =>
          document.content_hash === file.hash &&
          document.needs_file &&
          !document.text_extracted_at &&
          document.status === DocumentStatus.FAILED &&
          !reattached.has(document.id),
      );

      try {
        if (waiting) {
          this.fileBuffers.put(waiting.id, batch.id, file.buffer);
          await this.prisma.document.updateMany({
            where: { id: waiting.id, status: DocumentStatus.FAILED },
            data: this.requeueData(),
          });
          reattached.add(waiting.id);
          results.push({
            file_name: file.file_name,
            outcome: UploadOutcomes.REATTACHED,
            document_id: waiting.id,
            duplicate_of: null,
            error: null,
            row_count: 0,
          });
          continue;
        }

        // Hold the bytes before the row exists, so the worker can never see the document without its file.
        const documentId = randomUUID();
        this.fileBuffers.put(documentId, batch.id, file.buffer);
        try {
          await this.prisma.document.create({
            data: {
              id: documentId,
              batch_id: batch.id,
              user_id: userId,
              file_name: file.file_name,
              file_type: file.detected.file_type,
              mime_type: file.detected.mime_type,
              size_bytes: file.buffer.length,
              content_hash: file.hash,
            },
          });
        } catch (error) {
          this.fileBuffers.release(documentId);
          throw error;
        }
        results.push({
          file_name: file.file_name,
          outcome: UploadOutcomes.CREATED,
          document_id: documentId,
          duplicate_of: seenHashes.get(file.hash) ?? null,
          error: null,
          row_count: 0,
        });
        if (!seenHashes.has(file.hash)) seenHashes.set(file.hash, documentId);
      } catch (error) {
        const message =
          error instanceof MemoryLimitError
            ? error.message
            : 'This file could not be saved. Please try again.';
        results.push({
          file_name: file.file_name,
          outcome: UploadOutcomes.REJECTED,
          document_id: null,
          duplicate_of: null,
          error: message,
          row_count: 0,
        });
      }
    }

    const created = results.filter(
      (result) => result.outcome === UploadOutcomes.CREATED,
    ).length;
    const reattachedCount = results.filter(
      (result) => result.outcome === UploadOutcomes.REATTACHED,
    ).length;

    const rejectedCount = results.filter(
      (result) => result.outcome === UploadOutcomes.REJECTED,
    ).length;

    if (created + reattachedCount > 0) {
      await this.prisma.batch.update({
        where: { id: batch.id },
        data: { processing_completed_at: null },
      });
      this.emitter.emit(DOCUMENTS_QUEUED_EVENT);
      this.events.emit(userId, batch.id, BatchEventTypes.DOCUMENTS_CHANGED, {
        reason: 'uploaded',
        added: created,
      });
      await this.events.emitProgress(userId, batch.id);
      // Mapped spreadsheets arrive with their values: check them (and duplicates) right away.
      if (
        mappedSpreadsheets > 0 ||
        results.some((result) => result.duplicate_of)
      ) {
        this.revalidateInBackground(userId, batch.id);
      }
    }

    this.logger.log({
      event: 'documents.uploaded',
      batch_id: batch.id,
      created,
      reattached: reattachedCount,
      rejected: rejectedCount,
      bytes: acceptedBytes,
    });

    return {
      results,
      created,
      reattached: reattachedCount,
      rejected: rejectedCount,
    };
  }

  /** Returns the split, 'rejected' (a rejection result was recorded), or null to use the one-document path. */
  private trySplitSpreadsheet(
    batch: { columns: Prisma.JsonValue; date_format: DateFormat },
    file: PreparedFile,
    results: UploadResultItem[],
  ): SpreadsheetSplit | 'rejected' | null {
    try {
      return splitSpreadsheet(
        file.buffer,
        file.detected!.file_type,
        parseBatchColumns(batch.columns),
        batch.date_format,
      );
    } catch (error) {
      if (error instanceof SpreadsheetTooLargeError) {
        results.push({
          file_name: file.file_name,
          outcome: UploadOutcomes.REJECTED,
          document_id: null,
          duplicate_of: null,
          error: `This spreadsheet has more than ${MAX_ROWS_PER_FILE} rows. Split it into smaller files.`,
          row_count: 0,
        });
        return 'rejected';
      }
      return null; // unreadable: the one-document path reports it properly
    }
  }

  /** Saves a spreadsheet as one document with a record per data row, already filled (no AI, no file kept). */
  private async createSpreadsheetDocument(
    userId: string,
    batchId: string,
    file: PreparedFile,
    detected: DetectedFile,
    split: SpreadsheetSplit,
  ): Promise<string> {
    const now = new Date();
    const documentId = randomUUID();
    const records = split.rows.map((row, index) => ({
      id: randomUUID(),
      row,
      position: index + 1,
      label:
        split.sheet_count > 1
          ? `${row.sheet_name} · row ${row.row_number}`
          : `Row ${row.row_number}`,
    }));

    await this.prisma.$transaction(
      async (tx) => {
        await tx.document.create({
          data: {
            id: documentId,
            batch_id: batchId,
            user_id: userId,
            file_name: file.file_name,
            file_type: detected.file_type,
            mime_type: detected.mime_type,
            size_bytes: file.buffer.length,
            page_count: split.pages.length,
            content_hash: file.hash,
            status: DocumentStatus.NEEDS_REVIEW,
            text_extracted_at: now,
            processed_at: now,
            needs_file: false,
            record_count: records.length,
          },
        });
        await tx.documentPage.createMany({
          data: split.pages.map((page) => ({
            document_id: documentId,
            page_number: page.page_number,
            text: page.text,
            source: PageTextSource.SPREADSHEET,
          })),
        });
        for (const part of chunks(records, 1000)) {
          await tx.documentRecord.createMany({
            data: part.map((record) => ({
              id: record.id,
              document_id: documentId,
              batch_id: batchId,
              position: record.position,
              label: record.label,
              page_number: record.row.page_number,
            })),
          });
        }
        for (const part of chunks(records, 300)) {
          await tx.extractedField.createMany({
            data: part.flatMap((record) =>
              record.row.fields.map((field) => ({
                record_id: record.id,
                column_key: field.column_key,
                ai_value: field.ai_value,
                value: field.value,
                confidence: field.confidence,
                page_number:
                  field.ai_value === null ? null : record.row.page_number,
                source_label: field.source_label,
                mapping_uncertain: false,
                is_edited: false,
              })),
            ),
          });
        }
      },
      { timeout: 120_000, maxWait: 10_000 },
    );
    return documentId;
  }

  async findAll(
    userId: string,
    batchId: string,
    query: DocumentsQueryType,
  ): Promise<Paginated<DocumentRow>> {
    await this.batches.getOwned(userId, batchId);
    const where: Prisma.DocumentWhereInput = {
      batch_id: batchId,
      user_id: userId,
      ...this.filterWhere(query.filter),
      ...(query.search && {
        file_name: { contains: query.search, mode: 'insensitive' },
      }),
    };
    const [documents, total] = await Promise.all([
      this.prisma.document.findMany({
        where,
        select: rowSelect,
        orderBy: [{ created_at: 'asc' }, { id: 'asc' }],
        ...paginationArgs(query.page, query.limit),
      }),
      this.prisma.document.count({ where }),
    ]);
    return {
      data: documents.map((document) => this.toRow(document)),
      pagination: buildPagination(total, query.page, query.limit),
    };
  }

  async findOne(userId: string, id: string): Promise<DocumentDetail> {
    const document = await this.prisma.document.findFirst({
      where: { id, user_id: userId },
      select: {
        ...rowSelect,
        pages: {
          select: { page_number: true, text: true, source: true },
          orderBy: { page_number: 'asc' },
        },
        _count: { select: { extraction_runs: true } },
      },
    });
    if (!document) throw new NotFoundException('Document not found');
    const { pages, _count: counts, ...row } = document;
    return {
      ...this.toRow(row),
      pages,
      extraction_runs: counts.extraction_runs,
    };
  }

  /** The rows (records) of one document, in file order, with their values and issues. */
  async findRecords(
    userId: string,
    id: string,
    query: RecordsQueryType,
  ): Promise<Paginated<RecordView>> {
    await this.getOwned(userId, id);
    const where: Prisma.DocumentRecordWhereInput = {
      document_id: id,
      ...(query.filter === RecordFilters.ISSUES && {
        OR: [{ error_count: { gt: 0 } }, { warning_count: { gt: 0 } }],
      }),
      ...(query.filter === RecordFilters.ERRORS && {
        error_count: { gt: 0 },
      }),
    };
    const [records, total] = await Promise.all([
      this.prisma.documentRecord.findMany({
        where,
        select: recordSelect,
        orderBy: { position: 'asc' },
        ...paginationArgs(query.page, query.limit),
      }),
      this.prisma.documentRecord.count({ where }),
    ]);
    return {
      data: records.map((record) => this.toRecord(record)),
      pagination: buildPagination(total, query.page, query.limit),
    };
  }

  async history(
    userId: string,
    id: string,
    query: HistoryQueryType,
  ): Promise<Paginated<FieldChangeView>> {
    await this.getOwned(userId, id);
    const where = { document_id: id };
    const [changes, total] = await Promise.all([
      this.prisma.fieldChange.findMany({
        where,
        orderBy: { created_at: 'desc' },
        ...paginationArgs(query.page, query.limit),
      }),
      this.prisma.fieldChange.count({ where }),
    ]);
    return {
      data: changes.map((change) => ({
        id: change.id,
        record_id: change.record_id,
        record_position: change.record_position,
        column_key: change.column_key,
        column_name: change.column_name,
        old_value: change.old_value,
        new_value: change.new_value,
        source: change.source,
        changed_by:
          change.source === FieldChangeSource.USER_EDIT ? 'user' : 'ai',
        created_at: change.created_at,
      })),
      pagination: buildPagination(total, query.page, query.limit),
    };
  }

  /** Saves a user correction on one record; the export uses it instead of the AI value. The change is audited. */
  async updateField(
    userId: string,
    id: string,
    recordId: string,
    columnKey: string,
    dto: UpdateFieldDto,
  ): Promise<RecordView> {
    const document = await this.getOwned(userId, id);
    if (!EXTRACTED.includes(document.status)) {
      throw new ConflictException(
        'This document has no extracted data to edit yet.',
      );
    }
    const record = await this.getRecord(id, recordId);
    const batch = await this.prisma.batch.findUniqueOrThrow({
      where: { id: document.batch_id },
      select: { columns: true, date_format: true },
    });
    const column = parseBatchColumns(batch.columns).find(
      (candidate) => candidate.key === columnKey,
    );
    if (!column) throw new NotFoundException('Column not found in this batch');

    const normalized = normalizeValue(
      column.type,
      dto.value ?? null,
      batch.date_format,
    );
    const key = { record_id: recordId, column_key: columnKey };
    const existing = await this.prisma.extractedField.findUnique({
      where: { record_id_column_key: key },
    });

    if (existing?.value === normalized.value && existing.is_edited) {
      return this.recordView(recordId);
    }

    await this.prisma.$transaction([
      this.prisma.extractedField.upsert({
        where: { record_id_column_key: key },
        create: { ...key, value: normalized.value, is_edited: true },
        update: { value: normalized.value, is_edited: true },
      }),
      ...(existing?.value !== normalized.value
        ? [
            this.prisma.fieldChange.create({
              data: {
                document_id: id,
                record_id: recordId,
                record_position: record.position,
                batch_id: document.batch_id,
                user_id: userId,
                column_key: columnKey,
                column_name: column.name,
                old_value: existing?.value ?? null,
                new_value: normalized.value,
                source: FieldChangeSource.USER_EDIT,
              },
            }),
          ]
        : []),
    ]);

    await this.afterDataChange(userId, document.batch_id, id);
    return this.recordView(recordId);
  }

  /** Removes one row from a document (e.g. a heading the AI took for a record). Earlier exports are kept. */
  async removeRecord(
    userId: string,
    id: string,
    recordId: string,
  ): Promise<{ id: string }> {
    const document = await this.getOwned(userId, id);
    if (!EXTRACTED.includes(document.status)) {
      throw new ConflictException(
        'This document is being processed. Try again when it finishes.',
      );
    }
    await this.getRecord(id, recordId);
    await this.prisma.$transaction([
      this.prisma.documentRecord.delete({ where: { id: recordId } }),
      this.prisma.document.update({
        where: { id },
        data: { record_count: { decrement: 1 } },
      }),
    ]);
    await this.afterDataChange(userId, document.batch_id, id);
    return { id: recordId };
  }

  async approve(userId: string, id: string): Promise<DocumentDetail> {
    const document = await this.getOwned(userId, id);
    if (!EXTRACTED.includes(document.status)) {
      throw new ConflictException('Only processed documents can be approved.');
    }
    if (document.error_count > 0) {
      throw new BadRequestException(
        `Fix ${document.error_count === 1 ? 'the error' : `the ${document.error_count} errors`} before approving this document.`,
      );
    }
    await this.prisma.document.update({
      where: { id },
      data: { approved_at: new Date() },
    });
    await this.events.emitProgress(userId, document.batch_id);
    return this.findOne(userId, id);
  }

  async unapprove(userId: string, id: string): Promise<DocumentDetail> {
    const document = await this.getOwned(userId, id);
    await this.prisma.document.update({
      where: { id },
      data: { approved_at: null },
    });
    await this.events.emitProgress(userId, document.batch_id);
    return this.findOne(userId, id);
  }

  async approveMany(
    userId: string,
    batchId: string,
    dto: ApproveDocumentsDto,
  ): Promise<{ approved: number }> {
    await this.batches.getOwned(userId, batchId);
    if (dto.scope === ApproveScopes.SELECTED && !dto.document_ids?.length) {
      throw new BadRequestException('Select the documents to approve.');
    }
    const result = await this.prisma.document.updateMany({
      where: {
        batch_id: batchId,
        user_id: userId,
        approved_at: null,
        error_count: 0,
        status:
          dto.scope === ApproveScopes.READY
            ? DocumentStatus.COMPLETED
            : { in: EXTRACTED },
        ...(dto.scope === ApproveScopes.SELECTED && {
          id: { in: dto.document_ids },
        }),
      },
      data: { approved_at: new Date() },
    });
    this.events.emit(userId, batchId, BatchEventTypes.DOCUMENTS_CHANGED, {
      reason: 'approved',
    });
    await this.events.emitProgress(userId, batchId);
    return { approved: result.count };
  }

  /** Retries a failed document from its saved text, or from its file if it is still in memory. */
  async retry(userId: string, id: string): Promise<DocumentDetail> {
    const document = await this.getOwned(userId, id);
    if (document.status !== DocumentStatus.FAILED) {
      throw new BadRequestException('Only failed documents can be retried.');
    }
    if (!document.text_extracted_at && !this.fileBuffers.has(id)) {
      throw new ConflictException({
        message: 'Please upload this file again',
        code: FILE_REQUIRED_CODE,
      });
    }
    await this.requeue(userId, document.batch_id, id, DocumentStatus.FAILED);
    return this.findOne(userId, id);
  }

  /** Runs AI extraction again from the stored page text (no file needed). */
  async reextract(userId: string, id: string): Promise<DocumentDetail> {
    const document = await this.getOwned(userId, id);
    if (!document.text_extracted_at) {
      throw new ConflictException({
        message: 'Please upload this file again',
        code: FILE_REQUIRED_CODE,
      });
    }
    if (
      document.status === DocumentStatus.PROCESSING ||
      document.status === DocumentStatus.UPLOADED
    ) {
      throw new ConflictException('This document is already being processed.');
    }
    await this.requeue(userId, document.batch_id, id, document.status);
    return this.findOne(userId, id);
  }

  /**
   * "Run OCR again": the user uploads the original file again (files are not stored). The content hash
   * must match, so the upload can only replace the right document.
   */
  async reupload(
    userId: string,
    id: string,
    file: Express.Multer.File,
  ): Promise<DocumentDetail> {
    const document = await this.getOwned(userId, id);
    if (document.status === DocumentStatus.PROCESSING) {
      throw new ConflictException(
        'This document is being processed. Try again when it finishes.',
      );
    }
    const detected = detectFileType(
      file.buffer,
      sanitizeFileName(file.originalname),
    );
    if (!detected) throw new BadRequestException(UNSUPPORTED_FILE);
    if (sha256(file.buffer) !== document.content_hash) {
      throw new BadRequestException(
        `This is not the same file as "${document.file_name}". Upload the original file.`,
      );
    }

    try {
      this.fileBuffers.put(id, document.batch_id, file.buffer);
    } catch (error) {
      if (error instanceof MemoryLimitError)
        throw new ServiceUnavailableException(error.message);
      throw error;
    }

    await this.prisma.document.update({
      where: { id },
      data: { ...this.requeueData(), text_extracted_at: null },
    });
    await this.prisma.batch.update({
      where: { id: document.batch_id },
      data: { processing_completed_at: null },
    });
    this.emitter.emit(DOCUMENTS_QUEUED_EVENT);
    this.events.emitDocumentStatus(
      userId,
      document.batch_id,
      id,
      DocumentStatus.UPLOADED,
    );
    await this.events.emitProgress(userId, document.batch_id);
    return this.findOne(userId, id);
  }

  async remove(userId: string, id: string): Promise<{ id: string }> {
    const document = await this.getOwned(userId, id);
    if (document.status === DocumentStatus.PROCESSING) {
      throw new ConflictException(
        'This document is being processed. Try again when it finishes.',
      );
    }
    this.fileBuffers.release(id);
    await this.prisma.document.delete({ where: { id } });
    await this.validation.revalidateBatch(document.batch_id);
    this.events.emit(
      userId,
      document.batch_id,
      BatchEventTypes.DOCUMENTS_CHANGED,
      { reason: 'deleted' },
    );
    await this.events.emitProgress(userId, document.batch_id);
    return { id };
  }

  private async getOwned(userId: string, id: string) {
    const document = await this.prisma.document.findFirst({
      where: { id, user_id: userId },
      select: {
        id: true,
        batch_id: true,
        file_name: true,
        status: true,
        error_count: true,
        content_hash: true,
        text_extracted_at: true,
      },
    });
    if (!document) throw new NotFoundException('Document not found');
    return document;
  }

  private async getRecord(documentId: string, recordId: string) {
    const record = await this.prisma.documentRecord.findFirst({
      where: { id: recordId, document_id: documentId },
      select: { id: true, position: true },
    });
    if (!record) throw new NotFoundException('Row not found');
    return record;
  }

  private async recordView(recordId: string): Promise<RecordView> {
    const record = await this.prisma.documentRecord.findUniqueOrThrow({
      where: { id: recordId },
      select: recordSelect,
    });
    return this.toRecord(record);
  }

  private requeueData(): Prisma.DocumentUpdateManyMutationInput {
    return {
      status: DocumentStatus.UPLOADED,
      attempts: 0,
      last_error: null,
      next_attempt_at: null,
      needs_file: false,
      approved_at: null,
    };
  }

  private async requeue(
    userId: string,
    batchId: string,
    id: string,
    fromStatus: DocumentStatus,
  ): Promise<void> {
    const updated = await this.prisma.document.updateMany({
      where: { id, status: fromStatus },
      data: this.requeueData(),
    });
    if (updated.count === 0)
      throw new ConflictException(
        'This document changed meanwhile. Refresh and try again.',
      );
    await this.prisma.batch.update({
      where: { id: batchId },
      data: { processing_completed_at: null },
    });
    this.emitter.emit(DOCUMENTS_QUEUED_EVENT);
    this.events.emitDocumentStatus(
      userId,
      batchId,
      id,
      DocumentStatus.UPLOADED,
    );
    await this.events.emitProgress(userId, batchId);
  }

  private async afterDataChange(
    userId: string,
    batchId: string,
    documentId: string,
  ): Promise<void> {
    const changed = await this.validation.revalidateBatch(batchId);
    for (const item of changed) {
      this.events.emitDocumentStatus(userId, batchId, item.id, item.status);
    }
    this.events.emit(userId, batchId, BatchEventTypes.DOCUMENTS_CHANGED, {
      reason: 'edited',
      document_id: documentId,
    });
    await this.events.emitProgress(userId, batchId);
  }

  private revalidateInBackground(userId: string, batchId: string): void {
    setImmediate(() => {
      this.validation
        .revalidateBatch(batchId)
        .then(() =>
          this.events.emit(userId, batchId, BatchEventTypes.DOCUMENTS_CHANGED, {
            reason: 'validated',
          }),
        )
        .catch((error: unknown) =>
          this.logger.error({
            event: 'validation.failed',
            batch_id: batchId,
            error_type: error instanceof Error ? error.name : typeof error,
          }),
        );
    });
  }

  private filterWhere(
    filter: DocumentsQueryType['filter'],
  ): Prisma.DocumentWhereInput {
    switch (filter) {
      case DocumentFilters.NEEDS_REVIEW:
        return { status: DocumentStatus.NEEDS_REVIEW, approved_at: null };
      case DocumentFilters.MISSING:
        return { missing_count: { gt: 0 } };
      case DocumentFilters.LOW_CONFIDENCE:
        return { low_confidence_count: { gt: 0 } };
      case DocumentFilters.ERRORS:
        return { error_count: { gt: 0 } };
      case DocumentFilters.DUPLICATES:
        return { is_duplicate: true };
      case DocumentFilters.FAILED:
        return { status: DocumentStatus.FAILED };
      case DocumentFilters.PROCESSING:
        return {
          status: { in: [DocumentStatus.UPLOADED, DocumentStatus.PROCESSING] },
        };
      case DocumentFilters.READY:
        return { status: DocumentStatus.COMPLETED, approved_at: null };
      case DocumentFilters.APPROVED:
        return { approved_at: { not: null } };
      case DocumentFilters.NOT_APPROVED:
        return { approved_at: null, status: { in: EXTRACTED } };
      default:
        return {};
    }
  }

  private toRow(document: RowRecord): DocumentRow {
    const { text_extracted_at: textExtractedAt, issues, ...rest } = document;
    return {
      ...rest,
      has_text: !!textExtractedAt,
      issues: parseIssues(issues),
    };
  }

  private toRecord(record: RecordRow): RecordView {
    return { ...record, issues: parseIssues(record.issues) };
  }
}

function chunks<T>(items: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
    items.slice(i * size, i * size + size),
  );
}
