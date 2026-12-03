import { Injectable, MessageEvent } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { DocumentStatus } from 'generated/prisma';
import { filter, fromEvent, interval, map, merge, Observable, of } from 'rxjs';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { BatchStatsService } from './batch-stats.service';
import {
  BATCH_EVENT,
  type BatchEvent,
  type BatchEventData,
  type BatchEventType,
  BatchEventTypes,
} from '../interfaces/batches.interface';

const HEARTBEAT_MS = 25_000;

/**
 * In-process event bus for live updates (EventEmitter2 + Server-Sent Events).
 * Events carry ids, statuses and counts only; clients refetch details over REST.
 */
@Injectable()
export class BatchEventsService {
  constructor(
    private readonly emitter: EventEmitter2,
    private readonly stats: BatchStatsService,
    private readonly prisma: PrismaService,
  ) {}

  emit(
    userId: string,
    batchId: string,
    type: BatchEventType,
    data: BatchEventData = {},
  ): void {
    const event: BatchEvent = {
      user_id: userId,
      batch_id: batchId,
      type,
      data,
    };
    this.emitter.emit(BATCH_EVENT, event);
  }

  emitDocumentStatus(
    userId: string,
    batchId: string,
    documentId: string,
    status: DocumentStatus,
  ): void {
    this.emit(userId, batchId, BatchEventTypes.DOCUMENT_STATUS, {
      document_id: documentId,
      status,
    });
  }

  /**
   * Sends current progress; when nothing is left to process, marks the batch as finished
   * and sends `batch.completed` once.
   */
  async emitProgress(userId: string, batchId: string): Promise<void> {
    const counts = await this.stats.countsForBatch(batchId);
    this.emit(userId, batchId, BatchEventTypes.BATCH_PROGRESS, { counts });

    if (counts.total > 0 && counts.uploaded === 0 && counts.processing === 0) {
      const marked = await this.prisma.batch.updateMany({
        where: { id: batchId, processing_completed_at: null },
        data: { processing_completed_at: new Date() },
      });
      if (marked.count === 1) {
        this.emit(userId, batchId, BatchEventTypes.BATCH_COMPLETED, { counts });
      }
    }
  }

  /** Stream for one batch of one user, with a heartbeat so proxies keep the connection open. */
  stream(userId: string, batchId: string): Observable<MessageEvent> {
    const events = fromEvent(this.emitter, BATCH_EVENT).pipe(
      map((event) => event as BatchEvent),
      filter((event) => event.user_id === userId && event.batch_id === batchId),
      map((event): MessageEvent => ({ type: event.type, data: event.data })),
    );
    const heartbeat = interval(HEARTBEAT_MS).pipe(
      map((): MessageEvent => ({ type: BatchEventTypes.PING, data: {} })),
    );
    const ready = of<MessageEvent>({
      type: BatchEventTypes.READY,
      data: { batch_id: batchId },
    });
    return merge(ready, events, heartbeat);
  }
}
