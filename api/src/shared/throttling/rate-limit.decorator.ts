import { SetMetadata } from '@nestjs/common';

export const RATE_LIMIT_GROUP_KEY = 'rate_limit_group';

export const RateLimitGroups = {
  AUTH: 'auth',
  UPLOAD: 'upload',
} as const;

export type RateLimitGroup =
  (typeof RateLimitGroups)[keyof typeof RateLimitGroups];

/** Adds a stricter, named rate limit on top of the global one (see throttling.module.ts). */
export const RateLimit = (group: RateLimitGroup) =>
  SetMetadata(RATE_LIMIT_GROUP_KEY, group);
