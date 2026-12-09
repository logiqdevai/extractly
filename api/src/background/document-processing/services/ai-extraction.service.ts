import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import {
  type DateFormat,
  DocumentStatus,
  FieldChangeSource,
  PageTextSource,
} from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { typedConfig } from '@/shared/config/app-config';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';
import { toJson } from '@/shared/utils/batch-columns.utils';
import { sanitizeFileName, sha256 } from '@/shared/utils/files/file-type.utils';
import { OpenAiService } from '@/integrations/openai/services/openai.service';
import { ProcessingError } from '../processing.errors';
import {
  type AiExtractionResponse,
  buildExtractionPrompt,
  buildExtractionSchema,
  buildWindows,
  EXTRACTION_SYSTEM_PROMPT,
  mapExtraction,
  type MappedField,
  type PageText,
  SPREADSHEET_WINDOW_CHARS,
} from '../utils/extraction-schema.utils';

/** A very long file is refused instead of running up an unbounded number of AI calls. */
const MAX_WINDOWS = 60;
const WINDOW_CONCURRENCY = 4;

export interface ExtractionTarget {
  id: string;
  batch_id: string;
  user_id: string;
  file_name: string;
  file_type: string;
  mime_type: string;
  size_bytes: number;
  content_hash: string;
}

export interface ExtractionOutcome {
  /** Extra rows created because the file holds several records (invoices, spreadsheet lines). */
  created_document_ids: string[];
}

interface FoundRecord {
  fields: MappedField[];
  /** The pages of the AI call this record came from (used when its fields name no page). */
  window_pages: number[];
}

