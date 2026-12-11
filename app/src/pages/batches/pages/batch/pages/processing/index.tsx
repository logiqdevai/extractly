import { useEffect, useRef, useState, type FC } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FileUp, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import { Pagination } from "@/components/ui/pagination";
import { StatCard } from "@/components/ui/stat-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDocuments, useRetryDocument } from "@/features/documents/hooks/use-documents";
import { DocumentFilters, DocumentStatuses, type DocumentFilter } from "@/features/documents/interfaces/documents.interfaces";
import { DocumentFilterOptions } from "@/config/constants/dropdowns/documents/document-filter.options";
import { isUnreadable } from "@/features/documents/utils/document-state";
import { formatBytes } from "@/lib/api-error";
import { Routes } from "@/routes/routes";
import { useBatchContext } from "../../batch-context";
import { DocumentStatusBadge } from "../../components/document-status-badge";

const PAGE_SIZE = 50;
const PROCESSING_FILTERS: DocumentFilter[] = [DocumentFilters.ALL, DocumentFilters.PROCESSING, DocumentFilters.FAILED, DocumentFilters.READY, DocumentFilters.NEEDS_REVIEW];

/** Live list of every document and where it is in the pipeline. Updates arrive over SSE. */
const ProcessingPage: FC = () => {
  const { t } = useTranslation("batches");
  const { t: tShared } = useTranslation("shared");
  const { batch } = useBatchContext();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<DocumentFilter>(DocumentFilters.ALL);
  const documents = useDocuments(batch.id, { page, limit: PAGE_SIZE, filter });
  const retry = useRetryDocument();
  const { counts } = batch;
  const active = counts.uploaded + counts.processing;
  const rows = documents.data?.data ?? [];

  // Move on to review once the documents we watched being read are done.
  // Only after seeing work in progress, so opening this page later doesn't bounce you away.
  const navigate = useNavigate();
  const sawActive = useRef(false);
  useEffect(() => {
    if (active > 0) sawActive.current = true;
    else if (sawActive.current && counts.total > 0) navigate(Routes.batches.review(batch.id), { replace: true });
  }, [active, counts.total, batch.id, navigate]);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label={t("processing.stats.inProgress")} value={active} hint={counts.uploaded ? t("processing.stats.waiting", { count: counts.uploaded }) : undefined} />
        <StatCard label={t("processing.stats.ready")} value={counts.completed} tone="success" />
        <StatCard label={t("processing.stats.needsReview")} value={counts.needs_review} tone={counts.needs_review ? "warning" : "default"} />
        <StatCard label={t("processing.stats.failed")} value={counts.failed} tone={counts.failed ? "error" : "default"} />
      </div>

      {counts.total > 0 && active === 0 && (
        <div className="flex flex-col gap-3 rounded-xl bg-surface-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink">{t("processing.allRead")}{counts.failed ? ` ${t("processing.someFailed", { count: counts.failed })}` : ""}</p>
          <Button className="h-10" asChild>
            <Link to={Routes.batches.review(batch.id)}>{t("processing.reviewData")}</Link>
          </Button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl text-ink">{t("processing.documentsTitle")}</h2>
        <Select
          value={filter}
          onValueChange={(value) => {
            setFilter(value as DocumentFilter);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-10 w-full sm:w-56" aria-label={t("processing.filterAria")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DocumentFilterOptions.filter((option) => PROCESSING_FILTERS.includes(option.id)).map((option) => (
              <SelectItem key={option.id} value={option.id}>
                {tShared(option.labelKey)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {documents.isError ? (
        <ErrorState message={documents.error.message} onRetry={() => void documents.refetch()} />
      ) : documents.isLoading ? (
        <TableSkeleton rows={8} columns={3} />
      ) : rows.length === 0 ? (
        counts.total === 0 ? (
          <EmptyState
            icon={<FileUp />}
            title={t("processing.emptyTitle")}
            description={t("processing.emptyDescription")}
            action={
              <Button asChild>
                <Link to={Routes.batches.upload(batch.id)}>{t("processing.addDocuments")}</Link>
              </Button>
            }
          />
        ) : (
          <EmptyState title={t("processing.noMatchTitle")} description={t("processing.noMatchDescription")} />
        )
      ) : (
        <>
          <ul className="divide-y rounded-xl border bg-card" aria-live="polite" aria-busy={documents.isFetching}>
            {rows.map((document) => (
              <li key={document.id} className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:gap-4 sm:px-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{document.file_name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {formatBytes(document.size_bytes)}
                    {document.page_count ? ` · ${t("counts.pages", { count: document.page_count })}` : ""}
                    {document.record_count > 0 ? ` · ${t("counts.rows", { count: document.record_count, formatted: document.record_count.toLocaleString() })}` : ""}
                    {document.attempts > 1 ? ` · ${t("processing.attempt", { count: document.attempts })}` : ""}
                  </p>
                  {document.status === DocumentStatuses.FAILED && document.last_error && <p className="mt-1 text-xs text-destructive">{document.last_error}</p>}
                  {document.needs_file && <p className="mt-1 text-xs text-warning">{t("processing.needsFile")}</p>}
                  {isUnreadable(document) && <p className="mt-1 text-xs text-muted-foreground">{t("processing.unreadable")}</p>}
                </div>
                <div className="flex items-center justify-between gap-2 sm:justify-end">
                  <DocumentStatusBadge status={document.status} approved={!!document.approved_at} />
                  {document.status === DocumentStatuses.FAILED && !document.needs_file && !isUnreadable(document) && (
                    <Button variant="outline" size="sm" className="h-9" onClick={() => retry.mutate(document.id)} disabled={retry.isPending && retry.variables === document.id}>
                      <RotateCw aria-hidden="true" />
                      {t("processing.retry")}
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {documents.data && <Pagination currentPage={page} totalPages={documents.data.pagination.total_pages} onPageChange={setPage} />}
        </>
      )}
    </div>
  );
};

export default ProcessingPage;
