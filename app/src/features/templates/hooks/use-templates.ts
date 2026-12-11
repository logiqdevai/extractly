import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import { t } from "@/i18n";
import type { PageQuery } from "@/interfaces/pagination/pagination.interface";
import { createTemplate, deleteTemplate, duplicateTemplate, getTemplate, getTemplates, importTemplate, updateTemplate } from "../services/templates.services";
import type { CreateTemplateDto, UpdateTemplateDto } from "../interfaces/templates.interfaces";

export const TEMPLATES_KEY = "templates";

export function useTemplates(query: PageQuery = {}, options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: [TEMPLATES_KEY, query],
    queryFn: () => getTemplates(query),
    placeholderData: keepPreviousData,
    enabled: options.enabled ?? true,
  });
}

export function useTemplate(id: string | undefined) {
  return useQuery({
    queryKey: [TEMPLATES_KEY, "detail", id],
    queryFn: () => getTemplate(id as string),
    enabled: !!id,
  });
}

export function useCreateTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTemplateDto) => createTemplate(data),
    onSuccess: (template) => {
      queryClient.invalidateQueries({ queryKey: [TEMPLATES_KEY] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast({ title: t("templates:toasts.saved"), description: t("templates:toasts.savedNamed", { name: template.name }) });
    },
    onError: (error: Error) => toast({ title: t("templates:toasts.saveFailed"), description: error.message, variant: "error" }),
  });
}

export function useUpdateTemplate(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateTemplateDto) => updateTemplate(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TEMPLATES_KEY] });
      toast({ title: t("templates:toasts.saved"), description: t("templates:toasts.savedUpdate") });
    },
    onError: (error: Error) => toast({ title: t("templates:toasts.saveFailed"), description: error.message, variant: "error" }),
  });
}

export function useDeleteTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTemplate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TEMPLATES_KEY] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast({ title: t("templates:toasts.deleted"), description: t("templates:toasts.deletedDescription") });
    },
    onError: (error: Error) => toast({ title: t("templates:toasts.deleteFailed"), description: error.message, variant: "error" }),
  });
}

export function useDuplicateTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => duplicateTemplate(id),
    onSuccess: (template) => {
      queryClient.invalidateQueries({ queryKey: [TEMPLATES_KEY] });
      toast({ title: t("templates:toasts.duplicated"), description: t("templates:toasts.duplicatedDescription", { name: template.name }) });
    },
    onError: (error: Error) => toast({ title: t("templates:toasts.duplicateFailed"), description: error.message, variant: "error" }),
  });
}

export function useImportTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => importTemplate(file),
    onSuccess: (draft) => {
      queryClient.invalidateQueries({ queryKey: [TEMPLATES_KEY] });
      toast({ title: t("templates:toasts.columnsFound"), description: t("templates:toasts.columnsFoundDescription", { count: draft.columns.length }) });
    },
    onError: (error: Error) => toast({ title: t("templates:toasts.importFailed"), description: error.message, variant: "error" }),
  });
}
