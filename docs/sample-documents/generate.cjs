// Regenerates the sample PDFs/images. Needs Google Chrome (used headless to print real PDFs with embedded fonts).
// Run: node docs/sample-documents/generate.cjs
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find((p) => fs.existsSync(p));
if (!CHROME) throw new Error('Google Chrome was not found');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'extractly-docs-'));
const out = (name) => path.join(__dirname, name);
const manifest = {};

// ---- data -------------------------------------------------------------------------------------------------
function vat(base) { // valid Greek VAT number (ΑΦΜ): the 9th digit is a check digit
  const d = String(base).padStart(8, '0').split('').map(Number);
  const sum = d.reduce((s, x, i) => s + x * 2 ** (8 - i), 0);
  return d.join('') + ((sum % 11) % 10);
}
const SUPPLIERS = [
  ['Αλφα Εμπορική Α.Ε.', vat(9401924), 'ΔΟΥ Α΄ Αθηνών', 'Πατησίων 120, Αθήνα'],
  ['Γάμμα Τεχνική Ο.Ε.', vat(8012345), 'ΔΟΥ Γλυφάδας', 'Λεωφ. Βουλιαγμένης 45, Γλυφάδα'],
  ['Δέλτα Logistics Ι.Κ.Ε.', vat(9988776), 'ΔΟΥ Πειραιά', 'Ακτή Μιαούλη 12, Πειραιάς'],
  ['Ζήτα Τρόφιμα Α.Ε.', vat(7011223), 'ΔΟΥ Θεσσαλονίκης', 'Τσιμισκή 80, Θεσσαλονίκη'],
  ['Ήτα Print Ε.Π.Ε.', vat(8099001), 'ΔΟΥ Χαλανδρίου', 'Αγ. Παρασκευής 7, Χαλάνδρι'],
];
const CUSTOMER = ['Βήτα Υπηρεσίες Ε.Π.Ε.', vat(8877665), 'ΔΟΥ Ψυχικού', 'Κηφισίας 200, Μαρούσι'];
const money = (n) => n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const dmy = (d) => `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`;

