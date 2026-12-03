import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MB, typedConfig } from '@/shared/config/app-config';

interface HeldFile {
  batch_id: string;
  buffer: Buffer;
}

export class MemoryLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MemoryLimitError';
  }
}

/**
 * Holds uploaded file bytes in memory between upload and text extraction, then lets them go.
 * Files are never written to disk, temp folders, the database or cloud storage.
 * Memory is bounded globally and per batch so large uploads cannot exhaust the server.
 */
@Injectable()
export class FileBufferStore {
  private readonly files = new Map<string, HeldFile>();
  private readonly batchBytes = new Map<string, number>();
  private totalBytes = 0;
  readonly maxTotalBytes: number;
  readonly maxBatchBytes: number;

  constructor(config: ConfigService) {
    const typed = typedConfig(config);
    this.maxTotalBytes =
      typed.get('PROCESSING_MAX_MEMORY_MB', { infer: true }) * MB;
    this.maxBatchBytes =
      typed.get('UPLOAD_MAX_BATCH_PENDING_MB', { infer: true }) * MB;
  }

  get usedBytes(): number {
    return this.totalBytes;
  }

  get size(): number {
    return this.files.size;
  }

  bytesForBatch(batchId: string): number {
    return this.batchBytes.get(batchId) ?? 0;
  }

  /** Throws MemoryLimitError when `bytes` more would go over the global or per-batch limit. */
  assertCapacity(batchId: string, bytes: number): void {
    if (this.totalBytes + bytes > this.maxTotalBytes) {
      throw new MemoryLimitError(
        'The server is busy processing other uploads. Please try again in a minute.',
      );
    }
    if (this.bytesForBatch(batchId) + bytes > this.maxBatchBytes) {
      throw new MemoryLimitError(
        'This batch already has many files waiting to be read. Please wait for them to process, then upload more.',
      );
    }
  }

  put(documentId: string, batchId: string, buffer: Buffer): void {
    this.release(documentId);
    this.assertCapacity(batchId, buffer.length);
    this.files.set(documentId, { batch_id: batchId, buffer });
    this.totalBytes += buffer.length;
    this.batchBytes.set(batchId, this.bytesForBatch(batchId) + buffer.length);
  }

  get(documentId: string): Buffer | undefined {
    return this.files.get(documentId)?.buffer;
  }

  heldDocumentIds(): string[] {
    return [...this.files.keys()];
  }

  has(documentId: string): boolean {
    return this.files.has(documentId);
  }

  release(documentId: string): void {
    const held = this.files.get(documentId);
    if (!held) return;
    this.files.delete(documentId);
    this.totalBytes -= held.buffer.length;
    const remaining = this.bytesForBatch(held.batch_id) - held.buffer.length;
    if (remaining > 0) this.batchBytes.set(held.batch_id, remaining);
    else this.batchBytes.delete(held.batch_id);
  }

  releaseMany(documentIds: string[]): void {
    documentIds.forEach((documentId) => this.release(documentId));
  }

  clear(): void {
    this.files.clear();
    this.batchBytes.clear();
    this.totalBytes = 0;
  }
}
