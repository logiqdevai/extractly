// Regenerates the sample files. Run from anywhere: node docs/sample-excels/generate.cjs
// Uses the `xlsx` package installed in ../../api.
const fs = require('fs');
const path = require('path');
const { createRequire } = require('module');
const XLSX = createRequire(path.join(__dirname, '../../api/package.json'))('xlsx');

const out = (name) => path.join(__dirname, name);
const book = (sheets) => {
  const wb = XLSX.utils.book_new();
  for (const [name, rows] of sheets) XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), name);
  return wb;
};
const writeBook = (name, wb, bookType = 'xlsx') => XLSX.writeFile(wb, out(name), { bookType, cellDates: true });
const d = (y, m, day) => new Date(Date.UTC(y, m - 1, day));

// ---------- SHOULD SUCCEED ----------
const greekHeader = ['Α/Α', 'Ημερομηνία', 'Επωνυμία Εκδότη', 'ΑΦΜ Εκδότη', 'ΔΟΥ', 'Επωνυμία Πελάτη', 'ΑΦΜ Πελάτη', 'Καθαρή Αξία', 'Συντελεστής ΦΠΑ', 'ΦΠΑ', 'Σύνολο', 'Νόμισμα'];
writeBook('01-ok-greek-invoices.xlsx', book([['Τιμολόγια', [
  greekHeader,
  ['ΤΙΜ-0001', d(2026, 1, 15), 'Αλφα Εμπορική Α.Ε.', '094019245', 'ΔΟΥ Α΄ Αθηνών', 'Βήτα Υπηρεσίες Ε.Π.Ε.', '998877665', 100.0, 24, 24.0, 124.0, 'EUR'],
  ['ΤΙΜ-0002', d(2026, 1, 22), 'Γάμμα Τεχνική Ο.Ε.', '801234567', 'ΔΟΥ Γλυφάδας', 'Βήτα Υπηρεσίες Ε.Π.Ε.', '998877665', 250.5, 13, 32.57, 283.07, 'EUR'],
]]]));

writeBook('02-ok-english-invoices.xlsx', book([['Invoices', [
  ['Invoice No', 'Invoice Date', 'Due Date', 'Supplier', 'Supplier VAT', 'Customer', 'Customer VAT', 'Description', 'Net', 'VAT %', 'VAT', 'Total', 'Currency'],
  ['INV-1001', d(2026, 2, 3), d(2026, 3, 3), 'Acme Ltd', 'EL094019245', 'Globex SA', 'EL998877665', 'Consulting', 1000, 24, 240, 1240, 'EUR'],
  ['INV-1002', d(2026, 2, 9), d(2026, 3, 9), 'Acme Ltd', 'EL094019245', 'Initech SA', 'EL123456789', 'Hosting', 80.4, 24, 19.3, 99.7, 'EUR'],
]]]));

writeBook('03-ok-header-not-on-first-row.xlsx', book([['Report', [
  ['ACME LTD – PURCHASE LEDGER'],
  ['Exported 2026-03-01'],
  [],
  ['Invoice No', 'Date', 'Supplier', 'VAT No', 'Net', 'VAT', 'Total'],
  ['A-1', d(2026, 3, 1), 'Foo SA', '094019245', 10, 2.4, 12.4],
  ['A-2', d(2026, 3, 2), 'Bar SA', '801234567', 20, 4.8, 24.8],
]]]));

writeBook('04-ok-multiple-sheets-first-empty.xlsx', book([
  ['Cover', []],
  ['Data', [['Invoice Number', 'Date', 'Total'], ['X-1', d(2026, 4, 1), 55.5]]],
  ['Other', [['Ignored', 'Sheet']]],
]));

writeBook('05-ok-duplicate-headers.xlsx', book([['Sheet1', [
  ['Amount', 'Amount', 'amount', 'Date', 'Date'],
  [1.5, 2.5, 3.5, d(2026, 5, 1), d(2026, 5, 2)],
]]]));

writeBook('06-ok-type-inference.xlsx', book([['Sheet1', [
  ['Free text', 'Whole numbers', 'Decimals', 'Dates as dates', 'Dates as text', 'Mixed'],
  ['alpha', 1, 1.25, d(2026, 6, 1), '01/06/2026', 'a'],
  ['beta', 2, 2.5, d(2026, 6, 2), '02/06/2026', 1],
  ['gamma', 3, 3.75, d(2026, 6, 3), '03/06/2026', 'c'],
]]]));

writeBook('07-ok-headers-only-no-data.xlsx', book([['Sheet1', [['Invoice Number', 'Invoice Date', 'Supplier VAT', 'Net Amount', 'VAT Amount', 'Total Amount']]]]));

writeBook('08-ok-messy-headers.xlsx', book([['Sheet1', [
  ['  Invoice   Number  ', '', 'A very long header name ' + 'x'.repeat(130), null, 'Α.Φ.Μ.', 'Φ.Π.Α.', 'Total (€)'],
  ['1', 'ignored: blank header', 'v', 'ignored: blank header', '094019245', 24, 124],
]]]));

writeBook('09-ok-legacy.xls', book([['Sheet1', [
  ['Invoice Number', 'Date', 'Supplier', 'Total'],
  ['L-1', d(2026, 7, 1), 'Legacy SA', 99.9],
]]]), 'biff8');

