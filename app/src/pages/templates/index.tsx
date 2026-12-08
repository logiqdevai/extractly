import { useState, type FC } from "react";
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
  usePageMetadata({ title: "Templates · Extractly" });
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
        title="Templates"
        description="The Excel columns you want filled in from your documents."
        actions={
          <>
            <Button variant="outline" asChild>
              <Link to={Routes.templates.import}>
                <FileUp aria-hidden="true" />
                Import Excel
              </Link>
            </Button>
            <Button asChild>
              <Link to={Routes.templates.new}>
                <Plus aria-hidden="true" />
                New template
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
        placeholder="Search templates"
        aria-label="Search templates"
        className="h-10 sm:max-w-xs"
      />

      {isError ? (
        <ErrorState message={error.message} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <CardGridSkeleton />
      ) : templates.length === 0 ? (
        debouncedSearch ? (
          <EmptyState icon={<Columns3 />} title="No templates match" description={`Nothing found for "${debouncedSearch}".`} />
        ) : (
          <EmptyState
            icon={<Columns3 />}
            title="No templates yet"
            description="Build your columns here, or import an Excel file you already use and we'll read its headers."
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
        <>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <li key={template.id} className="relative flex flex-col gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <Link to={Routes.templates.edit(template.id)} className="min-w-0 after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring">
                    <p className="truncate font-medium text-ink">{template.name}</p>
                    <p className="text-xs text-muted-foreground">Updated {formatDate(template.updated_at)}</p>
                  </Link>
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="relative z-10 -mr-2 -mt-1 shrink-0" aria-label={`Actions for ${template.name}`}>
                        <MoreVertical aria-hidden="true" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onSelect={() => navigate(Routes.templates.edit(template.id))}>
                        <Pencil aria-hidden="true" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem disabled={duplicateTemplate.isPending} onSelect={() => duplicateTemplate.mutate(template.id)}>
                        <Copy aria-hidden="true" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setToDelete(template)}>
                        <Trash2 aria-hidden="true" />
                        Delete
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
                  {template.columns.length > 5 && <span className="rounded-md px-1 py-0.5 text-xs text-muted-foreground">+{template.columns.length - 5} more</span>}
                </div>
                <p className="text-xs text-muted-foreground">
                  {template.columns.length} {template.columns.length === 1 ? "column" : "columns"} · used in {template.batch_count} {template.batch_count === 1 ? "batch" : "batches"}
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
        title="Delete this template?"
        description={toDelete ? `"${toDelete.name}" will be removed. Batches that used it keep their columns and data.` : ""}
        confirmText="Delete"
        variant="destructive"
        isLoading={deleteTemplate.isPending}
      />
    </>
  );
};

export default TemplatesPage;
