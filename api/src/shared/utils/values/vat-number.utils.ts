const EU_VAT_PATTERN =
  /^(AT|BE|BG|CY|CZ|DE|DK|EE|ES|FI|FR|HR|HU|IE|IT|LT|LU|LV|MT|NL|PL|PT|RO|SE|SI|SK|XI|GB|CH|NO)[0-9A-Z+*]{2,13}$/;

export function cleanVatNumber(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[\s.\-_/]/g, '')
    .replace(/^(ΑΦΜ|AFM|VAT|ΦΠΑ)[:#]?/, '')
    .replace(/^ΕΛ/, 'EL');
}

/** Greek ΑΦΜ check digit: weighted sum of the first 8 digits by powers of 2, mod 11, mod 10. */
export function isValidGreekVat(digits: string): boolean {
  if (!/^\d{9}$/.test(digits) || digits === '000000000') return false;
  let sum = 0;
  for (let index = 0; index < 8; index += 1) {
    sum += Number(digits[index]) * 2 ** (8 - index);
  }
  return (sum % 11) % 10 === Number(digits[8]);
}

export interface VatCheck {
  valid: boolean;
  normalized: string;
  country: string | null;
}

/** Checks the format of a VAT number: Greek ΑΦΜ (with check digit) or another European VAT id. */
export function checkVatNumber(raw: string): VatCheck {
  const normalized = cleanVatNumber(raw);

  const greek = /^(?:EL|GR)?(\d{9})$/.exec(normalized);
  if (greek) {
    return { valid: isValidGreekVat(greek[1]), normalized, country: 'GR' };
  }

  if (EU_VAT_PATTERN.test(normalized)) {
    return { valid: true, normalized, country: normalized.slice(0, 2) };
  }

  return { valid: false, normalized, country: null };
}
