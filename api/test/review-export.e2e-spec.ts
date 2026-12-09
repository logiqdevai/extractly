import request from 'supertest';
import * as XLSX from 'xlsx';
import { DocumentStatus } from 'generated/prisma';
import {
  type TestApp,
  createBatch,
  createTestApp,
  invoiceCsv,
  registerUser,
  resetDatabase,
  upload,
} from './support/test-app';

function binaryParser(
  res: request.Response,
  callback: (error: Error | null, body: Buffer) => void,
) {
  const stream = res as unknown as NodeJS.ReadableStream;
  const chunks: Buffer[] = [];
  stream.on('data', (chunk: Buffer) => chunks.push(chunk));
  stream.on('end', () => callback(null, Buffer.concat(chunks)));
}

describe('Review, approve and export (e2e)', () => {
  let t: TestApp;
  let token: string;
  let batchId: string;
  let columns: { key: string; name: string }[];
  const auth = () => ({ Authorization: `Bearer ${token}` });

  beforeAll(async () => {
    t = await createTestApp();
    await resetDatabase(t.prisma);
    ({ token } = await registerUser(t.http));
    ({ batchId } = await createBatch(t.http, token));
    await upload(t.http, token, batchId, [
      { name: '1-good.csv', content: invoiceCsv('ΤΙΜ-1') },
      {
        name: '2-missing-number.csv',
        content: Buffer.from('DATE=15/11/2026,\nTOTAL=50.00,\n'),
      },
      { name: '3-wrong-total.csv', content: invoiceCsv('ΤΙΜ-3', '130.00') },
    ]).expect(201);
    await t.worker.drain();
    const batch = await t.prisma.batch.findUniqueOrThrow({
      where: { id: batchId },
    });
    columns = batch.columns as { key: string; name: string }[];
  });
  afterAll(() => t.close());

  const docByName = async (name: string) =>
    t.prisma.document.findFirstOrThrow({
      where: { batch_id: batchId, file_name: name },
    });
  const column = (name: string) =>
    columns.find((item) => item.name === name)!.key;

  it('flags missing and suspicious values', async () => {
    expect((await docByName('1-good.csv')).status).toBe(
      DocumentStatus.COMPLETED,
    );
    const missing = await docByName('2-missing-number.csv');
    expect(missing).toMatchObject({
      status: DocumentStatus.NEEDS_REVIEW,
      error_count: 1,
      missing_count: 1,
    });
    const wrongTotal = await docByName('3-wrong-total.csv');
    expect(wrongTotal).toMatchObject({
      status: DocumentStatus.NEEDS_REVIEW,
      error_count: 0,
    });
    expect(JSON.stringify(wrongTotal.issues)).toContain('TOTAL_MISMATCH');

    const summary = await request(t.http)
      .get(`/batches/${batchId}/validation`)
      .set(auth())
      .expect(200);
    expect(summary.body).toMatchObject({
      can_export: false,
      counts: { total: 3, with_errors: 1, needs_review: 2 },
      issues_by_code: { REQUIRED_MISSING: 1, TOTAL_MISMATCH: 1 },
    });
  });

  it('filters the review table', async () => {
    const errors = await request(t.http)
      .get(`/batches/${batchId}/documents?filter=errors`)
      .set(auth())
      .expect(200);
    expect(
      errors.body.data.map((row: { file_name: string }) => row.file_name),
    ).toEqual(['2-missing-number.csv']);
    const page = await request(t.http)
      .get(`/batches/${batchId}/documents?limit=2&page=1`)
      .set(auth())
      .expect(200);
    expect(page.body.data).toHaveLength(2);
    expect(page.body.pagination).toMatchObject({ total: 3 });
  });

  it('blocks approval while a document has errors', async () => {
    const missing = await docByName('2-missing-number.csv');
    await request(t.http)
      .post(`/documents/${missing.id}/approve`)
      .set(auth())
      .expect(400);
  });

  it('saves edits, normalizes them, keeps history and revalidates', async () => {
    const missing = await docByName('2-missing-number.csv');
    const record = await t.prisma.documentRecord.findFirstOrThrow({
      where: { document_id: missing.id },
    });
    const edit = await request(t.http)
      .patch(
        `/documents/${missing.id}/records/${record.id}/fields/${column('Invoice number')}`,
      )
      .set(auth())
      .send({ value: '  ΤΙΜ-2 ' })
      .expect(200);
    expect(JSON.stringify(edit.body)).toContain('ΤΙΜ-2');

    await request(t.http)
      .patch(
        `/documents/${missing.id}/records/${record.id}/fields/${column('Total')}`,
      )
      .set(auth())
      .send({ value: '1.050,5' })
      .expect(200);
    const total = await t.prisma.extractedField.findUniqueOrThrow({
      where: {
        record_id_column_key: {
          record_id: record.id,
          column_key: column('Total'),
        },
      },
    });
    expect(total).toMatchObject({ value: '1050.50', is_edited: true });

    const after = await docByName('2-missing-number.csv');
    expect(after.error_count).toBe(0);

    const history = await request(t.http)
      .get(`/documents/${missing.id}/history`)
      .set(auth())
      .expect(200);
    expect(JSON.stringify(history.body)).toContain('USER_EDIT');
  });

  it('rejects an invalid edit value type and unknown columns', async () => {
    const good = await docByName('1-good.csv');
    const record = await t.prisma.documentRecord.findFirstOrThrow({
      where: { document_id: good.id },
    });
    await request(t.http)
      .patch(
        `/documents/${good.id}/records/${record.id}/fields/00000000-0000-4000-8000-000000000000`,
      )
      .set(auth())
      .send({ value: 'x' })
      .expect(404);
    await request(t.http)
      .patch(
        `/documents/${good.id}/records/${record.id}/fields/${column('Total')}`,
      )
      .set(auth())
      .send({ value: 12 })
      .expect(400);
  });

  it('refuses to export before anything is approved', async () => {
    await request(t.http)
      .post(`/batches/${batchId}/exports`)
      .set(auth())
      .expect(400);
  });

  it('approves documents without errors in bulk', async () => {
    const result = await request(t.http)
      .post(`/batches/${batchId}/approve`)
      .set(auth())
      .send({ scope: 'no_errors' })
      .expect(200);
    expect(JSON.stringify(result.body)).toBeTruthy();
    const approved = await t.prisma.document.count({
      where: { batch_id: batchId, approved_at: { not: null } },
    });
    expect(approved).toBe(3);
  });

  it('exports approved records to Excel in the template column order', async () => {
    const created = await request(t.http)
      .post(`/batches/${batchId}/exports`)
      .set(auth())
      .expect(201);
    expect(created.body).toMatchObject({ record_count: 3 });

    const download = await request(t.http)
      .get(`/exports/${created.body.id}/download`)
      .set(auth())
      .buffer(true)
      .parse(binaryParser)
      .expect(200);
    expect(download.headers['content-type']).toContain('spreadsheetml');
    expect(download.headers['content-disposition']).toContain(
      "filename*=UTF-8''",
    );
    expect(download.headers['cache-control']).toContain('no-store');

    const workbook = XLSX.read(download.body as Buffer, {
      type: 'buffer',
      cellDates: false,
    });
    const rows = XLSX.utils.sheet_to_json<unknown[]>(
      workbook.Sheets[workbook.SheetNames[0]],
      { header: 1, raw: true },
    );
    expect(rows[0]).toEqual([
      'Date',
      'Invoice number',
      'Supplier',
      'Net',
      'VAT',
      'Total',
    ]);
    expect(rows).toHaveLength(4);
    const edited = rows.find((row) => row[1] === 'ΤΙΜ-2')!;
    expect(edited[5]).toBe(1050.5);
    // No AI metadata in the file.
    expect(JSON.stringify(rows)).not.toMatch(/confidence|source_label/i);
  });

  it('keeps the export snapshot when values change later', async () => {
    const [first] = (
      await request(t.http)
        .get(`/batches/${batchId}/exports`)
        .set(auth())
        .expect(200)
    ).body.data;
    const good = await docByName('1-good.csv');
    await request(t.http)
      .patch(`/documents/${good.id}/fields/${column('Supplier')}`)
      .set(auth())
      .send({ value: 'Changed later' })
      .expect(200);

    const again = await request(t.http)
      .get(`/exports/${first.id}/download`)
      .set(auth())
      .buffer(true)
      .parse(binaryParser)
      .expect(200);
    const workbook = XLSX.read(again.body as Buffer, { type: 'buffer' });
    expect(
      JSON.stringify(
        XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], {
          header: 1,
        }),
      ),
    ).not.toContain('Changed later');
  });

  it('flags the same file uploaded twice and the same invoice twice', async () => {
    const { batchId: dupBatch } = await createBatch(
      t.http,
      token,
      'Duplicates',
    );
    const response = await upload(t.http, token, dupBatch, [
      { name: 'a.csv', content: invoiceCsv('DUP-1') },
      { name: 'a-copy.csv', content: invoiceCsv('DUP-1') },
    ]).expect(201);
    expect(response.body.results[1].duplicate_of).toBe(
      response.body.results[0].document_id,
    );
    await t.worker.drain();
    const documents = await t.prisma.document.findMany({
      where: { batch_id: dupBatch },
    });
    expect(documents).toHaveLength(2); // nothing is removed automatically
    expect(
      documents.every((document) =>
        JSON.stringify(document.issues).includes('DUPLICATE_FILE'),
      ),
    ).toBe(true);
    expect(documents.every((document) => document.is_duplicate)).toBe(true);
  });
});
