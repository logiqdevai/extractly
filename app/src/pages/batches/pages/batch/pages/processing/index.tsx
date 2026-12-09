import { useState, type FC } from "react";
import { Link } from "react-router-dom";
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
  const { batch } = useBatchContext();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<DocumentFilter>(DocumentFilters.ALL);
  const documents = useDocuments(batch.id, { page, limit: PAGE_SIZE, filter });
  const retry = useRetryDocument();
  const { counts } = batch;
  const active = counts.uploaded + counts.processing;
  const rows = documents.data?.data ?? [];

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="In progress" value={active} hint={counts.uploaded ? `${counts.uploaded} waiting` : undefined} />
        <StatCard label="Ready" value={counts.completed} tone="success" />
        <StatCard label="Needs review" value={counts.needs_review} tone={counts.needs_review ? "warning" : "default"} />
        <StatCard label="Failed" value={counts.failed} tone={counts.failed ? "error" : "default"} />
      </div>

      {counts.total > 0 && active === 0 && (
        <div className="flex flex-col gap-3 rounded-xl bg-surface-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink">All documents have been read.{counts.failed ? ` ${counts.failed} could not be read; you can try them again below.` : ""}</p>
          <Button className="h-10" asChild>
            <Link to={Routes.batches.review(batch.id)}>Review the data</Link>
          </Button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl text-ink">Documents</h2>
        <Select
          value={filter}
          onValueChange={(value) => {
            setFilter(value as DocumentFilter);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-10 w-full sm:w-56" aria-label="Show documents">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DocumentFilterOptions.filter((option) => PROCESSING_FILTERS.includes(option.id)).map((option) => (
              <SelectItem key={option.id} value={option.id}>
                {option.label}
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
            title="No documents yet"
            description="Upload or scan documents to start."
            action={
              <Button asChild>
                <Link to={Routes.batches.upload(batch.id)}>Add documents</Link>
              </Button>
            }
          />
        ) : (
          <EmptyState title="Nothing here" description="No documents match this filter." />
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
                    {document.page_count ? ` · ${document.page_count} ${document.page_count === 1 ? "page" : "pages"}` : ""}
                    {document.record_count > 0 ? ` · ${document.record_count.toLocaleString()} ${document.record_count === 1 ? "row" : "rows"}` : ""}
                    {document.attempts > 1 ? ` · attempt ${document.attempts}` : ""}
                  </p>
                  {document.status === DocumentStatuses.FAILED && document.last_error && <p className="mt-1 text-xs text-destructive">{document.last_error}</p>}
                  {document.needs_file && <p className="mt-1 text-xs text-warning">The file is needed again to continue. Upload it once more; it will be matched automatically.</p>}
                  {isUnreadable(document) && <p className="mt-1 text-xs text-muted-foreground">Trying again will not help with this file. Remove it and upload a corrected one.</p>}
                </div>
                <div className="flex items-center justify-between gap-2 sm:justify-end">
                  <DocumentStatusBadge status={document.status} approved={!!document.approved_at} />
                  {document.status === DocumentStatuses.FAILED && !document.needs_file && !isUnreadable(document) && (
                    <Button variant="outline" size="sm" className="h-9" onClick={() => retry.mutate(document.id)} disabled={retry.isPending && retry.variables === document.id}>
                      <RotateCw aria-hidden="true" />
                      Try again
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
