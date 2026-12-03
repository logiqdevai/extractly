import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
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
      toast({ title: "Batch created", description: `Now add documents to "${batch.name}".` });
    },
    onError: (error: Error) => toast({ title: "Could not create the batch", description: error.message, variant: "error" }),
  });
}

export function useUpdateBatch(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateBatchDto) => updateBatch(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BATCHES_KEY] });
      toast({ title: "Batch renamed" });
    },
    onError: (error: Error) => toast({ title: "Could not rename the batch", description: error.message, variant: "error" }),
  });
}

export function useChangeBatchTemplate(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (templateId: string) => changeBatchTemplate(id, templateId),
    onSuccess: (batch) => {
      queryClient.invalidateQueries({ queryKey: [BATCHES_KEY] });
      queryClient.invalidateQueries({ queryKey: [DOCUMENTS_KEY] });
      toast({ title: "Template switched", description: `Documents are being read again with "${batch.template_name}".` });
    },
    onError: (error: Error) => toast({ title: "Could not switch the template", description: error.message, variant: "error" }),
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
      toast({ title: "Batch deleted" });
    },
    onError: (error: Error) => toast({ title: "Could not delete the batch", description: error.message, variant: "error" }),
  });
}
