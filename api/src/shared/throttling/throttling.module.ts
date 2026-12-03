import { ExecutionContext, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import type { AppConfigService } from '../config/app-config';
import {
  RATE_LIMIT_GROUP_KEY,
  RateLimitGroups,
  type RateLimitGroup,
} from './rate-limit.decorator';

const MINUTE_MS = 60_000;

function groupOf(context: ExecutionContext): RateLimitGroup | undefined {
  return (
    Reflect.getMetadata(RATE_LIMIT_GROUP_KEY, context.getHandler()) ??
    Reflect.getMetadata(RATE_LIMIT_GROUP_KEY, context.getClass())
  );
}

@Module({
  imports: [
    ThrottlerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: AppConfigService) => ({
        // Server-Sent Event streams are long-lived and must not be counted as requests.
        skipIf: (context) => context.getType() !== 'http',
        throttlers: [
          {
            name: 'default',
            ttl: MINUTE_MS,
            limit: config.get('RATE_LIMIT_PER_MINUTE', { infer: true }),
          },
          {
            name: RateLimitGroups.AUTH,
            ttl: MINUTE_MS,
            limit: config.get('AUTH_RATE_LIMIT_PER_MINUTE', { infer: true }),
            skipIf: (context) => groupOf(context) !== RateLimitGroups.AUTH,
          },
          {
            name: RateLimitGroups.UPLOAD,
            ttl: MINUTE_MS,
            limit: config.get('UPLOAD_RATE_LIMIT_PER_MINUTE', { infer: true }),
            skipIf: (context) => groupOf(context) !== RateLimitGroups.UPLOAD,
          },
        ],
      }),
    }),
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class ThrottlingModule {}
