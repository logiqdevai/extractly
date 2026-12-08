import { ColumnSemantic, ColumnType } from 'generated/prisma';
import { stripAccents } from './value-parsing.utils';

interface SemanticRule {
  semantic: ColumnSemantic;
  /** Each entry is a list of words that must all appear in the normalized column name. A leading "=" means the whole word only (no prefix/plural match). */
  patterns: string[][];
}

/** Order matters: more specific meanings come first (e.g. "ΑΦΜ πελάτη" before "ΑΦΜ"). */
const RULES: SemanticRule[] = [
  {
    semantic: ColumnSemantic.CUSTOMER_VAT,
    patterns: [
      ['αφμ', 'πελατ'],
      ['αφμ', 'αγοραστ'],
      ['customer', 'vat'],
      ['buyer', 'vat'],
      ['client', 'vat'],
      ['customer', 'tax', 'id'],
    ],
  },
  {
    semantic: ColumnSemantic.SUPPLIER_VAT,
    patterns: [
      ['αφμ'],
      ['vat', 'number'],
      ['vat', 'no'],
      ['vat', 'id'],
      ['vat', 'reg'],
      ['vatin'],
      ['tax', 'id'],
      ['tax', 'number'],
      ['tin'],
      ['supplier', 'vat'],
      ['vendor', 'vat'],
      ['αριθμος', 'φορολογικου', 'μητρωου'],
    ],
  },
  {
    semantic: ColumnSemantic.VAT_RATE,
    patterns: [
      ['συντελεστ'],
      ['vat', 'rate'],
      ['tax', 'rate'],
      ['vat', '%'],
      ['φπα', '%'],
      ['ποσοστο', 'φπα'],
    ],
  },
  {
    semantic: ColumnSemantic.NET_AMOUNT,
    patterns: [
      ['καθαρ'],
      ['net'],
      ['subtotal'],
      ['sub', 'total'],
      ['προ', 'φπα'],
      ['before', 'tax'],
      ['before', 'vat'],
      ['excl', 'vat'],
      ['excluding', 'vat'],
      ['φορολογητε'],
    ],
  },
  {
    semantic: ColumnSemantic.VAT_AMOUNT,
    patterns: [['φπα'], ['vat'], ['tax', 'amount'], ['φορος'], ['tax']],
  },
  {
    semantic: ColumnSemantic.TOTAL_AMOUNT,
    patterns: [
      ['συνολ'],
      ['total'],
      ['πληρωτε'],
      ['amount', 'due'],
      ['grand'],
      ['τελικ', 'ποσο'],
      ['gross'],
      ['μικτ'],
      ['πληρωμη'],
      ['amount'],
      ['ποσο'],
    ],
  },
  {
    semantic: ColumnSemantic.DUE_DATE,
    patterns: [['due'], ['ληξ'], ['προθεσμ'], ['payment', 'date']],
  },
  {
    semantic: ColumnSemantic.DOCUMENT_DATE,
    patterns: [
      ['ημερομην'],
      ['ημ/νια'],
      ['ημνια'],
      ['date'],
      ['issued'],
      ['εκδοσ'],
    ],
  },
  {
    semantic: ColumnSemantic.INVOICE_NUMBER,
    patterns: [
      ['α', 'α'], // Α/Α
      ['αα'], // Α.Α.
      ['αριθμ', 'παραστατικ'],
      ['αρ', 'παραστατικ'],
      ['αριθμ', 'τιμολογ'],
      ['αρ', 'τιμολογ'],
      ['αριθμ', 'αποδειξ'],
      ['invoice', 'number'],
      ['invoice', 'no'],
      ['invoice', 'id'],
      ['invoice', '#'],
      ['inv', 'no'],
      ['document', 'number'],
      ['doc', 'no'],
      ['receipt', 'number'],
      ['receipt', 'no'],
      ['bill', 'number'],
      ['reference'],
      ['παραστατικ'],
      ['invoice'],
      ['τιμολογιο'],
      ['αριθμος'],
      ['=number'],
    ],
  },
  {
    semantic: ColumnSemantic.CUSTOMER_NAME,
    patterns: [['πελατ'], ['customer'], ['buyer'], ['client'], ['αγοραστ']],
  },
  {
    semantic: ColumnSemantic.SUPPLIER_NAME,
    patterns: [
      ['προμηθευτ'],
      ['supplier'],
      ['vendor'],
      ['seller'],
      ['εκδοτ'],
      ['επωνυμ'],
      ['company'],
      ['merchant'],
      ['εταιρ'],
    ],
  },
  {
    semantic: ColumnSemantic.CURRENCY,
    patterns: [['currency'], ['νομισμα']],
  },
  {
    semantic: ColumnSemantic.DESCRIPTION,
    patterns: [
      ['περιγραφ'],
      ['description'],
      ['αιτιολογ'],
      ['notes'],
      ['σχολι'],
      ['details'],
      ['item'],
    ],
  },
];

