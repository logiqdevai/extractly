import { ColumnSemantic, ColumnType, DateFormat } from 'generated/prisma';
import {
  type BatchColumn,
  type DocumentIssue,
  IssueCodes,
  IssueSeverities,
} from '@/shared/interfaces/batch-column.interface';
import {
  decimalPlaces,
  parseDate,
  parseNumber,
} from '@/shared/utils/values/value-parsing.utils';
import { checkVatNumber } from '@/shared/utils/values/vat-number.utils';

export interface FieldForValidation {
  column_key: string;
  value: string | null;
  confidence: number | null;
  mapping_uncertain: boolean;
  is_edited: boolean;
}

export interface ValidationOptions {
  confidence_threshold: number;
  amount_tolerance: number;
  date_format: DateFormat;
}

export interface FieldValidationResult {
  issues: DocumentIssue[];
  missing_count: number;
  low_confidence_count: number;
}

const NUMERIC_TYPES: ColumnType[] = [
  ColumnType.NUMBER,
  ColumnType.AMOUNT,
  ColumnType.PERCENTAGE,
];

function isEmpty(
  value: string | null | undefined,
): value is null | undefined | '' {
  return value === null || value === undefined || value.trim() === '';
}

function formatAmount(value: number): string {
  return value.toFixed(2);
}

/** Field-level and cross-field checks for one document (duplicates are checked batch-wide elsewhere). */
export function validateDocumentFields(
  columns: BatchColumn[],
  fields: FieldForValidation[],
  options: ValidationOptions,
): FieldValidationResult {
  const issues: DocumentIssue[] = [];
  let missingCount = 0;
  let lowConfidenceCount = 0;
  const byKey = new Map(fields.map((field) => [field.column_key, field]));

  for (const column of columns) {
    const field = byKey.get(column.key);
    const value = field?.value ?? null;

    if (isEmpty(value)) {
      if (column.required) {
        missingCount += 1;
        issues.push({
          code: IssueCodes.REQUIRED_MISSING,
          severity: IssueSeverities.ERROR,
          column_key: column.key,
          message: `${column.name} is required but was not found.`,
        });
      }
      continue;
    }

    if (
      column.type === ColumnType.DATE &&
      !parseDate(value, options.date_format).ok
    ) {
      issues.push({
        code: IssueCodes.INVALID_DATE,
        severity: IssueSeverities.ERROR,
        column_key: column.key,
        message: `${column.name} "${value}" is not a valid date.`,
      });
    }

    if (NUMERIC_TYPES.includes(column.type)) {
      const parsed = parseNumber(
        column.type === ColumnType.PERCENTAGE ? value.replace(/%$/, '') : value,
      );
      if (!parsed.ok) {
        issues.push({
          code: IssueCodes.INVALID_NUMBER,
          severity: IssueSeverities.ERROR,
          column_key: column.key,
          message: `${column.name} "${value}" is not a valid number.`,
        });
      } else if (
        column.type === ColumnType.AMOUNT &&
        decimalPlaces(parsed.value) > 2
      ) {
        issues.push({
          code: IssueCodes.INVALID_AMOUNT,
          severity: IssueSeverities.WARNING,
          column_key: column.key,
          message: `${column.name} has more than 2 decimal places.`,
        });
      }
    }

    if (
      (column.semantic === ColumnSemantic.SUPPLIER_VAT ||
        column.semantic === ColumnSemantic.CUSTOMER_VAT) &&
      !checkVatNumber(value).valid
    ) {
      issues.push({
        code: IssueCodes.INVALID_VAT_NUMBER,
        severity: IssueSeverities.WARNING,
        column_key: column.key,
        message: `${column.name} "${value}" does not look like a valid VAT number.`,
      });
    }

    if (field && !field.is_edited) {
      if (
        field.confidence !== null &&
        field.confidence < options.confidence_threshold
      ) {
        lowConfidenceCount += 1;
        issues.push({
          code: IssueCodes.LOW_CONFIDENCE,
          severity: IssueSeverities.WARNING,
          column_key: column.key,
          message: `${column.name}: the AI is only ${Math.round(field.confidence * 100)}% sure. Please check it.`,
        });
      }
      if (field.mapping_uncertain) {
        issues.push({
          code: IssueCodes.UNCERTAIN_MAPPING,
          severity: IssueSeverities.WARNING,
          column_key: column.key,
          message: `${column.name}: not sure the value found belongs in this column. Please check it.`,
        });
      }
    }
  }

  issues.push(...checkTotals(columns, byKey, options.amount_tolerance));

  return {
    issues,
    missing_count: missingCount,
    low_confidence_count: lowConfidenceCount,
  };
}

function amountFor(
  columns: BatchColumn[],
  byKey: Map<string, FieldForValidation>,
  semantic: ColumnSemantic,
): { column: BatchColumn; amount: number } | null {
  const column = columns.find((candidate) => candidate.semantic === semantic);
  if (!column) return null;
  const value = byKey.get(column.key)?.value;
  if (isEmpty(value)) return null;
  const parsed = parseNumber(value);
  return parsed.ok ? { column, amount: parsed.value } : null;
}

/** Net + VAT should equal Total within a small rounding tolerance. */
export function checkTotals(
  columns: BatchColumn[],
  byKey: Map<string, FieldForValidation>,
  tolerance: number,
): DocumentIssue[] {
  const net = amountFor(columns, byKey, ColumnSemantic.NET_AMOUNT);
  const vat = amountFor(columns, byKey, ColumnSemantic.VAT_AMOUNT);
  const total = amountFor(columns, byKey, ColumnSemantic.TOTAL_AMOUNT);
  if (!net || !vat || !total) return [];

  const expected = net.amount + vat.amount;
  if (Math.abs(expected - total.amount) <= tolerance + 1e-9) return [];

  return [
    {
      code: IssueCodes.TOTAL_MISMATCH,
      severity: IssueSeverities.WARNING,
      column_key: total.column.key,
      message: `${net.column.name} (${formatAmount(net.amount)}) + ${vat.column.name} (${formatAmount(vat.amount)}) = ${formatAmount(expected)}, but ${total.column.name} is ${formatAmount(total.amount)}.`,
    },
  ];
}
