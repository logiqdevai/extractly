import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { createHash, randomBytes } from 'crypto';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { ResendMailService } from '@/integrations/notifications/resend/services/mail.service';
import { EmailTemplates } from '@/integrations/notifications/resend/interfaces/mail.interfaces';
import { ConfigService } from '@nestjs/config';
import { typedConfig } from '@/shared/config/app-config';
import { ForgotPasswordDto } from '../dto/forgot-password.dto';
import { ResetPasswordDto } from '../dto/reset-password.dto';
import { SessionService } from './session.service';
import { BCRYPT_ROUNDS } from './email.service';
import type { MessageResult } from '../interfaces/auth.interface';

const RESET_TOKEN_EXPIRY_MS = 60 * 60 * 1000;

@Injectable()
export class PasswordService {
  private readonly logger = new Logger(PasswordService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly mailService: ResendMailService,
    private readonly sessions: SessionService,
    private readonly config: ConfigService,
  ) {}

  async forgotPassword(dto: ForgotPasswordDto): Promise<MessageResult> {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (user) {
      const token = randomBytes(32).toString('hex');

      await this.prisma.$transaction([
        this.prisma.passwordResetToken.updateMany({
          where: { user_uuid: user.id, used_at: null },
          data: { used_at: new Date() },
        }),
        this.prisma.passwordResetToken.create({
          data: {
            token_hash: this.hashToken(token),
            user_uuid: user.id,
            expires_at: new Date(Date.now() + RESET_TOKEN_EXPIRY_MS),
          },
        }),
      ]);

      setImmediate(() => {
        this.mailService
          .sendEmail({
            to: user.email,
            subject: 'Reset your Extractly password',
            template_id: EmailTemplates.PASSWORD_RESET,
            dynamic_template_data: { resetUrl: this.resetUrl(token) },
          })
          .then(() =>
            this.logger.log({
              event: 'auth.password_reset_email_sent',
              user_id: user.id,
            }),
          )
          .catch(() =>
            this.logger.error({
              event: 'auth.password_reset_email_failed',
              user_id: user.id,
            }),
          );
      });
    }

    return {
      message:
        'If an account with that email exists, we sent a link to reset the password.',
    };
  }

  async resetPassword(dto: ResetPasswordDto): Promise<MessageResult> {
    const resetToken = await this.prisma.passwordResetToken.findUnique({
      where: { token_hash: this.hashToken(dto.token) },
    });

    if (
      !resetToken ||
      resetToken.used_at ||
      resetToken.expires_at < new Date()
    ) {
      throw new BadRequestException(
        'This reset link is invalid or has expired. Request a new one.',
      );
    }

    const hashedPassword = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);

    await this.prisma.$transaction([
      this.prisma.user.update({
        where: { id: resetToken.user_uuid },
        data: { password: hashedPassword },
      }),
      this.prisma.passwordResetToken.updateMany({
        where: { user_uuid: resetToken.user_uuid, used_at: null },
        data: { used_at: new Date() },
      }),
    ]);
    // A reset signs the user out everywhere.
    await this.sessions.revokeAll(resetToken.user_uuid);

    return { message: 'Your password has been reset. You can now sign in.' };
  }

  private resetUrl(token: string): string {
    const appUrl =
      typedConfig(this.config).get('APP_URL', { infer: true }) ??
      'http://localhost:5173';
    return `${appUrl.replace(/\/$/, '')}/auth/reset-password?token=${encodeURIComponent(token)}`;
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}
