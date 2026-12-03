import { DocumentStatuses, type DocumentStatus } from "@/features/documents/interfaces/documents.interfaces";

export const DocumentStatusOptions: { id: DocumentStatus; label: string }[] = [
  { id: DocumentStatuses.UPLOADED, label: "Waiting" },
  { id: DocumentStatuses.PROCESSING, label: "Reading" },
  { id: DocumentStatuses.COMPLETED, label: "Ready" },
  { id: DocumentStatuses.NEEDS_REVIEW, label: "Needs review" },
  { id: DocumentStatuses.FAILED, label: "Failed" },
];

/** Label shown instead of the status once a document is approved. */
export const APPROVED_STATUS_LABEL = "Approved";
