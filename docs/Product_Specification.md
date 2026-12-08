# Project

# AI Document-to-Excel App

Create an application using my existing **React + NestJS + Prisma + PostgreSQL** project templates.

Do **not** use Redis, BullMQ, or any other external queue or message broker. Background work runs inside the NestJS application, and the app is notified of changes through Server-Sent Events (see section 6).

Use **OpenAI** for the AI parts of the app (see sections 7 and 8). Configuration comes from `api/.env.staging`, which already has working values:

* `OPENAI_API_KEY`: the OpenAI API key.
* `DATABASE_URL`: the PostgreSQL connection string used by Prisma.

For local development, run the API with `.env.staging` (`npm run start:staging` in `api/`), not `.env.local`. Never hard-code or commit keys.

The goal of the application is to help accountants process multiple documents from their customers and convert the information into an Excel file that can be imported into accounting software.

---

## Instructions for the Coding Agent

This document is the full specification. Implement the **complete, production-ready full-stack application** it describes: every section, end to end, in both the API and the app. Do not build a prototype or an MVP subset, do not leave TODOs, placeholders, mock data, or stubbed features, and do not stop until everything is implemented and tested (section 24).

### Project and Rules

* Build on the existing templates in this repository: `api/` (NestJS + Prisma + PostgreSQL) and `app/` (React + shadcn/ui). Do not start new projects.
* Follow the repository rules in `AGENTS.md` and the rule files it references (`.cursor/rules/`), plus `app/AGENTS.md` and `DESIGN.MD` for the UI.
* Reuse existing template code (auth, config, Prisma setup, UI components, layout) before writing new code.
* Use Prisma migrations for every database change.

### Production-Ready Requirements

* **Security:** authentication on every endpoint and SSE stream, ownership checks on every query (users only ever see their own data), input validation with DTOs, file type and size checks, rate limiting on auth and upload endpoints, no secrets in code or logs.
* **Error handling:** clear error messages in the UI for every failure, with no unhandled errors and no blank screens. A failure in one document never breaks a batch.
* **Configuration:** all settings come from environment variables. Add every new variable to `api/.env.template` with a description (e.g. `OPENAI_MODEL`, upload limits, processing concurrency).
* **Performance:** paginate lists, add database indexes for common queries, and keep the review table responsive with large batches (100+ documents).
* **UX:** loading, empty, and error states on every screen. Fully responsive from 360px phones to desktop. Live progress through SSE.
* **Code quality:** strict TypeScript, no `any` without reason, lint and build pass with no errors in both `api/` and `app/`.
* **Logging:** structured logs for processing jobs and OpenAI calls (without file contents or personal data).
* **Documentation:** update `README.md` with setup, environment variables, how to run, and how to test.

### Definition of Done

The app is finished only when:

1. Every section of this specification is implemented.
2. `npm run build`, `npm run lint`, and all tests pass in `api/` and `app/`.
3. The full workflow has been tested in a real browser with the browser MCP, at desktop and mobile widths (section 24), using `.env.staging`.
4. No uploaded files are stored anywhere (section 4).
5. There are no console errors, failed network requests, or broken layouts.

Work in small steps: implement a feature, test it (automated + browser), fix issues, then move on. At the end, report what was built, how it was tested, and anything that could not be completed and why.

## Core Workflow

 1. User registers or logs in.
 2. User creates or selects an **Excel template**.
 3. User uploads multiple documents or scans them using their phone.
 4. The system analyses the documents using OCR and AI.
 5. The system extracts the required information based on the selected Excel template.
 6. Extracted data is displayed in a spreadsheet-like interface.
 7. User can review and edit the data.
 8. The system validates the data and highlights missing or suspicious values.
 9. User approves the data.
10. User downloads the final Excel file.

---

## 1. Authentication

Support basic user authentication:

* Register
* Login
* Logout
* Password reset

Each user should only be able to access their own documents, templates, batches, and extracted data.

---

## 2. Excel Templates

Users should be able to create reusable Excel templates.

A template defines the columns that the final Excel file must contain.

Example:

| Date | Invoice Number | Supplier | VAT Number | Net Amount | VAT | Total |
| -- | -- | -- | -- | -- | -- | -- |

Users should be able to:

* Add columns.
* Remove columns.
* Rename columns.
* Reorder columns.
* Set column type such as text, number, date, etc.
* Mark fields as required.
* Add a description/instruction for each column.

The template should be saved and reusable for future document batches.

---

## 3. Import Existing Excel Templates

The user should also be able to upload an existing Excel file.

The system should read the Excel structure and create a template from its columns.

