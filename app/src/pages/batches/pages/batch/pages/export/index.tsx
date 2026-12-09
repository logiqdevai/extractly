import { useState, type FC } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AlertTriangle, CheckCircle2, ChevronRight, FileSpreadsheet, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/stat-card";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { useValidationSummary } from "@/features/batches/hooks/use-batches";
import { useBatchExports, useCreateExport } from "@/features/exports/hooks/use-exports";
import { DocumentFilters, IssueCodes, type IssueCode } from "@/features/documents/interfaces/documents.interfaces";
import { IssueCodeOptions } from "@/config/constants/dropdowns/documents/issue-code.options";
import { getDropdownOptionLabel } from "@/lib/dropdown-option-label.utils";
import { Routes } from "@/routes/routes";
import { ExportList } from "@/pages/exports/components/export-list";
import { useBatchContext } from "../../batch-context";

const PAGE_SIZE = 10;

/** Where to look in the review screen for each kind of issue. */
const FILTER_BY_ISSUE: Partial<Record<IssueCode, string>> = {
  [IssueCodes.REQUIRED_MISSING]: DocumentFilters.MISSING,
  [IssueCodes.LOW_CONFIDENCE]: DocumentFilters.LOW_CONFIDENCE,
  [IssueCodes.DUPLICATE_FILE]: DocumentFilters.DUPLICATES,
  [IssueCodes.DUPLICATE_INVOICE_NUMBER]: DocumentFilters.DUPLICATES,
  [IssueCodes.POSSIBLE_DUPLICATE]: DocumentFilters.DUPLICATES,
};

const ExportPage: FC = () => {
  const { t } = useTranslation("batches");
  useTranslation("shared");
  const { batch } = useBatchContext();
  const summary = useValidationSummary(batch.id);
  const [page, setPage] = useState(1);
  const exports = useBatchExports(batch.id, { page, limit: PAGE_SIZE });
  const createExport = useCreateExport(batch.id);
  const data = summary.data;
  const issues = data ? (Object.entries(data.issues_by_code) as [IssueCode, number][]).filter(([, count]) => count > 0).sort((a, b) => b[1] - a[1]) : [];

  return (
    <div className="flex flex-col gap-6">
      {summary.isError ? (
        <ErrorState message={summary.error.message} onRetry={() => void summary.refetch()} />
      ) : !data ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-hidden="true">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-24 rounded-xl" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard label={t("export.stats.approved")} value={data.counts.approved} tone="success" hint={t("export.stats.approvedHint", { count: data.counts.total })} />
            <StatCard label={t("export.stats.ready")} value={data.ready_to_approve} />
            <StatCard label={t("export.stats.errors")} value={data.unapproved_with_errors} tone={data.unapproved_with_errors ? "error" : "default"} hint={t("export.stats.errorsHint")} />
            <StatCard label={t("export.stats.duplicates")} value={data.counts.duplicates} tone={data.counts.duplicates ? "warning" : "default"} />
          </div>

          <section className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h2 className="text-2xl text-ink">{t("export.downloadTitle")}</h2>
                <p className="max-w-xl text-sm text-muted-foreground">
                  {t("export.downloadDescription", {
                    rows: t("counts.rows", { count: data.counts.approved_records, formatted: data.counts.approved_records.toLocaleString() }),
                    documents: t("counts.documents", { count: data.counts.approved }),
                  })}
                </p>
              </div>
              <Button className="h-11 shrink-0" onClick={() => createExport.mutate()} loading={createExport.isPending} disabled={!data.can_export}>
                <FileSpreadsheet aria-hidden="true" />
                {t("export.exportButton", { count: data.counts.approved_records, formatted: data.counts.approved_records.toLocaleString() })}
              </Button>
            </div>
            {!data.can_export && (
              <p className="flex items-start gap-2 rounded-lg bg-surface-card p-3 text-sm text-body">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {t("export.needApproval")}{" "}
                <Link to={Routes.batches.review(batch.id)} className="font-medium text-primary hover:underline">
                  {t("export.goToReview")}
                </Link>
              </p>
            )}
            {data.can_export && data.counts.approved < data.counts.total && (
              <p className="flex items-start gap-2 text-sm text-muted-foreground">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
                {t("export.leftOut", { count: data.counts.total - data.counts.approved })}
              </p>
            )}
            <p className="text-xs text-muted-foreground">{t("export.snapshotNote")}</p>
          </section>

          <section className="flex flex-col gap-3" aria-labelledby="checks-heading">
            <h2 id="checks-heading" className="text-2xl text-ink">
              {t("export.checksTitle")}
            </h2>
            {issues.length === 0 ? (
              <p className="flex items-center gap-2 rounded-xl bg-success/10 p-4 text-sm text-ink">
                <CheckCircle2 className="size-5 text-success" aria-hidden="true" />
                {t("export.noProblems")}
              </p>
            ) : (
              <ul className="divide-y rounded-xl border bg-card">
                {issues.map(([code, count]) => (
                  <li key={code}>
                    <Link
                      to={`${Routes.batches.review(batch.id)}?filter=${FILTER_BY_ISSUE[code] ?? DocumentFilters.ERRORS}`}
                      className="flex items-center justify-between gap-3 p-3 text-sm transition-colors hover:bg-surface-soft sm:px-4"
                    >
                      <span className="text-ink">{getDropdownOptionLabel(IssueCodeOptions, code, code)}</span>
                      <span className="flex items-center gap-2 tabular-nums text-muted-foreground">
                        {count}
                        <ChevronRight className="size-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}

      <section className="flex flex-col gap-3" aria-labelledby="history-heading">
        <h2 id="history-heading" className="text-2xl text-ink">
          {t("export.historyTitle")}
        </h2>
        {exports.isError ? (
          <ErrorState message={exports.error.message} onRetry={() => void exports.refetch()} />
        ) : exports.isLoading ? (
          <Skeleton className="h-32 rounded-xl" aria-hidden="true" />
        ) : !exports.data?.data.length ? (
          <EmptyState icon={<FileSpreadsheet />} title={t("export.emptyTitle")} description={t("export.emptyDescription")} />
        ) : (
          <>
            <ExportList exports={exports.data.data} />
            <Pagination currentPage={page} totalPages={exports.data.pagination.total_pages} onPageChange={setPage} />
          </>
        )}
      </section>
    </div>
  );
};

export default ExportPage;
