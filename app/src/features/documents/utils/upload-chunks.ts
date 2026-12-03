import type { UploadLimits } from "../interfaces/documents.interfaces";

const MB = 1024 * 1024;

export interface ChunkPlan<T extends { size: number }> {
  /** Groups of files that each fit in one upload request. */
  chunks: T[][];
  /** Files bigger than the per-file limit; never sent. */
  tooLarge: T[];
}

/**
 * Splits a selection into upload requests that respect the server's limits
 * (files per request and request size), so batches of hundreds of files upload reliably.
 */
export function planUploadChunks<T extends { size: number }>(files: T[], limits: UploadLimits): ChunkPlan<T> {
  const maxFile = limits.max_file_size_mb * MB;
  // Leave room for multipart overhead.
  const maxRequest = limits.max_request_size_mb * MB * 0.95;
  const chunks: T[][] = [];
  const tooLarge: T[] = [];
  let current: T[] = [];
  let currentBytes = 0;

  for (const file of files) {
    if (file.size > maxFile || file.size === 0) {
      if (file.size > maxFile) tooLarge.push(file);
      else current.push(file); // empty files are rejected by the server with a clear message
      continue;
    }
    if (current.length >= limits.max_files_per_request || (current.length > 0 && currentBytes + file.size > maxRequest)) {
      chunks.push(current);
      current = [];
      currentBytes = 0;
    }
    current.push(file);
    currentBytes += file.size;
  }
  if (current.length) chunks.push(current);
  return { chunks, tooLarge };
}

const EXTENSIONS = ["pdf", "jpg", "jpeg", "png", "webp", "xls", "xlsx", "csv"];

/** Quick client-side check by extension; the server checks the real content. */
export function isAcceptedFileName(name: string, accepted: string[] = EXTENSIONS): boolean {
  const extension = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase();
  return !!extension && accepted.includes(extension);
}

export const ACCEPTED_FILE_INPUT =
  ".pdf,.jpg,.jpeg,.png,.webp,.xls,.xlsx,.csv,application/pdf,image/jpeg,image/png,image/webp,text/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
