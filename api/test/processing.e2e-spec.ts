import request from 'supertest';
import { DocumentStatus } from 'generated/prisma';
import { NEEDS_FILE_MESSAGE } from '@/background/document-processing/processing.errors';
import {
  type TestApp,
  createBatch,
  createTestApp,
  invoiceCsv,
  registerUser,
  resetDatabase,
  upload,
} from './support/test-app';

process.env.PROCESSING_CONCURRENCY = '2';

describe('Background processing (e2e)', () => {
  let t: TestApp;
  let token: string;

  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());

  beforeEach(async () => {
    await resetDatabase(t.prisma);
    t.files.clear();
    t.ai.reset();
    ({ token } = await registerUser(t.http));
  });

  const documentsOf = (batchId: string) =>
    t.prisma.document.findMany({
      where: { batch_id: batchId },
      orderBy: { file_name: 'asc' },
    });

  it('processes uploaded documents and extracts their values', async () => {
    const { batchId } = await createBatch(t.http, token);
    const response = await upload(t.http, token, batchId, [
      { name: 'a.csv', content: invoiceCsv('A-1') },
      { name: 'b.csv', content: invoiceCsv('B-2') },
    ]).expect(201);
    expect(response.body).toMatchObject({ created: 2, rejected: 0 });

    const waiting = await documentsOf(batchId);
    expect(
      waiting.every((document) => document.status === DocumentStatus.UPLOADED),
    ).toBe(true);

    await t.worker.drain();

    const done = await documentsOf(batchId);
    expect(done.map((document) => document.status)).toEqual([
      DocumentStatus.COMPLETED,
      DocumentStatus.COMPLETED,
    ]);
    const fields = await t.prisma.extractedField.findMany({
      where: { record: { document_id: done[0].id } },
    });
    expect(fields.length).toBeGreaterThan(0);
    const invoice = await request(t.http)
      .get(`/documents/${done[0].id}/records`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(JSON.stringify(invoice.body)).toContain('A-1');
  });

  it('claims each document exactly once, even when many workers race', async () => {
    const { batchId } = await createBatch(t.http, token);
    await upload(
      t.http,
      token,
      batchId,
      Array.from({ length: 6 }, (_, index) => ({
        name: `doc-${index}.csv`,
        content: invoiceCsv(`N-${index}`),
      })),
    ).expect(201);

    const claims = await Promise.all(
      Array.from({ length: 12 }, () => t.worker.claimNext()),
    );
    const claimed = claims.filter((id): id is string => id !== null);
    expect(claimed).toHaveLength(6);
    expect(new Set(claimed).size).toBe(6);
    const rows = await documentsOf(batchId);
    expect(
      rows.every(
        (row) => row.status === DocumentStatus.PROCESSING && row.attempts === 1,
      ),
    ).toBe(true);
  });

  it('never runs more documents at once than PROCESSING_CONCURRENCY', async () => {
    const { batchId } = await createBatch(t.http, token);
    await upload(
      t.http,
      token,
      batchId,
      Array.from({ length: 6 }, (_, index) => ({
        name: `slow-${index}.csv`,
        content: invoiceCsv(`S-${index}`, '124.00', 'AI_SLOW'),
      })),
    ).expect(201);

    await t.worker.drain();
    expect(t.ai.calls).toBe(6);
    expect(t.ai.maxInFlight).toBe(2);
  });

  it('retries a temporary failure and then succeeds', async () => {
    const { batchId } = await createBatch(t.http, token);
    await upload(t.http, token, batchId, [
      {
        name: 'flaky.csv',
        content: invoiceCsv('F-1', '124.00', 'AI_FAIL_ONCE'),
      },
    ]).expect(201);

    await t.worker.drain();
    const [document] = await documentsOf(batchId);
    expect(document.status).toBe(DocumentStatus.COMPLETED);
    expect(document.attempts).toBe(2);
    expect(document.last_error).toBeNull();
  });

  it('marks a document Failed with a clear message after the last attempt', async () => {
    const { batchId } = await createBatch(t.http, token);
    await upload(t.http, token, batchId, [
      {
        name: 'down.csv',
        content: invoiceCsv('D-1', '124.00', 'AI_FAIL_ALWAYS'),
      },
    ]).expect(201);

    await t.worker.drain();
    const [document] = await documentsOf(batchId);
    expect(document.status).toBe(DocumentStatus.FAILED);
    expect(document.attempts).toBe(3);
    expect(document.last_error).toMatch(/busy/i);
    // Its text was saved, so it can be retried without the file.
    expect(document.needs_file).toBe(false);
    expect(t.files.size).toBe(0);
  });

  it('does not retry a permanent failure', async () => {
    const { batchId } = await createBatch(t.http, token);
    await upload(t.http, token, batchId, [
      {
        name: 'refused.csv',
        content: invoiceCsv('R-1', '124.00', 'AI_REFUSE'),
      },
    ]).expect(201);

    await t.worker.drain();
    const [document] = await documentsOf(batchId);
    expect(document.status).toBe(DocumentStatus.FAILED);
    expect(document.attempts).toBe(1);
  });

  it('keeps processing the rest of the batch when one document fails', async () => {
    const { batchId } = await createBatch(t.http, token);
    await upload(t.http, token, batchId, [
      { name: '1-good.csv', content: invoiceCsv('G-1') },
      { name: '2-bad.csv', content: invoiceCsv('B-1', '124.00', 'AI_REFUSE') },
      { name: '3-good.csv', content: invoiceCsv('G-3') },
    ]).expect(201);

    await t.worker.drain();
    expect(
      (await documentsOf(batchId)).map((document) => document.status),
    ).toEqual([
      DocumentStatus.COMPLETED,
      DocumentStatus.FAILED,
      DocumentStatus.COMPLETED,
    ]);
    const batch = await request(t.http)
      .get(`/batches/${batchId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(batch.body.counts).toMatchObject({ total: 3, failed: 1 });
  });

  it('retries a failed document from its saved text, without the file', async () => {
    const { batchId } = await createBatch(t.http, token);
    await upload(t.http, token, batchId, [
      { name: 'down.csv', content: invoiceCsv('D-1', '124.00', 'AI_REFUSE') },
    ]).expect(201);
    await t.worker.drain();
    const [failed] = await documentsOf(batchId);

    // The page text is stored; make the next AI answer succeed by editing the stored text marker.
    await t.prisma.documentPage.updateMany({
      where: { document_id: failed.id },
      data: { text: 'INV=D-1 DATE=15/11/2026 TOTAL=124.00' },
    });
    await request(t.http)
      .post(`/documents/${failed.id}/retry`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    await t.worker.drain();
    const [retried] = await documentsOf(batchId);
    expect(retried.status).toBe(DocumentStatus.COMPLETED);
  });

  it('recovers after a restart: requeues documents with saved text, asks again for lost files', async () => {
    const { batchId } = await createBatch(t.http, token);
    await upload(t.http, token, batchId, [
      { name: 'a-has-text.csv', content: invoiceCsv('T-1') },
      { name: 'b-lost.csv', content: invoiceCsv('L-1') },
    ]).expect(201);
    const [withText, lost] = await documentsOf(batchId);

    // Simulate a crash: one document had its text read and was mid-extraction; the other was never read.
    await t.prisma.document.update({
      where: { id: withText.id },
      data: {
        status: DocumentStatus.PROCESSING,
        text_extracted_at: new Date(),
        attempts: 1,
      },
    });
    await t.prisma.documentPage.create({
      data: {
        document_id: withText.id,
        page_number: 1,
        text: 'INV=T-1 DATE=15/11/2026 TOTAL=124.00',
        source: 'SPREADSHEET',
      },
    });
    await t.prisma.document.update({
      where: { id: lost.id },
      data: { status: DocumentStatus.PROCESSING, attempts: 1 },
    });
    t.files.clear(); // memory is empty after a restart

    expect(await t.worker.recover()).toEqual({ requeued: 1, failed: 1 });

    const lostAfter = await t.prisma.document.findUniqueOrThrow({
      where: { id: lost.id },
    });
    expect(lostAfter).toMatchObject({
      status: DocumentStatus.FAILED,
      needs_file: true,
      last_error: NEEDS_FILE_MESSAGE,
    });

    await t.worker.drain();
    const recovered = await t.prisma.document.findUniqueOrThrow({
      where: { id: withText.id },
    });
    expect(recovered.status).toBe(DocumentStatus.COMPLETED);

    // Retrying the lost one without the file is refused; uploading the same file again brings it back.
    const retry = await request(t.http)
      .post(`/documents/${lost.id}/retry`)
      .set('Authorization', `Bearer ${token}`)
      .expect(409);
    expect(retry.body.code).toBe('FILE_REQUIRED');
    await request(t.http)
      .post(`/documents/${lost.id}/file`)
      .set('Authorization', `Bearer ${token}`)
      .attach('file', invoiceCsv('L-1'), 'b-lost.csv')
      .expect(200);
    await t.worker.drain();
    expect(
      (await t.prisma.document.findUniqueOrThrow({ where: { id: lost.id } }))
        .status,
    ).toBe(DocumentStatus.COMPLETED);
  });

  it('rejects unsupported and empty files without stopping the rest of the upload', async () => {
    const { batchId } = await createBatch(t.http, token);
    const response = await upload(t.http, token, batchId, [
      { name: 'ok.csv', content: invoiceCsv('OK-1') },
      { name: 'virus.exe', content: Buffer.from('MZ\x90\x00binary') },
      { name: 'empty.pdf', content: Buffer.alloc(0) },
    ]).expect(201);
    expect(response.body).toMatchObject({ created: 1, rejected: 2 });
  });
});
