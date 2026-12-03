import { DateFormat } from 'generated/prisma';
import { IssueCodes } from '@/shared/interfaces/batch-column.interface';
import { INVOICE_COLUMNS, VALID_INVOICE } from '@/test-support/columns.fixture';
import {
  type FieldForValidation,
  validateDocumentFields,
} from './document-validation.utils';
import {
  type DocumentForDuplicates,
  detectDuplicates,
} from './duplicate-detection.utils';

const options = {
  confidence_threshold: 0.8,
  amount_tolerance: 0.02,
  date_format: DateFormat.DD_MM_YYYY,
};

function fieldsFrom(
  values: Record<string, string | null>,
  extra: Partial<FieldForValidation> = {},
): FieldForValidation[] {
  return Object.entries(values).map(([column_key, value]) => ({
    column_key,
    value,
    confidence: 0.95,
    mapping_uncertain: false,
    is_edited: false,
    ...extra,
  }));
}

const codes = (
  values: Record<string, string | null>,
  extra?: Partial<FieldForValidation>,
) =>
  validateDocumentFields(
    INVOICE_COLUMNS,
    fieldsFrom(values, extra),
    options,
  ).issues.map((issue) => issue.code);

describe('validateDocumentFields', () => {
  it('finds no issues in a valid invoice', () => {
    expect(codes(VALID_INVOICE)).toEqual([]);
  });

  it('flags missing required values as errors and counts them', () => {
    const result = validateDocumentFields(
      INVOICE_COLUMNS,
      fieldsFrom({ ...VALID_INVOICE, 'c-number': null, 'c-total': '  ' }),
      options,
    );
    expect(result.missing_count).toBe(2);
    expect(
      result.issues.filter(
        (issue) => issue.code === IssueCodes.REQUIRED_MISSING,
      ),
    ).toHaveLength(2);
    expect(
      result.issues.every(
        (issue) =>
          issue.severity === 'error' ||
          issue.code !== IssueCodes.REQUIRED_MISSING,
      ),
    ).toBe(true);
  });

  it('flags invalid dates and numbers as errors', () => {
    const issues = validateDocumentFields(
      INVOICE_COLUMNS,
      fieldsFrom({ ...VALID_INVOICE, 'c-date': '31/02/2026', 'c-net': 'abc' }),
      options,
    ).issues;
    expect(
      issues.find((issue) => issue.code === IssueCodes.INVALID_DATE)?.severity,
    ).toBe('error');
    expect(
      issues.find((issue) => issue.code === IssueCodes.INVALID_NUMBER)
        ?.severity,
    ).toBe('error');
  });

  it('warns about amounts with more than two decimals', () => {
    expect(
      codes({ ...VALID_INVOICE, 'c-vat': '24.005', 'c-total': '124.005' }),
    ).toContain(IssueCodes.INVALID_AMOUNT);
  });

  it('warns about invalid VAT numbers', () => {
    expect(codes({ ...VALID_INVOICE, 'c-vat-no': '094014202' })).toContain(
      IssueCodes.INVALID_VAT_NUMBER,
    );
  });

  it('warns when net + VAT does not match the total', () => {
    expect(codes({ ...VALID_INVOICE, 'c-total': '130.00' })).toContain(
      IssueCodes.TOTAL_MISMATCH,
    );
    expect(codes({ ...VALID_INVOICE, 'c-total': '124.01' })).not.toContain(
      IssueCodes.TOTAL_MISMATCH,
    );
  });

  it('warns about low confidence and uncertain mapping', () => {
    const result = validateDocumentFields(
      INVOICE_COLUMNS,
      fieldsFrom(VALID_INVOICE, { confidence: 0.5, mapping_uncertain: true }),
      options,
    );
    expect(result.low_confidence_count).toBe(INVOICE_COLUMNS.length);
    expect(result.issues.map((issue) => issue.code)).toContain(
      IssueCodes.UNCERTAIN_MAPPING,
    );
  });

  it('stops confidence warnings once the user has edited the value', () => {
    expect(
      codes(VALID_INVOICE, {
        confidence: 0.2,
        mapping_uncertain: true,
        is_edited: true,
      }),
    ).toEqual([]);
  });
});

describe('detectDuplicates', () => {
  const doc = (
    id: string,
    values: Record<string, string | null>,
    hash = id,
  ): DocumentForDuplicates => ({
    id,
    file_name: `${id}.pdf`,
    content_hash: hash,
    has_data: true,
    values,
  });

  it('flags the same file uploaded twice', () => {
    const result = detectDuplicates(INVOICE_COLUMNS, [
      doc('a', {}, 'h1'),
      doc('b', {}, 'h1'),
      doc('c', {}, 'h2'),
    ]);
    expect(result.get('a')?.[0]).toMatchObject({
      code: IssueCodes.DUPLICATE_FILE,
      related_document_ids: ['b'],
    });
    expect(result.get('c')).toEqual([]);
  });

  it('flags the same supplier + invoice number + total as a possible duplicate', () => {
    const result = detectDuplicates(INVOICE_COLUMNS, [
      doc('a', VALID_INVOICE),
      doc('b', {
        ...VALID_INVOICE,
        'c-vat-no': '094014201',
        'c-number': 'τιμ 1001',
      }),
    ]);
    expect(result.get('a')?.map((issue) => issue.code)).toContain(
      IssueCodes.POSSIBLE_DUPLICATE,
    );
    expect(result.get('b')?.map((issue) => issue.code)).toContain(
      IssueCodes.POSSIBLE_DUPLICATE,
    );
  });

  it('flags a repeated invoice number with a different total', () => {
    const result = detectDuplicates(INVOICE_COLUMNS, [
      doc('a', VALID_INVOICE),
      doc('b', { ...VALID_INVOICE, 'c-total': '500.00' }),
    ]);
    expect(result.get('a')?.map((issue) => issue.code)).toEqual([
      IssueCodes.DUPLICATE_INVOICE_NUMBER,
    ]);
  });

  it('does not flag different invoices', () => {
    const result = detectDuplicates(INVOICE_COLUMNS, [
      doc('a', VALID_INVOICE),
      doc('b', { ...VALID_INVOICE, 'c-number': 'ΤΙΜ-1002' }),
    ]);
    expect([...result.values()].flat()).toEqual([]);
  });

  it('ignores documents without extracted data for record checks', () => {
    const result = detectDuplicates(INVOICE_COLUMNS, [
      doc('a', VALID_INVOICE),
      { ...doc('b', VALID_INVOICE), has_data: false },
    ]);
    expect([...result.values()].flat()).toEqual([]);
  });
});
