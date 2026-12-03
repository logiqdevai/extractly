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
import { detectDuplicates } from './utils/duplicate-detection.utils';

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
   * Re-runs every validation rule for a batch (field rules + batch-wide duplicate checks), stores the
   * issues and counters on each document and sets Completed / Needs Review. Runs are serialized per batch.
   * Returns the documents whose status changed.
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
    const documents = await this.prisma.document.findMany({
      where: { batch_id: batchId },
      orderBy: { created_at: 'asc' },
      select: {
        id: true,
        file_name: true,
        content_hash: true,
        status: true,
        approved_at: true,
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
    });

    const duplicateIssues = detectDuplicates(
      columns,
      documents.map((document) => ({
        id: document.id,
        file_name: document.file_name,
        content_hash: document.content_hash,
        has_data: EXTRACTED_STATUSES.includes(document.status),
        values: Object.fromEntries(
          document.fields.map((field) => [field.column_key, field.value]),
        ),
      })),
    );

    const changed: ChangedDocument[] = [];
    const updates: Promise<unknown>[] = [];

    for (const document of documents) {
      const duplicates = duplicateIssues.get(document.id) ?? [];
      const hasData = EXTRACTED_STATUSES.includes(document.status);
      const fieldResult = hasData
        ? validateDocumentFields(columns, document.fields, {
            confidence_threshold: this.confidenceThreshold,
            amount_tolerance: this.amountTolerance,
            date_format: batch.date_format,
          })
        : {
            issues: [] as DocumentIssue[],
            missing_count: 0,
            low_confidence_count: 0,
          };

      const issues = [...fieldResult.issues, ...duplicates];
      const errorCount = issues.filter(
        (issue) => issue.severity === IssueSeverities.ERROR,
      ).length;
      const warningCount = issues.length - errorCount;
      const status = hasData
        ? issues.length > 0
          ? DocumentStatus.NEEDS_REVIEW
          : DocumentStatus.COMPLETED
        : document.status;
      const approvedAt = errorCount > 0 ? null : document.approved_at;

      const unchanged =
        status === document.status &&
        errorCount === document.error_count &&
        warningCount === document.warning_count &&
        fieldResult.missing_count === document.missing_count &&
        fieldResult.low_confidence_count === document.low_confidence_count &&
        duplicates.length > 0 === document.is_duplicate &&
        approvedAt === document.approved_at &&
        JSON.stringify(issues) === JSON.stringify(parseIssues(document.issues));
      if (unchanged) continue;

      if (status !== document.status) changed.push({ id: document.id, status });
      updates.push(
        // Conditional on the status we read, so a document picked up for reprocessing meanwhile is left alone.
        this.prisma.document.updateMany({
          where: { id: document.id, status: document.status },
          data: {
            status,
            issues: toJson(issues),
            error_count: errorCount,
            warning_count: warningCount,
            missing_count: fieldResult.missing_count,
            low_confidence_count: fieldResult.low_confidence_count,
            is_duplicate: duplicates.length > 0,
            approved_at: approvedAt,
          },
        }),
      );
    }

    await Promise.all(updates);
    if (updates.length > 0) {
      this.logger.debug?.({
        event: 'validation.batch_revalidated',
        batch_id: batchId,
        updated: updates.length,
      });
    }
    return changed;
  }
}
