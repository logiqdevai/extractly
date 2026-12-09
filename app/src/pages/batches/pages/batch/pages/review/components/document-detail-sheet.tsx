import { useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Eye, FileUp, MoreVertical, RefreshCw, RotateCw, Trash2, Undo2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import ConfirmationDialog from "@/components/ui/confirmation-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useMediaQuery } from "@/hooks/use-media-query";
import {
  useApproveDocument,
  useDeleteDocument,
  useDocument,
  useReextractDocument,
  useRetryDocument,
  useReuploadDocument,
  useUnapproveDocument,
} from "@/features/documents/hooks/use-documents";
import { DocumentStatuses, IssueSeverities, type DocumentDetail } from "@/features/documents/interfaces/documents.interfaces";
import { isUnreadable } from "@/features/documents/utils/document-state";
import type { BatchDetail } from "@/features/batches/interfaces/batches.interfaces";
import { ACCEPTED_FILE_INPUT } from "@/features/documents/utils/upload-chunks";
import { formatBytes } from "@/lib/api-error";
import { cn } from "@/lib/utils";
import { DocumentStatusBadge } from "../../../components/document-status-badge";
import { EditableCell } from "./editable-cell";
import { DocumentPreview } from "./document-preview";
import { FieldHistory } from "./field-history";

const EXTRACTED: string[] = [DocumentStatuses.COMPLETED, DocumentStatuses.NEEDS_REVIEW];

const PendingActions = {
  DELETE: "delete",
  REEXTRACT: "reextract",
} as const;
type PendingAction = (typeof PendingActions)[keyof typeof PendingActions];

interface DocumentDetailSheetProps {
  batch: BatchDetail;
  documentId: string | null;
  onClose: () => void;
}

function FieldList({ batch, document, selected, onSelect }: { batch: BatchDetail; document: DocumentDetail; selected: string | null; onSelect: (key: string) => void }) {
  const editable = EXTRACTED.includes(document.status);
  return (
    <ul className="flex flex-col gap-3">
      {batch.columns.map((column) => {
        const field = document.fields.find((item) => item.column_key === column.key);
        const issues = document.issues.filter((issue) => issue.column_key === column.key);
        return (
          <li key={column.key} className={cn("rounded-lg border p-3 transition-colors", selected === column.key && "border-primary/50 bg-primary/5")}>
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-ink">
                {column.name}
                {column.required && <span className="text-destructive"> *</span>}
              </span>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={() => onSelect(column.key)} aria-label={`Show ${column.name} in the document`}>
                <Eye aria-hidden="true" />
                Find
              </Button>
            </div>
            <EditableCell documentId={document.id} column={column} field={field} issues={issues} dateFormat={batch.date_format} readOnly={!editable} readOnlyReason="This document has no data to edit yet" />
            <p className="mt-1 text-xs text-muted-foreground">
              {field?.is_edited
                ? "Changed by you"
                : field?.confidence !== null && field?.confidence !== undefined
                  ? `${Math.round(field.confidence * 100)}% confident`
                  : "Not found"}
              {field?.source_label ? ` · from "${field.source_label}"` : ""}
              {field?.page_number ? ` · page ${field.page_number}` : ""}
              {field?.is_edited && field.ai_value !== null && field.ai_value !== field.value ? ` · AI read "${field.ai_value}"` : ""}
            </p>
            {issues.map((issue) => (
              <p key={issue.code} className={cn("mt-1 text-xs", issue.severity === IssueSeverities.ERROR ? "text-destructive" : "text-[#8a6a0c]")}>
                {issue.message}
              </p>
            ))}
          </li>
        );
      })}
    </ul>
  );
}

/** Everything about one document: its values next to the original, history, and actions. */
export function DocumentDetailSheet({ batch, documentId, onClose }: DocumentDetailSheetProps) {
  const document = useDocument(documentId);
  const approve = useApproveDocument();
  const unapprove = useUnapproveDocument();
  const retry = useRetryDocument();
  const reextract = useReextractDocument();
  const reupload = useReuploadDocument();
  const remove = useDeleteDocument();
  const isWide = useMediaQuery("(min-width: 1024px)");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [tab, setTab] = useState("data");
  const [pending, setPending] = useState<PendingAction | null>(null);

  const data = document.data;
  const selectedField = data?.fields.find((field) => field.column_key === selected) ?? null;
  const rowIssues = data?.issues.filter((issue) => !issue.column_key) ?? [];
  const canApprove = !!data && EXTRACTED.includes(data.status) && data.error_count === 0;

  const select = (key: string) => {
    setSelected(key);
    if (!isWide) setTab("document");
  };

  const preview = data && <DocumentPreview document={data} page={selectedField?.page_number ?? null} highlight={selectedField?.value ?? selectedField?.ai_value ?? null} />;

  return (
    <>
      <Sheet open={!!documentId} onOpenChange={(open) => !open && onClose()}>
        <SheetContent className="flex w-full flex-col gap-0 overflow-hidden p-0 sm:max-w-full lg:max-w-6xl" onInteractOutside={(event) => event.preventDefault()}>
          <SheetHeader className="space-y-1 border-b p-4 pr-12 text-left">
            <SheetTitle className="truncate font-display text-xl font-normal text-ink">{data?.file_name ?? "Document"}</SheetTitle>
            <SheetDescription asChild>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {data ? (
                  <>
                    <DocumentStatusBadge status={data.status} approved={!!data.approved_at} />
                    <span>{formatBytes(data.size_bytes)}</span>
                    {data.page_count ? <span>· {data.page_count} {data.page_count === 1 ? "page" : "pages"}</span> : null}
                  </>
                ) : (
                  <Skeleton className="h-4 w-40" />
                )}
              </div>
            </SheetDescription>
          </SheetHeader>

          {document.isError ? (
            <div className="p-4">
              <ErrorState message={document.error.message} onRetry={() => void document.refetch()} />
            </div>
          ) : !data ? (
            <div className="flex flex-col gap-3 p-4" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-20 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="min-h-0 flex-1 overflow-y-auto p-4">
              {data.status === DocumentStatuses.FAILED && data.last_error && (
                <p role="alert" className="mb-3 flex items-start gap-2 rounded-lg bg-destructive/5 p-3 text-sm text-destructive">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {data.last_error}
                </p>
              )}
              {rowIssues.length > 0 && (
                <ul className="mb-3 flex flex-col gap-1 rounded-lg bg-warning/10 p-3 text-sm text-ink">
                  {rowIssues.map((issue) => (
                    <li key={issue.code} className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
                      {issue.message}
                    </li>
                  ))}
                </ul>
              )}
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <Tabs value={tab === "document" && isWide ? "data" : tab} onValueChange={setTab} className="min-w-0">
                  <TabsList className="w-full sm:w-auto">
                    <TabsTrigger value="data" className="flex-1">
                      Data
                    </TabsTrigger>
                    {!isWide && (
                      <TabsTrigger value="document" className="flex-1">
                        Document
                      </TabsTrigger>
                    )}
                    <TabsTrigger value="history" className="flex-1">
                      History
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="data" className="mt-3">
                    <FieldList batch={batch} document={data} selected={selected} onSelect={select} />
                  </TabsContent>
                  {!isWide && (
                    <TabsContent value="document" className="mt-3">
                      {preview}
                    </TabsContent>
                  )}
                  <TabsContent value="history" className="mt-3">
                    <FieldHistory documentId={data.id} />
                  </TabsContent>
                </Tabs>
                {isWide && <div className="min-w-0 lg:sticky lg:top-0 lg:self-start">{preview}</div>}
              </div>
            </div>
          )}

          {data && (
            <div className="flex items-center justify-between gap-2 border-t p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-10">
                    <MoreVertical aria-hidden="true" />
                    More
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {data.status === DocumentStatuses.FAILED && !data.needs_file && !isUnreadable(data) && (
                    <DropdownMenuItem onSelect={() => retry.mutate(data.id)}>
                      <RotateCw aria-hidden="true" />
                      Try again
                    </DropdownMenuItem>
                  )}
                  {data.has_text && EXTRACTED.includes(data.status) && (
                    <DropdownMenuItem onSelect={() => setPending(PendingActions.REEXTRACT)}>
                      <RefreshCw aria-hidden="true" />
                      Read the data again
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onSelect={() => fileInputRef.current?.click()}>
                    <FileUp aria-hidden="true" />
                    Upload the file again
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setPending(PendingActions.DELETE)}>
                    <Trash2 aria-hidden="true" />
                    Remove from batch
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              {data.approved_at ? (
                <Button variant="outline" className="h-10" onClick={() => unapprove.mutate(data.id)} loading={unapprove.isPending}>
                  <Undo2 aria-hidden="true" />
                  Undo approval
                </Button>
              ) : (
                <Button className="h-10" onClick={() => approve.mutate(data.id)} disabled={!canApprove} loading={approve.isPending} title={canApprove ? undefined : "Fix the errors first"}>
                  <CheckCircle2 aria-hidden="true" />
                  Approve
                </Button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_FILE_INPUT}
                className="sr-only"
                tabIndex={-1}
                aria-label="Replacement file"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) reupload.mutate({ id: data.id, file });
                  event.target.value = "";
                }}
              />
            </div>
          )}
        </SheetContent>
      </Sheet>

      <ConfirmationDialog
        isOpen={pending === PendingActions.DELETE}
        onClose={() => setPending(null)}
        onConfirm={() =>
          data &&
          remove.mutate(data.id, {
            onSuccess: onClose,
            onSettled: () => setPending(null),
          })
        }
        title="Remove this document?"
        description={`"${data?.file_name ?? ""}" and its extracted values will be removed from the batch. Earlier exports are not changed.`}
        confirmText="Remove"
        variant="destructive"
        isLoading={remove.isPending}
      />
      <ConfirmationDialog
        isOpen={pending === PendingActions.REEXTRACT}
        onClose={() => setPending(null)}
        onConfirm={() => data && reextract.mutate(data.id, { onSettled: () => setPending(null) })}
        title="Read the data again?"
        description="The AI reads the stored text again and replaces the values, including your edits. Every earlier value stays in the history, and the approval is removed."
        confirmText="Read again"
        isLoading={reextract.isPending}
      />
    </>
  );
}
