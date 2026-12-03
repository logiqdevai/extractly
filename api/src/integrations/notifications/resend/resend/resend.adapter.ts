import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { typedConfig } from '@/shared/config/app-config';
import { CreateEmail } from '../interfaces/mail.interfaces';
import { ResendConfig } from './resend.config';
import { TemplateService } from '../utils/templates.utils';

@Injectable()
export class ResendAdapter {
  private readonly defaultFrom: string;

  constructor(
    private readonly resendConfig: ResendConfig,
    private readonly templateService: TemplateService,
    config: ConfigService,
  ) {
    this.defaultFrom = typedConfig(config).get('MAIL_FROM', { infer: true });
  }

  async sendEmail(createEmail: CreateEmail): Promise<void> {
    const resendClient = this.resendConfig.getResendClient();
    const html = createEmail.template_id
      ? this.templateService.renderTemplate(
          createEmail.template_id,
          createEmail.dynamic_template_data ?? {},
        )
      : createEmail.html;

    const { error } = await resendClient.emails.send({
      from: createEmail.from || this.defaultFrom,
      to: createEmail.to,
      subject: createEmail.subject,
      text: createEmail.text ?? '',
      html,
    });

    if (error) {
      throw new Error(`Resend rejected the email: ${error.name}`);
    }
  }
}
