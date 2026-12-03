import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { typedConfig } from '@/shared/config/app-config';
import type { AuthenticatedUser } from '@/shared/interfaces/authenticated-user.interface';
import { CreateJwtService } from '@/shared/utils/jwt/jwt.service';
import { SessionService } from '@/modules/auth/services/session.service';
import { BatchesService } from './batches.service';

const STREAM_TOKEN_PURPOSE = 'batch-events';

interface StreamTokenPayload {
  purpose: string;
  sub: string;
  sid: string;
  bid: string;
}

@Injectable()
export class BatchStreamAuthService {
  private readonly ttlSeconds: number;

  constructor(
    private readonly jwt: CreateJwtService,
    private readonly sessions: SessionService,
    private readonly batches: BatchesService,
    private readonly prisma: PrismaService,
    config: ConfigService,
  ) {
    this.ttlSeconds = typedConfig(config).get('SSE_TOKEN_TTL_SECONDS', {
      infer: true,
    });
  }

  async issue(
    user: AuthenticatedUser,
    batchId: string,
  ): Promise<{ token: string; expires_in: number }> {
    await this.batches.getOwned(user.id, batchId);
    const payload: StreamTokenPayload = {
      purpose: STREAM_TOKEN_PURPOSE,
      sub: user.id,
      sid: user.session_id,
      bid: batchId,
    };
    const token = await this.jwt.signToken(payload, this.ttlSeconds);
    return { token, expires_in: this.ttlSeconds };
  }

  /** Returns the user id when the token is valid for this batch, the session is live and the user owns the batch. */
  async verify(token: string, batchId: string): Promise<string> {
    const payload =
      await this.jwt.verifyToken<Partial<StreamTokenPayload>>(token);
    if (
      payload.purpose !== STREAM_TOKEN_PURPOSE ||
      payload.bid !== batchId ||
      !payload.sub ||
      !payload.sid
    ) {
      throw new UnauthorizedException('Invalid event stream token');
    }
    if (!(await this.sessions.isActive(payload.sid, payload.sub))) {
      throw new UnauthorizedException(
        'Your session has ended. Please sign in again.',
      );
    }
    const owned = await this.prisma.batch.count({
      where: { id: batchId, user_id: payload.sub },
    });
    if (owned === 0)
      throw new UnauthorizedException('Invalid event stream token');
    return payload.sub;
  }
}
