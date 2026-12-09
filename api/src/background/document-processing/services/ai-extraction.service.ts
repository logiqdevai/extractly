import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { type DateFormat, FieldChangeSource } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { typedConfig } from '@/shared/config/app-config';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';
import { toJson } from '@/shared/utils/batch-columns.utils';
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
  file_name: string;
}

export interface ExtractionOutcome {
  /** Records (rows) the document holds after this reading. */
  record_count: number;
}

interface FoundRecord {
  fields: MappedField[];
  /** The pages of the AI call this record came from (used when its fields name no page). */
  window_pages: number[];
}

/**
 * Asks the AI for the template's fields (Structured Outputs) and stores the values. A file can hold
 * several records (a PDF with many invoices, a register with a line per invoice): each becomes a record of
 * this document, reviewed and exported as its own row. Reading again updates the records by position, so
 * the change history stays meaningful. Every run is kept, and every value change is written to the history.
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
          tx.documentRecord.findMany({
            where: { document_id: document.id },
            select: {
              id: true,
              position: true,
              fields: { select: { column_key: true, value: true } },
            },
          }),
          tx.extractionRun.count({ where: { document_id: document.id } }),
        ]);
        const existingByPosition = new Map(
          existing.map((record) => [record.position, record]),
        );
        const source =
          previousRuns > 0
            ? FieldChangeSource.AI_REEXTRACTION
            : FieldChangeSource.AI_EXTRACTION;

        const newRecords: {
          id: string;
          document_id: string;
          batch_id: string;
          position: number;
          label: string;
          page_number: number | null;
        }[] = [];
        const fields: {
          record_id: string;
          column_key: string;
          ai_value: string | null;
          value: string | null;
          confidence: number | null;
          page_number: number | null;
          source_label: string | null;
          mapping_uncertain: boolean;
          is_edited: boolean;
        }[] = [];
        const changes: {
          document_id: string;
          record_id: string;
          record_position: number;
          batch_id: string;
          column_key: string;
          column_name: string;
          old_value: string | null;
          new_value: string | null;
          source: FieldChangeSource;
        }[] = [];

        for (const [index, record] of chosen.entries()) {
          const position = index + 1;
          const label = `Record ${position}`;
          const named = record.fields
            .filter(
              (field) => field.value !== null && field.page_number !== null,
            )
            .map((field) => field.page_number as number);
          const pageNumber =
            Math.min(...(named.length ? named : record.window_pages)) || null;
          const before = existingByPosition.get(position);
          const recordId = before?.id ?? randomUUID();
          if (before) {
            await tx.documentRecord.update({
              where: { id: recordId },
              data: {
                label,
                page_number: Number.isFinite(pageNumber) ? pageNumber : null,
              },
            });
          } else {
            newRecords.push({
              id: recordId,
              document_id: document.id,
              batch_id: document.batch_id,
              position,
              label,
              page_number: Number.isFinite(pageNumber) ? pageNumber : null,
            });
          }
          const oldValues = new Map(
            (before?.fields ?? []).map((field) => [
              field.column_key,
              field.value,
            ]),
          );
          for (const field of record.fields) {
            fields.push({
              record_id: recordId,
              column_key: field.column_key,
              ai_value: field.ai_value,
              value: field.value,
              confidence: field.confidence,
              page_number: field.page_number,
              source_label: field.source_label,
              mapping_uncertain: field.mapping_uncertain,
              is_edited: false,
            });
            const old = oldValues.get(field.column_key) ?? null;
            if (old !== field.value) {
              changes.push({
                document_id: document.id,
                record_id: recordId,
                record_position: position,
                batch_id: document.batch_id,
                column_key: field.column_key,
                column_name:
                  namesByKey.get(field.column_key) ?? field.column_key,
                old_value: old,
                new_value: field.value,
                source,
              });
            }
          }
        }

        // Records this reading no longer finds are removed (their history stays on the document).
        await tx.documentRecord.deleteMany({
          where: { document_id: document.id, position: { gt: chosen.length } },
        });
        await tx.extractedField.deleteMany({
          where: { record: { document_id: document.id } },
        });
        for (const part of chunk(newRecords, 1000))
          await tx.documentRecord.createMany({ data: part });
        for (const part of chunk(fields, 2000))
          await tx.extractedField.createMany({ data: part });
        for (const part of chunk(changes, 2000))
          await tx.fieldChange.createMany({ data: part });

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
        await tx.document.update({
          where: { id: document.id },
          data: { record_count: chosen.length },
        });
        return { record_count: chosen.length };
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
