import { AlertTriangle, CheckCircle2, Copy, PanelRightOpen } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useApproveDocument, useUnapproveDocument } from "@/features/documents/hooks/use-documents";
import { DocumentStatuses, IssueCodes, type DocumentRow } from "@/features/documents/interfaces/documents.interfaces";
import type { BatchDetail } from "@/features/batches/interfaces/batches.interfaces";
import { cn } from "@/lib/utils";
import { DocumentStatusBadge } from "../../../components/document-status-badge";
import { EditableCell } from "./editable-cell";

const EXTRACTED: string[] = [DocumentStatuses.COMPLETED, DocumentStatuses.NEEDS_REVIEW];
const DUPLICATE_CODES: string[] = [IssueCodes.DUPLICATE_FILE, IssueCodes.DUPLICATE_INVOICE_NUMBER, IssueCodes.POSSIBLE_DUPLICATE];

interface ReviewTableProps {
  batch: BatchDetail;
  rows: DocumentRow[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  onToggleAll: (checked: boolean) => void;
  onOpen: (id: string) => void;
}

/** One row per document, one column per template column. The first column stays put while scrolling sideways. */
export function ReviewTable({ batch, rows, selected, onToggle, onToggleAll, onOpen }: ReviewTableProps) {
  const approve = useApproveDocument();
  const unapprove = useUnapproveDocument();
  const allSelected = rows.length > 0 && rows.every((row) => selected.has(row.id));
  const someSelected = rows.some((row) => selected.has(row.id));

  return (
    <div className="relative overflow-x-auto rounded-xl border bg-card" role="region" aria-label="Extracted data" tabIndex={0}>
      <table className="w-max min-w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <th scope="col" className="sticky left-0 top-0 z-20 w-44 min-w-44 border-b border-r bg-surface-soft p-2 text-left sm:w-64 sm:min-w-64">
              <div className="flex items-center gap-2">
                <Checkbox checked={allSelected ? true : someSelected ? "indeterminate" : false} onCheckedChange={(checked) => onToggleAll(checked === true)} aria-label="Select all on this page" />
                <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Document</span>
              </div>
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
            <th scope="col" className="w-28 border-b bg-surface-soft px-2 py-2 text-left text-xs font-medium text-muted-foreground">
              Approval
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const editable = EXTRACTED.includes(row.status);
            const isSelected = selected.has(row.id);
            const duplicate = row.issues.find((issue) => DUPLICATE_CODES.includes(issue.code));
            const rowIssue = row.issues.find((issue) => !issue.column_key && !DUPLICATE_CODES.includes(issue.code));
            return (
              <tr key={row.id} className={cn("group", isSelected && "[&>td]:bg-primary/5")}>
                <th scope="row" className="sticky left-0 z-10 border-b border-r bg-card p-2 text-left align-middle font-normal group-hover:bg-surface-soft">
                  <div className="flex items-center gap-2">
                    <Checkbox checked={isSelected} onCheckedChange={() => onToggle(row.id)} aria-label={`Select ${row.file_name}`} />
                    <button type="button" onClick={() => onOpen(row.id)} className="group/open min-w-0 flex-1 rounded text-left focus-visible:outline-2 focus-visible:outline-ring">
                      <span className="flex items-center gap-1">
                        <span className="truncate text-sm font-medium text-ink group-hover/open:text-primary-active">{row.file_name}</span>
                        <PanelRightOpen className="size-3.5 shrink-0 text-muted-foreground opacity-0 group-hover/open:opacity-100" aria-hidden="true" />
                      </span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-1">
                        <DocumentStatusBadge status={row.status} approved={!!row.approved_at} className="px-1.5 py-0 text-[11px]" />
                        {row.error_count > 0 && <span className="text-[11px] text-destructive">{row.error_count} {row.error_count === 1 ? "error" : "errors"}</span>}
                      </span>
                    </button>
                    {(duplicate || rowIssue) && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="shrink-0" tabIndex={0} aria-label={(duplicate ?? rowIssue)?.message}>
                            {duplicate ? <Copy className="size-4 text-warning" aria-hidden="true" /> : <AlertTriangle className="size-4 text-warning" aria-hidden="true" />}
                          </span>
                        </TooltipTrigger>
                        <TooltipContent className="max-w-xs">{(duplicate ?? rowIssue)?.message}</TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                </th>
                {batch.columns.map((column) => (
                  <td key={column.key} className="min-w-36 max-w-64 border-b px-1 py-1 align-middle">
                    {editable ? (
                      <EditableCell
                        documentId={row.id}
                        column={column}
                        field={row.fields.find((field) => field.column_key === column.key)}
                        issues={row.issues.filter((issue) => issue.column_key === column.key)}
                        dateFormat={batch.date_format}
                      />
                    ) : (
                      <span className="block px-2 text-muted-foreground">{row.status === DocumentStatuses.FAILED ? "—" : "…"}</span>
                    )}
                  </td>
                ))}
                <td className="border-b px-2 py-1 align-middle">
                  {row.approved_at ? (
                    <Button variant="ghost" size="sm" className="h-8 text-[#2f7a43]" onClick={() => unapprove.mutate(row.id)} aria-label={`Undo approval of ${row.file_name}`}>
                      <CheckCircle2 aria-hidden="true" />
                      Approved
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8"
                      disabled={!editable || row.error_count > 0 || (approve.isPending && approve.variables === row.id)}
                      onClick={() => approve.mutate(row.id)}
                      title={row.error_count > 0 ? "Fix the errors first" : undefined}
                      aria-label={`Approve ${row.file_name}`}
                    >
                      Approve
                    </Button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
