import { useState, type FC } from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, Navigate, Outlet, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Columns3, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import { BatchProgressBar } from "@/components/ui/batch-progress-bar";
import ConfirmationDialog from "@/components/ui/confirmation-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { useBatch, useDeleteBatch } from "@/features/batches/hooks/use-batches";
import { useBatchEvents } from "@/features/batches/hooks/use-batch-events";
import { StreamStates, type StreamState } from "@/features/batches/interfaces/batches.interfaces";
import { StreamStateOptions } from "@/config/constants/dropdowns/batches/stream-state.options";
import { getDropdownOptionLabel } from "@/lib/dropdown-option-label.utils";
import { Routes } from "@/routes/routes";
import { cn } from "@/lib/utils";
import type { BatchOutletContext } from "./batch-context";
import { RenameBatchDialog } from "./components/rename-batch-dialog";
import { ChangeTemplateDialog } from "./components/change-template-dialog";

function LiveIndicator({ state }: { state: StreamState }) {
  useTranslation("shared");
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground" role="status" aria-live="polite">
      <span
        className={cn("size-2 rounded-full", state === StreamStates.LIVE ? "bg-success" : state === StreamStates.RECONNECTING ? "animate-pulse bg-warning" : "animate-pulse bg-muted-foreground")}
        aria-hidden="true"
      />
      {getDropdownOptionLabel(StreamStateOptions, state)}
    </span>
  );
}

/** Opens a batch at the step that needs attention. */
export function BatchIndexRedirect() {
  const { batchId = "" } = useParams();
  const { data } = useBatch(batchId);
  if (!data) return null;
  const { counts } = data;
  const target = counts.total === 0 ? Routes.batches.upload(batchId) : counts.uploaded + counts.processing > 0 ? Routes.batches.processing(batchId) : Routes.batches.review(batchId);
  return <Navigate to={target} replace />;
}

const BatchLayout: FC = () => {
  const { t } = useTranslation("batches");
  const { batchId = "" } = useParams();
  const navigate = useNavigate();
  const batch = useBatch(batchId);
  const streamState = useBatchEvents(batchId);
  const deleteBatch = useDeleteBatch();
  const [renameOpen, setRenameOpen] = useState(false);
  const [templateOpen, setTemplateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  usePageMetadata({ title: `${batch.data?.name ?? t("batch.fallbackName")} · Extractly` });

  if (batch.isError) {
    return (
      <ErrorState
        title={batch.error && (batch.error as { status?: number }).status === 404 ? t("batch.notFound") : t("batch.loadError")}
        message={batch.error.message}
        onRetry={() => void batch.refetch()}
      />
    );
  }

  const data = batch.data;
  const counts = data?.counts;
  const steps = [
    { to: Routes.batches.upload(batchId), label: t("batch.steps.upload") },
    { to: Routes.batches.processing(batchId), label: t("batch.steps.processing"), badge: counts ? counts.uploaded + counts.processing : 0 },
    { to: Routes.batches.review(batchId), label: t("batch.steps.review"), badge: counts?.needs_review ?? 0 },
    { to: Routes.batches.export(batchId), label: t("batch.steps.export") },
  ];

  return (
    <>
      <div className="flex flex-col gap-4">
        <Link to={Routes.batches.root} className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t("batch.back")}
        </Link>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            {data ? <h1 className="break-words text-3xl text-ink sm:text-4xl">{data.name}</h1> : <Skeleton className="h-9 w-64 max-w-full" />}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              {data ? (
                <span>
                  {data.template_name} · {t("batch.columnCount", { count: data.columns.length })}
                </span>
              ) : (
                <Skeleton className="h-4 w-40" />
              )}
              <LiveIndicator state={streamState} />
            </div>
          </div>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0" aria-label={t("batch.actions")} disabled={!data}>
                <MoreVertical aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => setRenameOpen(true)}>
                <Pencil aria-hidden="true" />
                {t("batch.rename")}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setTemplateOpen(true)}>
                <Columns3 aria-hidden="true" />
                {t("batch.changeTemplate")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setDeleteOpen(true)}>
                <Trash2 aria-hidden="true" />
                {t("batch.delete")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {counts ? (
          <div className="space-y-1.5">
            <BatchProgressBar counts={counts} />
            <p className="text-xs text-muted-foreground tabular-nums">
              {t("batch.progress", { processed: counts.processed, total: counts.total, approved: counts.approved })}
              {counts.failed > 0 && ` · ${t("batch.progressFailed", { count: counts.failed })}`}
            </p>
          </div>
        ) : (
          <Skeleton className="h-2 w-full rounded-full" />
        )}
        <nav aria-label={t("batch.stepsAria")} className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <ol className="flex min-w-max gap-1 border-b">
            {steps.map((step, index) => (
              <li key={step.to}>
                <NavLink
                  to={step.to}
                  className={({ isActive }) =>
                    cn(
                      "-mb-px inline-flex h-11 items-center gap-2 border-b-2 px-3 text-sm font-medium transition-colors",
                      isActive ? "border-primary text-ink" : "border-transparent text-muted-foreground hover:text-ink",
                    )
                  }
                >
                  <span className="text-xs tabular-nums text-muted-foreground">{index + 1}</span>
                  {step.label}
                  {!!step.badge && <span className="rounded-full bg-surface-card px-1.5 text-xs tabular-nums text-body">{step.badge}</span>}
                </NavLink>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {data ? (
        <Outlet context={{ batch: data } satisfies BatchOutletContext} />
      ) : (
        <div className="flex flex-col gap-3" aria-hidden="true">
          <Skeleton className="h-40 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      )}

      {data && (
        <>
          <RenameBatchDialog batchId={batchId} name={data.name} open={renameOpen} onOpenChange={setRenameOpen} />
          <ChangeTemplateDialog batchId={batchId} currentTemplateId={data.template_id} open={templateOpen} onOpenChange={setTemplateOpen} />
        </>
      )}
      <ConfirmationDialog
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() =>
          deleteBatch.mutate(batchId, {
            onSuccess: () => navigate(Routes.batches.root),
            onSettled: () => setDeleteOpen(false),
          })
        }
        title={t("batch.deleteTitle")}
        description={t("batch.deleteDescription", { name: data?.name ?? "" })}
        confirmText={t("batch.delete")}
        variant="destructive"
        isLoading={deleteBatch.isPending}
      />
    </>
  );
};

export default BatchLayout;
