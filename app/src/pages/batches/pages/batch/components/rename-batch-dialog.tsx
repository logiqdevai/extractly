import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { TFunction } from "i18next";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import UnsavedChangesDialog from "@/components/ui/unsaved-changes-dialog";
import { useUnsavedChangesGuard } from "@/hooks/use-unsaved-changes-guard";
import { useUpdateBatch } from "@/features/batches/hooks/use-batches";
import { createBatchSchemaFactory } from "@/features/batches/validation-schemas/batch.schema";

const renameSchemaFactory = (t: TFunction) => z.object({ name: createBatchSchemaFactory(t).shape.name });
type RenameValues = z.infer<ReturnType<typeof renameSchemaFactory>>;

interface RenameBatchDialogProps {
  batchId: string;
  name: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RenameBatchDialog({ batchId, name, open, onOpenChange }: RenameBatchDialogProps) {
  const { t } = useTranslation("batches");
  const updateBatch = useUpdateBatch(batchId);
  const form = useForm<RenameValues>({ resolver: zodResolver(renameSchemaFactory(t)), defaultValues: { name } });

  useEffect(() => {
    if (open) form.reset({ name });
  }, [open, name, form]);

  const close = () => {
    form.reset({ name });
    onOpenChange(false);
  };
  const { requestClose, dialogProps } = useUnsavedChangesGuard({ isDirty: form.formState.isDirty, onClose: close, disabled: updateBatch.isPending });

  return (
    <>
      <Dialog open={open} onOpenChange={(next) => !next && requestClose()}>
        <DialogContent className="sm:max-w-md" onInteractOutside={(event) => event.preventDefault()}>
          <DialogHeader>
            <DialogTitle>{t("rename.title")}</DialogTitle>
            <DialogDescription>{t("rename.description")}</DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form noValidate onSubmit={form.handleSubmit((values) => updateBatch.mutate({ name: values.name.trim() }, { onSuccess: close }))} className="grid gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("rename.label")}</FormLabel>
                    <FormControl>
                      <Input className="h-10" autoFocus {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter className="gap-2">
                <Button type="button" variant="outline" onClick={requestClose} disabled={updateBatch.isPending}>
                  {t("rename.cancel")}
                </Button>
                <Button type="submit" loading={updateBatch.isPending}>
                  {t("rename.save")}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      <UnsavedChangesDialog {...dialogProps} />
    </>
  );
}
