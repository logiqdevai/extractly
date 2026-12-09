import { History } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import { EmptyState } from "@/components/ui/empty-state";
import { getDropdownOptionLabel } from "@/lib/dropdown-option-label.utils";
import { FieldChangeSourceOptions } from "@/config/constants/dropdowns/documents/field-change-source.options";
import { useDocumentHistory } from "@/features/documents/hooks/use-documents";
import { formatDateTime } from "@/lib/date";

/** Every value change in a document's rows: what the AI read, and what people changed. */
export function FieldHistory({ documentId }: { documentId: string }) {
  const { t } = useTranslation("batches");
  useTranslation("shared");
  const history = useDocumentHistory(documentId);

  if (history.isError) return <ErrorState message={history.error.message} onRetry={() => void history.refetch()} />;
  if (history.isLoading)
    return (
      <div className="flex flex-col gap-2" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-14 rounded-lg" />
        ))}
      </div>
    );
  const changes = history.data?.data ?? [];
  if (!changes.length) return <EmptyState icon={<History />} title={t("history.emptyTitle")} description={t("history.emptyDescription")} />;

  return (
    <ol className="flex flex-col divide-y rounded-lg border">
      {changes.map((change) => (
        <li key={change.id} className="p-3 text-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2">
            <span className="font-medium text-ink">
              {change.record_position ? <span className="text-muted-foreground">{t("history.row", { position: change.record_position })} · </span> : null}
              {change.column_name}
            </span>
            <span className="text-xs text-muted-foreground">{formatDateTime(change.created_at)}</span>
          </div>
          <p className="mt-0.5 break-words text-body">
            <span className="text-muted-foreground line-through">{change.old_value ?? t("history.empty")}</span>
            <span aria-hidden="true"> → </span>
            <span className="sr-only"> {t("history.changedTo")} </span>
            <span>{change.new_value ?? t("history.empty")}</span>
          </p>
          <p className="text-xs text-muted-foreground">{getDropdownOptionLabel(FieldChangeSourceOptions, change.source)}</p>
        </li>
      ))}
    </ol>
  );
}