For example:

```
Ημερομηνία
Αριθμός Παραστατικού
ΑΦΜ
Καθαρή Αξία
ΦΠΑ
Σύνολο
```

The user should be able to review and edit the detected template before saving it.

---

## 4. Document Upload

The user should be able to upload multiple files at once.

Support:

* PDF
* JPG
* JPEG
* PNG
* WEBP
* XLS
* XLSX
* CSV

The system should support large batches of documents.

For example:

```
Upload 100 invoices
        ↓
Process all documents
        ↓
Extract 100 records
```

Documents should not need to be processed one at a time manually.

### No File Storage

Uploaded and scanned files must **never be stored anywhere**: not on disk, not in temp folders, not in the database, and not in cloud storage (S3 or similar). Files are kept in memory only while they are being processed, then discarded.

For each document, store only the file name and the data needed for the app:

* Original file name.
* File type, size, and page count.
* A content hash (e.g. SHA-256), used to detect the same file being uploaded twice.
* The text read from each page (OCR / text layer), so AI extraction can be re-run without the file.
* The extracted values, confidence, and page reference for each field.
* Status, errors, and processing timestamps.

Logs, error messages, and SSE events must not contain file contents either.

---

## 5. Mobile Scanning

The application should work well on mobile devices.

The user should be able to use their phone camera to scan documents.

Scanning should support:

* Taking a photo.
* Automatic document detection.
* Cropping.
* Perspective correction.
* Rotation.
* Image enhancement.
* Multiple pages.

A multi-page document stays a single document in the app (one file, one preview), but a file can contain **many records**: a PDF or scan holding several invoices, or a spreadsheet/CSV register with one invoice per line. Every record becomes its own row in the review table (named like `file.pdf · record 3` or `file.xlsx · row 3`) and is validated, approved and exported like any other row. Spreadsheets whose headers match the template columns are mapped directly without AI; everything else is split by the AI.

---

## 6. Document Processing

Uploaded documents should be processed asynchronously so the application can handle large batches.

Each document should have a status such as:

* Uploaded
* Processing
* Completed
* Needs Review
* Failed

The UI should show batch progress.

For example:

```
Processing 73 / 100 documents
```

A failure in one document should not stop the rest of the batch.

The user should be able to retry failed documents.

### Background Jobs (no Redis / BullMQ)

Processing runs as in-process background jobs inside the NestJS API, using only built-in NestJS capabilities (`@nestjs/schedule`, `@nestjs/event-emitter`, async services). No Redis, BullMQ, or external queue.

* PostgreSQL is the job store: each document's `status` (plus attempt count, last error, and timestamps) is the source of truth for what still needs processing.
* Uploading documents creates their records as `Uploaded` and returns immediately; the HTTP request never waits for OCR or AI. The file contents are held only in memory (see "No File Storage" in section 4) until the worker has read their text, then released.
* Limit file size and the total in-memory data per batch so large uploads can't exhaust the server's memory.
* An in-process worker picks up pending documents and processes them with a limited concurrency (configurable, e.g. 3 at a time) to stay within OCR/AI rate limits.
* Documents are claimed atomically in the database (e.g. a conditional status update from `Uploaded` to `Processing`) so the same document is never processed twice.
* Failed steps retry automatically a small number of times with a delay, then the document is marked `Failed` with its error message.
* On application start, documents that already have their page text saved are reset and picked up again. Documents whose file was lost from memory before their text was read are marked `Failed` with the message "Please upload this file again".
* Retry and reprocess actions (section 18) reset the document's status so the worker picks it up again. If the step needs the original file, the user is asked to upload it again.

### Live Updates (Server-Sent Events)

The API notifies the app of changes and completions through Server-Sent Events, using NestJS's built-in `@Sse()` support. The app uses the browser's `EventSource`; no WebSockets or polling.

* The app subscribes to a batch's event stream while the Processing or Review screen is open.
* Events are sent when they matter, for example:
  * a document's status changes (Processing, Completed, Needs Review, Failed);
  * batch progress changes (e.g. `73 / 100`);
  * the whole batch finishes processing;
  * an Excel export is ready to download.
* Events carry only small payloads (IDs, status, counts); the app refetches full data through the normal REST endpoints when needed.
* Streams are authenticated, and users only receive events for their own batches.
* On connect or reconnect, the app loads the current state through REST, so missed events never leave the UI out of date.

---

## 7. OCR

The system should extract text from scanned documents and images using OCR.

OCR should support:

* Greek
* English
* Numbers
* Dates
* Invoice numbers
* VAT numbers
* Amounts
* Printed documents
* Scanned documents
* Photographs

