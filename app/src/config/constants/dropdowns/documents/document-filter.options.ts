import { DocumentFilters, type DocumentFilter } from "@/features/documents/interfaces/documents.interfaces";

export const DocumentFilterOptions: { id: DocumentFilter; label: string }[] = [
  { id: DocumentFilters.ALL, label: "All documents" },
  { id: DocumentFilters.NEEDS_REVIEW, label: "Needs review" },
  { id: DocumentFilters.ERRORS, label: "Validation errors" },
  { id: DocumentFilters.MISSING, label: "Missing fields" },
  { id: DocumentFilters.LOW_CONFIDENCE, label: "Low confidence" },
  { id: DocumentFilters.DUPLICATES, label: "Possible duplicates" },
  { id: DocumentFilters.FAILED, label: "Failed" },
  { id: DocumentFilters.PROCESSING, label: "Still processing" },
  { id: DocumentFilters.READY, label: "Ready" },
  { id: DocumentFilters.NOT_APPROVED, label: "Not approved" },
  { id: DocumentFilters.APPROVED, label: "Approved" },
];
