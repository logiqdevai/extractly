import type { FC } from "react";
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
  usePageMetadata({ title: "Dashboard · Extractly" });
  const { data, isLoading, isError, error, refetch } = useDashboard();
  const hasTemplates = (data?.templates ?? 0) > 0;

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Your documents at a glance."
        actions={
          <Button asChild>
            <Link to={hasTemplates || isLoading ? Routes.batches.new : Routes.templates.new}>
              <FilePlus2 aria-hidden="true" />
              {hasTemplates || isLoading ? "New batch" : "Create a template"}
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
          <section aria-label="Totals" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard label="Documents" value={data.documents} hint={`${data.processed} processed`} />
            <StatCard label="Needs review" value={data.needs_review} tone={data.needs_review ? "warning" : "default"} hint={data.processing ? `${data.processing} still reading` : undefined} />
            <StatCard label="Approved" value={data.approved} tone="success" hint={data.failed ? `${data.failed} failed` : undefined} />
            <StatCard label="Exports" value={data.exports} hint={`${data.batches} ${data.batches === 1 ? "batch" : "batches"}`} />
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-2xl text-ink">Recent batches</h2>
              {data.recent_batches.length > 0 && (
                <Button variant="link" asChild className="px-0">
                  <Link to={Routes.batches.root}>See all</Link>
                </Button>
              )}
            </div>
            {data.recent_batches.length === 0 ? (
              hasTemplates ? (
                <EmptyState
                  icon={<FolderOpen />}
                  title="No batches yet"
                  description="A batch is a group of documents read with one template, for example this month's invoices."
                  action={
                    <Button asChild>
                      <Link to={Routes.batches.new}>Start a batch</Link>
                    </Button>
                  }
                />
              ) : (
                <EmptyState
                  icon={<FolderOpen />}
                  title="Start with a template"
                  description="A template lists the Excel columns you want filled in. Build one or import an existing Excel file."
                  action={
                    <div className="flex flex-wrap justify-center gap-2">
                      <Button asChild>
                        <Link to={Routes.templates.new}>Create a template</Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link to={Routes.templates.import}>Import from Excel</Link>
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