OCR results (the text of each page) should be stored so the same document does not need to be processed again unnecessarily. The text is stored; the file itself is not.

Use OpenAI's vision-capable models to read text from images and scanned PDF pages. PDFs that already contain a text layer can have their text extracted directly, without calling OpenAI.

---

## 8. AI Data Extraction

After OCR, AI should analyse the document and extract structured information.

For example:

```
Supplier: ABC ΙΚΕ
VAT Number: EL123456789
Invoice Number: ΤΙΜ-1234
Date: 15/11/2026
Net Amount: 100.00
VAT: 24.00
Total: 124.00
```

The AI should return structured data rather than only a text summary.

Use the OpenAI API with Structured Outputs (a JSON schema built from the selected template's columns), so every response matches the template's fields. Each field should come with a confidence value and, where possible, the page it was found on (sections 12 and 13).

* All OpenAI calls go through a single NestJS service that reads `OPENAI_API_KEY` from config.
* The model name should be configurable through an environment variable (e.g. `OPENAI_MODEL`) rather than hard-coded.
* OpenAI calls run only inside the background jobs (section 6), never in an HTTP request.
* Rate-limit and temporary errors from OpenAI are retried by the job's retry logic.

---

## 9. Template-Based Extraction

The selected Excel template should control what information the AI looks for.

For example, if the template contains:

```
Date
Supplier
VAT Number
Invoice Number
Net Amount
VAT
Total
```

the AI should specifically attempt to extract those fields from every document.

The AI should understand different names for the same field.

For example:

```
ΑΦΜ
VAT Number
VAT ID
Tax ID
```

can all represent a VAT number.

Likewise:

```
Σύνολο
Total
Grand Total
Πληρωτέο
```

can represent the total amount.

---

## 10. Excel / Document Mapping

The system should map the AI-extracted information to the columns defined by the selected template.

Example:

```
Document:
ΑΦΜ: 123456789

        ↓

Excel column:
VAT Number
```

If the system is uncertain about a mapping, it should flag it for review instead of silently making an incorrect assumption.

---

## 11. Extracted Data Table

After processing, show the extracted information in a spreadsheet-like table.

Example:

| Document | Date | Supplier | VAT Number | Net | VAT | Total | Status |
| -- | -- | -- | -- | -- | -- | -- | -- |
| invoice1.pdf | 15/11/26 | ABC | EL123... | 100 | 24 | 124 | Ready |
| invoice2.pdf | 16/11/26 | XYZ | EL987... | 250 | 60 | 310 | Review |

The user must be able to edit the extracted values directly.

---

## 12. Document Preview

The user should be able to check a row against its source document while reviewing its extracted data.

For example:

```
Excel Row
    ↓
Document (file name)
    ↓
Page containing the value
```

Because files are not stored on the server (section 4):

* While the files are still open in the browser (the same session they were uploaded or scanned in), show the original from the browser's memory, at the page containing the value. The file is not downloaded from or sent back to the server for this.
* Otherwise, show the file name and the stored text of the page containing the value, with the value highlighted.

This allows the accountant to verify that the AI extracted the correct information.

---

## 13. Confidence and Review

The system should identify fields where the AI is uncertain.

For example:

```
Invoice Number: INV-1234
Confidence: 98%
```

```
VAT Number: EL123456789
Confidence: 62%
```

Low-confidence or missing fields should be clearly highlighted for manual review.

The user should be able to filter for:

* Missing fields
* Low-confidence fields
* Validation errors
* Documents requiring review

---

## 14. Validation

Before export, validate the extracted data.

Examples:

* Required fields cannot be empty.
* Dates must be valid.
* Numbers must be valid.
* VAT numbers should have the expected format.
* Amounts should be valid.
* Net + VAT should match Total within a small rounding tolerance.
* Duplicate invoice numbers should be flagged.

Validation errors should be clearly shown to the user.

---

## 15. Duplicate Detection

The system should detect possible duplicate documents or records.

For example, warn the user when multiple documents appear to contain:

```
Same supplier
+
Same invoice number
+
Same amount
```

The system should warn rather than automatically delete anything.

---

## 16. Manual Editing

Users should be able to correct any extracted value.

For example:

```
AI:
VAT = 23.00

User:
VAT = 24.00
```

The final Excel should use the user's corrected value.

---

## 17. Batch Processing

Documents should be grouped into a processing batch.

For example:

```
Batch: November 2026 Invoices

Documents: 150

Processed: 143
Needs Review: 5
Duplicates: 1
Failed: 1
```

A batch should contain:

* Document records (file names and data, not the files)
* Selected template
* Extracted data
* Validation results
* Processing status
* Export history (snapshots, not stored Excel files)

---

## 18. Reprocessing

The user should be able to reprocess a document when necessary.

For example:

* Run OCR again: the user uploads the file again, since files are not stored. The app checks the content hash so the new upload replaces the right document.
* Run AI extraction again, using the stored page text (no file needed).
* Use another template, using the stored page text (no file needed).
* Retry a failed document: re-uses the stored text if there is any; otherwise the user uploads the file again.

The previously extracted data and change history must be kept when a document is reprocessed.

---

## 19. Excel Export

After the user finishes reviewing the data, they should be able to export it to Excel.

The generated Excel file should:

* Use the selected template.
* Preserve the exact column order.
* Contain the approved values.
* Use correct date formats.
* Use correct number formats.
* Include all approved records.
* Exclude internal AI/OCR metadata.

The result should be ready for import into the accountant's accounting software.

---

## 20. Export History

Store previous exports for each batch.

The user should be able to see:

```
November 2026 Invoices
247 records
Exported: 03/12/2026
```

and download the generated Excel again.

Generated Excel files are not stored either. Each export saves a snapshot of the approved values, and the Excel file is generated again from that snapshot when the user downloads it.

---

## 21. Audit / Change History

Track important changes to extracted data.

For example:

```
VAT changed:
23.00 → 24.00

Changed by user
Date: 03/12/2026
```

This makes it possible to understand what was originally extracted and what the user changed.

---

## 22. Main Application Screens

Keep the UI simple and focused.

### Dashboard

Show recent batches and basic processing statistics.

### Templates

Create, edit, import, and manage Excel templates.

### New Batch

Select a template and upload/scan documents.

### Processing

Show document processing progress.

### Review

Show the extracted data table and the source document for each row (see section 12).

### Export

Validate and download the final Excel file.

### Batch History

View previous batches and exports.

---

## 23. Core Data Flow

The application should follow this general flow:

```
User
 ↓
Select Excel Template
 ↓
Create Batch
 ↓
Upload / Scan Documents
 ↓
OCR
 ↓
AI Document Analysis
 ↓
Extract Structured Data
 ↓
Map Data to Template
 ↓
Validation
 ↓
Review & Edit
 ↓
Approve
 ↓
Generate Excel
 ↓
Download
```

The core objective is to make the accountant's workflow as simple as:

**Upload/scan documents → AI extracts the data → review → download Excel.**

Do not add unrelated modules or enterprise functionality. Keep the application focused on document processing, AI extraction, data review, and Excel generation.

---

## 24. Testing

Test everything. A feature is not done until it has been tested.

### Automated Tests

* API: unit tests for services (validation, mapping, duplicate detection, Excel export) and end-to-end tests for the endpoints, including access control (users can't see each other's data).
* Background jobs: test claiming, concurrency, retries, failure, recovery after restart, and that one failed document doesn't stop the batch.
* Server-Sent Events: test that the right events are sent, that streams require login, and that reconnecting loads the current state.
* No file storage: test that after processing no uploaded file exists on disk, in temp folders, or in the database. Only file names and the extracted data remain.
* App: tests for key components and screens.
* All tests must pass before a feature is considered finished.

### Browser Testing (Browser MCP)

Test every feature in a real browser using the browser MCP tools (e.g. Chrome DevTools MCP), against the API running with `.env.staging`.

* Go through the full workflow end to end: register/login → create or import a template → create a batch → upload documents → watch live progress → review and edit → validate → export and download the Excel file.
* Check that live progress updates arrive through SSE without refreshing the page.
* Check the browser console and network requests for errors and failed calls.
* Take screenshots of each main screen to confirm the layout.
* Test error cases: failed documents, retry, invalid template, validation errors, duplicates.

### Mobile Screen Widths

The app must work well on phones (accountants scan documents with their phone). Repeat the browser testing at mobile widths using the browser MCP's viewport/emulation tools, for example:

* 360px (small Android)
* 390px (iPhone)
* 430px (large phone)
* 768px (tablet)
* 1280px+ (desktop)

At each width, check:

* No horizontal scrolling on the page, and no overlapping or cut-off content.
* Navigation, buttons, and form fields are easy to tap.
* The extracted data table stays usable (e.g. horizontal scroll inside the table, sticky first column, or a card layout on small screens).
* The document preview and the scanning flow (camera, crop, rotate, multiple pages) work on mobile.
* Upload, progress, review, and export all work end to end at mobile widths.

