import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import type { ResponseInputContent } from 'openai/resources/responses/responses';
import { typedConfig } from '@/shared/config/app-config';
import type { EnvConfig } from '@/shared/config/env/env.validation';
import { AiRequestError, toAiRequestError } from '../openai.errors';
import type {
  AiUsage,
  JsonSchema,
  OcrInput,
  OcrPageResult,
  OcrResult,
  StructuredRequest,
  StructuredResult,
} from '../interfaces/openai.interface';

const OCR_SYSTEM_PROMPT = [
  'You are an OCR engine for accounting documents (invoices, receipts, bills, credit notes).',
  'Transcribe ALL visible text exactly as printed, in its original language (Greek and English are common).',
  'Do not translate, correct, summarise or invent text. Keep numbers, dates, VAT numbers and invoice numbers character-for-character.',
  'Keep the reading order. Put each printed line on its own line. For tables, write one row per line with cells separated by " | ".',
  'If a page has no readable text, return an empty string for it.',
].join(' ');

const OCR_SCHEMA: JsonSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['pages'],
  properties: {
    pages: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['page_number', 'text'],
        properties: {
          page_number: {
            type: 'integer',
            description: '1-based page number within the supplied file',
          },
          text: { type: 'string' },
        },
      },
    },
  },
};

/**
 * The only place that talks to OpenAI. Called from background jobs only, never from an HTTP request.
 * Retries are left to the job's retry logic (maxRetries: 0 here).
 */
@Injectable()
export class OpenAiService {
  private readonly logger = new Logger(OpenAiService.name);
  private readonly client: OpenAI | null;
  private readonly model: string;
  private readonly ocrModel: string;
  private readonly reasoningEffort: EnvConfig['OPENAI_REASONING_EFFORT'];

  constructor(config: ConfigService) {
    const typed = typedConfig(config);
    const apiKey = typed.get('OPENAI_API_KEY', { infer: true });
    this.client = apiKey
      ? new OpenAI({
          apiKey,
          timeout: typed.get('OPENAI_TIMEOUT_MS', { infer: true }),
          maxRetries: 0,
        })
      : null;
    this.model = typed.get('OPENAI_MODEL', { infer: true });
    this.ocrModel =
      typed.get('OPENAI_OCR_MODEL', { infer: true }) || this.model;
    this.reasoningEffort = typed.get('OPENAI_REASONING_EFFORT', {
      infer: true,
    });
  }

  get extractionModel(): string {
    return this.model;
  }

  /** Reads the text of an image or of the pages of a (scanned) PDF chunk. */
  async ocr(input: OcrInput, reference?: string): Promise<OcrResult> {
    const content: ResponseInputContent[] = [];
    if (input.kind === 'image') {
      content.push({
        type: 'input_text',
        text: 'Transcribe this document image. It is page 1. Return exactly one page entry.',
      });
      content.push({
        type: 'input_image',
        detail: 'high',
        image_url: `data:${input.mime_type};base64,${input.data.toString('base64')}`,
      });
    } else {
      content.push({
        type: 'input_text',
        text: `Transcribe every page of this PDF. It has ${input.page_numbers.length} page(s); number them 1 to ${input.page_numbers.length} in order.`,
      });
      content.push({
        type: 'input_file',
        filename: 'document.pdf',
        file_data: `data:application/pdf;base64,${input.data.toString('base64')}`,
      });
    }

    const { data, usage } = await this.createStructured<{
      pages: OcrPageResult[];
    }>({
      model: this.ocrModel,
      operation: 'ocr',
      reference,
      system: OCR_SYSTEM_PROMPT,
      content,
      schemaName: 'ocr_pages',
      schema: OCR_SCHEMA,
    });

    const expected = input.kind === 'image' ? [1] : input.page_numbers;
    const byLocalNumber = new Map<number, string>();
    data.pages.forEach((page, index) => {
      const local =
        Number.isInteger(page.page_number) && page.page_number >= 1
          ? page.page_number
          : index + 1;
      byLocalNumber.set(
        local,
        `${byLocalNumber.get(local) ?? ''}${page.text ?? ''}`,
      );
    });

    const pages = expected.map((originalNumber, index) => ({
      page_number: originalNumber,
      text: (byLocalNumber.get(index + 1) ?? '').trim(),
    }));

    return { pages, usage };
  }

  /** Runs a prompt that must answer with JSON matching `schema` (OpenAI Structured Outputs, strict mode). */
  async structured<T>(
    request: StructuredRequest,
  ): Promise<StructuredResult<T>> {
    return this.createStructured<T>({
      model: this.model,
      operation: request.operation,
      reference: request.reference,
      system: request.system,
      content: [{ type: 'input_text', text: request.user }],
      schemaName: request.schema_name,
      schema: request.schema,
    });
  }

  private async createStructured<T>(params: {
    model: string;
    operation: string;
    reference?: string;
    system: string;
    content: ResponseInputContent[];
    schemaName: string;
    schema: JsonSchema;
  }): Promise<StructuredResult<T>> {
    if (!this.client) {
      throw new AiRequestError(
        'AI is not configured (OPENAI_API_KEY is missing).',
        false,
      );
    }

    const startedAt = Date.now();
    try {
      const response = await this.client.responses.create({
        model: params.model,
        instructions: params.system,
        input: [{ role: 'user', content: params.content }],
        text: {
          format: {
            type: 'json_schema',
            name: params.schemaName,
            schema: params.schema,
            strict: true,
          },
        },
        ...(this.reasoningEffort
          ? { reasoning: { effort: this.reasoningEffort } }
          : {}),
        store: false,
      });

      const usage: AiUsage = {
        model: params.model,
        input_tokens: response.usage?.input_tokens ?? null,
        output_tokens: response.usage?.output_tokens ?? null,
      };

      if (response.status === 'incomplete') {
        throw new AiRequestError(
          `The AI response was cut off (${response.incomplete_details?.reason ?? 'incomplete'}).`,
          false,
        );
      }

      const refusal = response.output
        .flatMap((item) => (item.type === 'message' ? item.content : []))
        .find((part) => part.type === 'refusal');
      if (refusal) {
        throw new AiRequestError(
          'The AI declined to process this document.',
          false,
        );
      }

      let data: T;
      try {
        data = JSON.parse(response.output_text) as T;
      } catch {
        throw new AiRequestError(
          'The AI returned an unreadable response.',
          true,
        );
      }

      this.logger.log({
        event: 'openai.request',
        operation: params.operation,
        reference: params.reference,
        model: params.model,
        status: 'ok',
        duration_ms: Date.now() - startedAt,
        input_tokens: usage.input_tokens,
        output_tokens: usage.output_tokens,
      });

      return { data, usage };
    } catch (error) {
      const aiError = toAiRequestError(error);
      this.logger.warn({
        event: 'openai.request',
        operation: params.operation,
        reference: params.reference,
        model: params.model,
        status: 'error',
        http_status: aiError.status,
        retryable: aiError.retryable,
        error: aiError.message,
        duration_ms: Date.now() - startedAt,
      });
      throw aiError;
    }
  }
}
