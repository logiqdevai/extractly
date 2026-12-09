import { z } from 'zod';
import { parseCorsUrls } from '../cors';

const booleanString = z
  .enum(['true', 'false'])
  .optional()
  .transform((value) => value === 'true');

const EnvSchema = z
  .object({
    NODE_ENV: z.enum(['local', 'development', 'test', 'staging', 'production']),
    PORT: z.coerce.number().int().positive().default(3000),
    APP_URL: z.string().url().optional(),
    LANDING_URL: z.string().url().optional(),
    CORS_URLS: z.preprocess(
      parseCorsUrls,
      z.array(z.string().url()).optional(),
    ),
    API_URL: z.string().url().optional(),
    LOG_JSON: booleanString,

    DATABASE_URL: z.string().min(1),

    JWT_SECRET: z.string().min(8),
    JWT_EXPIRATION_TIME: z.string().default('7d'),
    SSE_TOKEN_TTL_SECONDS: z.coerce.number().int().positive().default(600),

    RESEND_API_KEY: z.string().optional(),
    MAIL_FROM: z.string().default('Extractly <info@logiqdev.com>'),

    OPENAI_API_KEY: z.string().optional(),
    OPENAI_MODEL: z.string().min(1).default('gpt-5-mini'),
    OPENAI_OCR_MODEL: z.string().optional(),
    OPENAI_REASONING_EFFORT: z
      .enum(['minimal', 'low', 'medium', 'high'])
      // Extraction is mostly copying; "low" keeps long registers inside the request timeout.
      .default('low'),
    OPENAI_TIMEOUT_MS: z.coerce.number().int().positive().default(300000),

    UPLOAD_MAX_FILE_SIZE_MB: z.coerce.number().positive().default(20),
    UPLOAD_MAX_FILES_PER_REQUEST: z.coerce
      .number()
      .int()
      .positive()
      .default(20),
    UPLOAD_MAX_REQUEST_SIZE_MB: z.coerce.number().positive().default(100),
    UPLOAD_MAX_BATCH_PENDING_MB: z.coerce.number().positive().default(300),
    PROCESSING_MAX_MEMORY_MB: z.coerce.number().positive().default(512),
    PROCESSING_CONCURRENCY: z.coerce.number().int().min(1).max(20).default(3),
    PROCESSING_MAX_ATTEMPTS: z.coerce.number().int().min(1).max(10).default(3),
    PROCESSING_RETRY_DELAY_MS: z.coerce.number().int().min(0).default(5000),
    PROCESSING_POLL_INTERVAL_MS: z.coerce.number().int().min(200).default(2000),
    PROCESSING_WORKER_ENABLED: z
      .enum(['true', 'false'])
      .optional()
      .transform((value) => value !== 'false'),
    OCR_MAX_PDF_PAGES: z.coerce.number().int().positive().default(50),
    EXTRACTION_MAX_TEXT_CHARS: z.coerce
      .number()
      .int()
      .positive()
      .default(60000),
    REVIEW_CONFIDENCE_THRESHOLD: z.coerce.number().min(0).max(1).default(0.8),
    AMOUNT_TOLERANCE: z.coerce.number().min(0).default(0.02),

    RATE_LIMIT_PER_MINUTE: z.coerce.number().int().positive().default(600),
    AUTH_RATE_LIMIT_PER_MINUTE: z.coerce.number().int().positive().default(10),
    UPLOAD_RATE_LIMIT_PER_MINUTE: z.coerce
      .number()
      .int()
      .positive()
      .default(60),
  })
  .superRefine((env, context) => {
    if (env.NODE_ENV !== 'test' && !env.OPENAI_API_KEY) {
      context.addIssue({
        code: 'custom',
        path: ['OPENAI_API_KEY'],
        message: 'OPENAI_API_KEY is required',
      });
    }
  });

export type EnvConfig = z.infer<typeof EnvSchema>;

export function validateEnv(config: Record<string, unknown>): EnvConfig {
  // An empty line in an env file (e.g. `OPENAI_OCR_MODEL=`) means "not set".
  const present = Object.fromEntries(
    Object.entries(config).filter(([, value]) => value !== ''),
  );
  const parsed = EnvSchema.safeParse(present);

  if (!parsed.success) {
    const problems = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment variables: ${problems}`);
  }

  return parsed.data;
}
