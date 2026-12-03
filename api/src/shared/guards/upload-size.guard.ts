import {
  CanActivate,
  ExecutionContext,
  Injectable,
  PayloadTooLargeException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request } from 'express';
import { MB, typedConfig } from '../config/app-config';

/**
 * Rejects an upload request from its Content-Length before any byte is buffered,
 * so one huge request cannot fill the server's memory.
 */
@Injectable()
export class UploadSizeGuard implements CanActivate {
  private readonly maxBytes: number;
  private readonly maxMb: number;

  constructor(config: ConfigService) {
    this.maxMb = typedConfig(config).get('UPLOAD_MAX_REQUEST_SIZE_MB', {
      infer: true,
    });
    this.maxBytes = this.maxMb * MB;
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const length = Number(request.headers['content-length'] ?? 0);
    if (Number.isFinite(length) && length > this.maxBytes) {
      throw new PayloadTooLargeException(
        `Uploads are limited to ${this.maxMb} MB per request. Send fewer files at a time.`,
      );
    }
    return true;
  }
}
