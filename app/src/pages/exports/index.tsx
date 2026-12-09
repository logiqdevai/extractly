import { useState, type FC } from "react";
import { useTranslation } from "react-i18next";
import { FileSpreadsheet } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import { Pagination } from "@/components/ui/pagination";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { useExports } from "@/features/exports/hooks/use-exports";
import { ExportList } from "./components/export-list";

const PAGE_SIZE = 20;

const ExportsPage: FC = () => {
  const { t } = useTranslation("exports");
  usePageMetadata({ title: t("metaTitle") });
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, error, refetch } = useExports({ page, limit: PAGE_SIZE });

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      {isError ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <TableSkeleton rows={6} columns={2} />
      ) : !data?.data.length ? (
        <EmptyState icon={<FileSpreadsheet />} title={t("empty.title")} description={t("empty.description")} />
      ) : (
        <>
          <ExportList exports={data.data} showBatch />
          <Pagination currentPage={page} totalPages={data.pagination.total_pages} onPageChange={setPage} />
        </>
      )}
    </>
  );
};

export default ExportsPage;
