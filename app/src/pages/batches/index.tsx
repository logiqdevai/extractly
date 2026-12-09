import { useState, type FC } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FolderOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { CardGridSkeleton } from "@/components/ui/table-skeleton";
import { Pagination } from "@/components/ui/pagination";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useBatches } from "@/features/batches/hooks/use-batches";
import { Routes } from "@/routes/routes";
import { BatchCard } from "./components/batch-card";

const PAGE_SIZE = 12;

const BatchesPage: FC = () => {
  const { t } = useTranslation("batches");
  usePageMetadata({ title: t("list.metaTitle") });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 300);
  const { data, isLoading, isError, error, refetch } = useBatches({ page, limit: PAGE_SIZE, search: debouncedSearch || undefined });
  const batches = data?.data ?? [];

  return (
    <>
      <PageHeader
        title={t("list.title")}
        description={t("list.description")}
        actions={
          <Button asChild>
            <Link to={Routes.batches.new}>
              <Plus aria-hidden="true" />
              {t("list.newBatch")}
            </Link>
          </Button>
        }
      />
      <Input
        type="search"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setPage(1);
        }}
        placeholder={t("list.searchPlaceholder")}
        aria-label={t("list.searchPlaceholder")}
        className="h-10 sm:max-w-xs"
      />
      {isError ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <CardGridSkeleton />
      ) : batches.length === 0 ? (
        <EmptyState
          icon={<FolderOpen />}
          title={debouncedSearch ? t("list.noMatchTitle") : t("list.emptyTitle")}
          description={debouncedSearch ? t("list.noMatchDescription", { query: debouncedSearch }) : t("list.emptyDescription")}
          action={
            debouncedSearch ? undefined : (
              <Button asChild>
                <Link to={Routes.batches.new}>{t("list.startBatch")}</Link>
              </Button>
            )
          }
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {batches.map((batch) => (
              <BatchCard key={batch.id} batch={batch} />
            ))}
          </div>
          {data && <Pagination currentPage={page} totalPages={data.pagination.total_pages} onPageChange={setPage} />}
        </>
      )}
    </>
  );
};

export default BatchesPage;
