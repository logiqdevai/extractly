# Extractly app

React + Vite + shadcn/ui (Tailwind v4), TanStack Query, Zustand, react-hook-form + zod. See the [project README](../README.md) for setup.

```bash
npm run dev      # http://localhost:5173, API from VITE_API_URL in .env
npm test         # Vitest + Testing Library
npm run lint
npm run build
```

Layout (rules in `AGENTS.md` and `.cursor/rules/`):

- `src/features/<domain>`: data only (interfaces, services, hooks, schemas, utils). This includes the phone-scanner image processing in `features/documents/utils/scanner`.
- `src/pages/<section>`: screens and their components:
  - dashboard
  - templates (list, editor, Excel import)
  - batches: upload with scanner, live processing, review, export
  - exports
- `src/config`: API routes, the axios instance, environment, and dropdown labels.
- `src/stores`:
  - auth
  - in-memory copies of uploaded files for the preview. These are never persisted.

Works from 360 px wide phones to desktop.
