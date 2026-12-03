import { ColumnSemantic, ColumnType } from 'generated/prisma';
import type { Prisma } from 'generated/prisma';
import type {
  BatchColumn,
  DocumentIssue,
} from '../interfaces/batch-column.interface';

const COLUMN_TYPES = new Set<string>(Object.values(ColumnType));
const SEMANTICS = new Set<string>(Object.values(ColumnSemantic));

/** Reads the column snapshot stored on a batch, dropping anything malformed. */
export function parseBatchColumns(json: Prisma.JsonValue): BatchColumn[] {
  if (!Array.isArray(json)) return [];
  return json
    .filter(
      (item): item is Prisma.JsonObject =>
        !!item && typeof item === 'object' && !Array.isArray(item),
    )
    .map((item, index) => ({
      key: String(item.key ?? ''),
      name: String(item.name ?? ''),
      type: (COLUMN_TYPES.has(String(item.type))
        ? item.type
        : ColumnType.TEXT) as ColumnType,
      semantic: (SEMANTICS.has(String(item.semantic))
        ? item.semantic
        : ColumnSemantic.GENERIC) as ColumnSemantic,
      required: item.required === true,
      description:
        typeof item.description === 'string' ? item.description : null,
      position: typeof item.position === 'number' ? item.position : index,
    }))
    .filter((column) => column.key && column.name)
    .sort((a, b) => a.position - b.position);
}

export function parseIssues(json: Prisma.JsonValue): DocumentIssue[] {
  return Array.isArray(json) ? (json as unknown as DocumentIssue[]) : [];
}

export function toJson<T>(value: T): Prisma.InputJsonValue {
  return value as unknown as Prisma.InputJsonValue;
}
