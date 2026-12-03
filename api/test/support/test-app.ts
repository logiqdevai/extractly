import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';
import { ColumnSemantic, ColumnType } from 'generated/prisma';
import { PrismaService } from '@/core/databases/prisma/prisma.service';
import { FileBufferStore } from '@/core/file-buffers/file-buffer.store';
import { OpenAiService } from '@/integrations/openai/services/openai.service';
import { DocumentProcessingWorker } from '@/background/document-processing/document-processing.worker';
import { FakeOpenAiService } from './fake-openai.service';

export interface TestApp {
  app: INestApplication<App>;
  http: App;
  prisma: PrismaService;
  worker: DocumentProcessingWorker;
  files: FileBufferStore;
  ai: FakeOpenAiService;
  close: () => Promise<void>;
}

/**
 * Boots the real AppModule against the test database with OpenAI replaced by a fake.
 * Env overrides must be set before the first call in a test file (the config is read once per file).
 */
export async function createTestApp(): Promise<TestApp> {
  const { AppModule } = await import('@/app.module');
  const { configureApp } = await import('@/app.setup');
  const ai = new FakeOpenAiService();
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(OpenAiService)
    .useValue(ai)
    .compile();
  const app = moduleRef.createNestApplication<INestApplication<App>>({
    logger: false,
  });
  configureApp(app);
  await app.init();
  return {
    app,
    http: app.getHttpServer(),
    prisma: app.get(PrismaService),
    worker: app.get(DocumentProcessingWorker),
    files: app.get(FileBufferStore),
    ai,
    close: () => app.close(),
  };
}

/** Empties every table, keeping the schema. */
export async function resetDatabase(prisma: PrismaService): Promise<void> {
  const tables = await prisma.$queryRaw<{ tablename: string }[]>`
    SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename <> '_prisma_migrations'`;
  if (tables.length) {
    await prisma.$executeRawUnsafe(
      `TRUNCATE ${tables.map(({ tablename }) => `"public"."${tablename}"`).join(', ')} CASCADE`,
    );
  }
}

let userCounter = 0;

export async function registerUser(
  http: App,
  email?: string,
): Promise<{ token: string; userId: string; email: string }> {
  userCounter += 1;
  const address = email ?? `user${Date.now()}-${userCounter}@example.com`;
  const response = await request(http)
    .post('/auth/email/register')
    .send({ email: address, password: 'correct-horse-9' })
    .expect(201);
  return {
    token: response.body.access_token,
    userId: response.body.user.id,
    email: address,
  };
}

export const TEMPLATE_COLUMNS = [
  {
    name: 'Date',
    type: ColumnType.DATE,
    semantic: ColumnSemantic.DOCUMENT_DATE,
    required: true,
  },
  {
    name: 'Invoice number',
    type: ColumnType.TEXT,
    semantic: ColumnSemantic.INVOICE_NUMBER,
    required: true,
  },
  {
    name: 'Supplier',
    type: ColumnType.TEXT,
    semantic: ColumnSemantic.SUPPLIER_NAME,
    required: false,
  },
  {
    name: 'Net',
    type: ColumnType.AMOUNT,
    semantic: ColumnSemantic.NET_AMOUNT,
    required: false,
  },
  {
    name: 'VAT',
    type: ColumnType.AMOUNT,
    semantic: ColumnSemantic.VAT_AMOUNT,
    required: false,
  },
  {
    name: 'Total',
    type: ColumnType.AMOUNT,
    semantic: ColumnSemantic.TOTAL_AMOUNT,
    required: true,
  },
];

export async function createBatch(
  http: App,
  token: string,
  name = 'November invoices',
): Promise<{ batchId: string; templateId: string }> {
  const template = await request(http)
    .post('/templates')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Purchases', columns: TEMPLATE_COLUMNS })
    .expect(201);
  const batch = await request(http)
    .post('/batches')
    .set('Authorization', `Bearer ${token}`)
    .send({ name, template_id: template.body.id })
    .expect(201);
  return { batchId: batch.body.id, templateId: template.body.id };
}

/** A CSV "invoice" the fake AI can read. */
export function invoiceCsv(
  invoice: string,
  total = '124.00',
  extra = '',
): Buffer {
  return Buffer.from(
    `Field,Value\nINV=${invoice},\nDATE=15/11/2026,\nSUPPLIER=Acme,\nNET=100.00,\nVAT=24.00,\nTOTAL=${total},\n${extra}\n`,
    'utf8',
  );
}

export function upload(
  http: App,
  token: string,
  batchId: string,
  files: { name: string; content: Buffer }[],
): request.Test {
  let call = request(http)
    .post(`/batches/${batchId}/documents`)
    .set('Authorization', `Bearer ${token}`);
  for (const file of files)
    call = call.attach('files', file.content, file.name);
  return call;
}
