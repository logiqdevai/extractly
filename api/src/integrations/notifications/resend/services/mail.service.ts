import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { CreateEmail } from '../interfaces/mail.interfaces';
import { ResendAdapter } from '../resend/resend.adapter';

@Injectable()
export class ResendMailService {
  private readonly logger = new Logger(ResendMailService.name);

  constructor(private readonly resendAdapter: ResendAdapter) {}

  async sendEmail(createEmail: CreateEmail): Promise<void> {
    try {
      await this.resendAdapter.sendEmail(createEmail);
    } catch (error) {
      this.logger.error({
        event: 'mail.send_failed',
        template: createEmail.template_id,
        reason: error instanceof Error ? error.message : 'unknown',
      });
      throw new InternalServerErrorException('Failed to send email');
    }
  }
}
