import { useRef, useState, type DragEvent, type FC } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Camera, CheckCircle2, FileText, ShieldCheck, Upload, X, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/hooks/use-toast";
import { useBeforeUnload } from "@/hooks/use-before-unload";
import { useUploadDocuments, useUploadLimits } from "@/features/documents/hooks/use-documents";
import { ACCEPTED_FILE_INPUT, isAcceptedFileName, planUploadChunks } from "@/features/documents/utils/upload-chunks";
import { UploadOutcomes } from "@/features/documents/interfaces/documents.interfaces";
import { formatBytes } from "@/lib/api-error";
import { Routes } from "@/routes/routes";
import { cn } from "@/lib/utils";
import { useBatchContext } from "../../batch-context";
import { DocumentScanner } from "./components/document-scanner";

const ItemStates = {
  QUEUED: "queued",
  UPLOADING: "uploading",
  DONE: "done",
  REJECTED: "rejected",
} as const;
type ItemState = (typeof ItemStates)[keyof typeof ItemStates];

interface QueueItem {
  id: string;
  file: File;
  size: number;
  state: ItemState;
  message?: string;
}

const UploadPage: FC = () => {
  const { t } = useTranslation("batches");
  const { batch } = useBatchContext();
  const navigate = useNavigate();
  const limits = useUploadLimits();
  const upload = useUploadDocuments(batch.id);
  const inputRef = useRef<HTMLInputElement>(null);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scannerOpen, setScannerOpen] = useState(false);
  useBeforeUnload(uploading);

  const pending = queue.filter((item) => item.state === ItemStates.QUEUED);
  const finished = queue.filter((item) => item.state === ItemStates.DONE).length;
  const maxFileMb = limits.data?.max_file_size_mb;

  const addFiles = (files: File[]) => {
    if (!files.length) return;
    const items = files.map<QueueItem>((file) => {
      const base = { id: crypto.randomUUID(), file, size: file.size };
      if (!isAcceptedFileName(file.name)) return { ...base, state: ItemStates.REJECTED, message: t("upload.unsupportedType") };
      if (maxFileMb && file.size > maxFileMb * 1024 * 1024) return { ...base, state: ItemStates.REJECTED, message: t("upload.tooLarge", { max: maxFileMb }) };
      if (file.size === 0) return { ...base, state: ItemStates.REJECTED, message: t("upload.empty") };
      return { ...base, state: ItemStates.QUEUED };
    });
    setQueue((current) => [...current.filter((item) => item.state !== ItemStates.DONE || uploading), ...items]);
  };

  const update = (ids: Set<string>, change: (item: QueueItem) => QueueItem) => setQueue((current) => current.map((item) => (ids.has(item.id) ? change(item) : item)));

  const startUpload = async () => {
    if (!limits.data || !pending.length) return;
    setUploading(true);
    setProgress(0);
    const { chunks, tooLarge } = planUploadChunks(pending, limits.data);
    update(new Set(tooLarge.map((item) => item.id)), (item) => ({ ...item, state: ItemStates.REJECTED, message: t("upload.tooLarge", { max: limits.data?.max_file_size_mb }) }));
    const totalBytes = chunks.flat().reduce((sum, item) => sum + item.size, 0) || 1;
    let sentBytes = 0;
    let created = 0;
    let reattached = 0;
    let rejected = tooLarge.length;

    for (const chunk of chunks) {
      const ids = new Set(chunk.map((item) => item.id));
      update(ids, (item) => ({ ...item, state: ItemStates.UPLOADING }));
      try {
        const result = await upload.mutateAsync({
          files: chunk.map((item) => item.file),
          onProgress: (loaded) => setProgress(Math.min(100, ((sentBytes + loaded) / totalBytes) * 100)),
        });
        created += result.created;
        reattached += result.reattached;
        rejected += result.rejected;
        setQueue((current) =>
          current.map((item) => {
            const index = chunk.findIndex((sent) => sent.id === item.id);
            if (index === -1) return item;
            const outcome = result.results[index];
            if (!outcome || outcome.outcome === UploadOutcomes.REJECTED) return { ...item, state: ItemStates.REJECTED, message: outcome?.error ?? t("upload.notAccepted") };
            return { ...item, state: ItemStates.DONE, message: outcome.outcome === UploadOutcomes.REATTACHED ? t("upload.reattached") : outcome.row_count > 0 ? t("upload.rowsRead", { count: outcome.row_count, formatted: outcome.row_count.toLocaleString() }) : undefined };
          }),
        );
      } catch (error) {
        rejected += chunk.length;
        update(ids, (item) => ({ ...item, state: ItemStates.REJECTED, message: (error as Error).message }));
      }
      sentBytes += chunk.reduce((sum, item) => sum + item.size, 0);
      setProgress(Math.min(100, (sentBytes / totalBytes) * 100));
    }

    setUploading(false);
    const accepted = created + reattached;
    toast({
      title: accepted ? t("upload.toast.uploaded", { count: accepted }) : t("upload.toast.nothing"),
      description: rejected ? t("upload.toast.rejected", { count: rejected }) : t("upload.toast.started"),
      variant: rejected ? (accepted ? "warning" : "error") : "success",
    });
    if (accepted > 0) navigate(Routes.batches.processing(batch.id));
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (!uploading) addFiles(Array.from(event.dataTransfer.files));
  };

  return (
    <div className="flex flex-col gap-5">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn("flex flex-col items-center gap-4 rounded-xl border-2 border-dashed bg-surface-soft px-4 py-10 text-center transition-colors sm:px-6 sm:py-12", dragging && "border-primary bg-primary/5")}
      >
        <div className="flex size-14 items-center justify-center rounded-full bg-surface-card text-primary">
          <Upload className="size-7" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="font-medium text-ink">
            <span className="hidden sm:inline">{t("upload.dropTitle")}</span>
            <span className="sm:hidden">{t("upload.addTitle")}</span>
          </p>
          {limits.data ? (
            <p className="text-sm text-muted-foreground">{t("upload.formats", { max: limits.data.max_file_size_mb })}</p>
          ) : (
            <Skeleton className="mx-auto h-4 w-64 max-w-full" />
          )}
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Button className="h-11" onClick={() => inputRef.current?.click()} disabled={uploading}>
            <FileText aria-hidden="true" />
            {t("upload.chooseFiles")}
          </Button>
          <Button variant="outline" className="h-11" onClick={() => setScannerOpen(true)} disabled={uploading}>
            <Camera aria-hidden="true" />
            {t("upload.scan")}
          </Button>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPTED_FILE_INPUT}
          className="sr-only"
          tabIndex={-1}
          aria-label={t("upload.inputAria")}
          onChange={(event) => {
            addFiles(Array.from(event.target.files ?? []));
            event.target.value = "";
          }}
        />
      </div>

      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
        {t("upload.privacy")}
      </p>

      {queue.length > 0 && (
        <section className="flex flex-col gap-3 rounded-xl border bg-card p-4" aria-label={t("upload.queueAria")}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-ink">
              {pending.length > 0 ? t("upload.filesReady", { count: pending.length }) : t("upload.uploadedCount", { count: finished })}
              <span className="font-normal text-muted-foreground"> · {formatBytes(pending.reduce((sum, item) => sum + item.size, 0) || queue.reduce((sum, item) => sum + item.size, 0))}</span>
            </p>
            <div className="flex w-full gap-2 sm:w-auto">
              {!uploading && (
                <Button variant="ghost" className="h-10 flex-1 sm:flex-none" onClick={() => setQueue([])}>
                  {t("upload.clear")}
                </Button>
              )}
              {pending.length > 0 || uploading ? (
                <Button className="h-10 flex-1 sm:flex-none" onClick={startUpload} loading={uploading} disabled={!limits.data}>
                  {uploading ? t("upload.uploading") : t("upload.uploadN", { count: pending.length })}
                </Button>
              ) : (
                finished > 0 && (
                  <Button className="h-10 flex-1 sm:flex-none" asChild>
                    <Link to={Routes.batches.processing(batch.id)}>{t("upload.watch")}</Link>
                  </Button>
                )
              )}
            </div>
          </div>
          {uploading && <Progress value={progress} aria-label={t("upload.progressAria")} />}
          <ul className="max-h-[50dvh] divide-y overflow-y-auto">
            {queue.map((item) => (
              <li key={item.id} className="flex items-center gap-3 py-2">
                <span className="shrink-0" aria-hidden="true">
                  {item.state === ItemStates.DONE ? (
                    <CheckCircle2 className="size-4 text-success" />
                  ) : item.state === ItemStates.REJECTED ? (
                    <XCircle className="size-4 text-destructive" />
                  ) : item.state === ItemStates.UPLOADING ? (
                    <span className="block size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                  ) : (
                    <FileText className="size-4 text-muted-foreground" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-ink">{item.file.name}</p>
                  <p className={cn("truncate text-xs", item.state === ItemStates.REJECTED ? "text-destructive" : "text-muted-foreground")}>{item.message ?? formatBytes(item.size)}</p>
                </div>
                {item.state === ItemStates.QUEUED && !uploading && (
                  <Button variant="ghost" size="icon" className="size-8 shrink-0" onClick={() => setQueue((current) => current.filter((other) => other.id !== item.id))} aria-label={t("upload.removeFile", { name: item.file.name })}>
                    <X aria-hidden="true" />
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {batch.counts.total > 0 && queue.length === 0 && (
        <p className="text-sm text-muted-foreground">
          {t("upload.alreadyHas", { count: batch.counts.total })}{" "}
          <Link to={Routes.batches.review(batch.id)} className="font-medium text-primary hover:underline">
            {t("export.goToReview")}
          </Link>
        </p>
      )}

      <DocumentScanner open={scannerOpen} onOpenChange={setScannerOpen} onComplete={(file) => addFiles([file])} />
    </div>
  );
};

export default UploadPage;
