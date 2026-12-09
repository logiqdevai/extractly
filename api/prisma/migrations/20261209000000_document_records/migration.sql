-- Documents become one row per uploaded file; the data rows found in a file move to document_records.
-- Dev only: existing documents (and their fields, pages, runs, history) are removed, nothing is converted.
DELETE FROM "documents";

-- DropForeignKey
ALTER TABLE "extracted_fields" DROP CONSTRAINT "extracted_fields_document_id_fkey";

-- DropIndex
DROP INDEX "extracted_fields_document_id_column_key_key";

-- AlterTable
ALTER TABLE "documents" ADD COLUMN     "record_count" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "extracted_fields" DROP COLUMN "document_id",
ADD COLUMN     "record_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "field_changes" ADD COLUMN     "record_id" TEXT,
ADD COLUMN     "record_position" INTEGER;

-- CreateTable
CREATE TABLE "document_records" (
    "id" TEXT NOT NULL,
    "document_id" TEXT NOT NULL,
    "batch_id" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "page_number" INTEGER,
    "issues" JSONB NOT NULL DEFAULT '[]',
    "error_count" INTEGER NOT NULL DEFAULT 0,
    "warning_count" INTEGER NOT NULL DEFAULT 0,
    "missing_count" INTEGER NOT NULL DEFAULT 0,
    "low_confidence_count" INTEGER NOT NULL DEFAULT 0,
    "is_duplicate" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "document_records_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "document_records_batch_id_idx" ON "document_records"("batch_id");

-- CreateIndex
CREATE UNIQUE INDEX "document_records_document_id_position_key" ON "document_records"("document_id", "position");

-- CreateIndex
CREATE UNIQUE INDEX "extracted_fields_record_id_column_key_key" ON "extracted_fields"("record_id", "column_key");

-- CreateIndex
CREATE INDEX "field_changes_record_id_idx" ON "field_changes"("record_id");

-- AddForeignKey
ALTER TABLE "document_records" ADD CONSTRAINT "document_records_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "extracted_fields" ADD CONSTRAINT "extracted_fields_record_id_fkey" FOREIGN KEY ("record_id") REFERENCES "document_records"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "field_changes" ADD CONSTRAINT "field_changes_record_id_fkey" FOREIGN KEY ("record_id") REFERENCES "document_records"("id") ON DELETE SET NULL ON UPDATE CASCADE;