/**
 * Asks the AI for the template's fields (Structured Outputs) and stores the values. A file can hold
 * several records (a PDF with many invoices, a register with a line per invoice): the first fills this
 * document and every other one becomes its own document, so each is reviewed and exported as its own row.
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
  ): Promise<ExtractionOutcome> {
    // Every file is read in small parts: a long register (spreadsheet or PDF) would overflow one AI answer.
    const windows = buildWindows(
      pages,
      Math.min(SPREADSHEET_WINDOW_CHARS, this.maxChars),
    );
    if (windows.length > MAX_WINDOWS) {
      throw new ProcessingError(
        'This file is too long to read in one go. Split it into smaller files.',
        false,
      );
    }
    const lastPage = Math.max(1, ...pages.map((page) => page.page_number));
    const schema = buildExtractionSchema(columns);

    const records: FoundRecord[] = [];
    const results: AiExtractionResponse[] = [];
    let inputTokens: number | null = null;
    let outputTokens: number | null = null;
    let model = '';
    // Windows are read WINDOW_CONCURRENCY at a time (answers keep the document order), so a long register takes
    // about as long as its slowest part instead of the sum of all parts.
    for (let start = 0; start < windows.length; start += WINDOW_CONCURRENCY) {
      const batch = windows.slice(start, start + WINDOW_CONCURRENCY);
      const answers = await Promise.all(
        batch.map((windowPages, offset) => {
          const { prompt } = buildExtractionPrompt(
            columns,
            windowPages,
            document.file_name,
            this.maxChars,
            { index: start + offset + 1, total: windows.length },
          );
          return this.openAi.structured<AiExtractionResponse>({
            operation: 'extract',
            reference: document.id,
            system: EXTRACTION_SYSTEM_PROMPT,
            user: prompt,
            schema_name: 'document_records',
            schema,
          });
        }),
      );
      for (const [offset, { data, usage }] of answers.entries()) {
        const windowPages = batch[offset];
        results.push(data);
        model = usage.model;
        if (usage.input_tokens !== null)
          inputTokens = (inputTokens ?? 0) + usage.input_tokens;
        if (usage.output_tokens !== null)
          outputTokens = (outputTokens ?? 0) + usage.output_tokens;
        for (const record of data?.records ?? []) {
          records.push({
            fields: mapExtraction(columns, record, lastPage, dateFormat),
            window_pages: windowPages.map((page) => page.page_number),
          });
        }
      }
    }

    // Empty records (a header, a stray line) are dropped; at least one record is always kept.
    const meaningful = records.filter((record) =>
      record.fields.some((field) => field.value !== null),
    );
    const chosen: FoundRecord[] = meaningful.length
      ? meaningful
      : [
          records[0] ?? {
            fields: mapExtraction(
              columns,
              { fields: {} },
              lastPage,
              dateFormat,
            ),
            window_pages: [],
          },
        ];
    const mapped = chosen[0].fields;
    const usage = {
      model,
      input_tokens: inputTokens,
      output_tokens: outputTokens,
    };
    const allRecords = results.flatMap((result) => result?.records ?? []);
    // Keep the raw answer of normal files; a long register would store megabytes, so only its size is kept.
    const data =
      allRecords.length <= 50
        ? { records: allRecords }
        : { record_count: allRecords.length, note: 'Raw answer not kept' };
    const namesByKey = new Map(
      columns.map((column) => [column.key, column.name]),
    );

    return this.prisma.$transaction(
      async (tx): Promise<ExtractionOutcome> => {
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

        // More records than the first: only on the first reading, so re-reading never multiplies rows.
        const extras = previousRuns === 0 ? chosen.slice(1) : [];
        if (extras.length === 0) return { created_document_ids: [] };

        const now = new Date();
        const pageByNumber = new Map(
          pages.map((page) => [page.page_number, page]),
        );
        const created = extras.map((record, index) => {
          const named = record.fields
            .filter(
              (field) => field.value !== null && field.page_number !== null,
            )
            .map((field) => field.page_number as number);
          const wanted = [
            ...new Set(named.length ? named : record.window_pages),
          ]
            .filter((number) => pageByNumber.has(number))
            .sort((a, b) => a - b);
          return {
            id: randomUUID(),
            record,
            number: index + 2,
            pages: wanted.map((number) => pageByNumber.get(number) as PageText),
          };
        });

        // Extra rows sit right after the file they came from, in order.
        const origin = await tx.document.findUnique({
          where: { id: document.id },
          select: { created_at: true },
        });
        const base = (origin?.created_at ?? now).getTime();
        await tx.document.update({
          where: { id: document.id },
          data: {
            file_name: sanitizeFileName(`${document.file_name} · record 1`),
          },
        });
        for (const part of chunk(created, 500)) {
          await tx.document.createMany({
            data: part.map((item) => ({
              id: item.id,
              batch_id: document.batch_id,
              user_id: document.user_id,
              created_at: new Date(base + item.number - 1),
              file_name: sanitizeFileName(
                `${document.file_name} · record ${item.number}`,
              ),
              file_type: document.file_type,
              mime_type: document.mime_type,
              size_bytes: Math.ceil(document.size_bytes / chosen.length),
              page_count: item.pages.length,
              content_hash: sha256(
                Buffer.from(`${document.content_hash}:record:${item.number}`),
              ),
              status: DocumentStatus.NEEDS_REVIEW,
              text_extracted_at: now,
              processed_at: now,
              needs_file: false,
            })),
          });
          await tx.documentPage.createMany({
            data: part.flatMap((item) =>
              item.pages.map((page) => ({
                document_id: item.id,
                page_number: page.page_number,
                text: page.text,
                source: page.source ?? PageTextSource.TEXT_LAYER,
              })),
            ),
          });
        }
        for (const part of chunk(created, 300)) {
          await tx.extractedField.createMany({
            data: part.flatMap((item) =>
              item.record.fields.map((field) => ({
                document_id: item.id,
                column_key: field.column_key,
                ai_value: field.ai_value,
                value: field.value,
                confidence: field.confidence,
                page_number: field.page_number,
                source_label: field.source_label,
                mapping_uncertain: field.mapping_uncertain,
                is_edited: false,
              })),
            ),
          });
        }
        return { created_document_ids: created.map((item) => item.id) };
      },
      { timeout: 120_000, maxWait: 10_000 },
    );
  }
}

function chunk<T>(items: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, index * size + size),
  );
}