fs.writeFileSync(out('10-ok-csv-comma-utf8.csv'), '\ufeffInvoice Number,Date,Supplier,Net,VAT,Total\nC-1,2026-08-01,Foo SA,10.00,2.40,12.40\nC-2,2026-08-02,Bar SA,20.00,4.80,24.80\n');
fs.writeFileSync(out('11-ok-csv-semicolon-greek-utf8.csv'), '\ufeffΑ/Α;Ημερομηνία;Επωνυμία Εκδότη;ΑΦΜ Εκδότη;Καθαρή Αξία;ΦΠΑ;Σύνολο\nΤΙΜ-1;15/01/2026;Άλφα Α.Ε.;094019245;100,00;24,00;124,00\nΤΙΜ-2;16/01/2026;Βήτα Ε.Π.Ε.;801234567;50,50;12,12;62,62\n', 'utf8');
// Greek Windows-1253 bytes (no BOM) – exercises the encoding fallback.
const cp1253 = { 'Α': 0xc1, 'Β': 0xc2, 'Γ': 0xc3, 'Δ': 0xc4, 'Ε': 0xc5, 'Ζ': 0xc6, 'Η': 0xc7, 'Θ': 0xc8, 'Ι': 0xc9, 'Κ': 0xca, 'Λ': 0xcb, 'Μ': 0xcc, 'Ν': 0xcd, 'Ξ': 0xce, 'Ο': 0xcf, 'Π': 0xd0, 'Ρ': 0xd1, 'Σ': 0xd3, 'Τ': 0xd4, 'Υ': 0xd5, 'Φ': 0xd6, 'Χ': 0xd7, 'Ψ': 0xd8, 'Ω': 0xd9, 'α': 0xe1, 'β': 0xe2, 'γ': 0xe3, 'δ': 0xe4, 'ε': 0xe5, 'ζ': 0xe6, 'η': 0xe7, 'θ': 0xe8, 'ι': 0xe9, 'κ': 0xea, 'λ': 0xeb, 'μ': 0xec, 'ν': 0xed, 'ξ': 0xee, 'ο': 0xef, 'π': 0xf0, 'ρ': 0xf1, 'ς': 0xf2, 'σ': 0xf3, 'τ': 0xf4, 'υ': 0xf5, 'φ': 0xf6, 'χ': 0xf7, 'ψ': 0xf8, 'ω': 0xf9, 'Ά': 0xa2, 'Έ': 0xb8, 'Ή': 0xb9, 'Ί': 0xba, 'Ό': 0xbc, 'Ύ': 0xbe, 'Ώ': 0xbf, 'ά': 0xdc, 'έ': 0xdd, 'ή': 0xde, 'ί': 0xdf, 'ό': 0xfc, 'ύ': 0xfd, 'ώ': 0xfe };
const toCp1253 = (s) => Buffer.from([...s].map((c) => (c.charCodeAt(0) < 128 ? c.charCodeAt(0) : cp1253[c] ?? 0x3f)));
fs.writeFileSync(out('12-ok-csv-greek-windows1253.csv'), toCp1253('Α/Α;Ημερομηνία;Επωνυμία Εκδότη;ΑΦΜ Εκδότη;Σύνολο\nΤΙΜ-1;15/01/2026;Άλφα;094019245;124,00\n'));

// Headers the template cannot be matched to: the AI has to read it and split it into one row per invoice.
fs.writeFileSync(out('14-ok-ai-split-unmatched-headers.csv'), 'X1,X2,X3,X4,X5,X6,X7'+String.fromCharCode(10)+'ΤΙΜ-501,03/02/2026,Alpha Foods SA,094019245,100.00,24.00,124.00'+String.fromCharCode(10)+'ΤΙΜ-502,04/02/2026,Beta Cleaning OE,801234567,50.00,6.50,56.50'+String.fromCharCode(10)+'ΤΙΜ-503,05/02/2026,Gamma Print EPE,998877665,200.00,48.00,248.00'+String.fromCharCode(10), 'utf8');

writeBook('13-warn-over-80-columns.xlsx', book([['Sheet1', [
  Array.from({ length: 85 }, (_, i) => `Column ${i + 1}`),
  Array.from({ length: 85 }, (_, i) => i),
]]]));

// ---------- SHOULD FAIL ----------
writeBook('20-fail-empty-workbook.xlsx', book([['Sheet1', []]]));
fs.writeFileSync(out('21-fail-zero-bytes.xlsx'), Buffer.alloc(0));
fs.writeFileSync(out('22-fail-csv-only-blank-lines.csv'), '\n\n   \n,,,\n');
fs.writeFileSync(out('23-fail-text-pretending-to-be.xlsx'), 'This is just text, not an Excel file.\n');
fs.writeFileSync(out('24-fail-text-pretending-to-be.xls'), 'Not a real legacy Excel file.\n');
fs.writeFileSync(out('25-fail-corrupt-zip.xlsx'), Buffer.concat([Buffer.from([0x50, 0x4b, 0x03, 0x04]), Buffer.from('corrupted-not-a-real-workbook'.repeat(20))]));
fs.writeFileSync(out('26-fail-wrong-type.pdf'), '%PDF-1.4\n%fake pdf, templates only accept Excel/CSV\n');
fs.writeFileSync(out('27-fail-wrong-type.txt'), 'Invoice Number,Total\n1,10\n');
// > 5 MB limit
fs.writeFileSync(out('28-fail-too-large-over-5MB.csv'), 'Invoice Number,Total\n' + '1,10\n'.repeat(1_100_000));
console.log('done');
