# Extractly API

NestJS 12 + Prisma 7 + PostgreSQL. See the [project README](../README.md) for how the system works, its configuration and setup.

```bash
npm run start:staging   # watch mode with .env.staging
npm run db:local        # local PostgreSQL with migrations applied (no install needed)
npm test                # unit tests
npm run test:e2e        # end-to-end tests (embedded PostgreSQL, fake OpenAI)
npm run lint
npm run build           # output in dist/, start with: node dist/main
```

- Every variable is documented in `.env.template`.
- Swagger UI is served at `/api` outside production.
- Health check: `GET /health`.

Layout:

- `src/modules/*`: HTTP features (auth, templates, batches, documents, validation, exports, dashboard, health).
- `src/background/document-processing`: the in-process worker (claim → read text → extract → validate), with retries and startup recovery.
- `src/core/file-buffers`: holds uploaded bytes in memory until their text is read; nothing is written to disk.
- `src/integrations`: OpenAI (single service for all AI calls) and email.
- `prisma/`: schema and migrations.
