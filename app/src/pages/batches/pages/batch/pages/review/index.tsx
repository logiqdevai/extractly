import { useState, type FC } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation("batches");
  const { t: tShared } = useTranslation("shared");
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

  const openIndex = openId ? rows.findIndex((row) => row.id === openId) : -1;
  const previousId = openIndex > 0 ? rows[openIndex - 1].id : null;
  const nextId = openIndex >= 0 && openIndex < rows.length - 1 ? rows[openIndex + 1].id : null;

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
            placeholder={t("review.searchPlaceholder")}
            aria-label={t("review.searchAria")}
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
            <SelectTrigger className="h-10" aria-label={t("processing.filterAria")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DocumentFilterOptions.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {tShared(option.labelKey)}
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
              {t("review.approveSelected", { count: selected.size })}
            </Button>
          )}
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button className="h-10 flex-1 sm:flex-none" loading={approveMany.isPending && approveMany.variables?.scope !== ApproveScopes.SELECTED} disabled={counts.total === 0}>
                <CheckCheck aria-hidden="true" />
                {t("review.approveAll")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="max-w-xs">
              <DropdownMenuItem className="flex-col items-start gap-0" onSelect={() => approveMany.mutate({ scope: ApproveScopes.READY })}>
                <span className="font-medium">{t("review.approveReady")}</span>
                <span className="text-xs text-muted-foreground">{t("review.approveReadyHint")}</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex-col items-start gap-0" onSelect={() => approveMany.mutate({ scope: ApproveScopes.NO_ERRORS })}>
                <span className="font-medium">{t("review.approveNoErrors")}</span>
                <span className="text-xs text-muted-foreground">{t("review.approveNoErrorsHint")}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {waiting > 0 && (
        <p className="rounded-lg bg-surface-card px-3 py-2 text-sm text-body" role="status">
          {t("review.stillReading", { count: waiting })}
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
            title={t("review.emptyTitle")}
            description={t("review.emptyDescription")}
            action={
              <Button asChild>
                <Link to={Routes.batches.upload(batch.id)}>{t("processing.addDocuments")}</Link>
              </Button>
            }
          />
        ) : (
          <EmptyState
            title={t("review.noMatchTitle")}
            description={debouncedSearch ? t("review.noMatchSearch", { query: debouncedSearch }) : t("processing.noMatchDescription")}
            action={
              filter !== DocumentFilters.ALL ? (
                <Button variant="outline" onClick={() => setParam("filter", null)}>
                  {t("review.showAll")}
                </Button>
              ) : undefined
            }
          />
        )
      ) : (
        <>
          <p className="text-xs text-muted-foreground">{t("review.hint")}</p>
          <ReviewTable rows={rows} selected={selected} onToggle={toggle} onToggleAll={toggleAll} onOpen={(id) => setParam("document", id)} />
          {documents.data && (
            <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
              <p className="text-xs text-muted-foreground tabular-nums">
                {t("counts.documents", { count: documents.data.pagination.total })}
              </p>
              <Pagination currentPage={page} totalPages={documents.data.pagination.total_pages} onPageChange={setPage} />
            </div>
          )}
        </>
      )}

      {counts.approved > 0 && (
        <div className="flex flex-col gap-3 rounded-xl bg-surface-card p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink">
            {t("review.approvedSummary", {
              approved: counts.approved,
              documents: t("counts.documents", { count: counts.total }),
              rows: t("counts.rows", { count: counts.approved_records, formatted: counts.approved_records.toLocaleString() }),
            })}
          </p>
          <Button className="h-10" asChild>
            <Link to={Routes.batches.export(batch.id)}>{t("review.continueToExport")}</Link>
          </Button>
        </div>
      )}

      <DocumentDetailSheet
        batch={batch}
        documentId={openId}
        onClose={() => setParam("document", null)}
        position={openIndex >= 0 ? { index: openIndex, total: rows.length } : undefined}
        onPrevious={previousId ? () => setParam("document", previousId) : undefined}
        onNext={nextId ? () => setParam("document", nextId) : undefined}
      />
    </div>
  );
};

export default ReviewPage;
