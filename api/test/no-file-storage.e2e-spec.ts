import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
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

function listFiles(root: string, depth = 2): string[] {
  if (depth < 0 || !fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true }).flatMap((entry) => {
    if (
      entry.name === 'node_modules' ||
      entry.name === '.git' ||
      entry.name === 'dist' ||
      entry.name === 'coverage'
    )
      return [];
    const path = join(root, entry.name);
    return entry.isDirectory() ? [path, ...listFiles(path, depth - 1)] : [path];
  });
}

/** Uploaded files must never be written to disk, temp folders or the database. */
describe('No file storage (e2e)', () => {
  let t: TestApp;
  let token: string;

  beforeAll(async () => {
    t = await createTestApp();
    await resetDatabase(t.prisma);
    ({ token } = await registerUser(t.http));
  });
  afterAll(() => t.close());

  it('keeps file bytes only in memory and drops them once the text is read', async () => {
    const apiRoot = resolve(__dirname, '..');
    const tempBefore = new Set(listFiles(tmpdir(), 0));
    const projectBefore = new Set(listFiles(apiRoot));
    const writes: string[] = [];
    const spies = [
      jest.spyOn(fs, 'writeFile').mockImplementation(((
        path: fs.PathLike,
        ...rest: unknown[]
      ) => {
        writes.push(String(path));
        return (jest.requireActual('node:fs') as typeof fs).writeFile(
          path as string,
          ...(rest as [never, never]),
        );
      }) as typeof fs.writeFile),
      jest.spyOn(fs, 'writeFileSync').mockImplementation(((
        path: fs.PathOrFileDescriptor,
        ...rest: unknown[]
      ) => {
        writes.push(String(path));
        return (jest.requireActual('node:fs') as typeof fs).writeFileSync(
          path,
          ...(rest as [never]),
        );
      }) as typeof fs.writeFileSync),
      jest.spyOn(fs, 'createWriteStream').mockImplementation(((
        path: fs.PathLike,
        ...rest: unknown[]
      ) => {
        writes.push(String(path));
        return (jest.requireActual('node:fs') as typeof fs).createWriteStream(
          path,
          ...(rest as [never]),
        );
      }) as typeof fs.createWriteStream),
    ];

    const { batchId } = await createBatch(t.http, token);
    const marker = `UNIQUE-FILE-MARKER-${Date.now()}`;
    const content = invoiceCsv('NF-1', '124.00', marker);
    const response = await upload(t.http, token, batchId, [
      { name: 'secret.csv', content },
    ]).expect(201);
    const documentId = response.body.results[0].document_id;

    // Held in memory until the worker reads it…
    expect(t.files.has(documentId)).toBe(true);
    await t.worker.drain();
    // …then released.
    expect(t.files.has(documentId)).toBe(false);
    expect(t.files.usedBytes).toBe(0);

    spies.forEach((spy) => spy.mockRestore());
    expect(writes).toEqual([]);
    expect(
      listFiles(tmpdir(), 0).filter(
        (path) => !tempBefore.has(path) && !path.includes('extractly-test-pg-'),
      ),
    ).toEqual([]);
    expect(
      listFiles(apiRoot).filter((path) => !projectBefore.has(path)),
    ).toEqual([]);

    // The database keeps metadata and text only.
    const document = await t.prisma.document.findUniqueOrThrow({
      where: { id: documentId },
    });
    expect(document).toMatchObject({
      file_name: 'secret.csv',
      size_bytes: content.length,
    });
    expect(document.content_hash).toMatch(/^[a-f0-9]{64}$/);
    const binaryColumns = await t.prisma.$queryRaw<
      { table_name: string; column_name: string }[]
    >`
      SELECT table_name, column_name FROM information_schema.columns
      WHERE table_schema = 'public' AND data_type IN ('bytea', 'oid')`;
    expect(binaryColumns).toEqual([]);

    // The API never serves the original file back.
    const detail = await request(t.http)
      .get(`/documents/${documentId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(JSON.stringify(detail.body)).not.toContain(
      content.toString('base64'),
    );
  });

  it('drops the bytes of a document deleted before it was read', async () => {
    const { batchId } = await createBatch(t.http, token, 'Deleted early');
    const response = await upload(t.http, token, batchId, [
      { name: 'gone.csv', content: invoiceCsv('G-1') },
    ]).expect(201);
    const documentId = response.body.results[0].document_id;
    expect(t.files.has(documentId)).toBe(true);
    await request(t.http)
      .delete(`/documents/${documentId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(t.files.has(documentId)).toBe(false);
  });

  it('drops held bytes when a batch is deleted', async () => {
    const { batchId } = await createBatch(t.http, token, 'Deleted batch');
    await upload(t.http, token, batchId, [
      { name: 'x.csv', content: invoiceCsv('X-1') },
    ]).expect(201);
    expect(t.files.size).toBe(1);
    await request(t.http)
      .delete(`/batches/${batchId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(t.files.size).toBe(0);
  });
});
