import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, FileUp, MoreVertical, RefreshCw, RotateCw, Trash2, Undo2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import ConfirmationDialog from "@/components/ui/confirmation-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  useApproveDocument,
  useDeleteDocument,
  useDocument,
  useReextractDocument,
  useRetryDocument,
  useReuploadDocument,
  useUnapproveDocument,
} from "@/features/documents/hooks/use-documents";
import { DocumentStatuses, type DocumentRecord } from "@/features/documents/interfaces/documents.interfaces";
import { isUnreadable } from "@/features/documents/utils/document-state";
import type { BatchDetail } from "@/features/batches/interfaces/batches.interfaces";
import { ACCEPTED_FILE_INPUT } from "@/features/documents/utils/upload-chunks";
import { formatBytes } from "@/lib/api-error";
import { DocumentStatusBadge } from "../../../components/document-status-badge";
import { RecordsTable } from "./records-table";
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
  /** Where this file sits among the files in the list behind it, with a way to step to its neighbours. */
  position?: { index: number; total: number };
  onPrevious?: () => void;
  onNext?: () => void;
}

/** Everything about one uploaded file: all of its rows (editable), the original, history, and actions. */
export function DocumentDetailSheet({ batch, documentId, onClose, position, onPrevious, onNext }: DocumentDetailSheetProps) {
  const { t } = useTranslation("batches");
  const document = useDocument(documentId);
  const approve = useApproveDocument();
  const unapprove = useUnapproveDocument();
  const retry = useRetryDocument();
  const reextract = useReextractDocument();
  const reupload = useReuploadDocument();
  const remove = useDeleteDocument();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState("rows");
  const [focus, setFocus] = useState<{ page: number | null; highlight: string | null }>({ page: null, highlight: null });
  const [pending, setPending] = useState<PendingAction | null>(null);

  // A newly opened file starts on its rows.
  useEffect(() => {
    setTab("rows");
    setFocus({ page: null, highlight: null });
  }, [documentId]);

  // Alt + arrow up/down steps between files; plain arrows stay free for editing cells.
  useEffect(() => {
    if (!documentId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || event.ctrlKey || event.metaKey) return;
      const step = event.key === "ArrowUp" ? onPrevious : event.key === "ArrowDown" ? onNext : undefined;
      if (!step) return;
      event.preventDefault();
      step();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [documentId, onPrevious, onNext]);

  const data = document.data;
  const fileIssues = data?.issues ?? [];
  const extracted = !!data && EXTRACTED.includes(data.status);
  const canApprove = extracted && data.record_count > 0 && data.error_count === 0;

  /** Opens the original at the row's page, highlighting its first value (usually the invoice number). */
  const showInOriginal = (record: DocumentRecord) => {
    const first = batch.columns.map((column) => record.fields.find((field) => field.column_key === column.key)).find((field) => field?.ai_value || field?.value);
    setFocus({ page: first?.page_number ?? record.page_number, highlight: first?.ai_value ?? first?.value ?? null });
    setTab("original");
  };

  return (
    <>
      <Sheet open={!!documentId} onOpenChange={(open) => !open && onClose()}>
        <SheetContent className="flex w-full flex-col gap-0 overflow-hidden p-0 sm:max-w-full lg:max-w-[min(100vw,96rem)]" onInteractOutside={(event) => event.preventDefault()}>
          <SheetHeader className="space-y-1 border-b p-4 pr-12 text-left">
            <div className="flex items-center gap-2">
              <SheetTitle className="min-w-0 flex-1 truncate font-display text-xl font-normal text-ink">{data?.file_name ?? t("detail.fallbackTitle")}</SheetTitle>
              {position && (
                <div className="flex shrink-0 items-center gap-1">
                  <span className="mr-1 text-xs tabular-nums text-muted-foreground">{t("detail.position", { index: position.index + 1, total: position.total })}</span>
                  <Button variant="outline" size="icon" className="size-8" onClick={onPrevious} disabled={!onPrevious} aria-label={t("detail.previous")} title={t("detail.previous")}>
                    <ChevronUp aria-hidden="true" />
                  </Button>
                  <Button variant="outline" size="icon" className="size-8" onClick={onNext} disabled={!onNext} aria-label={t("detail.next")} title={t("detail.next")}>
                    <ChevronDown aria-hidden="true" />
                  </Button>
                </div>
              )}
            </div>
            <SheetDescription asChild>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {data ? (
                  <>
                    <DocumentStatusBadge status={data.status} approved={!!data.approved_at} />
                    {extracted && (
                      <span>
                        {t("counts.rows", { count: data.record_count, formatted: data.record_count.toLocaleString() })}
                        {data.error_count > 0 ? ` · ${t("counts.errors", { count: data.error_count })}` : ""}
                        {data.warning_count > 0 ? ` · ${t("counts.warnings", { count: data.warning_count })}` : ""} ·
                      </span>
                    )}
                    <span>{formatBytes(data.size_bytes)}</span>
                    {data.page_count ? <span>· {t("counts.pages", { count: data.page_count })}</span> : null}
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
              {fileIssues.length > 0 && (
                <ul className="mb-3 flex flex-col gap-1 rounded-lg bg-warning/10 p-3 text-sm text-ink">
                  {fileIssues.map((issue) => (
                    <li key={issue.code} className="flex items-start gap-2">
                      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
                      {issue.message}
                    </li>
                  ))}
                </ul>
              )}
              <Tabs value={tab} onValueChange={setTab} className="min-w-0">
                <TabsList className="w-full sm:w-auto">
                  <TabsTrigger value="rows" className="flex-1">
                    {t("detail.tabs.rows")}
                  </TabsTrigger>
                  <TabsTrigger value="original" className="flex-1">
                    {t("detail.tabs.original")}
                  </TabsTrigger>
                  <TabsTrigger value="history" className="flex-1">
                    {t("detail.tabs.history")}
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="rows" className="mt-3">
                  {extracted ? (
                    <RecordsTable batch={batch} document={data} editable={extracted} onShowInOriginal={showInOriginal} />
                  ) : (
                    <p className="rounded-lg bg-surface-card p-3 text-sm text-body">{data.status === DocumentStatuses.FAILED ? t("detail.noRows") : t("detail.stillReading")}</p>
                  )}
                </TabsContent>
                <TabsContent value="original" className="mt-3">
                  <DocumentPreview document={data} page={focus.page} highlight={focus.highlight} />
                </TabsContent>
                <TabsContent value="history" className="mt-3">
                  <FieldHistory documentId={data.id} />
                </TabsContent>
              </Tabs>
            </div>
          )}

          {data && (
            <div className="flex items-center justify-between gap-2 border-t p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="h-10">
                    <MoreVertical aria-hidden="true" />
                    {t("detail.more")}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {data.status === DocumentStatuses.FAILED && !data.needs_file && !isUnreadable(data) && (
                    <DropdownMenuItem onSelect={() => retry.mutate(data.id)}>
                      <RotateCw aria-hidden="true" />
                      {t("processing.retry")}
                    </DropdownMenuItem>
                  )}
                  {data.has_text && EXTRACTED.includes(data.status) && (
                    <DropdownMenuItem onSelect={() => setPending(PendingActions.REEXTRACT)}>
                      <RefreshCw aria-hidden="true" />
                      {t("detail.reextract")}
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onSelect={() => fileInputRef.current?.click()}>
                    <FileUp aria-hidden="true" />
                    {t("detail.reupload")}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setPending(PendingActions.DELETE)}>
                    <Trash2 aria-hidden="true" />
                    {t("detail.remove")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              {data.approved_at ? (
                <Button variant="outline" className="h-10" onClick={() => unapprove.mutate(data.id)} loading={unapprove.isPending}>
                  <Undo2 aria-hidden="true" />
                  {t("detail.unapprove")}
                </Button>
              ) : (
                <Button className="h-10" onClick={() => approve.mutate(data.id)} disabled={!canApprove} loading={approve.isPending} title={canApprove ? undefined : t("detail.fixErrorsFirst")}>
                  <CheckCircle2 aria-hidden="true" />
                  {t("detail.approve")}
                </Button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_FILE_INPUT}
                className="sr-only"
                tabIndex={-1}
                aria-label={t("detail.replacementFile")}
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
        title={t("detail.removeTitle")}
        description={t("detail.removeDescription", { name: data?.file_name ?? "" })}
        confirmText={t("detail.removeConfirm")}
        variant="destructive"
        isLoading={remove.isPending}
      />
      <ConfirmationDialog
        isOpen={pending === PendingActions.REEXTRACT}
        onClose={() => setPending(null)}
        onConfirm={() => data && reextract.mutate(data.id, { onSettled: () => setPending(null) })}
        title={t("detail.reextractTitle")}
        description={t("detail.reextractDescription")}
        confirmText={t("detail.reextractConfirm")}
        isLoading={reextract.isPending}
      />
    </>
  );
}
