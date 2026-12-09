import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import { t } from "@/i18n";
import type { PageQuery } from "@/interfaces/pagination/pagination.interface";
import { changeBatchTemplate, createBatch, deleteBatch, getBatch, getBatches, getValidationSummary, updateBatch } from "../services/batches.services";
import type { CreateBatchDto, UpdateBatchDto } from "../interfaces/batches.interfaces";

export const BATCHES_KEY = "batches";
export const DOCUMENTS_KEY = "documents";
export const DASHBOARD_KEY = "dashboard";

export function useBatches(query: PageQuery = {}) {
  return useQuery({
    queryKey: [BATCHES_KEY, "list", query],
    queryFn: () => getBatches(query),
    placeholderData: keepPreviousData,
  });
}

export function useBatch(id: string | undefined) {
  return useQuery({
    queryKey: [BATCHES_KEY, "detail", id],
    queryFn: () => getBatch(id as string),
    enabled: !!id,
  });
}

export function useValidationSummary(id: string | undefined) {
  return useQuery({
    queryKey: [BATCHES_KEY, "validation", id],
    queryFn: () => getValidationSummary(id as string),
    enabled: !!id,
  });
}

export function useCreateBatch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateBatchDto) => createBatch(data),
    onSuccess: (batch) => {
      queryClient.invalidateQueries({ queryKey: [BATCHES_KEY] });
      queryClient.invalidateQueries({ queryKey: [DASHBOARD_KEY] });
      toast({ title: t("batches:toast.batchCreated"), description: t("batches:toast.batchCreatedDescription", { name: batch.name }) });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.createFailed"), description: error.message, variant: "error" }),
  });
}

export function useUpdateBatch(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateBatchDto) => updateBatch(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BATCHES_KEY] });
      toast({ title: t("batches:toast.renamed") });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.renameFailed"), description: error.message, variant: "error" }),
  });
}

export function useChangeBatchTemplate(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (templateId: string) => changeBatchTemplate(id, templateId),
    onSuccess: (batch) => {
      queryClient.invalidateQueries({ queryKey: [BATCHES_KEY] });
      queryClient.invalidateQueries({ queryKey: [DOCUMENTS_KEY] });
      toast({ title: t("batches:toast.templateSwitched"), description: t("batches:toast.templateSwitchedDescription", { name: batch.template_name }) });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.templateSwitchFailed"), description: error.message, variant: "error" }),
  });
}

export function useDeleteBatch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteBatch(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BATCHES_KEY] });
      queryClient.invalidateQueries({ queryKey: [DASHBOARD_KEY] });
      queryClient.invalidateQueries({ queryKey: ["exports"] });
      toast({ title: t("batches:toast.deleted") });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.deleteFailed"), description: error.message, variant: "error" }),
  });
}
