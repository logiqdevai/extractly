import { Module } from '@nestjs/common';
import { ResendConfig } from './resend/resend.config';
import { ResendAdapter } from './resend/resend.adapter';
import { ResendMailService } from './services/mail.service';
import { TemplateService } from './utils/templates.utils';

@Module({
  providers: [ResendMailService, ResendConfig, ResendAdapter, TemplateService],
  exports: [ResendMailService],
})
export class ResendModule {}
