import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { memoryStorage } from 'multer';

/**
 * Multer options that keep uploads in memory only (never on disk or in temp folders) and read
 * UTF-8 file names correctly (e.g. Greek names).
 */
export function memoryUploadOptions(
  maxFileBytes: number,
  maxFiles: number,
): MulterOptions {
  return {
    storage: memoryStorage(),
    limits: {
      fileSize: maxFileBytes,
      files: maxFiles,
      fields: 20,
      parts: maxFiles + 20,
    },
    defParamCharset: 'utf8',
  } as MulterOptions;
}
