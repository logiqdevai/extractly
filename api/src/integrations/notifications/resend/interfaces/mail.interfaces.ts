export const EmailTemplates = {
  PASSWORD_RESET: 'password-reset',
} as const;

export type EmailTemplate =
  (typeof EmailTemplates)[keyof typeof EmailTemplates];

export interface CreateEmail {
  to: string;
  subject: string;
  from?: string;
  text?: string;
  html?: string;
  template_id?: EmailTemplate;
  dynamic_template_data?: Record<string, string>;
}
