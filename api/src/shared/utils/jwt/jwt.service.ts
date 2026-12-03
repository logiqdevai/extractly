import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { StringValue } from 'ms';
import { typedConfig } from '@/shared/config/app-config';

@Injectable()
export class CreateJwtService {
  private readonly secret: string;
  private readonly expiration: string;

  constructor(
    private readonly jwt: JwtService,
    config: ConfigService,
  ) {
    const typed = typedConfig(config);
    this.secret = typed.get('JWT_SECRET', { infer: true });
    this.expiration = typed.get('JWT_EXPIRATION_TIME', { infer: true });
  }

  signToken(payload: object, expiresIn?: string | number): Promise<string> {
    return this.jwt.signAsync(payload, {
      expiresIn: (expiresIn ?? this.expiration) as StringValue | number,
      secret: this.secret,
    });
  }

  async verifyToken<T extends object>(token: string): Promise<T> {
    try {
      return await this.jwt.verifyAsync<T>(token, { secret: this.secret });
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  getExpirationTime(token: string): number {
    const decoded = this.jwt.decode<{ exp: number }>(token);
    return decoded.exp;
  }
}
