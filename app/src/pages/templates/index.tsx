import { useState, type FC } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { Columns3, Copy, FileUp, MoreVertical, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { CardGridSkeleton } from "@/components/ui/table-skeleton";
import { Pagination } from "@/components/ui/pagination";
import ConfirmationDialog from "@/components/ui/confirmation-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useDeleteTemplate, useDuplicateTemplate, useTemplates } from "@/features/templates/hooks/use-templates";
import type { Template } from "@/features/templates/interfaces/templates.interfaces";
import { Routes } from "@/routes/routes";
import { formatDate } from "@/lib/date";

const PAGE_SIZE = 12;

const TemplatesPage: FC = () => {
  const { t } = useTranslation("templates");
  usePageMetadata({ title: t("metaTitle.list") });
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 300);
  const { data, isLoading, isError, error, refetch } = useTemplates({ page, limit: PAGE_SIZE, search: debouncedSearch || undefined });
  const deleteTemplate = useDeleteTemplate();
  const duplicateTemplate = useDuplicateTemplate();
  const [toDelete, setToDelete] = useState<Template | null>(null);

  const templates = data?.data ?? [];

  return (
    <>
      <PageHeader
        title={t("list.title")}
        description={t("list.description")}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link to={Routes.templates.import}>
                <FileUp aria-hidden="true" />
                {t("list.importExcel")}
              </Link>
            </Button>
            <Button asChild>
              <Link to={Routes.templates.new}>
                <Plus aria-hidden="true" />
                {t("list.newTemplate")}
              </Link>
            </Button>
          </>
        }
      />

      <Input
        type="search"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setPage(1);
        }}
        placeholder={t("list.search")}
        aria-label={t("list.search")}
        className="h-10 sm:max-w-xs"
      />

      {isError ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <CardGridSkeleton />
      ) : templates.length === 0 ? (
        debouncedSearch ? (
          <EmptyState icon={<Columns3 />} title={t("list.noMatchTitle")} description={t("list.noMatchDescription", { search: debouncedSearch })} />
        ) : (
          <EmptyState
            icon={<Columns3 />}
            title={t("list.emptyTitle")}
            description={t("list.emptyDescription")}
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Button asChild>
                  <Link to={Routes.templates.new}>{t("list.createTemplate")}</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to={Routes.templates.import}>{t("list.importFromExcel")}</Link>
                </Button>
              </div>
            }
          />
        )
      ) : (
        <>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <li key={template.id} className="relative flex flex-col gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <Link to={Routes.templates.edit(template.id)} className="min-w-0 after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring">
                    <p className="truncate font-medium text-ink">{template.name}</p>
                    <p className="text-xs text-muted-foreground">{t("list.updated", { date: formatDate(template.updated_at) })}</p>
                  </Link>
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="relative z-10 -mr-2 -mt-1 shrink-0" aria-label={t("list.actionsFor", { name: template.name })}>
                        <MoreVertical aria-hidden="true" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => navigate(Routes.templates.edit(template.id))}>
                        <Pencil aria-hidden="true" />
                        {t("list.edit")}
                      </DropdownMenuItem>
                      <DropdownMenuItem disabled={duplicateTemplate.isPending} onSelect={() => duplicateTemplate.mutate(template.id)}>
                        <Copy aria-hidden="true" />
                        {t("list.duplicate")}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setToDelete(template)}>
                        <Trash2 aria-hidden="true" />
                        {t("list.delete")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                {template.description && <p className="line-clamp-2 text-sm text-body">{template.description}</p>}
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {template.columns.slice(0, 5).map((column) => (
                    <span key={column.id} className="max-w-[10rem] truncate rounded-md bg-surface-card px-2 py-0.5 text-xs text-body">
                      {column.name}
                    </span>
                  ))}
                  {template.columns.length > 5 && <span className="rounded-md px-1 py-0.5 text-xs text-muted-foreground">{t("list.moreColumns", { count: template.columns.length - 5 })}</span>}
                </div>
                <p className="text-xs text-muted-foreground">
                  {t("list.columnsCount", { count: template.columns.length })} · {t("list.usedIn", { count: template.batch_count })}
                </p>
              </li>
            ))}
          </ul>
          {data && <Pagination currentPage={page} totalPages={data.pagination.total_pages} onPageChange={setPage} />}
        </>
      )}

      <ConfirmationDialog
        isOpen={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          if (!toDelete) return;
          deleteTemplate.mutate(toDelete.id, { onSettled: () => setToDelete(null) });
        }}
        title={t("list.deleteTitle")}
        description={toDelete ? t("list.deleteDescription", { name: toDelete.name }) : ""}
        confirmText={t("list.deleteConfirm")}
        variant="destructive"
        isLoading={deleteTemplate.isPending}
      />
    </>
  );
};

export default TemplatesPage;
