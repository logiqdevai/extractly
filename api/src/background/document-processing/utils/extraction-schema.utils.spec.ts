import { DateFormat } from 'generated/prisma';
import { INVOICE_COLUMNS } from '@/test-support/columns.fixture';
import {
  type AiField,
  buildExtractionSchema,
  buildWindows,
  buildExtractionPrompt,
  fieldKeys,
  mapExtraction,
} from './extraction-schema.utils';

const field = (
  value: string | null,
  extra: Partial<AiField> = {},
): AiField => ({
  value,
  confidence: 0.9,
  page: 1,
  source_label: null,
  uncertain: false,
  ...extra,
});

describe('buildExtractionSchema', () => {
  it('uses ASCII keys and requires every field (strict mode)', () => {
    const schema = buildExtractionSchema(INVOICE_COLUMNS) as any;
    const fields = schema.properties.records.items.properties.fields;
    expect(fields.required).toEqual(fieldKeys(INVOICE_COLUMNS));
    expect(
      Object.keys(fields.properties).every((key) => /^f\d+$/.test(key)),
    ).toBe(true);
    expect(fields.additionalProperties).toBe(false);
    expect(fields.properties.f1.required).toEqual([
      'value',
      'confidence',
      'page',
      'source_label',
      'uncertain',
    ]);
    expect(fields.properties.f1.description).toContain('Ημερομηνία');
  });
});

describe('buildExtractionPrompt', () => {
  it('includes page markers and every column', () => {
    const { prompt, truncated } = buildExtractionPrompt(
      INVOICE_COLUMNS,
      [
        { page_number: 1, text: 'ΤΙΜΟΛΟΓΙΟ 1001' },
        { page_number: 2, text: 'Σύνολο 124,00' },
      ],
      'invoice.pdf',
      100_000,
    );
    expect(truncated).toBe(false);
    expect(prompt).toContain('ΤΙΜΟΛΟΓΙΟ 1001');
    expect(prompt).toContain('Σύνολο 124,00');
    for (const key of fieldKeys(INVOICE_COLUMNS)) expect(prompt).toContain(key);
  });

  it('cuts long text to the character limit', () => {
    const { prompt, truncated } = buildExtractionPrompt(
      INVOICE_COLUMNS,
      [
        { page_number: 1, text: 'x'.repeat(5000) },
        { page_number: 2, text: 'LATER PAGE' },
      ],
      'long.pdf',
      1000,
    );
    expect(truncated).toBe(true);
    expect(prompt).not.toContain('LATER PAGE');
  });
});

describe('mapExtraction', () => {
  const keys = fieldKeys(INVOICE_COLUMNS);

  it('maps answers back to template columns and normalizes them', () => {
    const fields = Object.fromEntries(keys.map((key) => [key, field(null)]));
    fields[keys[0]] = field('15/11/2026', { page: 1, source_label: 'Ημ/νία' });
    fields[keys[6]] = field('1.234,50', { page: 2, confidence: 95 });
    const mapped = mapExtraction(
      INVOICE_COLUMNS,
      { fields },
      2,
      DateFormat.DD_MM_YYYY,
    );

    expect(mapped).toHaveLength(INVOICE_COLUMNS.length);
    expect(mapped[0]).toMatchObject({
      column_key: 'c-date',
      ai_value: '15/11/2026',
      value: '2026-11-15',
      page_number: 1,
      source_label: 'Ημ/νία',
    });
    expect(mapped[6]).toMatchObject({
      column_key: 'c-total',
      value: '1234.50',
      page_number: 2,
      confidence: 0.95,
    });
  });

  it('returns empty values for missing answers without confidence or page', () => {
    const mapped = mapExtraction(
      INVOICE_COLUMNS,
      { fields: {} },
      1,
      DateFormat.DD_MM_YYYY,
    );
    expect(
      mapped.every(
        (item) =>
          item.value === null &&
          item.confidence === null &&
          item.page_number === null,
      ),
    ).toBe(true);
  });

  it('drops page numbers outside the document', () => {
    const fields = { [keys[1]]: field('ΤΙΜ-1', { page: 9 }) };
    expect(
      mapExtraction(INVOICE_COLUMNS, { fields }, 2, DateFormat.DD_MM_YYYY)[1]
        .page_number,
    ).toBeNull();
  });

  it('keeps the uncertain flag only for found values', () => {
    const fields = {
      [keys[1]]: field('ΤΙΜ-1', { uncertain: true }),
      [keys[2]]: field(null, { uncertain: true }),
    };
    const mapped = mapExtraction(
      INVOICE_COLUMNS,
      { fields },
      1,
      DateFormat.DD_MM_YYYY,
    );
    expect(mapped[1].mapping_uncertain).toBe(true);
    expect(mapped[2].mapping_uncertain).toBe(false);
  });
});

describe('buildWindows', () => {
  const page = (page_number: number, text: string) => ({ page_number, text });

  it('keeps a small file in one part', () => {
    const windows = buildWindows([page(1, 'a'), page(2, 'b')], 100);
    expect(windows).toHaveLength(1);
    expect(windows[0].map((item) => item.page_number)).toEqual([1, 2]);
  });

  it('starts a new part when the next page would not fit', () => {
    const windows = buildWindows(
      [
        page(1, 'x'.repeat(60)),
        page(2, 'y'.repeat(60)),
        page(3, 'z'.repeat(10)),
      ],
      100,
    );
    expect(windows.map((part) => part.map((item) => item.page_number))).toEqual(
      [[1], [2, 3]],
    );
  });

  it('cuts a page that is bigger than a part on line breaks, keeping its page number', () => {
    const lines = Array.from(
      { length: 10 },
      (_, i) => `line ${i} ${'.'.repeat(20)}`,
    );
    const windows = buildWindows([page(7, lines.join('\n'))], 100);
    expect(windows.length).toBeGreaterThan(1);
    expect(windows.flat().every((item) => item.page_number === 7)).toBe(true);
    expect(
      windows
        .flat()
        .map((item) => item.text)
        .join('\n'),
    ).toBe(lines.join('\n'));
    expect(
      windows.every(
        (part) => part.reduce((n, item) => n + item.text.length, 0) <= 100,
      ),
    ).toBe(true);
  });
});
