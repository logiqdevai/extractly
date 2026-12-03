import { Injectable } from '@nestjs/common';
import * as Handlebars from 'handlebars';
import * as fs from 'fs';
import * as path from 'path';
import { EmailTemplate } from '../interfaces/mail.interfaces';

@Injectable()
export class TemplateService {
  // Templates are copied next to the compiled code (see nest-cli.json assets) and live beside src in dev.
  private readonly templatesPath = path.join(
    __dirname,
    '..',
    '..',
    'templates',
  );
  private readonly compiledTemplates = new Map<
    string,
    Handlebars.TemplateDelegate
  >();

  renderTemplate(
    templateName: EmailTemplate,
    data: Record<string, string>,
  ): string {
    let template = this.compiledTemplates.get(templateName);
    if (!template) {
      const templateContent = fs.readFileSync(
        path.join(this.templatesPath, `${templateName}.hbs`),
        'utf8',
      );
      template = Handlebars.compile(templateContent);
      this.compiledTemplates.set(templateName, template);
    }
    return template(data);
  }
}
