import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { DocumentStatus } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { FileBufferStore } from '@/core/file-buffers/file-buffer.store';
import { typedConfig } from '@/shared/config/app-config';
import { parseBatchColumns } from '@/shared/utils/batch-columns.utils';
import { AiRequestError } from '@/integrations/openai/openai.errors';
import { ValidationService } from '@/modules/validation/validation.service';
import { BatchEventsService } from '@/modules/batches/services/batch-events.service';
import {
  BatchEventTypes,
  DOCUMENTS_QUEUED_EVENT,
} from '@/modules/batches/interfaces/batches.interface';
import { NEEDS_FILE_MESSAGE, ProcessingError } from '../processing.errors';
import { TextExtractionService } from './text-extraction.service';
import { AiExtractionService } from './ai-extraction.service';
import type { PageText } from '../utils/extraction-schema.utils';

const GENERIC_FAILURE = 'Something went wrong while processing this document.';

interface ClaimedDocument {
  id: string;
  batch_id: string;
  user_id: string;
  file_name: string;
  file_type: string;
  mime_type: string;
  size_bytes: number;
  content_hash: string;
  attempts: number;
  text_extracted_at: Date | null;
}

/** Processes one claimed document: read text (OCR) → AI extraction → validation → status + events. */
@Injectable()
export class DocumentProcessorService {
  private readonly logger = new Logger(DocumentProcessorService.name);
  private readonly maxAttempts: number;
  private readonly retryDelayMs: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly fileBuffers: FileBufferStore,
    private readonly textExtraction: TextExtractionService,
    private readonly aiExtraction: AiExtractionService,
    private readonly validation: ValidationService,
    private readonly events: BatchEventsService,
    private readonly emitter: EventEmitter2,
    config: ConfigService,
  ) {
    const typed = typedConfig(config);
    this.maxAttempts = typed.get('PROCESSING_MAX_ATTEMPTS', { infer: true });
    this.retryDelayMs = typed.get('PROCESSING_RETRY_DELAY_MS', { infer: true });
  }

  async process(documentId: string): Promise<void> {
    const document = await this.prisma.document.findUnique({
      where: { id: documentId },
      select: {
        id: true,
        batch_id: true,
        user_id: true,
        file_name: true,
        file_type: true,
        mime_type: true,
        size_bytes: true,
        content_hash: true,
        attempts: true,
        status: true,
        text_extracted_at: true,
        batch: {
          select: { columns: true, date_format: true, template_name: true },
        },
      },
    });
    if (!document || document.status !== DocumentStatus.PROCESSING) return;

    const startedAt = Date.now();
    this.logger.log({
      event: 'document.processing_started',
      document_id: document.id,
      batch_id: document.batch_id,
      attempt: document.attempts,
    });
    this.events.emitDocumentStatus(
      document.user_id,
      document.batch_id,
      document.id,
      DocumentStatus.PROCESSING,
    );
    await this.events.emitProgress(document.user_id, document.batch_id);

    try {
      let pages: PageText[];

      if (!document.text_extracted_at) {
        const buffer = this.fileBuffers.get(document.id);
        if (!buffer) {
          await this.fail(
            document,
            new ProcessingError(NEEDS_FILE_MESSAGE, false),
            true,
          );
          return;
        }
        const extracted = await this.textExtraction.extract(document, buffer);
        await this.prisma.$transaction([
          this.prisma.documentPage.deleteMany({
            where: { document_id: document.id },
          }),
          this.prisma.documentPage.createMany({
            data: extracted.map((page) => ({
              document_id: document.id,
              ...page,
            })),
          }),
          this.prisma.document.update({
            where: { id: document.id },
            data: {
              page_count: extracted.length,
              text_extracted_at: new Date(),
              needs_file: false,
            },
          }),
        ]);
        // The text is saved: the file is no longer needed and is dropped from memory.
        this.fileBuffers.release(document.id);
        pages = extracted;
        this.logger.log({
          event: 'document.text_extracted',
          document_id: document.id,
          pages: extracted.length,
        });
      } else {
        pages = await this.prisma.documentPage.findMany({
          where: { document_id: document.id },
          orderBy: { page_number: 'asc' },
          select: { page_number: true, text: true, source: true },
        });
      }

      if (pages.every((page) => !page.text.trim())) {
        throw new ProcessingError(
          'No readable text was found in this document. Try a clearer scan.',
          false,
        );
      }

      const columns = parseBatchColumns(document.batch.columns);
      const outcome = await this.aiExtraction.extract(
        document,
        columns,
        document.batch.template_name,
        document.batch.date_format,
        pages,
      );

      const updated = await this.prisma.document.updateMany({
        where: { id: document.id, status: DocumentStatus.PROCESSING },
        data: {
          status: DocumentStatus.NEEDS_REVIEW,
          processed_at: new Date(),
          last_error: null,
          next_attempt_at: null,
        },
      });
      if (updated.count === 0) return; // deleted meanwhile

      const changed = await this.validation.revalidateBatch(document.batch_id);
      const final = await this.prisma.document.findUnique({
        where: { id: document.id },
        select: { status: true },
      });
      const finalStatus = final?.status ?? DocumentStatus.NEEDS_REVIEW;

      this.logger.log({
        event: 'document.processing_completed',
        document_id: document.id,
        batch_id: document.batch_id,
        status: finalStatus,
        duration_ms: Date.now() - startedAt,
      });
      this.events.emitDocumentStatus(
        document.user_id,
        document.batch_id,
        document.id,
        finalStatus,
      );
      if (outcome.created_document_ids.length > 0) {
        // The file held several records: announce the extra rows so open screens add them.
        const added = await this.prisma.document.findMany({
          where: { id: { in: outcome.created_document_ids } },
          select: { id: true, status: true },
        });
        for (const row of added) {
          this.events.emitDocumentStatus(
            document.user_id,
            document.batch_id,
            row.id,
            row.status,
          );
        }
        this.events.emit(
          document.user_id,
          document.batch_id,
          BatchEventTypes.DOCUMENTS_CHANGED,
          { reason: 'split', added: added.length },
        );
        this.logger.log({
          event: 'document.split_into_records',
          document_id: document.id,
          batch_id: document.batch_id,
          records: added.length + 1,
        });
      }
      for (const other of changed.filter((item) => item.id !== document.id)) {
        this.events.emitDocumentStatus(
          document.user_id,
          document.batch_id,
          other.id,
          other.status,
        );
      }
      await this.events.emitProgress(document.user_id, document.batch_id);
    } catch (error) {
      await this.fail(document, error, false);
    }
  }

  private isRetryable(error: unknown): boolean {
    if (error instanceof ProcessingError || error instanceof AiRequestError)
      return error.retryable;
    return true; // unknown/transient errors (database, network) get another try
  }

  private userMessage(error: unknown): string {
    if (error instanceof ProcessingError || error instanceof AiRequestError)
      return error.message;
    return GENERIC_FAILURE;
  }

  /** Schedules a retry with a growing delay, or marks the document Failed once retries are used up. */
  private async fail(
    document: ClaimedDocument,
    error: unknown,
    needsFile: boolean,
  ): Promise<void> {
    const message = this.userMessage(error);
    // A file that cannot be read at all gains nothing from being uploaded again.
    const permanent = error instanceof ProcessingError && error.permanent;
    const retry =
      !needsFile &&
      this.isRetryable(error) &&
      document.attempts < this.maxAttempts;

    this.logger.warn({
      event: retry ? 'document.retry_scheduled' : 'document.failed',
      document_id: document.id,
      batch_id: document.batch_id,
      attempt: document.attempts,
      error_type: error instanceof Error ? error.name : typeof error,
      error:
        error instanceof ProcessingError || error instanceof AiRequestError
          ? error.message
          : undefined,
    });

    try {
      if (retry) {
        const delay =
          this.retryDelayMs * 2 ** Math.max(0, document.attempts - 1);
        await this.prisma.document.updateMany({
          where: { id: document.id, status: DocumentStatus.PROCESSING },
          data: {
            status: DocumentStatus.UPLOADED,
            last_error: message,
            next_attempt_at: new Date(Date.now() + delay),
          },
        });
        this.events.emitDocumentStatus(
          document.user_id,
          document.batch_id,
          document.id,
          DocumentStatus.UPLOADED,
        );
        setTimeout(
          () => this.emitter.emit(DOCUMENTS_QUEUED_EVENT),
          delay + 50,
        ).unref();
      } else {
        const hasText = await this.prisma.document.count({
          where: { id: document.id, text_extracted_at: { not: null } },
        });
        await this.prisma.document.updateMany({
          where: { id: document.id, status: DocumentStatus.PROCESSING },
          data: {
            status: DocumentStatus.FAILED,
            last_error: message,
            next_attempt_at: null,
            processed_at: new Date(),
            needs_file: !permanent && (needsFile || hasText === 0),
          },
        });
        // A failed document without saved text must be uploaded again; don't hold its bytes.
        this.fileBuffers.release(document.id);
        this.events.emitDocumentStatus(
          document.user_id,
          document.batch_id,
          document.id,
          DocumentStatus.FAILED,
        );
      }
      await this.events.emitProgress(document.user_id, document.batch_id);
    } catch (updateError) {
      this.logger.error({
        event: 'document.failure_not_recorded',
        document_id: document.id,
        error_type:
          updateError instanceof Error ? updateError.name : typeof updateError,
      });
    }
  }
}
