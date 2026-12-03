// Runs before every e2e test file, before the app module is loaded.
const defaults: Record<string, string> = {
  NODE_ENV: 'test',
  JWT_SECRET: 'e2e-test-secret-not-for-production',
  JWT_EXPIRATION_TIME: '1h',
  APP_URL: 'http://localhost:5173',
  OPENAI_MODEL: 'fake-model',
  PROCESSING_WORKER_ENABLED: 'false',
  PROCESSING_RETRY_DELAY_MS: '0',
  PROCESSING_CONCURRENCY: '3',
  PROCESSING_MAX_ATTEMPTS: '3',
  RATE_LIMIT_PER_MINUTE: '100000',
  AUTH_RATE_LIMIT_PER_MINUTE: '100000',
  UPLOAD_RATE_LIMIT_PER_MINUTE: '100000',
};
for (const [key, value] of Object.entries(defaults)) {
  if (process.env[key] === undefined) process.env[key] = value;
}
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
delete process.env.OPENAI_API_KEY;
delete process.env.RESEND_API_KEY;
