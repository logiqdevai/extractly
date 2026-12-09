import { useState } from "react";
import { AlertTriangle, Copy, Eye, MoreVertical, Rows3, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Pagination } from "@/components/ui/pagination";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import ConfirmationDialog from "@/components/ui/confirmation-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useDeleteRecord, useDocumentRecords } from "@/features/documents/hooks/use-documents";
import { IssueCodes, RecordFilters, type DocumentDetail, type DocumentRecord, type RecordFilter } from "@/features/documents/interfaces/documents.interfaces";
import type { BatchDetail } from "@/features/batches/interfaces/batches.interfaces";
import { cn } from "@/lib/utils";
import { EditableCell } from "./editable-cell";

const PAGE_SIZE = 100;
const DUPLICATE_CODES: string[] = [IssueCodes.DUPLICATE_INVOICE_NUMBER, IssueCodes.POSSIBLE_DUPLICATE];

const FILTER_OPTIONS: { id: RecordFilter; label: string }[] = [
  { id: RecordFilters.ALL, label: "All rows" },
  { id: RecordFilters.ISSUES, label: "Rows with errors or warnings" },
  { id: RecordFilters.ERRORS, label: "Rows with errors" },
];

interface RecordsTableProps {
  batch: BatchDetail;
  document: DocumentDetail;
  editable: boolean;
  onShowInOriginal: (record: DocumentRecord) => void;
}

/** Every data row of one document, one column per template column. Click a cell to fix its value. */
export function RecordsTable({ batch, document, editable, onShowInOriginal }: RecordsTableProps) {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<RecordFilter>(RecordFilters.ALL);
  const [removing, setRemoving] = useState<DocumentRecord | null>(null);
  const records = useDocumentRecords(document.id, { page, limit: PAGE_SIZE, filter });
  const removeRecord = useDeleteRecord(document.id);
  const rows = records.data?.data ?? [];
  const total = records.data?.pagination.total ?? 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-body">
          {document.record_count.toLocaleString()} {document.record_count === 1 ? "row" : "rows"} in this file
          {filter !== RecordFilters.ALL && records.data ? ` · ${total.toLocaleString()} shown` : ""}
        </p>
        <Select
          value={filter}
          onValueChange={(value) => {
            setFilter(value as RecordFilter);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-9 w-full sm:w-64" aria-label="Show rows">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FILTER_OPTIONS.map((option) => (
              <SelectItem key={option.id} value={option.id}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {records.isError ? (
        <ErrorState message={records.error.message} onRetry={() => void records.refetch()} />
      ) : records.isLoading ? (
        <TableSkeleton rows={6} columns={Math.min(batch.columns.length + 1, 6)} />
      ) : rows.length === 0 ? (
        <EmptyState
          icon={<Rows3 />}
          title={filter === RecordFilters.ALL ? "No rows" : "Nothing to fix"}
          description={filter === RecordFilters.ALL ? "No data rows were found in this file." : "No rows match this filter."}
        />
      ) : (
        <>
          <p className="text-xs text-muted-foreground">Click a cell to change it. Enter saves, Escape cancels.</p>
          <div className="relative overflow-x-auto rounded-xl border bg-card" role="region" aria-label="Rows of this document" tabIndex={0}>
            <table className="w-max min-w-full border-separate border-spacing-0 text-sm">
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 top-0 z-20 w-36 min-w-36 border-b border-r bg-surface-soft p-2 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Row
                  </th>
                  {batch.columns.map((column) => (
                    <th key={column.key} scope="col" className="min-w-36 max-w-64 border-b bg-surface-soft px-2 py-2 text-left text-xs font-medium text-muted-foreground">
                      <span className="line-clamp-2">
                        {column.name}
                        {column.required && (
                          <span className="text-destructive" aria-label="required">
                            {" "}
                            *
                          </span>
                        )}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((record) => {
                  const rowIssue = record.issues.find((issue) => !issue.column_key);
                  const duplicate = DUPLICATE_CODES.includes(rowIssue?.code ?? "");
                  return (
                    <tr key={record.id} className="group">
                      <th scope="row" className="sticky left-0 z-10 border-b border-r bg-card p-1.5 text-left align-middle font-normal group-hover:bg-surface-soft">
                        <div className="flex items-center gap-1">
                          <div className="min-w-0 flex-1 px-1">
                            <span className="block truncate text-sm text-ink">{record.label}</span>
                            {record.error_count > 0 && (
                              <span className="text-[11px] text-destructive">
                                {record.error_count} {record.error_count === 1 ? "error" : "errors"}
                              </span>
                            )}
                          </div>
                          {rowIssue && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <span className="shrink-0" tabIndex={0} aria-label={rowIssue.message}>
                                  {duplicate ? <Copy className="size-4 text-warning" aria-hidden="true" /> : <AlertTriangle className="size-4 text-warning" aria-hidden="true" />}
                                </span>
                              </TooltipTrigger>
                              <TooltipContent className="max-w-xs">{rowIssue.message}</TooltipContent>
                            </Tooltip>
                          )}
                          {/* Modal: inside the (modal) sheet a non-modal menu would not receive clicks. */}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="size-7 shrink-0" aria-label={`Actions for ${record.label}`}>
                                <MoreVertical aria-hidden="true" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start">
                              <DropdownMenuItem onSelect={() => onShowInOriginal(record)}>
                                <Eye aria-hidden="true" />
                                Show in the original
                              </DropdownMenuItem>
                              {editable && (
                                <>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setRemoving(record)}>
                                    <Trash2 aria-hidden="true" />
                                    Remove this row
                                  </DropdownMenuItem>
                                </>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </th>
                      {batch.columns.map((column) => (
                        <td key={column.key} className={cn("min-w-36 max-w-64 border-b px-1 py-1 align-middle")}>
                          <EditableCell
                            documentId={document.id}
                            recordId={record.id}
                            column={column}
                            field={record.fields.find((field) => field.column_key === column.key)}
                            issues={record.issues.filter((issue) => issue.column_key === column.key)}
                            dateFormat={batch.date_format}
                            readOnly={!editable}
                            readOnlyReason="This document is being read again"
                          />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {records.data && records.data.pagination.total_pages > 1 && <Pagination currentPage={page} totalPages={records.data.pagination.total_pages} onPageChange={setPage} />}
        </>
      )}

      <ConfirmationDialog
        isOpen={!!removing}
        onClose={() => setRemoving(null)}
        onConfirm={() => removing && removeRecord.mutate(removing.id, { onSettled: () => setRemoving(null) })}
        title="Remove this row?"
        description={`"${removing?.label ?? ""}" will not be exported. Use this for lines that are not real records, such as a heading or a total. Earlier exports are not changed.`}
        confirmText="Remove"
        variant="destructive"
        isLoading={removeRecord.isPending}
      />
    </div>
  );
}