/** Identifiers stay text even when every value looks numeric, so leading zeros (e.g. VAT 094019245) are never lost. */
const SEMANTIC_TYPES: Partial<Record<ColumnSemantic, ColumnType>> = {
  [ColumnSemantic.INVOICE_NUMBER]: ColumnType.TEXT,
  [ColumnSemantic.SUPPLIER_VAT]: ColumnType.TEXT,
  [ColumnSemantic.CUSTOMER_VAT]: ColumnType.TEXT,
  [ColumnSemantic.DOCUMENT_DATE]: ColumnType.DATE,
  [ColumnSemantic.DUE_DATE]: ColumnType.DATE,
  [ColumnSemantic.NET_AMOUNT]: ColumnType.AMOUNT,
  [ColumnSemantic.VAT_AMOUNT]: ColumnType.AMOUNT,
  [ColumnSemantic.TOTAL_AMOUNT]: ColumnType.AMOUNT,
  [ColumnSemantic.VAT_RATE]: ColumnType.PERCENTAGE,
};

/** Default instruction for the AI, used when the user leaves a column description empty. */
export const SemanticDescriptions: Record<ColumnSemantic, string> = {
  [ColumnSemantic.GENERIC]: '',
  [ColumnSemantic.DOCUMENT_DATE]:
    'Issue date of the document (Ημερομηνία έκδοσης).',
  [ColumnSemantic.DUE_DATE]:
    'Payment due date (Ημερομηνία λήξης / προθεσμία πληρωμής).',
  [ColumnSemantic.INVOICE_NUMBER]:
    'Invoice or receipt number including series, e.g. "ΤΙΜ-1234" (Αριθμός παραστατικού).',
  [ColumnSemantic.SUPPLIER_NAME]:
    'Legal name of the issuer/supplier (Επωνυμία εκδότη).',
  [ColumnSemantic.SUPPLIER_VAT]:
    "Issuer/supplier's VAT number (ΑΦΜ εκδότη), keep any EL prefix.",
  [ColumnSemantic.CUSTOMER_NAME]:
    'Name of the customer/buyer (Επωνυμία πελάτη).',
  [ColumnSemantic.CUSTOMER_VAT]: "Customer/buyer's VAT number (ΑΦΜ πελάτη).",
  [ColumnSemantic.NET_AMOUNT]: 'Total net amount before VAT (Καθαρή αξία).',
  [ColumnSemantic.VAT_AMOUNT]: 'Total VAT amount (ΦΠΑ).',
  [ColumnSemantic.TOTAL_AMOUNT]:
    'Total amount payable including VAT (Σύνολο / Πληρωτέο).',
  [ColumnSemantic.VAT_RATE]: 'VAT rate in percent, e.g. 24 (Συντελεστής ΦΠΑ).',
  [ColumnSemantic.CURRENCY]: 'Currency code, e.g. EUR.',
  [ColumnSemantic.DESCRIPTION]:
    'Short description of what the document is for.',
};

export function normalizeColumnName(name: string): string {
  return stripAccents(name.toLowerCase())
    .replace(/[._:()[\]{}"'`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenMatches(tokens: string[], word: string): boolean {
  if (word.startsWith('=')) return tokens.includes(word.slice(1));
  // Short words must match a whole token ("no", "tin", "id", "%"); longer ones may be word prefixes.
  if (word.length <= 3) return tokens.includes(word);
  return (
    tokens.some((token) => token.startsWith(word)) ||
    tokens.join(' ').includes(word)
  );
}

export function detectSemantic(name: string): ColumnSemantic {
  const normalized = normalizeColumnName(name);
  const tokens = normalized.split(/[\s/\-,]+/).filter(Boolean);
  // "Α.Φ.Μ." and "Φ.Π.Α." lose their dots above; also try the name with dots removed.
  const compact = normalizeColumnName(name.replace(/\./g, ''))
    .split(/[\s/\-,]+/)
    .filter(Boolean);

  for (const rule of RULES) {
    for (const pattern of rule.patterns) {
      if (
        pattern.every(
          (word) => tokenMatches(tokens, word) || tokenMatches(compact, word),
        )
      ) {
        return rule.semantic;
      }
    }
  }
  return ColumnSemantic.GENERIC;
}

export interface ColumnSuggestion {
  semantic: ColumnSemantic;
  type: ColumnType;
  description: string;
}

export function suggestColumn(name: string): ColumnSuggestion {
  const semantic = detectSemantic(name);
  return {
    semantic,
    type: SEMANTIC_TYPES[semantic] ?? ColumnType.TEXT,
    description: SemanticDescriptions[semantic],
  };
}

export function typeForSemantic(
  semantic: ColumnSemantic,
): ColumnType | undefined {
  return SEMANTIC_TYPES[semantic];
}
