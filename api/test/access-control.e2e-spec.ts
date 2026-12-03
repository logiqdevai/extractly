import request from 'supertest';
import {
  type TestApp,
  createBatch,
  createTestApp,
  invoiceCsv,
  registerUser,
  resetDatabase,
  upload,
} from './support/test-app';

/** Every record belongs to one user; another signed-in user must not see or change it. */
describe('Access control (e2e)', () => {
  let t: TestApp;
  let owner: { token: string };
  let intruder: { token: string };
  let ids: {
    batchId: string;
    templateId: string;
    documentId: string;
    columnKey: string;
    exportId: string;
  };

  beforeAll(async () => {
    t = await createTestApp();
    await resetDatabase(t.prisma);
    owner = await registerUser(t.http);
    intruder = await registerUser(t.http);

    const { batchId, templateId } = await createBatch(t.http, owner.token);
    const uploaded = await upload(t.http, owner.token, batchId, [
      { name: 'mine.csv', content: invoiceCsv('MINE-1') },
    ]).expect(201);
    await t.worker.drain();
    const documentId = uploaded.body.results[0].document_id;
    await request(t.http)
      .post(`/documents/${documentId}/approve`)
      .set('Authorization', `Bearer ${owner.token}`)
      .expect(200);
    const exported = await request(t.http)
      .post(`/batches/${batchId}/exports`)
      .set('Authorization', `Bearer ${owner.token}`)
      .expect(201);
    const batch = await t.prisma.batch.findUniqueOrThrow({
      where: { id: batchId },
    });
    const columnKey = (batch.columns as { key: string }[])[0].key;
    ids = {
      batchId,
      templateId,
      documentId,
      columnKey,
      exportId: exported.body.id,
    };
  });
  afterAll(() => t.close());

  const as = (token: string) => ({
    get: (path: string) =>
      request(t.http).get(path).set('Authorization', `Bearer ${token}`),
    post: (path: string, body?: object) =>
      request(t.http)
        .post(path)
        .set('Authorization', `Bearer ${token}`)
        .send(body),
    patch: (path: string, body?: object) =>
      request(t.http)
        .patch(path)
        .set('Authorization', `Bearer ${token}`)
        .send(body),
    delete: (path: string) =>
      request(t.http).delete(path).set('Authorization', `Bearer ${token}`),
  });

  it('the owner can read everything', async () => {
    const me = as(owner.token);
    await me.get(`/templates/${ids.templateId}`).expect(200);
    await me.get(`/batches/${ids.batchId}`).expect(200);
    await me.get(`/documents/${ids.documentId}`).expect(200);
    await me.get(`/exports/${ids.exportId}/download`).expect(200);
  });

  it.each([
    [
      'GET template',
      (c: ReturnType<typeof as>) => c.get(`/templates/${ids.templateId}`),
    ],
    [
      'PATCH template',
      (c: ReturnType<typeof as>) =>
        c.patch(`/templates/${ids.templateId}`, { name: 'Taken' }),
    ],
    [
      'DELETE template',
      (c: ReturnType<typeof as>) => c.delete(`/templates/${ids.templateId}`),
    ],
    [
      'GET batch',
      (c: ReturnType<typeof as>) => c.get(`/batches/${ids.batchId}`),
    ],
    [
      'PATCH batch',
      (c: ReturnType<typeof as>) =>
        c.patch(`/batches/${ids.batchId}`, { name: 'Taken' }),
    ],
    [
      'DELETE batch',
      (c: ReturnType<typeof as>) => c.delete(`/batches/${ids.batchId}`),
    ],
    [
      'GET batch validation',
      (c: ReturnType<typeof as>) => c.get(`/batches/${ids.batchId}/validation`),
    ],
    [
      'GET batch documents',
      (c: ReturnType<typeof as>) => c.get(`/batches/${ids.batchId}/documents`),
    ],
    [
      'upload into batch',
      (c: ReturnType<typeof as>) => c.post(`/batches/${ids.batchId}/documents`),
    ],
    [
      'approve batch',
      (c: ReturnType<typeof as>) =>
        c.post(`/batches/${ids.batchId}/approve`, { scope: 'ready' }),
    ],
    [
      'create export',
      (c: ReturnType<typeof as>) => c.post(`/batches/${ids.batchId}/exports`),
    ],
    [
      'list batch exports',
      (c: ReturnType<typeof as>) => c.get(`/batches/${ids.batchId}/exports`),
    ],
    [
      'stream token',
      (c: ReturnType<typeof as>) =>
        c.post(`/batches/${ids.batchId}/events/token`),
    ],
    [
      'GET document',
      (c: ReturnType<typeof as>) => c.get(`/documents/${ids.documentId}`),
    ],
    [
      'GET document history',
      (c: ReturnType<typeof as>) =>
        c.get(`/documents/${ids.documentId}/history`),
    ],
    [
      'edit field',
      (c: ReturnType<typeof as>) =>
        c.patch(`/documents/${ids.documentId}/fields/${ids.columnKey}`, {
          value: 'x',
        }),
    ],
    [
      'approve document',
      (c: ReturnType<typeof as>) =>
        c.post(`/documents/${ids.documentId}/approve`),
    ],
    [
      'unapprove document',
      (c: ReturnType<typeof as>) =>
        c.post(`/documents/${ids.documentId}/unapprove`),
    ],
    [
      'retry document',
      (c: ReturnType<typeof as>) =>
        c.post(`/documents/${ids.documentId}/retry`),
    ],
    [
      're-extract document',
      (c: ReturnType<typeof as>) =>
        c.post(`/documents/${ids.documentId}/reextract`),
    ],
    [
      'DELETE document',
      (c: ReturnType<typeof as>) => c.delete(`/documents/${ids.documentId}`),
    ],
    [
      'download export',
      (c: ReturnType<typeof as>) => c.get(`/exports/${ids.exportId}/download`),
    ],
  ])('another user gets 404 for %s', async (_, call) => {
    await call(as(intruder.token)).expect(404);
  });

  it("lists never include other users' records", async () => {
    const them = as(intruder.token);
    expect((await them.get('/templates').expect(200)).body.data).toEqual([]);
    expect((await them.get('/batches').expect(200)).body.data).toEqual([]);
    expect((await them.get('/exports').expect(200)).body.data).toEqual([]);
    const dashboard = (await them.get('/dashboard').expect(200)).body;
    expect(dashboard).toMatchObject({ templates: 0, batches: 0, documents: 0 });
  });

  it("cannot start a batch from someone else's template", async () => {
    await as(intruder.token)
      .post('/batches', { name: 'Sneaky', template_id: ids.templateId })
      .expect(404);
  });

  it('nothing changed for the owner', async () => {
    const batch = await as(owner.token)
      .get(`/batches/${ids.batchId}`)
      .expect(200);
    expect(batch.body.name).toBe('November invoices');
    const document = await t.prisma.document.findUniqueOrThrow({
      where: { id: ids.documentId },
    });
    expect(document.approved_at).not.toBeNull();
  });
});
