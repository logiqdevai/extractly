import { useState, type FC } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCheck, FileUp, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import { Pagination } from "@/components/ui/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useApproveDocuments, useDocuments } from "@/features/documents/hooks/use-documents";
import { ApproveScopes, DocumentFilters, type DocumentFilter } from "@/features/documents/interfaces/documents.interfaces";
import { DocumentFilterOptions } from "@/config/constants/dropdowns/documents/document-filter.options";
import { Routes } from "@/routes/routes";
import { useBatchContext } from "../../batch-context";
import { ReviewTable } from "./components/review-table";
import { DocumentDetailSheet } from "./components/document-detail-sheet";

const PAGE_SIZE = 25;
const FILTER_VALUES = DocumentFilterOptions.map((option) => option.id) as string[];

/** One row per uploaded file. Open a file to check and fix all of its rows next to the original, then approve it. */
const ReviewPage: FC = () => {
  const { batch } = useBatchContext();
  const [params, setParams] = useSearchParams();
  const filterParam = params.get("filter");
  const filter = (filterParam && FILTER_VALUES.includes(filterParam) ? filterParam : DocumentFilters.ALL) as DocumentFilter;
  const openId = params.get("document");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 300);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const documents = useDocuments(batch.id, { page, limit: PAGE_SIZE, filter, search: debouncedSearch || undefined });
  const approveMany = useApproveDocuments(batch.id);
  const rows = documents.data?.data ?? [];

  const setParam = (key: string, value: string | null) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value === null) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: key === "filter" },
    );

  const toggle = (id: string) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAll = (checked: boolean) =>
    setSelected((current) => {
      const next = new Set(current);
      rows.forEach((row) => (checked ? next.add(row.id) : next.delete(row.id)));
      return next;
    });

  const { counts } = batch;
  const waiting = counts.uploaded + counts.processing;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid gap-2 sm:grid-cols-[minmax(0,16rem)_minmax(0,14rem)]">
          <Input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search file name"
            aria-label="Search documents"
            className="h-10"
          />
          <Select
            value={filter}
            onValueChange={(value) => {
              setParam("filter", value === DocumentFilters.ALL ? null : value);
              setPage(1);
              setSelected(new Set());
            }}
          >
            <SelectTrigger className="h-10" aria-label="Show documents">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DocumentFilterOptions.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          {selected.size > 0 && (
            <Button
              variant="outline"
              className="h-10 flex-1 sm:flex-none"
              loading={approveMany.isPending && approveMany.variables?.scope === ApproveScopes.SELECTED}
              onClick={() => approveMany.mutate({ scope: ApproveScopes.SELECTED, document_ids: [...selected] }, { onSuccess: () => setSelected(new Set()) })}
            >
              <ListChecks aria-hidden="true" />
              Approve {selected.size} selected
            </Button>
          )}
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button className="h-10 flex-1 sm:flex-none" loading={approveMany.isPending && approveMany.variables?.scope !== ApproveScopes.SELECTED} disabled={counts.total === 0}>
                <CheckCheck aria-hidden="true" />
                Approve all…
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="max-w-xs">
              <DropdownMenuItem className="flex-col items-start gap-0" onSelect={() => approveMany.mutate({ scope: ApproveScopes.READY })}>
                <span className="font-medium">Approve all ready</span>
                <span className="text-xs text-muted-foreground">Documents with no errors or warnings</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex-col items-start gap-0" onSelect={() => approveMany.mutate({ scope: ApproveScopes.NO_ERRORS })}>
                <span className="font-medium">Approve all without errors</span>
                <span className="text-xs text-muted-foreground">Also those with only warnings, such as low confidence</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {waiting > 0 && (
        <p className="rounded-lg bg-surface-card px-3 py-2 text-sm text-body" role="status">
          {waiting} {waiting === 1 ? "document is" : "documents are"} still being read. Rows appear here as they finish.
        </p>
      )}

      {documents.isError ? (
        <ErrorState message={documents.error.message} onRetry={() => void documents.refetch()} />
      ) : documents.isLoading ? (
        <TableSkeleton rows={8} columns={4} />
      ) : rows.length === 0 ? (
        counts.total === 0 ? (
          <EmptyState
            icon={<FileUp />}
            title="No documents yet"
            description="Upload or scan documents first."
            action={
              <Button asChild>
                <Link to={Routes.batches.upload(batch.id)}>Add documents</Link>
              </Button>
            }
          />
        ) : (
          <EmptyState
            title="Nothing to show"
            description={debouncedSearch ? `No file names match "${debouncedSearch}".` : "No documents match this filter."}
            action={
              filter !== DocumentFilters.ALL ? (
                <Button variant="outline" onClick={() => setParam("filter", null)}>
                  Show all documents
                </Button>
              ) : undefined
            }
          />
        )
      ) : (
        <>
          <p className="text-xs text-muted-foreground">Click a file name to see all of its rows, fix values and compare them with the original.</p>
          <ReviewTable rows={rows} selected={selected} onToggle={toggle} onToggleAll={toggleAll} onOpen={(id) => setParam("document", id)} />
          {documents.data && (
            <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
              <p className="text-xs text-muted-foreground tabular-nums">
                {documents.data.pagination.total} {documents.data.pagination.total === 1 ? "document" : "documents"}
              </p>
              <Pagination currentPage={page} totalPages={documents.data.pagination.total_pages} onPageChange={setPage} />
            </div>
          )}
        </>
      )}

      {counts.approved > 0 && (
        <div className="flex flex-col gap-3 rounded-xl bg-surface-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink">
            {counts.approved} of {counts.total} {counts.total === 1 ? "document" : "documents"} approved · {counts.approved_records.toLocaleString()} {counts.approved_records === 1 ? "row" : "rows"} ready to export.
          </p>
          <Button className="h-10" asChild>
            <Link to={Routes.batches.export(batch.id)}>Continue to export</Link>
          </Button>
        </div>
      )}

      <DocumentDetailSheet batch={batch} documentId={openId} onClose={() => setParam("document", null)} />
    </div>
  );
};

export default ReviewPage;
