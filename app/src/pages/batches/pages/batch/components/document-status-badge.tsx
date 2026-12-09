import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { getDropdownOptionLabel } from "@/lib/dropdown-option-label.utils";
import { APPROVED_STATUS_LABEL_KEY, DocumentStatusOptions } from "@/config/constants/dropdowns/documents/document-status.options";
import { DocumentStatuses, type DocumentStatus } from "@/features/documents/interfaces/documents.interfaces";

const toneByStatus: Record<DocumentStatus, string> = {
  [DocumentStatuses.UPLOADED]: "bg-surface-card text-body",
  [DocumentStatuses.PROCESSING]: "bg-primary/10 text-primary-active",
  [DocumentStatuses.COMPLETED]: "bg-success/15 text-[#2f7a43]",
  [DocumentStatuses.NEEDS_REVIEW]: "bg-warning/15 text-[#8a6a0c]",
  [DocumentStatuses.FAILED]: "bg-destructive/10 text-destructive",
};

interface DocumentStatusBadgeProps {
  status: DocumentStatus;
  approved?: boolean;
  className?: string;
}

export function DocumentStatusBadge({ status, approved, className }: DocumentStatusBadgeProps) {
  const { t } = useTranslation("shared");
  if (approved) {
    return (
      <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-success/15 px-2 py-0.5 text-xs font-medium text-[#2f7a43]", className)}>
        <CheckCircle2 className="size-3" aria-hidden="true" />
        {t(APPROVED_STATUS_LABEL_KEY)}
      </span>
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium", toneByStatus[status], className)}>
      {status === DocumentStatuses.PROCESSING && <span className="size-1.5 animate-pulse rounded-full bg-primary" aria-hidden="true" />}
      {getDropdownOptionLabel(DocumentStatusOptions, status)}
    </span>
  );
}
