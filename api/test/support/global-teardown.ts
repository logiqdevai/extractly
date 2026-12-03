import type EmbeddedPostgres from 'embedded-postgres';

export default async function globalTeardown(): Promise<void> {
  const postgres = (globalThis as { __POSTGRES__?: EmbeddedPostgres })
    .__POSTGRES__;
  if (postgres) await postgres.stop();
}
