/**
 * Runs a local PostgreSQL (no install needed) for development, with the migrations applied.
 * Data is kept in api/.local-db between runs. Stop it with Ctrl+C.
 *
 *   npm run db:local            # prints the DATABASE_URL to use
 *   LOCAL_DB_PORT=5544 npm run db:local
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import EmbeddedPostgres from 'embedded-postgres';

const apiRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = join(apiRoot, '.local-db');
const port = Number(process.env.LOCAL_DB_PORT ?? 5544);
const database = 'extractly';
const firstRun = !existsSync(join(dataDir, 'PG_VERSION'));

const postgres = new EmbeddedPostgres({
  databaseDir: dataDir,
  user: 'postgres',
  password: 'postgres',
  port,
  persistent: true,
  // UTF-8 like production; Windows would otherwise use a code page that cannot store Greek.
  initdbFlags: ['--encoding=UTF8', '--locale=C'],
  onLog: () => undefined,
});

if (firstRun) await postgres.initialise();
await postgres.start();
if (firstRun) await postgres.createDatabase(database);

const url = `postgresql://postgres:postgres@localhost:${port}/${database}`;
execFileSync(process.execPath, [join(apiRoot, 'node_modules/prisma/build/index.js'), 'migrate', 'deploy'], {
  cwd: apiRoot,
  env: { ...process.env, DATABASE_URL: url },
  stdio: 'inherit',
});

console.log(`\nLocal PostgreSQL is running.\nDATABASE_URL=${url}\nPress Ctrl+C to stop.`);

const stop = async () => {
  await postgres.stop();
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
setInterval(() => undefined, 1 << 30);
