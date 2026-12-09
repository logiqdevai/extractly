import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import UnsavedChangesDialog from "@/components/ui/unsaved-changes-dialog";
import { useUnsavedChangesGuard } from "@/hooks/use-unsaved-changes-guard";
import { useTemplates } from "@/features/templates/hooks/use-templates";
import { useChangeBatchTemplate } from "@/features/batches/hooks/use-batches";

interface ChangeTemplateDialogProps {
  batchId: string;
  currentTemplateId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Switches the batch to another template; every document is read again with the new columns. */
export function ChangeTemplateDialog({ batchId, currentTemplateId, open, onOpenChange }: ChangeTemplateDialogProps) {
  const { t } = useTranslation("batches");
  const templates = useTemplates({ limit: 100 });
  const changeTemplate = useChangeBatchTemplate(batchId);
  const [templateId, setTemplateId] = useState(currentTemplateId ?? "");

  useEffect(() => {
    if (open) setTemplateId(currentTemplateId ?? "");
  }, [open, currentTemplateId]);

  const close = () => onOpenChange(false);
  const isDirty = templateId !== (currentTemplateId ?? "");
  const { requestClose, dialogProps } = useUnsavedChangesGuard({ isDirty, onClose: close, disabled: changeTemplate.isPending });

  return (
    <>
      <Dialog open={open} onOpenChange={(next) => !next && requestClose()}>
        <DialogContent className="sm:max-w-md" onInteractOutside={(event) => event.preventDefault()}>
          <DialogHeader>
            <DialogTitle>{t("changeTemplate.title")}</DialogTitle>
            <DialogDescription>{t("changeTemplate.description")}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-2">
            <Label htmlFor="batch-template">{t("changeTemplate.label")}</Label>
            <Select value={templateId} onValueChange={setTemplateId} disabled={templates.isLoading}>
              <SelectTrigger id="batch-template" className="h-10" aria-label={t("changeTemplate.label")}>
                <SelectValue placeholder={templates.isLoading ? t("changeTemplate.loading") : t("newForm.templatePlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                {(templates.data?.data ?? []).map((template) => (
                  <SelectItem key={template.id} value={template.id}>
                    {template.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={requestClose} disabled={changeTemplate.isPending}>
              {t("changeTemplate.cancel")}
            </Button>
            <Button disabled={!isDirty || !templateId} loading={changeTemplate.isPending} onClick={() => changeTemplate.mutate(templateId, { onSuccess: close })}>
              {t("changeTemplate.confirm")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <UnsavedChangesDialog {...dialogProps} />
    </>
  );
}
