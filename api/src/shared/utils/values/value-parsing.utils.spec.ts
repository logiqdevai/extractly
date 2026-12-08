import { ColumnType, DateFormat } from 'generated/prisma';
import { normalizeValue, parseDate, parseNumber } from './value-parsing.utils';
import { checkVatNumber, isValidGreekVat } from './vat-number.utils';
import { detectSemantic, suggestColumn } from './column-detection.utils';

const numberOf = (raw: string) => {
  const parsed = parseNumber(raw);
  return parsed.ok ? parsed.value : 'invalid';
};

describe('parseNumber', () => {
  it.each([
    ['1.234,56', 1234.56],
    ['1,234.56', 1234.56],
    ['€ 124,00', 124],
    ['124,00 €', 124],
    ['1 234,50', 1234.5],
    ['-5', -5],
    ['(5.00)', -5],
    ['5.00-', -5],
    ['1.234.567', 1234567],
    ['0,5', 0.5],
    ['24', 24],
  ])('reads %s as %d', (raw, expected) => {
    expect(numberOf(raw)).toBeCloseTo(expected, 6);
  });

  it.each(['', 'abc', '12a', '1,2,3.4.5x', '--'])('rejects %p', (raw) => {
    expect(parseNumber(raw).ok).toBe(false);
  });
});

describe('parseDate', () => {
  const iso = (raw: string, format?: DateFormat) => {
    const parsed = parseDate(raw, format);
    return parsed.ok ? parsed.value : 'invalid';
  };

  it('reads ISO dates', () => expect(iso('2026-11-15')).toBe('2026-11-15'));
  it('reads Greek day-first dates', () =>
    expect(iso('15/11/2026')).toBe('2026-11-15'));
  it('uses the template format for ambiguous dates', () => {
    expect(iso('03/04/2026', DateFormat.DD_MM_YYYY)).toBe('2026-04-03');
    expect(iso('03/04/2026', DateFormat.MM_DD_YYYY)).toBe('2026-03-04');
  });
  it('reads Greek month names', () =>
    expect(iso('15 Νοεμβρίου 2026')).toBe('2026-11-15'));
  it('reads English month names', () => {
    expect(iso('Nov 15, 2026')).toBe('2026-11-15');
    expect(iso('15-nov-2026')).toBe('2026-11-15');
  });
  it('rejects impossible dates', () => {
    expect(iso('31/02/2026')).toBe('invalid');
    expect(iso('not a date')).toBe('invalid');
  });
});

describe('normalizeValue', () => {
  it('stores amounts with two decimals', () => {
    expect(normalizeValue(ColumnType.AMOUNT, '1.234,5')).toEqual({
      value: '1234.50',
      valid: true,
    });
  });
  it('stores dates as ISO', () => {
    expect(normalizeValue(ColumnType.DATE, '01/12/2026')).toEqual({
      value: '2026-12-01',
      valid: true,
    });
  });
  it('strips the percent sign', () => {
    expect(normalizeValue(ColumnType.PERCENTAGE, '24%')).toEqual({
      value: '24',
      valid: true,
    });
  });
  it('keeps invalid input as typed and flags it', () => {
    expect(normalizeValue(ColumnType.NUMBER, 'twelve')).toEqual({
      value: 'twelve',
      valid: false,
    });
  });
  it('treats blanks as empty', () => {
    expect(normalizeValue(ColumnType.TEXT, '   ')).toEqual({
      value: null,
      valid: true,
    });
  });
});

describe('VAT numbers', () => {
  it('checks the Greek ΑΦΜ check digit', () => {
    expect(isValidGreekVat('094014201')).toBe(true);
    expect(isValidGreekVat('094014202')).toBe(false);
    expect(isValidGreekVat('000000000')).toBe(false);
  });
  it('accepts EL prefixes and labels', () => {
    expect(checkVatNumber('EL 094 014 201').valid).toBe(true);
    expect(checkVatNumber('ΑΦΜ: 123456783').valid).toBe(true);
  });
  it('accepts other EU formats', () => {
    expect(checkVatNumber('DE123456789')).toMatchObject({
      valid: true,
      country: 'DE',
    });
  });
  it('rejects junk', () => expect(checkVatNumber('hello').valid).toBe(false));
});

describe('column detection', () => {
  it.each([
    ['ΑΦΜ Προμηθευτή', 'SUPPLIER_VAT'],
    ['Customer VAT', 'CUSTOMER_VAT'],
    ['Καθαρή αξία', 'NET_AMOUNT'],
    ['ΦΠΑ', 'VAT_AMOUNT'],
    ['Συνολικό ποσό', 'TOTAL_AMOUNT'],
    ['Invoice No', 'INVOICE_NUMBER'],
    ['Ημερομηνία', 'DOCUMENT_DATE'],
    ['Προμηθευτής', 'SUPPLIER_NAME'],
    ['Notes', 'DESCRIPTION'],
    ['Cost center', 'GENERIC'],
    ['Whole numbers', 'GENERIC'],
    ['Number', 'INVOICE_NUMBER'],
  ])('maps %s to %s', (name, semantic) => {
    expect(detectSemantic(name)).toBe(semantic);
  });

  it('suggests a type for a known meaning', () => {
    expect(suggestColumn('Total amount').type).toBe(ColumnType.AMOUNT);
    expect(suggestColumn('Invoice date').type).toBe(ColumnType.DATE);
  });

  it('keeps identifiers as text so leading zeros survive', () => {
    expect(suggestColumn('ΑΦΜ Εκδότη').type).toBe(ColumnType.TEXT);
    expect(suggestColumn('Customer VAT').type).toBe(ColumnType.TEXT);
    expect(suggestColumn('Invoice No').type).toBe(ColumnType.TEXT);
  });
});
