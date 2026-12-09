import type { FC } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FilePlus2, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { CardGridSkeleton } from "@/components/ui/table-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { useDashboard } from "@/features/dashboard/hooks/use-dashboard";
import { Routes } from "@/routes/routes";
import { BatchCard } from "@/pages/batches/components/batch-card";

const DashboardPage: FC = () => {
  const { t } = useTranslation("dashboard");
  usePageMetadata({ title: t("metaTitle") });
  const { data, isLoading, isError, error, refetch } = useDashboard();
  const hasTemplates = (data?.templates ?? 0) > 0;

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("description")}
        actions={
          <Button asChild>
            <Link to={hasTemplates || isLoading ? Routes.batches.new : Routes.templates.new}>
              <FilePlus2 aria-hidden="true" />
              {hasTemplates || isLoading ? t("actions.newBatch") : t("actions.createTemplate")}
            </Link>
          </Button>
        }
      />

      {isError ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} />
      ) : isLoading || !data ? (
        <>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-24 rounded-xl sm:h-28" />
            ))}
          </div>
          <CardGridSkeleton count={3} />
        </>
      ) : (
        <>
          <section aria-label={t("totalsLabel")} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard label={t("stats.documents")} value={data.documents} hint={t("stats.processedHint", { count: data.processed })} />
            <StatCard label={t("stats.needsReview")} value={data.needs_review} tone={data.needs_review ? "warning" : "default"} hint={data.processing ? t("stats.stillReadingHint", { count: data.processing }) : undefined} />
            <StatCard label={t("stats.approved")} value={data.approved} tone="success" hint={data.failed ? t("stats.failedHint", { count: data.failed }) : undefined} />
            <StatCard label={t("stats.exports")} value={data.exports} hint={t("stats.batchesHint", { count: data.batches })} />
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-2xl text-ink">{t("recentBatches")}</h2>
              {data.recent_batches.length > 0 && (
                <Button variant="link" asChild className="px-0">
                  <Link to={Routes.batches.root}>{t("actions.seeAll")}</Link>
                </Button>
              )}
            </div>
            {data.recent_batches.length === 0 ? (
              hasTemplates ? (
                <EmptyState
                  icon={<FolderOpen />}
                  title={t("empty.noBatchesTitle")}
                  description={t("empty.noBatchesDescription")}
                  action={
                    <Button asChild>
                      <Link to={Routes.batches.new}>{t("actions.startBatch")}</Link>
                    </Button>
                  }
                />
              ) : (
                <EmptyState
                  icon={<FolderOpen />}
                  title={t("empty.startWithTemplateTitle")}
                  description={t("empty.startWithTemplateDescription")}
                  action={
                    <div className="flex flex-wrap justify-center gap-2">
                      <Button asChild>
                        <Link to={Routes.templates.new}>{t("actions.createTemplate")}</Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link to={Routes.templates.import}>{t("actions.importFromExcel")}</Link>
                      </Button>
                    </div>
                  }
                />
              )
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {data.recent_batches.map((batch) => (
                  <BatchCard key={batch.id} batch={batch} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </>
  );
};

export default DashboardPage;