function invoice({ no, date, supplier, lines, rate = 24, compact = false }) {
  const net = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const vatAmount = Math.round(net * rate) / 100;
  const total = Math.round((net + vatAmount) * 100) / 100;
  const html = `<section class="inv ${compact ? 'compact' : ''}">
    <div class="head"><div><h1>ΤΙΜΟΛΟΓΙΟ ΠΑΡΟΧΗΣ ΥΠΗΡΕΣΙΩΝ</h1><div class="no">Αριθμός παραστατικού: <b>${no}</b></div><div>Ημερομηνία έκδοσης: <b>${dmy(date)}</b></div></div></div>
    <div class="parties">
      <div><h2>Εκδότης</h2><b>${supplier[0]}</b><br>${supplier[3]}<br>ΑΦΜ: ${supplier[1]} · ${supplier[2]}</div>
      <div><h2>Πελάτης</h2><b>${CUSTOMER[0]}</b><br>${CUSTOMER[3]}<br>ΑΦΜ: ${CUSTOMER[1]} · ${CUSTOMER[2]}</div>
    </div>
    <table><thead><tr><th>Περιγραφή</th><th>Ποσ.</th><th>Τιμή</th><th>Αξία</th></tr></thead><tbody>
      ${lines.map((l) => `<tr><td>${l.desc}</td><td>${l.qty}</td><td>${money(l.price)}</td><td>${money(l.qty * l.price)}</td></tr>`).join('')}
    </tbody></table>
    <table class="tot"><tr><td>Καθαρή αξία</td><td>${money(net)}</td></tr><tr><td>ΦΠΑ ${rate}%</td><td>${money(vatAmount)}</td></tr><tr class="grand"><td>Σύνολο πληρωτέο (EUR)</td><td>${money(total)}</td></tr></table>
  </section>`;
  return { html, no, supplier: supplier[0], vat: supplier[1], net: net.toFixed(2), vat_amount: vatAmount.toFixed(2), total: total.toFixed(2), date: date.toISOString().slice(0, 10) };
}
const CSS = `@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Arial,'Segoe UI',sans-serif;color:#111;font-size:13px}
.page{width:210mm;height:297mm;padding:16mm;page-break-after:always;overflow:hidden}.page:last-child{page-break-after:auto}
h1{font-size:19px;margin:0 0 8px}h2{font-size:12px;text-transform:uppercase;color:#555;margin:0 0 4px}.parties{display:flex;gap:30px;margin:14px 0}.parties>div{flex:1;line-height:1.5}
table{width:100%;border-collapse:collapse;margin:10px 0}th,td{border-bottom:1px solid #bbb;padding:5px 6px;text-align:left}th{background:#eee}td:not(:first-child),th:not(:first-child){text-align:right}
.tot{width:55%;margin-left:auto}.grand td{font-weight:bold;font-size:15px;border-top:2px solid #111}.inv.compact{border:1px solid #999;padding:8px 10px;margin-bottom:10px;font-size:11px}.inv.compact h1{font-size:14px}.inv.compact .parties{margin:6px 0}.inv.compact td,.inv.compact th{padding:2px 5px}
.ledger th,.ledger td{font-size:11px;padding:4px 5px}.scan{filter:grayscale(1) contrast(1.15) blur(.35px);transform:rotate(.6deg);background:#fff}`;
const doc = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`;
const page = (inner) => `<div class="page">${inner}</div>`;

// ---- chrome helpers ----------------------------------------------------------------------------------------
let n = 0;
function chrome(args) {
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-sandbox', `--user-data-dir=${path.join(work, 'profile')}`, '--hide-scrollbars', ...args], { stdio: 'pipe', timeout: 90000 });
}
function htmlFile(html) { const f = path.join(work, `p${n++}.html`); fs.writeFileSync(f, html, 'utf8'); return f; }
const url = (f) => 'file:///' + f.replace(/\\/g, '/');
function toPdf(name, html) { chrome(['--no-pdf-header-footer', `--print-to-pdf=${out(name)}`, url(htmlFile(html))]); }
function toPng(file, html, w = 794, h = 1123) { chrome([`--screenshot=${file}`, `--window-size=${w},${h}`, url(htmlFile(html))]); }
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
function scanOf(invHtml, i) { // a "photographed" page: rendered to an image first
  const f = path.join(work, `scan${i}.png`);
  toPng(f, doc(`<div style="background:#cfcfcf;padding:30px;width:794px;height:1123px"><div class="scan" style="padding:16mm;height:1060px;overflow:hidden">${invHtml}</div></div>`));
  return f;
}

// ---- documents ---------------------------------------------------------------------------------------------
const D = (m, d) => new Date(Date.UTC(2026, m - 1, d));
const L1 = [{ desc: 'Συντήρηση συστημάτων', qty: 1, price: 450 }, { desc: 'Εργασία τεχνικού (ώρες)', qty: 6, price: 35 }];
const three = [
  invoice({ no: 'ΤΙΜ-2601', date: D(1, 15), supplier: SUPPLIERS[0], lines: L1 }),
  invoice({ no: 'ΤΙΜ-2602', date: D(1, 22), supplier: SUPPLIERS[1], lines: [{ desc: 'Μεταφορικά', qty: 4, price: 120.5 }], rate: 24 }),
  invoice({ no: 'ΤΙΜ-2603', date: D(2, 3), supplier: SUPPLIERS[2], lines: [{ desc: 'Τρόφιμα (είδη καφετέριας)', qty: 30, price: 8.2 }], rate: 13 }),
];
const rowsOf = (list) => list.map((i) => ({ invoice: i.no, supplier: i.supplier, vat: i.vat, net: i.net, vat_amount: i.vat_amount, total: i.total, date: i.date }));

// 1. three invoices, one per page (text layer)
toPdf('p01-ok-three-invoices-three-pages.pdf', doc(three.map((i) => page(i.html)).join('')));
manifest['p01-ok-three-invoices-three-pages.pdf'] = { expected_rows: 3, rows: rowsOf(three) };

// 2. ONE invoice over two pages: must stay a single row
const longLines = Array.from({ length: 34 }, (_, i) => ({ desc: `Υλικό συσκευασίας κωδ. ${1000 + i}`, qty: 2 + (i % 5), price: 3.5 + i * 0.25 }));
const long = invoice({ no: 'ΤΙΜ-2610', date: D(3, 9), supplier: SUPPLIERS[3], lines: longLines });
toPdf('p02-ok-one-invoice-two-pages.pdf', doc(`<div class="page" style="height:auto;overflow:visible">${long.html}</div>`));
manifest['p02-ok-one-invoice-two-pages.pdf'] = { expected_rows: 1, rows: rowsOf([long]) };

// 3. four small invoices on a single page
const four = [0, 1, 2, 3].map((i) => invoice({ no: `ΤΙΜ-27${10 + i}`, date: D(4, 2 + i), supplier: SUPPLIERS[i], lines: [{ desc: 'Υπηρεσίες', qty: 1 + i, price: 60 + i * 15 }], compact: true }));
toPdf('p03-ok-four-invoices-one-page.pdf', doc(page(four.map((i) => i.html).join(''))));
manifest['p03-ok-four-invoices-one-page.pdf'] = { expected_rows: 4, rows: rowsOf(four) };

// 4. a purchases ledger (table) with 40 lines: one row per line, read in several parts
let seed = 7; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const ledger = Array.from({ length: 40 }, (_, i) => {
  const s = SUPPLIERS[i % SUPPLIERS.length]; const net = Math.round((40 + rnd() * 900) * 100) / 100; const v = Math.round(net * 24) / 100;
  return { no: `ΑΓ-${3000 + i}`, date: D(5, 1 + (i % 28)), supplier: s[0], vat: s[1], net: net.toFixed(2), vat_amount: v.toFixed(2), total: (Math.round((net + v) * 100) / 100).toFixed(2) };
});
const ledgerRow = (r) => `<tr><td>${r.no}</td><td>${dmy(r.date)}</td><td>${r.supplier}</td><td>${r.vat}</td><td>${money(+r.net)}</td><td>${money(+r.vat_amount)}</td><td>${money(+r.total)}</td></tr>`;
const ledgerHtml = (rows, title) => `<h1>${title}</h1><table class="ledger"><thead><tr><th>Α/Α</th><th>Ημερομηνία</th><th>Προμηθευτής</th><th>ΑΦΜ</th><th>Καθαρή αξία</th><th>ΦΠΑ</th><th>Σύνολο</th></tr></thead><tbody>${rows.map(ledgerRow).join('')}</tbody></table>`;
toPdf('p04-ok-purchases-ledger-40-rows.pdf', doc(page(ledgerHtml(ledger.slice(0, 22), 'Βιβλίο αγορών – Μάιος 2026')) + page(ledgerHtml(ledger.slice(22), 'Βιβλίο αγορών – Μάιος 2026 (συνέχεια)'))));
manifest['p04-ok-purchases-ledger-40-rows.pdf'] = { expected_rows: 40, rows: ledger.map((r) => ({ invoice: r.no, supplier: r.supplier, vat: r.vat, net: r.net, vat_amount: r.vat_amount, total: r.total, date: r.date.toISOString().slice(0, 10) })) };

// 5. scanned: image-only PDF with three invoices (needs OCR)
const scans = three.map((i, k) => scanOf(i.html, k));
toPdf('p05-ok-scanned-three-invoices.pdf', doc(scans.map((f) => `<div class="page" style="padding:0"><img src="${b64(f)}" style="width:210mm;height:297mm"></div>`).join('')));
manifest['p05-ok-scanned-three-invoices.pdf'] = { expected_rows: 3, rows: rowsOf(three), note: 'image-only PDF: read with OCR' };

// 6. a photo of one invoice (PNG)
const photo = invoice({ no: 'ΤΙΜ-2620', date: D(6, 11), supplier: SUPPLIERS[4], lines: [{ desc: 'Εκτυπώσεις φυλλαδίων', qty: 500, price: 0.18 }, { desc: 'Σχεδιασμός', qty: 1, price: 120 }] });
fs.copyFileSync(scanOf(photo.html, 99), out('p06-ok-invoice-photo.png'));
manifest['p06-ok-invoice-photo.png'] = { expected_rows: 1, rows: rowsOf([photo]), note: 'image: read with OCR' };

// 7. five invoices where one runs across a page break
const mixed = [
  invoice({ no: 'ΤΙΜ-2701', date: D(7, 1), supplier: SUPPLIERS[0], lines: [{ desc: 'Συνδρομή υπηρεσίας', qty: 1, price: 99 }], compact: true }),
  invoice({ no: 'ΤΙΜ-2702', date: D(7, 2), supplier: SUPPLIERS[1], lines: Array.from({ length: 14 }, (_, i) => ({ desc: `Ανταλλακτικό ${i + 1}`, qty: 1 + (i % 3), price: 12 + i })), compact: true }),
  invoice({ no: 'ΤΙΜ-2703', date: D(7, 3), supplier: SUPPLIERS[2], lines: [{ desc: 'Μεταφορά', qty: 2, price: 75 }], compact: true }),
];
toPdf('p07-ok-invoice-spanning-a-page-break.pdf', doc(`<div class="page" style="height:auto;overflow:visible;page-break-after:auto">${mixed.map((i) => i.html).join('')}</div>`));
manifest['p07-ok-invoice-spanning-a-page-break.pdf'] = { expected_rows: 3, rows: rowsOf(mixed), note: 'an invoice may be cut by the page break' };

// ---- should fail / odd -------------------------------------------------------------------------------------
fs.writeFileSync(out('p10-fail-corrupt.pdf'), '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n' + 'garbage '.repeat(60));
manifest['p10-fail-corrupt.pdf'] = { expected: 'Failed: This PDF could not be read. It may be damaged.' };
toPdf('p11-warn-not-an-invoice.pdf', doc(page('<h1>Μενού εστιατορίου</h1><p>Σαλάτα 8,50 · Μουσακάς 11,00 · Μπακλαβάς 5,00</p><p>Δεν είναι παραστατικό.</p>')));
manifest['p11-warn-not-an-invoice.pdf'] = { expected: 'Needs review with missing values (nothing to extract)' };
toPdf('p12-fail-blank-page.pdf', doc('<div class="page"></div>'));
manifest['p12-fail-blank-page.pdf'] = { expected: 'Failed: no readable text' };

fs.writeFileSync(out('manifest.json'), JSON.stringify(manifest, null, 2));
fs.rmSync(work, { recursive: true, force: true });
console.log('done:', Object.keys(manifest).join(', '));
