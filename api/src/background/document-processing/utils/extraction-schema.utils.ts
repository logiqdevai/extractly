import {
  ColumnSemantic,
  DateFormat,
  type PageTextSource,
} from 'generated/prisma';
import type { BatchColumn } from '@/shared/interfaces/batch-column.interface';
import type { JsonSchema } from '@/integrations/openai/interfaces/openai.interface';
import {
  ColumnTypeHints,
  normalizeValue,
} from '@/shared/utils/values/value-parsing.utils';
import { SemanticDescriptions } from '@/shared/utils/values/column-detection.utils';

export interface PageText {
  page_number: number;
  text: string;
  source?: PageTextSource;
}

export interface AiField {
  value: string | null;
  confidence: number;
  page: number | null;
  source_label: string | null;
  uncertain: boolean;
}

/** One record = one document/line: a PDF can hold many invoices, a spreadsheet one per row. */
export interface AiRecord {
  fields: Record<string, AiField>;
}

export interface AiExtractionResponse {
  records: AiRecord[];
}

export interface MappedField {
  column_key: string;
  ai_value: string | null;
  value: string | null;
  confidence: number | null;
  page_number: number | null;
  source_label: string | null;
  mapping_uncertain: boolean;
}

const SEMANTIC_LABELS: Record<ColumnSemantic, string> = {
  [ColumnSemantic.GENERIC]: '',
  [ColumnSemantic.DOCUMENT_DATE]: 'document/issue date',
  [ColumnSemantic.DUE_DATE]: 'payment due date',
  [ColumnSemantic.INVOICE_NUMBER]: 'invoice/receipt number',
  [ColumnSemantic.SUPPLIER_NAME]: 'supplier (issuer) name',
  [ColumnSemantic.SUPPLIER_VAT]: 'supplier (issuer) VAT number',
  [ColumnSemantic.CUSTOMER_NAME]: 'customer (buyer) name',
  [ColumnSemantic.CUSTOMER_VAT]: 'customer (buyer) VAT number',
  [ColumnSemantic.NET_AMOUNT]: 'net amount before VAT',
  [ColumnSemantic.VAT_AMOUNT]: 'VAT amount',
  [ColumnSemantic.TOTAL_AMOUNT]: 'total amount payable',
  [ColumnSemantic.VAT_RATE]: 'VAT rate %',
  [ColumnSemantic.CURRENCY]: 'currency',
  [ColumnSemantic.DESCRIPTION]: 'description',
};

/** OpenAI property names are kept ASCII (f1, f2, …); column names can be Greek and contain spaces. */
export function fieldKeys(columns: BatchColumn[]): string[] {
  return columns.map((_, index) => `f${index + 1}`);
}

function describeColumn(column: BatchColumn): string {
  const parts = [`"${column.name}"`, `type: ${ColumnTypeHints[column.type]}`];
  const meaning = SEMANTIC_LABELS[column.semantic];
  if (meaning) parts.push(`meaning: ${meaning}`);
  if (column.required) parts.push('required');
  const description =
    column.description?.trim() || SemanticDescriptions[column.semantic];
  return description
    ? `${parts.join(', ')} — ${description}`
    : parts.join(', ');
}

/** JSON schema for Structured Outputs: a list of records, each with one object per template column (strict mode). */
export function buildExtractionSchema(columns: BatchColumn[]): JsonSchema {
  const keys = fieldKeys(columns);
  const properties: Record<string, JsonSchema> = {};
  columns.forEach((column, index) => {
    properties[keys[index]] = {
      type: 'object',
      description: describeColumn(column).slice(0, 900),
      additionalProperties: false,
      required: ['value', 'confidence', 'page', 'source_label', 'uncertain'],
      properties: {
        value: {
          type: ['string', 'null'],
          description: 'The value, or null when it is not in the document',
        },
        confidence: {
          type: 'number',
          description: 'How sure you are, from 0 to 1',
        },
        page: {
          type: ['integer', 'null'],
          description: 'Page number where the value was found',
        },
        source_label: {
          type: ['string', 'null'],
          description: 'The label printed next to the value in the document',
        },
        uncertain: {
          type: 'boolean',
          description:
            'True if unsure that this document field matches the requested column',
        },
      },
    };
  });

  return {
    type: 'object',
    additionalProperties: false,
    required: ['records'],
    properties: {
      records: {
        type: 'array',
        description:
          'One entry per separate document or line in the text, in the order they appear',
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['fields'],
          properties: {
            fields: {
              type: 'object',
              additionalProperties: false,
              required: keys,
              properties,
            },
          },
        },
      },
    },
  };
}

