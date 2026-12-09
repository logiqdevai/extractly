import { IssueCodes, type IssueCode } from "@/features/documents/interfaces/documents.interfaces";

export const IssueCodeOptions: { id: IssueCode; labelKey: string }[] = [
  { id: IssueCodes.REQUIRED_MISSING, labelKey: "issueCode.requiredMissing" },
  { id: IssueCodes.INVALID_DATE, labelKey: "issueCode.invalidDate" },
  { id: IssueCodes.INVALID_NUMBER, labelKey: "issueCode.invalidNumber" },
  { id: IssueCodes.INVALID_AMOUNT, labelKey: "issueCode.invalidAmount" },
  { id: IssueCodes.INVALID_VAT_NUMBER, labelKey: "issueCode.invalidVatNumber" },
  { id: IssueCodes.TOTAL_MISMATCH, labelKey: "issueCode.totalMismatch" },
  { id: IssueCodes.LOW_CONFIDENCE, labelKey: "issueCode.lowConfidence" },
  { id: IssueCodes.UNCERTAIN_MAPPING, labelKey: "issueCode.uncertainMapping" },
  { id: IssueCodes.DUPLICATE_INVOICE_NUMBER, labelKey: "issueCode.duplicateInvoiceNumber" },
  { id: IssueCodes.POSSIBLE_DUPLICATE, labelKey: "issueCode.possibleDuplicate" },
  { id: IssueCodes.DUPLICATE_FILE, labelKey: "issueCode.duplicateFile" },
];
