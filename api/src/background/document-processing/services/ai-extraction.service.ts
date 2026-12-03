import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { type DateFormat, FieldChangeSource } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { typedConfig } from '@/shared/config/app-config';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';
import { toJson } from '@/shared/utils/batch-columns.utils';
import { OpenAiService } from '@/integrations/openai/services/openai.service';
import {
  type AiExtractionResponse,
  buildExtractionPrompt,
  buildExtractionSchema,
  EXTRACTION_SYSTEM_PROMPT,
  mapExtraction,
  type PageText,
} from '../utils/extraction-schema.utils';

export interface ExtractionTarget {
  id: string;
  batch_id: string;
  file_name: string;
}

/**
 * Asks the AI for the template's fields (Structured Outputs) and stores the values.
 * Every run is kept, and every value change is written to the change history.
 */
@Injectable()
export class AiExtractionService {
  private readonly maxChars: number;

  constructor(
    private readonly prisma: PrismaService,
    private readonly openAi: OpenAiService,
    config: ConfigService,
  ) {
    this.maxChars = typedConfig(config).get('EXTRACTION_MAX_TEXT_CHARS', {
      infer: true,
    });
  }

  async extract(
    document: ExtractionTarget,
    columns: BatchColumn[],
    templateName: string,
    dateFormat: DateFormat,
    pages: PageText[],
  ): Promise<void> {
    const { prompt } = buildExtractionPrompt(
      columns,
      pages,
      document.file_name,
      this.maxChars,
    );
    const { data, usage } = await this.openAi.structured<AiExtractionResponse>({
      operation: 'extract',
      reference: document.id,
      system: EXTRACTION_SYSTEM_PROMPT,
      user: prompt,
      schema_name: 'document_fields',
      schema: buildExtractionSchema(columns),
    });

    const mapped = mapExtraction(columns, data, pages.length, dateFormat);
    const namesByKey = new Map(
      columns.map((column) => [column.key, column.name]),
    );

    await this.prisma.$transaction(async (tx) => {
      const [existing, previousRuns] = await Promise.all([
        tx.extractedField.findMany({ where: { document_id: document.id } }),
        tx.extractionRun.count({ where: { document_id: document.id } }),
      ]);
      const existingByKey = new Map(
        existing.map((field) => [field.column_key, field]),
      );
      const source =
        previousRuns > 0
          ? FieldChangeSource.AI_REEXTRACTION
          : FieldChangeSource.AI_EXTRACTION;

      const changes = mapped
        .filter((field) => {
          const before = existingByKey.get(field.column_key);
          return before ? before.value !== field.value : field.value !== null;
        })
        .map((field) => ({
          document_id: document.id,
          batch_id: document.batch_id,
          column_key: field.column_key,
          column_name: namesByKey.get(field.column_key) ?? field.column_key,
          old_value: existingByKey.get(field.column_key)?.value ?? null,
          new_value: field.value,
          source,
        }));

      for (const field of mapped) {
        const data = {
          ai_value: field.ai_value,
          value: field.value,
          confidence: field.confidence,
          page_number: field.page_number,
          source_label: field.source_label,
          mapping_uncertain: field.mapping_uncertain,
          is_edited: false,
        };
        await tx.extractedField.upsert({
          where: {
            document_id_column_key: {
              document_id: document.id,
              column_key: field.column_key,
            },
          },
          create: {
            document_id: document.id,
            column_key: field.column_key,
            ...data,
          },
          update: data,
        });
      }

      if (changes.length > 0)
        await tx.fieldChange.createMany({ data: changes });

      await tx.extractionRun.create({
        data: {
          document_id: document.id,
          model: usage.model,
          template_name: templateName,
          columns: toJson(columns),
          result: toJson(data),
          input_tokens: usage.input_tokens,
          output_tokens: usage.output_tokens,
        },
      });
    });
  }
}
