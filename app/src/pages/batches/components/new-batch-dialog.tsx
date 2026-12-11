import type { FC } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Columns3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useTemplates } from "@/features/templates/hooks/use-templates";
import { Routes } from "@/routes/routes";
import { NewBatchForm } from "./new-batch-form";

interface NewBatchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const NewBatchDialog: FC<NewBatchDialogProps> = ({ open, onOpenChange }) => {
  const { t } = useTranslation("batches");
  const templates = useTemplates({ limit: 100 }, { enabled: open });
  const list = templates.data?.data ?? [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t("new.title")}</DialogTitle>
          <DialogDescription>{t("new.description")}</DialogDescription>
        </DialogHeader>
        {templates.isError ? (
          <ErrorState message={templates.error.message} onRetry={() => void templates.refetch()} />
        ) : templates.isLoading ? (
          <Skeleton className="h-48 rounded-xl" aria-hidden="true" />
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
          <NewBatchForm templates={list} onCancel={() => onOpenChange(false)} />
        )}
      </DialogContent>
    </Dialog>
  );
};
