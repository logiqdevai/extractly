import { CheckCircle2, Copy, PanelRightOpen } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useApproveDocument, useUnapproveDocument } from "@/features/documents/hooks/use-documents";
import { DocumentStatuses, type DocumentRow } from "@/features/documents/interfaces/documents.interfaces";
import { formatBytes } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { DocumentStatusBadge } from "../../../components/document-status-badge";

const EXTRACTED: string[] = [DocumentStatuses.COMPLETED, DocumentStatuses.NEEDS_REVIEW];

interface ReviewTableProps {
  rows: DocumentRow[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  onToggleAll: (checked: boolean) => void;
  onOpen: (id: string) => void;
}

function plural(count: number, one: string, many: string) {
  return `${count.toLocaleString()} ${count === 1 ? one : many}`;
}

function rowCount(row: DocumentRow) {
  if (row.status === DocumentStatuses.FAILED) return "—";
  if (!EXTRACTED.includes(row.status)) return "Reading…";
  return plural(row.record_count, "row", "rows");
}

/** One row per uploaded file. Opening a file shows all of its rows, where values are checked and fixed. */
export function ReviewTable({ rows, selected, onToggle, onToggleAll, onOpen }: ReviewTableProps) {
  const approve = useApproveDocument();
  const unapprove = useUnapproveDocument();
  const allSelected = rows.length > 0 && rows.every((row) => selected.has(row.id));
  const someSelected = rows.some((row) => selected.has(row.id));

  return (
    <div className="overflow-x-auto rounded-xl border bg-card" role="region" aria-label="Documents" tabIndex={0}>
      <table className="w-full min-w-[40rem] border-separate border-spacing-0 text-sm">
        <thead>
          <tr className="text-left text-xs font-medium text-muted-foreground">
            <th scope="col" className="border-b bg-surface-soft p-2">
              <div className="flex items-center gap-2">
                <Checkbox checked={allSelected ? true : someSelected ? "indeterminate" : false} onCheckedChange={(checked) => onToggleAll(checked === true)} aria-label="Select all on this page" />
                <span className="uppercase tracking-wide">Document</span>
              </div>
            </th>
            <th scope="col" className="w-28 border-b bg-surface-soft px-2 py-2">
              Rows
            </th>
            <th scope="col" className="w-56 border-b bg-surface-soft px-2 py-2">
              Checks
            </th>
            <th scope="col" className="w-32 border-b bg-surface-soft px-2 py-2">
              Approval
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const extracted = EXTRACTED.includes(row.status);
            const isSelected = selected.has(row.id);
            return (
              <tr key={row.id} className={cn("group", isSelected && "[&>td]:bg-primary/5 [&>th]:bg-primary/5")}>
                <th scope="row" className="border-b p-2 text-left align-middle font-normal group-hover:bg-surface-soft">
                  <div className="flex items-center gap-2">
                    <Checkbox checked={isSelected} onCheckedChange={() => onToggle(row.id)} aria-label={`Select ${row.file_name}`} />
                    <button type="button" onClick={() => onOpen(row.id)} className="group/open min-w-0 flex-1 rounded text-left focus-visible:outline-2 focus-visible:outline-ring">
                      <span className="flex items-center gap-1">
                        <span className="truncate text-sm font-medium text-ink group-hover/open:text-primary-active">{row.file_name}</span>
                        <PanelRightOpen className="size-3.5 shrink-0 text-muted-foreground opacity-0 group-hover/open:opacity-100" aria-hidden="true" />
                      </span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                        <DocumentStatusBadge status={row.status} approved={!!row.approved_at} className="px-1.5 py-0 text-[11px]" />
                        <span>{formatBytes(row.size_bytes)}</span>
                        {row.page_count ? <span>· {plural(row.page_count, "page", "pages")}</span> : null}
                      </span>
                    </button>
                  </div>
                </th>
                <td className="border-b px-2 py-2 align-middle tabular-nums text-body group-hover:bg-surface-soft">{rowCount(row)}</td>
                <td className="border-b px-2 py-2 align-middle text-xs group-hover:bg-surface-soft">
                  {row.status === DocumentStatuses.FAILED ? (
                    <span className="line-clamp-2 text-destructive">{row.last_error ?? "Could not be read"}</span>
                  ) : !extracted ? (
                    <span className="text-muted-foreground">—</span>
                  ) : row.error_count + row.warning_count === 0 ? (
                    <span className="text-[#2f7a43]">All checks passed</span>
                  ) : (
                    <span className="flex flex-wrap gap-x-2 gap-y-0.5">
                      {row.error_count > 0 && <span className="text-destructive">{plural(row.error_count, "error", "errors")}</span>}
                      {row.warning_count > 0 && <span className="text-[#8a6a0c]">{plural(row.warning_count, "warning", "warnings")}</span>}
                      {row.is_duplicate && (
                        <span className="inline-flex items-center gap-1 text-[#8a6a0c]">
                          <Copy className="size-3" aria-hidden="true" />
                          duplicates
                        </span>
                      )}
                    </span>
                  )}
                </td>
                <td className="border-b px-2 py-1 align-middle group-hover:bg-surface-soft">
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
                      disabled={!extracted || row.record_count === 0 || row.error_count > 0 || (approve.isPending && approve.variables === row.id)}
                      onClick={() => approve.mutate(row.id)}
                      title={row.error_count > 0 ? "Open the document and fix the errors first" : undefined}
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
