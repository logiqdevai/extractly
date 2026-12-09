import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnApplicationShutdown,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OnEvent } from '@nestjs/event-emitter';
import { SchedulerRegistry } from '@nestjs/schedule';
import { DocumentStatus } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { FileBufferStore } from '@/core/file-buffers/file-buffer.store';
import { typedConfig } from '@/shared/config/app-config';
import { BatchEventsService } from '@/modules/batches/services/batch-events.service';
import { DOCUMENTS_QUEUED_EVENT } from '@/modules/batches/interfaces/batches.interface';
import { NEEDS_FILE_MESSAGE } from './processing.errors';
import { DocumentProcessorService } from './services/document-processor.service';

const POLL_INTERVAL_NAME = 'document-processing-poll';
const CLAIM_CANDIDATES = 10;

/**
 * In-process background worker. PostgreSQL is the job store: a document with status Uploaded (and no
 * pending retry delay) is waiting. Documents are claimed with a conditional update Uploaded → Processing,
 * so a document is never processed twice, and at most PROCESSING_CONCURRENCY run at the same time.
 */
@Injectable()
export class DocumentProcessingWorker
  implements OnApplicationBootstrap, OnApplicationShutdown
{
  private readonly logger = new Logger(DocumentProcessingWorker.name);
  private readonly concurrency: number;
  private readonly pollIntervalMs: number;
  private readonly enabled: boolean;
  private readonly running = new Set<Promise<void>>();
  private filling = false;
  private refillRequested = false;
  private stopped = false;

  constructor(
    private readonly prisma: PrismaService,
    private readonly processor: DocumentProcessorService,
    private readonly fileBuffers: FileBufferStore,
    private readonly events: BatchEventsService,
    private readonly scheduler: SchedulerRegistry,
    config: ConfigService,
  ) {
    const typed = typedConfig(config);
    this.concurrency = typed.get('PROCESSING_CONCURRENCY', { infer: true });
    this.pollIntervalMs = typed.get('PROCESSING_POLL_INTERVAL_MS', {
      infer: true,
    });
    this.enabled = typed.get('PROCESSING_WORKER_ENABLED', { infer: true });
  }

  get activeCount(): number {
    return this.running.size;
  }

  async onApplicationBootstrap(): Promise<void> {
    if (!this.enabled) return;
    await this.recover();
    const interval = setInterval(() => void this.tick(), this.pollIntervalMs);
    interval.unref();
    this.scheduler.addInterval(POLL_INTERVAL_NAME, interval);
    void this.tick();
  }

  async onApplicationShutdown(): Promise<void> {
    this.stopped = true;
    if (this.scheduler.doesExist('interval', POLL_INTERVAL_NAME)) {
      this.scheduler.deleteInterval(POLL_INTERVAL_NAME);
    }
    await Promise.race([
      Promise.allSettled([...this.running]),
      new Promise((resolve) => setTimeout(resolve, 10_000)),
    ]);
  }

  @OnEvent(DOCUMENTS_QUEUED_EVENT)
  onDocumentsQueued(): void {
    if (this.enabled) void this.tick();
  }

  /**
   * After a restart nothing is in memory. Documents whose page text is saved go back to the queue;
   * documents whose file was lost before its text was read are marked Failed and need the file again.
   */
  async recover(): Promise<{ requeued: number; failed: number }> {
    const unfinished = {
      status: { in: [DocumentStatus.UPLOADED, DocumentStatus.PROCESSING] },
    };
    const held = this.fileBuffers.heldDocumentIds();

    const lost = await this.prisma.document.findMany({
      where: { ...unfinished, text_extracted_at: null, id: { notIn: held } },
      select: { id: true, batch_id: true, user_id: true },
    });
    const [requeued, failed] = await this.prisma.$transaction([
      this.prisma.document.updateMany({
        where: {
          ...unfinished,
          OR: [{ text_extracted_at: { not: null } }, { id: { in: held } }],
        },
        data: {
          status: DocumentStatus.UPLOADED,
          next_attempt_at: null,
          processing_started_at: null,
        },
      }),
      this.prisma.document.updateMany({
        where: { id: { in: lost.map((document) => document.id) } },
        data: {
          status: DocumentStatus.FAILED,
          last_error: NEEDS_FILE_MESSAGE,
          needs_file: true,
          next_attempt_at: null,
          processed_at: new Date(),
        },
      }),
    ]);

    const batches = new Map(
      lost.map((document) => [document.batch_id, document.user_id]),
    );
    for (const [batchId, userId] of batches) {
      await this.events.emitProgress(userId, batchId);
    }

    if (requeued.count || failed.count) {
      this.logger.log({
        event: 'worker.recovered',
        requeued: requeued.count,
        failed_needs_file: failed.count,
      });
    }
    return { requeued: requeued.count, failed: failed.count };
  }

  /** Fills free worker slots with claimed documents. Safe to call any number of times. */
  async tick(): Promise<void> {
    if (this.stopped) return;
    if (this.filling) {
      this.refillRequested = true;
      return;
    }
    this.filling = true;
    try {
      do {
        this.refillRequested = false;
        while (!this.stopped && this.running.size < this.concurrency) {
          const documentId = await this.claimNext();
          if (!documentId) break;
          this.start(documentId);
        }
      } while (this.refillRequested && !this.stopped);
    } catch (error) {
      this.logger.error({
        event: 'worker.tick_failed',
        error_type: error instanceof Error ? error.name : typeof error,
      });
    } finally {
      this.filling = false;
    }
  }

  /** Waits until nothing is running and nothing is waiting (used by tests and graceful shutdown). */
  async drain(timeoutMs = 30_000): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      await this.tick();
      if (this.running.size > 0) {
        await Promise.race([...this.running]);
        continue;
      }
      if (this.filling) {
        // A tick started by a finishing job may be claiming a document right now.
        await new Promise((resolve) => setTimeout(resolve, 10));
        continue;
      }
      const pending = await this.prisma.document.count({
        where: {
          OR: [
            { status: DocumentStatus.PROCESSING },
            {
              status: DocumentStatus.UPLOADED,
              OR: [
                { next_attempt_at: null },
                { next_attempt_at: { lte: new Date() } },
              ],
            },
          ],
        },
      });
      if (pending === 0 && this.running.size === 0 && !this.filling) return;
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    throw new Error('Worker did not drain in time');
  }

  /** Atomically moves one waiting document from Uploaded to Processing. Returns its id, or null. */
  async claimNext(): Promise<string | null> {
    const now = new Date();
    // Files live only in this process's memory. Another instance on the same database must not
    // claim a document whose bytes it does not hold: it would fail it as "upload again".
    const held = this.fileBuffers.heldDocumentIds();
    const candidates = await this.prisma.document.findMany({
      where: {
        status: DocumentStatus.UPLOADED,
        AND: [
          {
            OR: [{ next_attempt_at: null }, { next_attempt_at: { lte: now } }],
          },
          {
            OR: [{ text_extracted_at: { not: null } }, { id: { in: held } }],
          },
        ],
      },
      orderBy: { created_at: 'asc' },
      take: CLAIM_CANDIDATES,
      select: { id: true },
    });

    for (const candidate of candidates) {
      const claimed = await this.prisma.document.updateMany({
        where: { id: candidate.id, status: DocumentStatus.UPLOADED },
        data: {
          status: DocumentStatus.PROCESSING,
          attempts: { increment: 1 },
          processing_started_at: new Date(),
          next_attempt_at: null,
        },
      });
      if (claimed.count === 1) return candidate.id;
    }
    return null;
  }

  private start(documentId: string): void {
    const job = this.processor
      .process(documentId)
      .catch((error: unknown) => {
        this.logger.error({
          event: 'worker.job_crashed',
          document_id: documentId,
          error_type: error instanceof Error ? error.name : typeof error,
        });
      })
      .finally(() => {
        this.running.delete(job);
        void this.tick();
      });
    this.running.add(job);
  }
}
