import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { typedConfig } from '@/shared/config/app-config';
import type {
  AuthenticatedUser,
  JwtPayload,
} from '@/shared/interfaces/authenticated-user.interface';
import { SessionService } from '../services/session.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    config: ConfigService,
    private readonly sessions: SessionService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: typedConfig(config).get('JWT_SECRET', { infer: true }),
      ignoreExpiration: false,
    });
  }

  async validate(
    payload: Partial<JwtPayload> & { purpose?: string },
  ): Promise<AuthenticatedUser> {
    // Purpose-scoped tokens (event-stream tokens) are never accepted as access tokens.
    if (payload.purpose || !payload.sub || !payload.sid || !payload.role) {
      throw new UnauthorizedException();
    }
    if (!(await this.sessions.isActive(payload.sid, payload.sub))) {
      throw new UnauthorizedException();
    }
    return { id: payload.sub, role: payload.role, session_id: payload.sid };
  }
}
