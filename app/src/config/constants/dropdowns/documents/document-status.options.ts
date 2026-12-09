import { DocumentStatuses, type DocumentStatus } from "@/features/documents/interfaces/documents.interfaces";

export const DocumentStatusOptions: { id: DocumentStatus; labelKey: string }[] = [
  { id: DocumentStatuses.UPLOADED, labelKey: "documentStatus.uploaded" },
  { id: DocumentStatuses.PROCESSING, labelKey: "documentStatus.processing" },
  { id: DocumentStatuses.COMPLETED, labelKey: "documentStatus.completed" },
  { id: DocumentStatuses.NEEDS_REVIEW, labelKey: "documentStatus.needsReview" },
  { id: DocumentStatuses.FAILED, labelKey: "documentStatus.failed" },
];

/** Translation key (namespace `shared`) shown instead of the status once a document is approved. */
export const APPROVED_STATUS_LABEL_KEY = "documentStatus.approved";
