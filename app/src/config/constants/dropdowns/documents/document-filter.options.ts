import { DocumentFilters, type DocumentFilter } from "@/features/documents/interfaces/documents.interfaces";

export const DocumentFilterOptions: { id: DocumentFilter; labelKey: string }[] = [
  { id: DocumentFilters.ALL, labelKey: "documentFilter.all" },
  { id: DocumentFilters.NEEDS_REVIEW, labelKey: "documentFilter.needsReview" },
  { id: DocumentFilters.ERRORS, labelKey: "documentFilter.errors" },
  { id: DocumentFilters.MISSING, labelKey: "documentFilter.missing" },
  { id: DocumentFilters.LOW_CONFIDENCE, labelKey: "documentFilter.lowConfidence" },
  { id: DocumentFilters.DUPLICATES, labelKey: "documentFilter.duplicates" },
  { id: DocumentFilters.FAILED, labelKey: "documentFilter.failed" },
  { id: DocumentFilters.PROCESSING, labelKey: "documentFilter.processing" },
  { id: DocumentFilters.READY, labelKey: "documentFilter.ready" },
  { id: DocumentFilters.NOT_APPROVED, labelKey: "documentFilter.notApproved" },
  { id: DocumentFilters.APPROVED, labelKey: "documentFilter.approved" },
];
