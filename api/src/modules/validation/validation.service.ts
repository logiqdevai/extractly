import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentStatus } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { typedConfig } from '@/shared/config/app-config';
import {
  IssueSeverities,
  type DocumentIssue,
} from '@/shared/interfaces/batch-column.interface';
import {
  parseBatchColumns,
  parseIssues,
  toJson,
} from '@/shared/utils/batch-columns.utils';
import { validateDocumentFields } from './utils/document-validation.utils';
import {
  detectDuplicateFiles,
  detectDuplicateRecords,
} from './utils/duplicate-detection.utils';

export interface ChangedDocument {
  id: string;
  status: DocumentStatus;
}

const EXTRACTED_STATUSES: DocumentStatus[] = [
  DocumentStatus.COMPLETED,
  DocumentStatus.NEEDS_REVIEW,
];

@Injectable()
export class ValidationService {
  private readonly logger = new Logger(ValidationService.name);
  private readonly queues = new Map<string, Promise<ChangedDocument[]>>();
  private readonly confidenceThreshold: number;
  private readonly amountTolerance: number;

  constructor(
    private readonly prisma: PrismaService,
    config: ConfigService,
  ) {
    const typed = typedConfig(config);
    this.confidenceThreshold = typed.get('REVIEW_CONFIDENCE_THRESHOLD', {
      infer: true,
    });
    this.amountTolerance = typed.get('AMOUNT_TOLERANCE', { infer: true });
  }

  get threshold(): number {
    return this.confidenceThreshold;
  }

  /**
   * Re-runs every validation rule for a batch: field rules on every record, duplicate checks across all
   * records of the batch, and the same-file check across documents. Issues and counters are stored on each
   * record; each document gets the totals of its records and Completed / Needs Review. Runs are serialized
   * per batch. Returns the documents whose status changed.
   */
  async revalidateBatch(batchId: string): Promise<ChangedDocument[]> {
    const previous = this.queues.get(batchId) ?? Promise.resolve([]);
    const next = previous.catch(() => []).then(() => this.run(batchId));
    this.queues.set(batchId, next);
    try {
      return await next;
    } finally {
      if (this.queues.get(batchId) === next) this.queues.delete(batchId);
    }
  }

