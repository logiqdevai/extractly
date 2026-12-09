import { useRef, useState, type DragEvent, type FC } from "react";
import { Link } from "react-router-dom";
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
  const { batch } = useBatchContext();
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
      if (!isAcceptedFileName(file.name)) return { ...base, state: ItemStates.REJECTED, message: "This file type isn't supported" };
      if (maxFileMb && file.size > maxFileMb * 1024 * 1024) return { ...base, state: ItemStates.REJECTED, message: `Larger than ${maxFileMb} MB` };
      if (file.size === 0) return { ...base, state: ItemStates.REJECTED, message: "The file is empty" };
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
    update(new Set(tooLarge.map((item) => item.id)), (item) => ({ ...item, state: ItemStates.REJECTED, message: `Larger than ${limits.data?.max_file_size_mb} MB` }));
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
            if (!outcome || outcome.outcome === UploadOutcomes.REJECTED) return { ...item, state: ItemStates.REJECTED, message: outcome?.error ?? "Not accepted" };
            return { ...item, state: ItemStates.DONE, message: outcome.outcome === UploadOutcomes.REATTACHED ? "Matched to a document already in this batch" : outcome.row_count > 0 ? `${outcome.row_count.toLocaleString()} ${outcome.row_count === 1 ? "row" : "rows"} read from this file` : undefined };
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
      title: accepted ? `${accepted} ${accepted === 1 ? "document" : "documents"} uploaded` : "Nothing was uploaded",
      description: rejected ? `${rejected} could not be used. See the list for reasons.` : "Reading has started. You can watch it on the Processing step.",
      variant: rejected ? (accepted ? "warning" : "error") : "success",
    });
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
            <span className="hidden sm:inline">Drop invoices and receipts here</span>
            <span className="sm:hidden">Add invoices and receipts</span>
          </p>
          {limits.data ? (
            <p className="text-sm text-muted-foreground">PDF, JPG, PNG, WEBP, Excel or CSV · up to {limits.data.max_file_size_mb} MB each · as many as you like</p>
          ) : (
            <Skeleton className="mx-auto h-4 w-64 max-w-full" />
          )}
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Button className="h-11" onClick={() => inputRef.current?.click()} disabled={uploading}>
            <FileText aria-hidden="true" />
            Choose files
          </Button>
          <Button variant="outline" className="h-11" onClick={() => setScannerOpen(true)} disabled={uploading}>
            <Camera aria-hidden="true" />
            Scan with camera
          </Button>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPTED_FILE_INPUT}
          className="sr-only"
          tabIndex={-1}
          aria-label="Documents to upload"
          onChange={(event) => {
            addFiles(Array.from(event.target.files ?? []));
            event.target.value = "";
          }}
        />
      </div>

      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
        Files are read in memory and never stored. We keep only the text and values we find. Your originals stay on this device for the preview until you close the tab.
      </p>

      {queue.length > 0 && (
        <section className="flex flex-col gap-3 rounded-xl border bg-card p-4" aria-label="Files to upload">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-ink">
              {pending.length > 0 ? `${pending.length} ${pending.length === 1 ? "file" : "files"} ready` : `${finished} uploaded`}
              <span className="font-normal text-muted-foreground"> · {formatBytes(pending.reduce((sum, item) => sum + item.size, 0) || queue.reduce((sum, item) => sum + item.size, 0))}</span>
            </p>
            <div className="flex w-full gap-2 sm:w-auto">
              {!uploading && (
                <Button variant="ghost" className="h-10 flex-1 sm:flex-none" onClick={() => setQueue([])}>
                  Clear list
                </Button>
              )}
              {pending.length > 0 || uploading ? (
                <Button className="h-10 flex-1 sm:flex-none" onClick={startUpload} loading={uploading} disabled={!limits.data}>
                  {uploading ? "Uploading…" : `Upload ${pending.length}`}
                </Button>
              ) : (
                finished > 0 && (
                  <Button className="h-10 flex-1 sm:flex-none" asChild>
                    <Link to={Routes.batches.processing(batch.id)}>Watch processing</Link>
                  </Button>
                )
              )}
            </div>
          </div>
          {uploading && <Progress value={progress} aria-label="Upload progress" />}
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
                  <Button variant="ghost" size="icon" className="size-8 shrink-0" onClick={() => setQueue((current) => current.filter((other) => other.id !== item.id))} aria-label={`Remove ${item.file.name}`}>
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
          This batch already has {batch.counts.total} {batch.counts.total === 1 ? "document" : "documents"}.{" "}
          <Link to={Routes.batches.review(batch.id)} className="font-medium text-primary hover:underline">
            Go to review
          </Link>
        </p>
      )}

      <DocumentScanner open={scannerOpen} onOpenChange={setScannerOpen} onComplete={(file) => addFiles([file])} />
    </div>
  );
};

export default UploadPage;