export const EXTRACTION_SYSTEM_PROMPT = [
  'You extract data from accounting documents (invoices, receipts, credit notes, bills) for import into accounting software.',
  'You receive the text of a file (read by OCR or from the file) and a list of template columns.',
  'The text can contain ONE or SEVERAL separate records: a PDF or scan with many invoices or receipts, or a spreadsheet/register where every line is one invoice. Return one record per separate document or line, in the order they appear, each with every column filled. Never merge several documents into one record and never split one document into several.',
  'Do not return records for headers, column titles, subtotal or grand-total lines of a whole register, cover pages or blank pages. If the text is a single document, return exactly one record.',
  'Documents are often in Greek or English. The same field can have different labels, for example:',
  'VAT number = ΑΦΜ = Α.Φ.Μ. = VAT ID = Tax ID = TIN;',
  'Total = Σύνολο = Γενικό σύνολο = Πληρωτέο = Grand Total = Amount due;',
  'Net amount = Καθαρή αξία = Αξία προ ΦΠΑ = Subtotal;',
  'VAT = ΦΠΑ = Φόρος;',
  'Invoice number = Αριθμός παραστατικού = Αρ. τιμολογίου = Α/Α = Invoice No;',
  'Date = Ημερομηνία = Ημ/νία έκδοσης;',
  'Supplier = Εκδότης = Προμηθευτής = Επωνυμία (of the issuer); Customer = Πελάτης = Αγοραστής.',
  'On Greek invoices the issuer (supplier) is usually at the top and the customer block is labelled "Πελάτης" / "Στοιχεία πελάτη" — do not mix them up.',
  'Rules:',
  '- Only use information that is in the document. If a value is not there, return null. Never guess or invent values.',
  '- Dates: return as YYYY-MM-DD. Greek documents write dates day first (15/11/2026 = 2026-11-15).',
  '- Numbers and amounts: digits with "." as the decimal separator, no thousands separators, no currency sign (e.g. "1234.50"). Greek documents use "," for decimals and "." for thousands (1.234,50 = 1234.50). Credit notes may have negative amounts.',
  '- Percentages: the number only (24 for 24%).',
  '- Text: copy exactly as printed (keep Greek letters, series prefixes such as "ΤΙΜ-" and VAT prefixes such as "EL").',
  '- When a document has several VAT rates or item lines, return the totals of that document.',
  '- If the text is only a part of a longer file, ignore a document that is visibly cut off at the very start of the text (it was handled with the previous part) but include one that ends at the end.',
  '- confidence: 0.95 or more only when the label and value are clear and unambiguous; 0.5–0.8 when you had to infer; below 0.5 when it is a weak guess.',
  '- uncertain: true when you are not sure which printed field corresponds to the column (the mapping itself is doubtful).',
  '- page: the page number where you found the value; source_label: the printed label next to it (or null).',
].join('\n');

/** Builds the user message with the template columns and the page texts (trimmed to `maxChars`). */
export function buildExtractionPrompt(
  columns: BatchColumn[],
  pages: PageText[],
  fileName: string,
  maxChars: number,
  part?: { index: number; total: number },
): { prompt: string; truncated: boolean } {
  const keys = fieldKeys(columns);
  const columnLines = columns.map(
    (column, index) => `${keys[index]}: ${describeColumn(column)}`,
  );

  let remaining = maxChars;
  let truncated = false;
  const pageBlocks: string[] = [];
  for (const page of pages) {
    if (remaining <= 0) {
      truncated = true;
      break;
    }
    const text =
      page.text.length > remaining ? page.text.slice(0, remaining) : page.text;
    if (text.length < page.text.length) truncated = true;
    remaining -= text.length;
    pageBlocks.push(`--- Page ${page.page_number} ---\n${text}`);
  }

  const prompt = [
    'Template columns (fill each one under its key):',
    ...columnLines,
    '',
    `File name: ${fileName}`,
    `Number of pages: ${pages.length}`,
    part && part.total > 1
      ? `This is part ${part.index} of ${part.total} of a longer file.`
      : '',
    truncated
      ? '(The document text was shortened because it is very long.)'
      : '',
    '',
    'Document text:',
    ...pageBlocks,
  ]
    .filter((line, index, all) => line !== '' || all[index - 1] !== '')
    .join('\n');

  return { prompt, truncated };
}

/** Text is read in small parts so a long register (spreadsheet or PDF) fits one AI answer and one request timeout. */
export const SPREADSHEET_WINDOW_CHARS = 2500;

/**
 * Splits the pages into parts of at most `budget` characters, so that long files are read in several
 * AI calls. Pages stay whole when they fit; a page larger than the budget is cut on line breaks.
 */
export function buildWindows(pages: PageText[], budget: number): PageText[][] {
  const pieces: PageText[] = [];
  for (const page of pages) {
    if (page.text.length <= budget) {
      pieces.push(page);
      continue;
    }
    let current = '';
    for (const line of page.text.split('\n')) {
      if (current && current.length + line.length + 1 > budget) {
        pieces.push({ ...page, text: current });
        current = '';
      }
      current = current ? `${current}\n${line}` : line.slice(0, budget);
    }
    if (current) pieces.push({ ...page, text: current });
  }

  const windows: PageText[][] = [];
  let used = 0;
  for (const piece of pieces) {
    const last = windows[windows.length - 1];
    if (last && used + piece.text.length <= budget) {
      last.push(piece);
      used += piece.text.length;
    } else {
      windows.push([piece]);
      used = piece.text.length;
    }
  }
  return windows;
}

function clampConfidence(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  const normalized = value > 1 && value <= 100 ? value / 100 : value;
  return Math.min(1, Math.max(0, Math.round(normalized * 1000) / 1000));
}

/** Maps the AI answer back onto the template columns, normalizing values to each column type. */
export function mapExtraction(
  columns: BatchColumn[],
  response: AiRecord,
  pageCount: number,
  dateFormat: DateFormat,
): MappedField[] {
  const keys = fieldKeys(columns);
  return columns.map((column, index) => {
    const field = response?.fields?.[keys[index]];
    const raw = typeof field?.value === 'string' ? field.value.trim() : null;
    const aiValue = raw ? raw.slice(0, 2000) : null;
    const normalized = normalizeValue(column.type, aiValue, dateFormat);
    const page =
      typeof field?.page === 'number' &&
      Number.isInteger(field.page) &&
      field.page >= 1 &&
      field.page <= pageCount
        ? field.page
        : null;
    return {
      column_key: column.key,
      ai_value: aiValue,
      value: normalized.value,
      confidence: aiValue === null ? null : clampConfidence(field?.confidence),
      page_number: aiValue === null ? null : page,
      source_label:
        typeof field?.source_label === 'string' && field.source_label.trim()
          ? field.source_label.trim().slice(0, 200)
          : null,
      mapping_uncertain: aiValue !== null && field?.uncertain === true,
    };
  });
}
