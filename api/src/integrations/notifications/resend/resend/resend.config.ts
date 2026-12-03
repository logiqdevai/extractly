import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';
import { typedConfig } from '@/shared/config/app-config';

@Injectable()
export class ResendConfig {
  private readonly resendClient: Resend | null = null;
  private readonly logger = new Logger(ResendConfig.name);

  constructor(config: ConfigService) {
    const apiKey = typedConfig(config).get('RESEND_API_KEY', { infer: true });
    if (apiKey) {
      this.resendClient = new Resend(apiKey);
    } else {
      this.logger.warn({
        event: 'mail.not_configured',
        message: 'RESEND_API_KEY is not set; emails will not be sent',
      });
    }
  }

  getResendClient(): Resend {
    if (!this.resendClient) {
      throw new Error(
        'Email sending is not configured (RESEND_API_KEY missing)',
      );
    }
    return this.resendClient;
  }
}
