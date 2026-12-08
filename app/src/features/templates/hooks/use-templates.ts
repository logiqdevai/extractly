import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import type { PageQuery } from "@/interfaces/pagination/pagination.interface";
import { createTemplate, deleteTemplate, duplicateTemplate, getTemplate, getTemplates, importTemplate, updateTemplate } from "../services/templates.services";
import type { CreateTemplateDto, UpdateTemplateDto } from "../interfaces/templates.interfaces";

export const TEMPLATES_KEY = "templates";

export function useTemplates(query: PageQuery = {}) {
  return useQuery({
    queryKey: [TEMPLATES_KEY, query],
    queryFn: () => getTemplates(query),
    placeholderData: keepPreviousData,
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
      toast({ title: "Template saved", description: `"${template.name}" is ready to use.` });
    },
    onError: (error: Error) => toast({ title: "Could not save the template", description: error.message, variant: "error" }),
  });
}

export function useUpdateTemplate(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateTemplateDto) => updateTemplate(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TEMPLATES_KEY] });
      toast({ title: "Template saved", description: "New batches will use these columns." });
    },
    onError: (error: Error) => toast({ title: "Could not save the template", description: error.message, variant: "error" }),
  });
}

export function useDeleteTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTemplate(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TEMPLATES_KEY] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast({ title: "Template deleted", description: "Existing batches keep their columns." });
    },
    onError: (error: Error) => toast({ title: "Could not delete the template", description: error.message, variant: "error" }),
  });
}

export function useDuplicateTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => duplicateTemplate(id),
    onSuccess: (template) => {
      queryClient.invalidateQueries({ queryKey: [TEMPLATES_KEY] });
      toast({ title: "Template duplicated", description: `"${template.name}" was created.` });
    },
    onError: (error: Error) => toast({ title: "Could not duplicate the template", description: error.message, variant: "error" }),
  });
}

export function useImportTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file: File) => importTemplate(file),
    onSuccess: (draft) => {
      queryClient.invalidateQueries({ queryKey: [TEMPLATES_KEY] });
      toast({ title: "Columns found", description: `${draft.columns.length} columns read. Check them before saving.` });
    },
    onError: (error: Error) => toast({ title: "Could not import the file", description: error.message, variant: "error" }),
  });
}
