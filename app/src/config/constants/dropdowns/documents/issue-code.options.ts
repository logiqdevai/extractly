import { IssueCodes, type IssueCode } from "@/features/documents/interfaces/documents.interfaces";

export const IssueCodeOptions: { id: IssueCode; label: string }[] = [
  { id: IssueCodes.REQUIRED_MISSING, label: "Required value missing" },
  { id: IssueCodes.INVALID_DATE, label: "Invalid date" },
  { id: IssueCodes.INVALID_NUMBER, label: "Invalid number" },
  { id: IssueCodes.INVALID_AMOUNT, label: "Unusual amount" },
  { id: IssueCodes.INVALID_VAT_NUMBER, label: "VAT number format" },
  { id: IssueCodes.TOTAL_MISMATCH, label: "Net + VAT ≠ Total" },
  { id: IssueCodes.LOW_CONFIDENCE, label: "Low confidence" },
  { id: IssueCodes.UNCERTAIN_MAPPING, label: "Unsure which column" },
  { id: IssueCodes.DUPLICATE_INVOICE_NUMBER, label: "Duplicate invoice number" },
  { id: IssueCodes.POSSIBLE_DUPLICATE, label: "Possible duplicate" },
  { id: IssueCodes.DUPLICATE_FILE, label: "Same file twice" },
];
