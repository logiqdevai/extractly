import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { User } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { CreateJwtService } from '@/shared/utils/jwt/jwt.service';
import type { JwtPayload } from '@/shared/interfaces/authenticated-user.interface';
import type { AuthResult, PublicUser } from '../interfaces/auth.interface';

@Injectable()
export class SessionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: CreateJwtService,
  ) {}

  /** Creates a session row and returns an access token bound to it. */
  async issue(user: User): Promise<AuthResult> {
    const sessionId = randomUUID();
    const payload: JwtPayload = {
      sub: user.id,
      role: user.role,
      sid: sessionId,
    };
    const token = await this.jwtService.signToken(payload);
    const expiresIn = this.jwtService.getExpirationTime(token);

    await this.prisma.session.create({
      data: {
        id: sessionId,
        user_id: user.id,
        expires_at: new Date(expiresIn * 1000),
      },
    });

    return {
      access_token: token,
      expires_in: expiresIn,
      user: this.toPublicUser(user),
    };
  }

  async isActive(sessionId: string, userId: string): Promise<boolean> {
    const session = await this.prisma.session.findUnique({
      where: { id: sessionId },
      select: { user_id: true, revoked_at: true, expires_at: true },
    });
    return (
      !!session &&
      session.user_id === userId &&
      !session.revoked_at &&
      session.expires_at > new Date()
    );
  }

  async revoke(sessionId: string, userId: string): Promise<void> {
    await this.prisma.session.updateMany({
      where: { id: sessionId, user_id: userId, revoked_at: null },
      data: { revoked_at: new Date() },
    });
  }

  async revokeAll(userId: string): Promise<void> {
    await this.prisma.session.updateMany({
      where: { user_id: userId, revoked_at: null },
      data: { revoked_at: new Date() },
    });
  }

  toPublicUser(
    user: Pick<User, 'id' | 'email' | 'role' | 'created_at'>,
  ): PublicUser {
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
    };
  }
}
