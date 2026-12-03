import { ColumnType, DateFormat } from 'generated/prisma';

export type ParseResult<T> = { ok: true; value: T } | { ok: false };

const NUMBER_PATTERN = /^-?\d+(\.\d+)?$/;

/**
 * Parses numbers written the Greek/European way ("1.234,56"), the English way ("1,234.56"),
 * with currency signs ("€ 124,00"), and negatives as "-5", "(5.00)" or "5.00-".
 */
export function parseNumber(
  raw: string | number | null | undefined,
): ParseResult<number> {
  if (raw === null || raw === undefined) return { ok: false };
  if (typeof raw === 'number')
    return Number.isFinite(raw) ? { ok: true, value: raw } : { ok: false };

  let text = raw.trim();
  if (!text) return { ok: false };

  let negative = false;
  if (/^\(.*\)$/.test(text)) {
    negative = true;
    text = text.slice(1, -1);
  }

  // Drop currency words/signs and spacing (incl. non-breaking and thin spaces, apostrophe thousands).
  text = text
    .replace(/(eur|euro|ευρώ|ευρω|usd|gbp|chf|€|\$|£)/gi, '')
    .replace(/[\s\u00a0\u202f']/g, '');

  if (text.endsWith('-')) {
    negative = !negative;
    text = text.slice(0, -1);
  }
  if (text.startsWith('-')) {
    negative = !negative;
    text = text.slice(1);
  } else if (text.startsWith('+')) {
    text = text.slice(1);
  }
  if (!text || !/^[\d.,]+$/.test(text)) return { ok: false };

  const lastDot = text.lastIndexOf('.');
  const lastComma = text.lastIndexOf(',');

  if (lastDot >= 0 && lastComma >= 0) {
    const decimalSeparator = lastDot > lastComma ? '.' : ',';
    const thousandsSeparator = decimalSeparator === '.' ? ',' : '.';
    text = text
      .split(thousandsSeparator)
      .join('')
      .replace(decimalSeparator, '.');
  } else if (lastComma >= 0) {
    const commaCount = text.split(',').length - 1;
    text = commaCount > 1 ? text.split(',').join('') : text.replace(',', '.');
  } else if (lastDot >= 0) {
    const dotCount = text.split('.').length - 1;
    if (dotCount > 1) text = text.split('.').join('');
  }

  if (!NUMBER_PATTERN.test(text)) return { ok: false };
  const value = Number(text);
  if (!Number.isFinite(value)) return { ok: false };
  return { ok: true, value: negative ? -value : value };
}

export function decimalPlaces(value: number): number {
  if (!Number.isFinite(value) || Number.isInteger(value)) return 0;
  const text = value.toString();
  if (text.includes('e-')) return Number(text.split('e-')[1]);
  return text.split('.')[1]?.length ?? 0;
}

const MONTHS: Record<string, number> = {
  // English
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
  // Greek (accents removed): nominative, genitive and short forms
  ιαν: 1,
  ιανουαριος: 1,
  ιανουαριου: 1,
  φεβ: 2,
  φεβρουαριος: 2,
  φεβρουαριου: 2,
  μαρ: 3,
  μαρτιος: 3,
  μαρτιου: 3,
  απρ: 4,
  απριλιος: 4,
  απριλιου: 4,
  μαι: 5,
  μαιος: 5,
  μαιου: 5,
  ιουν: 6,
  ιουνιος: 6,
  ιουνιου: 6,
  ιουλ: 7,
  ιουλιος: 7,
  ιουλιου: 7,
  αυγ: 8,
  αυγουστος: 8,
  αυγουστου: 8,
  σεπ: 9,
  σεπτ: 9,
  σεπτεμβριος: 9,
  σεπτεμβριου: 9,
  οκτ: 10,
  οκτωβριος: 10,
  οκτωβριου: 10,
  νοε: 11,
  νοεμ: 11,
  νοεμβριος: 11,
  νοεμβριου: 11,
  δεκ: 12,
  δεκεμβριος: 12,
  δεκεμβριου: 12,
};

export function stripAccents(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function isValidDate(year: number, month: number, day: number): boolean {
  if (year < 1900 || year > 2200 || month < 1 || month > 12 || day < 1)
    return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function expandYear(year: number): number {
  if (year >= 100) return year;
  const currentTwoDigits = new Date().getUTCFullYear() % 100;
  return year <= currentTwoDigits + 20 ? 2000 + year : 1900 + year;
}

export function toIsoDate(year: number, month: number, day: number): string {
  return `${year.toString().padStart(4, '0')}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
}

/**
 * Parses a date into ISO "YYYY-MM-DD". Ambiguous numeric dates (e.g. 03/04/2026) follow the
 * template's date format: day-first unless the template uses MM/DD/YYYY.
 */
export function parseDate(
  raw: string | null | undefined,
  preferred: DateFormat = DateFormat.DD_MM_YYYY,
): ParseResult<string> {
  if (!raw) return { ok: false };
  const text = stripAccents(raw.trim().toLowerCase()).replace(/\s+/g, ' ');
  if (!text) return { ok: false };

  const iso = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[t ].*)?$/.exec(text);
  if (iso) {
    const [year, month, day] = [Number(iso[1]), Number(iso[2]), Number(iso[3])];
    return isValidDate(year, month, day)
      ? { ok: true, value: toIsoDate(year, month, day) }
      : { ok: false };
  }

  const numeric = /^(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{2}|\d{4})$/.exec(text);
  if (numeric) {
    const first = Number(numeric[1]);
    const second = Number(numeric[2]);
    const year = expandYear(Number(numeric[3]));
    let day: number;
    let month: number;
    if (first > 12) [day, month] = [first, second];
    else if (second > 12) [month, day] = [first, second];
    else if (preferred === DateFormat.MM_DD_YYYY)
      [month, day] = [first, second];
    else [day, month] = [first, second];
    return isValidDate(year, month, day)
      ? { ok: true, value: toIsoDate(year, month, day) }
      : { ok: false };
  }

  // "15 Νοεμβρίου 2026", "15-nov-2026", "15 nov. 26"
  const dayFirst = /^(\d{1,2})[-/. ]+([a-zα-ω]+)\.?[-/., ]+(\d{2}|\d{4})$/.exec(
    text,
  );
  if (dayFirst && MONTHS[dayFirst[2]]) {
    const year = expandYear(Number(dayFirst[3]));
    const [month, day] = [MONTHS[dayFirst[2]], Number(dayFirst[1])];
    return isValidDate(year, month, day)
      ? { ok: true, value: toIsoDate(year, month, day) }
      : { ok: false };
  }

  // "Nov 15, 2026"
  const monthFirst = /^([a-zα-ω]+)\.? (\d{1,2}),? (\d{2}|\d{4})$/.exec(text);
  if (monthFirst && MONTHS[monthFirst[1]]) {
    const year = expandYear(Number(monthFirst[3]));
    const [month, day] = [MONTHS[monthFirst[1]], Number(monthFirst[2])];
    return isValidDate(year, month, day)
      ? { ok: true, value: toIsoDate(year, month, day) }
      : { ok: false };
  }

  return { ok: false };
}

function formatNumber(value: number): string {
  // Avoid exponent notation and float noise such as 0.1 + 0.2.
  return Number(value.toFixed(10)).toString();
}

export interface NormalizedValue {
  /** Value to store: canonical when it parsed, otherwise the trimmed original text. */
  value: string | null;
  valid: boolean;
}

/** Converts a raw AI or user value into the canonical stored form for a column type. */
export function normalizeValue(
  type: ColumnType,
  raw: string | number | null | undefined,
  dateFormat: DateFormat = DateFormat.DD_MM_YYYY,
): NormalizedValue {
  if (raw === null || raw === undefined) return { value: null, valid: true };
  const text = typeof raw === 'number' ? formatNumber(raw) : raw.trim();
  if (!text) return { value: null, valid: true };

  switch (type) {
    case ColumnType.DATE: {
      const parsed = parseDate(text, dateFormat);
      return parsed.ok
        ? { value: parsed.value, valid: true }
        : { value: text, valid: false };
    }
    case ColumnType.AMOUNT: {
      const parsed = parseNumber(text);
      if (!parsed.ok) return { value: text, valid: false };
      const value =
        decimalPlaces(parsed.value) <= 2
          ? parsed.value.toFixed(2)
          : formatNumber(parsed.value);
      return { value, valid: true };
    }
    case ColumnType.NUMBER: {
      const parsed = parseNumber(text);
      return parsed.ok
        ? { value: formatNumber(parsed.value), valid: true }
        : { value: text, valid: false };
    }
    case ColumnType.PERCENTAGE: {
      const parsed = parseNumber(text.replace(/%$/, '').trim());
      return parsed.ok
        ? { value: formatNumber(parsed.value), valid: true }
        : { value: text, valid: false };
    }
    default:
      return { value: text.replace(/\s+/g, ' '), valid: true };
  }
}

/** Short, human-friendly hint used in prompts and UI. */
export const ColumnTypeHints: Record<ColumnType, string> = {
  [ColumnType.TEXT]: 'text',
  [ColumnType.NUMBER]: 'number',
  [ColumnType.AMOUNT]: 'money amount',
  [ColumnType.DATE]: 'date',
  [ColumnType.PERCENTAGE]: 'percentage',
};
