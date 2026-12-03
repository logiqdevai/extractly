import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import EmbeddedPostgres from 'embedded-postgres';

function freePort(): Promise<number> {
  return new Promise((done, fail) => {
    const server = createServer();
    server.unref();
    server.on('error', fail);
    server.listen(0, () => {
      const address = server.address();
      server.close(() =>
        done(typeof address === 'object' && address ? address.port : 0),
      );
    });
  });
}

/**
 * Starts a throwaway PostgreSQL for the e2e run and applies the migrations.
 * Set TEST_DATABASE_URL to use an existing empty database instead.
 */
export default async function globalSetup(): Promise<void> {
  let databaseUrl = process.env.TEST_DATABASE_URL;

  if (!databaseUrl) {
    const port = await freePort();
    const postgres = new EmbeddedPostgres({
      databaseDir: mkdtempSync(join(tmpdir(), 'extractly-test-pg-')),
      user: 'postgres',
      password: 'postgres',
      port,
      persistent: false,
      // UTF-8 like production; Windows would otherwise default to a code page that cannot store Greek.
      initdbFlags: ['--encoding=UTF8', '--locale=C'],
      onLog: () => undefined,
    });
    await postgres.initialise();
    await postgres.start();
    await postgres.createDatabase('extractly_test');
    (globalThis as { __POSTGRES__?: EmbeddedPostgres }).__POSTGRES__ = postgres;
    databaseUrl = `postgresql://postgres:postgres@localhost:${port}/extractly_test`;
  }

  process.env.TEST_DATABASE_URL = databaseUrl;
  const apiRoot = resolve(__dirname, '../..');
  execFileSync(
    process.execPath,
    [join(apiRoot, 'node_modules/prisma/build/index.js'), 'migrate', 'deploy'],
    {
      cwd: apiRoot,
      env: { ...process.env, DATABASE_URL: databaseUrl },
      stdio: 'pipe',
    },
  );
}
