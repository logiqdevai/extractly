import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import { t } from "@/i18n";
import { BATCHES_KEY, DASHBOARD_KEY } from "@/features/batches/hooks/use-batches";
import type { PageQuery } from "@/interfaces/pagination/pagination.interface";
import { createExport, downloadExport, getBatchExports, getExports } from "../services/exports.services";
import type { ExportRecord } from "../interfaces/exports.interfaces";

export const EXPORTS_KEY = "exports";

export function useExports(query: PageQuery = {}) {
  return useQuery({ queryKey: [EXPORTS_KEY, "all", query], queryFn: () => getExports(query), placeholderData: keepPreviousData });
}

export function useBatchExports(batchId: string | undefined, query: PageQuery = {}) {
  return useQuery({
    queryKey: [EXPORTS_KEY, "batch", batchId, query],
    queryFn: () => getBatchExports(batchId as string, query),
    enabled: !!batchId,
    placeholderData: keepPreviousData,
  });
}

export function useDownloadExport() {
  return useMutation({
    mutationFn: (record: ExportRecord) => downloadExport(record),
    onSuccess: (_, record) => toast({ title: t("exports:toasts.downloadStarted"), description: record.file_name, duration: 2000 }),
    onError: (error: Error) => toast({ title: t("exports:toasts.downloadFailed"), description: error.message, variant: "error" }),
  });
}

/** Saves a snapshot of the approved values and downloads the Excel file made from it. */
export function useCreateExport(batchId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const record = await createExport(batchId);
      await downloadExport(record);
      return record;
    },
    onSuccess: (record) => {
      queryClient.invalidateQueries({ queryKey: [EXPORTS_KEY] });
      queryClient.invalidateQueries({ queryKey: [BATCHES_KEY] });
      queryClient.invalidateQueries({ queryKey: [DASHBOARD_KEY] });
      toast({ title: t("exports:toasts.ready"), description: t("exports:toasts.readyDescription", { count: record.record_count, fileName: record.file_name }) });
    },
    onError: (error: Error) => {
      queryClient.invalidateQueries({ queryKey: [EXPORTS_KEY] });
      toast({ title: t("exports:toasts.exportFailed"), description: error.message, variant: "error" });
    },
  });
}
