import request from 'supertest';
import { DocumentStatus } from 'generated/prisma';
import { openStream } from './support/sse-client';
import {
  type TestApp,
  createBatch,
  createTestApp,
  invoiceCsv,
  registerUser,
  resetDatabase,
  upload,
} from './support/test-app';

describe('Live updates over SSE (e2e)', () => {
  let t: TestApp;
  let token: string;
  let batchId: string;

  beforeAll(async () => {
    t = await createTestApp();
    await resetDatabase(t.prisma);
    ({ token } = await registerUser(t.http));
    ({ batchId } = await createBatch(t.http, token));
  });
  afterAll(() => t.close());

  const streamToken = async (id = batchId, auth = token) =>
    (
      await request(t.http)
        .post(`/batches/${id}/events/token`)
        .set('Authorization', `Bearer ${auth}`)
        .expect(200)
    ).body.token as string;

  it('requires sign-in to get a stream token', async () => {
    await request(t.http).post(`/batches/${batchId}/events/token`).expect(401);
  });

  it('refuses a stream without a valid token', async () => {
    const missing = await openStream(t.app, `/batches/${batchId}/events`);
    expect(missing.status).toBe(400);
    missing.close();
    const malformed = await openStream(
      t.app,
      `/batches/${batchId}/events?token=forged`,
    );
    expect([400, 401]).toContain(malformed.status);
    malformed.close();
    const real = await streamToken();
    const tampered =
      real.slice(0, -4) + (real.endsWith('AAAA') ? 'BBBB' : 'AAAA');
    const invalid = await openStream(
      t.app,
      `/batches/${batchId}/events?token=${tampered}`,
    );
    expect(invalid.status).toBe(401);
    invalid.close();
  });

  it('refuses a normal sign-in token and a token for another batch', async () => {
    const withLoginToken = await openStream(
      t.app,
      `/batches/${batchId}/events?token=${token}`,
    );
    expect(withLoginToken.status).toBe(401);
    withLoginToken.close();

    const { batchId: otherBatch } = await createBatch(t.http, token, 'Other');
    const otherToken = await streamToken(otherBatch);
    const crossed = await openStream(
      t.app,
      `/batches/${batchId}/events?token=${otherToken}`,
    );
    expect(crossed.status).toBe(401);
    crossed.close();
  });

  it('sends status, progress and completion events while processing', async () => {
    const stream = await openStream(
      t.app,
      `/batches/${batchId}/events?token=${await streamToken()}`,
    );
    expect(stream.status).toBe(200);
    await stream.waitFor('ready');

    const uploaded = await upload(t.http, token, batchId, [
      { name: 'one.csv', content: invoiceCsv('E-1') },
      { name: 'two.csv', content: invoiceCsv('E-2') },
    ]).expect(201);
    const ids = uploaded.body.results.map(
      (result: { document_id: string }) => result.document_id,
    );

    await t.worker.drain();
    for (const id of ids) {
      await stream.waitFor(
        'document.status',
        (data) =>
          data.document_id === id && data.status === DocumentStatus.PROCESSING,
      );
      await stream.waitFor(
        'document.status',
        (data) =>
          data.document_id === id && data.status === DocumentStatus.COMPLETED,
      );
    }
    const completed = await stream.waitFor('batch.completed');
    expect(completed.data.counts).toMatchObject({ total: 2 });
    const progress = stream.events.filter(
      (event) => event.type === 'batch.progress',
    );
    expect(progress.length).toBeGreaterThan(0);

    // Events carry ids, statuses and counts only — never document content.
    const sent = JSON.stringify(stream.events);
    expect(sent).not.toContain('E-1');
    expect(sent).not.toContain('Acme');
    stream.close();
  });

  it('does not send one user the events of another user', async () => {
    const other = await registerUser(t.http);
    const { batchId: otherBatch } = await createBatch(t.http, other.token);
    const mine = await openStream(
      t.app,
      `/batches/${batchId}/events?token=${await streamToken()}`,
    );
    await mine.waitFor('ready');

    await upload(t.http, other.token, otherBatch, [
      { name: 'theirs.csv', content: invoiceCsv('X-1') },
    ]).expect(201);
    await t.worker.drain();
    expect(
      mine.events.filter((event) => event.type === 'document.status'),
    ).toEqual([]);
    mine.close();
  });

  it('after reconnecting, the client reloads the current state', async () => {
    const first = await openStream(
      t.app,
      `/batches/${batchId}/events?token=${await streamToken()}`,
    );
    await first.waitFor('ready');
    first.close();

    // Changes happen while disconnected.
    await upload(t.http, token, batchId, [
      { name: 'offline.csv', content: invoiceCsv('O-1') },
    ]).expect(201);
    await t.worker.drain();

    const again = await openStream(
      t.app,
      `/batches/${batchId}/events?token=${await streamToken()}`,
    );
    const ready = await again.waitFor('ready');
    expect(ready.data.batch_id).toBe(batchId);
    // `ready` tells the client to refetch; the REST state already includes what was missed.
    const batch = await request(t.http)
      .get(`/batches/${batchId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(batch.body.counts.total).toBe(3);
    const documents = await request(t.http)
      .get(`/batches/${batchId}/documents`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(
      documents.body.data.map((row: { file_name: string }) => row.file_name),
    ).toContain('offline.csv');
    again.close();
  });
});
