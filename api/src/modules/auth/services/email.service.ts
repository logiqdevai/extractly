import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AuthRole, Prisma } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { RegisterEmailDto } from '../dto/register-email.dto';
import { LoginEmailDto } from '../dto/login-email.dto';
import { SessionService } from './session.service';
import type { AuthResult, PublicUser } from '../interfaces/auth.interface';

export const BCRYPT_ROUNDS = 10;

@Injectable()
export class EmailAuthService {
  // Compared against when the email is unknown, so response time doesn't reveal which emails exist.
  private readonly dummyHash = bcrypt.hashSync(
    'extractly-timing-guard',
    BCRYPT_ROUNDS,
  );

  constructor(
    private readonly prisma: PrismaService,
    private readonly sessions: SessionService,
  ) {}

  async registerWithEmail(dto: RegisterEmailDto): Promise<AuthResult> {
    const hashedPassword = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);

    try {
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          password: hashedPassword,
          role: AuthRole.USER,
        },
      });
      return await this.sessions.issue(user);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'An account with this email already exists',
        );
      }
      throw error;
    }
  }

  async loginWithEmail(dto: LoginEmailDto): Promise<AuthResult> {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    const passwordMatches = await bcrypt.compare(
      dto.password,
      user?.password || this.dummyHash,
    );

    if (!user || !user.password || !passwordMatches) {
      throw new UnauthorizedException('Incorrect email or password');
    }

    return this.sessions.issue(user);
  }

  async me(userId: string): Promise<PublicUser> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');
    return this.sessions.toPublicUser(user);
  }
}
