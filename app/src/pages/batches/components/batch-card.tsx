import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FileSpreadsheet } from "lucide-react";
import { BatchProgressBar } from "@/components/ui/batch-progress-bar";
import { Routes } from "@/routes/routes";
import { formatDate } from "@/lib/date";
import type { Batch } from "@/features/batches/interfaces/batches.interfaces";

interface BatchCardProps {
  batch: Batch;
}

/** Batch summary used on the dashboard and in batch history. */
export function BatchCard({ batch }: BatchCardProps) {
  const { t } = useTranslation("batches");
  const { counts } = batch;
  const inProgress = counts.uploaded + counts.processing;
  return (
    <Link
      to={inProgress > 0 ? Routes.batches.processing(batch.id) : Routes.batches.review(batch.id)}
      className="group flex flex-col gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-ring sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-medium text-ink group-hover:text-primary-active">{batch.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {batch.template_name} · {formatDate(batch.created_at)}
          </p>
        </div>
        {batch.export_count > 0 && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-surface-card px-2 py-0.5 text-xs text-body">
            <FileSpreadsheet className="size-3" aria-hidden="true" />
            {t("card.exports", { count: batch.export_count })}
          </span>
        )}
      </div>
      <BatchProgressBar counts={counts} />
      <dl className="grid grid-cols-4 gap-2 text-xs">
        <div>
          <dt className="text-muted-foreground">{t("card.documents")}</dt>
          <dd className="font-medium tabular-nums text-ink">{counts.total}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{t("card.processed")}</dt>
          <dd className="font-medium tabular-nums text-ink">{counts.processed}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{t("card.review")}</dt>
          <dd className="font-medium tabular-nums text-warning">{counts.needs_review}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">{t("card.failed")}</dt>
          <dd className="font-medium tabular-nums text-destructive">{counts.failed}</dd>
        </div>
      </dl>
    </Link>
  );
}
