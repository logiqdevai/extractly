import type { FC } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Columns3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { useTemplates } from "@/features/templates/hooks/use-templates";
import { Routes } from "@/routes/routes";
import { NewBatchForm } from "../../components/new-batch-form";

const NewBatchPage: FC = () => {
  const { t } = useTranslation("batches");
  usePageMetadata({ title: t("new.metaTitle") });
  const [params] = useSearchParams();
  const templates = useTemplates({ limit: 100 });
  const list = templates.data?.data ?? [];

  return (
    <>
      <PageHeader
        eyebrow={
          <Link to={Routes.batches.root} className="inline-flex items-center gap-1 hover:text-ink">
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t("new.back")}
          </Link>
        }
        title={t("new.title")}
        description={t("new.description")}
      />

      {templates.isError ? (
        <ErrorState message={templates.error.message} onRetry={() => void templates.refetch()} />
      ) : templates.isLoading ? (
        <Skeleton className="h-64 max-w-2xl rounded-xl" aria-hidden="true" />
      ) : list.length === 0 ? (
        <EmptyState
          icon={<Columns3 />}
          title={t("new.noTemplatesTitle")}
          description={t("new.noTemplatesDescription")}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Button asChild>
                <Link to={Routes.templates.new}>{t("new.createTemplate")}</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to={Routes.templates.import}>{t("new.importTemplate")}</Link>
              </Button>
            </div>
          }
        />
      ) : (
        <NewBatchForm templates={list} initialTemplateId={params.get("template")} />
      )}
    </>
  );
};

export default NewBatchPage;