  private async run(batchId: string): Promise<ChangedDocument[]> {
    const batch = await this.prisma.batch.findUnique({
      where: { id: batchId },
      select: { columns: true, date_format: true },
    });
    if (!batch) return [];

    const columns = parseBatchColumns(batch.columns);
    const [documents, records] = await Promise.all([
      this.prisma.document.findMany({
        where: { batch_id: batchId },
        orderBy: [{ created_at: 'asc' }, { id: 'asc' }],
        select: {
          id: true,
          file_name: true,
          content_hash: true,
          status: true,
          approved_at: true,
          record_count: true,
          issues: true,
          error_count: true,
          warning_count: true,
          missing_count: true,
          low_confidence_count: true,
          is_duplicate: true,
        },
      }),
      // Only documents whose data has been read take part in record checks.
      this.prisma.documentRecord.findMany({
        where: {
          batch_id: batchId,
          document: { status: { in: EXTRACTED_STATUSES } },
        },
        orderBy: [{ document_id: 'asc' }, { position: 'asc' }],
        select: {
          id: true,
          document_id: true,
          label: true,
          issues: true,
          error_count: true,
          warning_count: true,
          missing_count: true,
          low_confidence_count: true,
          is_duplicate: true,
          fields: {
            select: {
              column_key: true,
              value: true,
              confidence: true,
              mapping_uncertain: true,
              is_edited: true,
            },
          },
        },
      }),
    ]);

    const fileNames = new Map(
      documents.map((document) => [document.id, document.file_name]),
    );
    const fileIssues = detectDuplicateFiles(documents);
    const recordDuplicates = detectDuplicateRecords(
      columns,
      records.map((record) => ({
        id: record.id,
        name: `${fileNames.get(record.document_id) ?? ''} · ${record.label}`,
        values: Object.fromEntries(
          record.fields.map((field) => [field.column_key, field.value]),
        ),
      })),
    );

    interface Totals {
      records: number;
      errors: number;
      warnings: number;
      missing: number;
      low_confidence: number;
      duplicate: boolean;
    }
    const totals = new Map<string, Totals>();
    const recordUpdates: (() => Promise<unknown>)[] = [];

    for (const record of records) {
      const duplicates = recordDuplicates.get(record.id) ?? [];
      const fieldResult = validateDocumentFields(columns, record.fields, {
        confidence_threshold: this.confidenceThreshold,
        amount_tolerance: this.amountTolerance,
        date_format: batch.date_format,
      });
      const issues = [...fieldResult.issues, ...duplicates];
      const errorCount = issues.filter(
        (issue) => issue.severity === IssueSeverities.ERROR,
      ).length;
      const warningCount = issues.length - errorCount;

      const total = totals.get(record.document_id) ?? {
        records: 0,
        errors: 0,
        warnings: 0,
        missing: 0,
        low_confidence: 0,
        duplicate: false,
      };
      total.records += 1;
      total.errors += errorCount;
      total.warnings += warningCount;
      total.missing += fieldResult.missing_count;
      total.low_confidence += fieldResult.low_confidence_count;
      total.duplicate ||= duplicates.length > 0;
      totals.set(record.document_id, total);

      const unchanged =
        errorCount === record.error_count &&
        warningCount === record.warning_count &&
        fieldResult.missing_count === record.missing_count &&
        fieldResult.low_confidence_count === record.low_confidence_count &&
        duplicates.length > 0 === record.is_duplicate &&
        JSON.stringify(issues) === JSON.stringify(parseIssues(record.issues));
      if (unchanged) continue;
      recordUpdates.push(() =>
        // updateMany: a record replaced by a new reading meanwhile is simply skipped.
        this.prisma.documentRecord.updateMany({
          where: { id: record.id },
          data: {
            issues: toJson(issues),
            error_count: errorCount,
            warning_count: warningCount,
            missing_count: fieldResult.missing_count,
            low_confidence_count: fieldResult.low_confidence_count,
            is_duplicate: duplicates.length > 0,
          },
        }),
      );
    }

    const changed: ChangedDocument[] = [];
    const documentUpdates: (() => Promise<unknown>)[] = [];

    for (const document of documents) {
      const hasData = EXTRACTED_STATUSES.includes(document.status);
      const issues: DocumentIssue[] = fileIssues.get(document.id) ?? [];
      const total = (hasData && totals.get(document.id)) || null;
      const fileErrors = issues.filter(
        (issue) => issue.severity === IssueSeverities.ERROR,
      ).length;
      const errorCount = fileErrors + (total?.errors ?? 0);
      const warningCount = issues.length - fileErrors + (total?.warnings ?? 0);
      const missingCount = total?.missing ?? 0;
      const lowConfidenceCount = total?.low_confidence ?? 0;
      const isDuplicate = issues.length > 0 || !!total?.duplicate;
      const recordCount = hasData
        ? (total?.records ?? 0)
        : document.record_count;
      const status = hasData
        ? errorCount + warningCount > 0
          ? DocumentStatus.NEEDS_REVIEW
          : DocumentStatus.COMPLETED
        : document.status;
      const approvedAt = errorCount > 0 ? null : document.approved_at;

      const unchanged =
        status === document.status &&
        errorCount === document.error_count &&
        warningCount === document.warning_count &&
        missingCount === document.missing_count &&
        lowConfidenceCount === document.low_confidence_count &&
        isDuplicate === document.is_duplicate &&
        recordCount === document.record_count &&
        approvedAt === document.approved_at &&
        JSON.stringify(issues) === JSON.stringify(parseIssues(document.issues));
      if (unchanged) continue;

      if (status !== document.status) changed.push({ id: document.id, status });
      documentUpdates.push(() =>
        // Conditional on the status we read, so a document picked up for reprocessing meanwhile is left alone.
        this.prisma.document.updateMany({
          where: { id: document.id, status: document.status },
          data: {
            status,
            issues: toJson(issues),
            record_count: recordCount,
            error_count: errorCount,
            warning_count: warningCount,
            missing_count: missingCount,
            low_confidence_count: lowConfidenceCount,
            is_duplicate: isDuplicate,
            approved_at: approvedAt,
          },
        }),
      );
    }

    await runLimited([...recordUpdates, ...documentUpdates], 20);
    if (recordUpdates.length + documentUpdates.length > 0) {
      this.logger.debug?.({
        event: 'validation.batch_revalidated',
        batch_id: batchId,
        records_updated: recordUpdates.length,
        documents_updated: documentUpdates.length,
      });
    }
    return changed;
  }
}

/** Runs the tasks at most `limit` at a time (a batch can hold thousands of records). */
async function runLimited(
  tasks: (() => Promise<unknown>)[],
  limit: number,
): Promise<void> {
  for (let start = 0; start < tasks.length; start += limit) {
    await Promise.all(tasks.slice(start, start + limit).map((task) => task()));
  }
}
