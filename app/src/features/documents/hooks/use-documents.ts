import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import { t } from "@/i18n";
import { BATCHES_KEY, DASHBOARD_KEY, DOCUMENTS_KEY } from "@/features/batches/hooks/use-batches";
import { useLocalFilesStore } from "@/stores/local-files";
import {
  approveDocument,
  approveDocuments,
  deleteDocument,
  deleteRecord,
  getDocument,
  getDocumentRecords,
  getDocumentHistory,
  getDocuments,
  getUploadLimits,
  reextractDocument,
  retryDocument,
  reuploadDocument,
  unapproveDocument,
  updateField,
  uploadDocuments,
} from "../services/documents.services";
import { UploadOutcomes, type ApproveDocumentsDto, type DocumentsQuery, type RecordsQuery } from "../interfaces/documents.interfaces";

export function useUploadLimits() {
  return useQuery({ queryKey: [DOCUMENTS_KEY, "upload-limits"], queryFn: getUploadLimits, staleTime: 10 * 60_000 });
}

export function useDocuments(batchId: string | undefined, query: DocumentsQuery) {
  return useQuery({
    queryKey: [DOCUMENTS_KEY, "list", batchId, query],
    queryFn: () => getDocuments(batchId as string, query),
    enabled: !!batchId,
    placeholderData: keepPreviousData,
  });
}

export function useDocument(id: string | null | undefined) {
  return useQuery({
    queryKey: [DOCUMENTS_KEY, "detail", id],
    queryFn: () => getDocument(id as string),
    enabled: !!id,
  });
}

export function useDocumentRecords(id: string | null | undefined, query: RecordsQuery) {
  return useQuery({
    queryKey: [DOCUMENTS_KEY, "records", id, query],
    queryFn: () => getDocumentRecords(id as string, query),
    enabled: !!id,
    placeholderData: keepPreviousData,
  });
}

export function useDocumentHistory(id: string | null | undefined) {
  return useQuery({
    queryKey: [DOCUMENTS_KEY, "history", id],
    queryFn: () => getDocumentHistory(id as string),
    enabled: !!id,
  });
}

function useInvalidateBatch() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: [DOCUMENTS_KEY] });
    queryClient.invalidateQueries({ queryKey: [BATCHES_KEY] });
    queryClient.invalidateQueries({ queryKey: [DASHBOARD_KEY] });
  };
}

interface UploadVariables {
  files: File[];
  onProgress?: (loaded: number) => void;
}

/**
 * Uploads one group of files. Toasts are left to the caller, which uploads many groups and reports once;
 * this hook keeps the uploaded files in browser memory for the preview.
 */
export function useUploadDocuments(batchId: string) {
  const invalidate = useInvalidateBatch();
  const addLocalFile = useLocalFilesStore((state) => state.add);
  return useMutation({
    mutationFn: ({ files, onProgress }: UploadVariables) => uploadDocuments(batchId, files, onProgress),
    onSuccess: (result, { files }) => {
      result.results.forEach((item, index) => {
        if (item.outcome !== UploadOutcomes.REJECTED && item.document_id && files[index]) addLocalFile(item.document_id, files[index]);
      });
      invalidate();
    },
    onError: () => invalidate(),
  });
}

export function useUpdateField(documentId: string, recordId: string) {
  const invalidate = useInvalidateBatch();
  return useMutation({
    mutationFn: ({ columnKey, value }: { columnKey: string; value: string | null }) => updateField(documentId, recordId, columnKey, value),
    onSuccess: () => {
      invalidate();
      toast({ title: t("batches:toast.saved"), duration: 1500 });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.saveFailed"), description: error.message, variant: "error" }),
  });
}

export function useApproveDocument() {
  const invalidate = useInvalidateBatch();
  return useMutation({
    mutationFn: (id: string) => approveDocument(id),
    onSuccess: (document) => {
      invalidate();
      toast({ title: t("batches:toast.approved"), description: document.file_name, duration: 2000 });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.approveFailed"), description: error.message, variant: "error" }),
  });
}

export function useUnapproveDocument() {
  const invalidate = useInvalidateBatch();
  return useMutation({
    mutationFn: (id: string) => unapproveDocument(id),
    onSuccess: (document) => {
      invalidate();
      toast({ title: t("batches:toast.unapproved"), description: document.file_name, duration: 2000 });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.unapproveFailed"), description: error.message, variant: "error" }),
  });
}

export function useApproveDocuments(batchId: string) {
  const invalidate = useInvalidateBatch();
  return useMutation({
    mutationFn: (data: ApproveDocumentsDto) => approveDocuments(batchId, data),
    onSuccess: ({ approved }) => {
      invalidate();
      toast({
        title: approved ? t("batches:toast.approvedMany", { count: approved }) : t("batches:toast.nothingToApprove"),
        description: approved ? undefined : t("batches:toast.nothingToApproveDescription"),
        variant: approved ? "success" : "warning",
      });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.approveFailed"), description: error.message, variant: "error" }),
  });
}

export function useRetryDocument() {
  const invalidate = useInvalidateBatch();
  return useMutation({
    mutationFn: (id: string) => retryDocument(id),
    onSuccess: (document) => {
      invalidate();
      toast({ title: t("batches:toast.retrying"), description: document.file_name, duration: 2000 });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.retryFailed"), description: error.message, variant: "error" }),
  });
}

export function useReextractDocument() {
  const invalidate = useInvalidateBatch();
  return useMutation({
    mutationFn: (id: string) => reextractDocument(id),
    onSuccess: (document) => {
      invalidate();
      toast({ title: t("batches:toast.reextracting"), description: t("batches:toast.reextractingDescription", { name: document.file_name }) });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.reextractFailed"), description: error.message, variant: "error" }),
  });
}

export function useReuploadDocument() {
  const invalidate = useInvalidateBatch();
  const addLocalFile = useLocalFilesStore((state) => state.add);
  return useMutation({
    mutationFn: ({ id, file }: { id: string; file: File }) => reuploadDocument(id, file),
    onSuccess: (document, { file }) => {
      addLocalFile(document.id, file);
      invalidate();
      toast({ title: t("batches:toast.fileReceived"), description: t("batches:toast.fileReceivedDescription", { name: document.file_name }) });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.reuploadFailed"), description: error.message, variant: "error" }),
  });
}

export function useDeleteRecord(documentId: string) {
  const invalidate = useInvalidateBatch();
  return useMutation({
    mutationFn: (recordId: string) => deleteRecord(documentId, recordId),
    onSuccess: () => {
      invalidate();
      toast({ title: t("batches:toast.rowRemoved"), duration: 2000 });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.rowRemoveFailed"), description: error.message, variant: "error" }),
  });
}

export function useDeleteDocument() {
  const invalidate = useInvalidateBatch();
  const removeLocalFile = useLocalFilesStore((state) => state.remove);
  return useMutation({
    mutationFn: (id: string) => deleteDocument(id),
    onSuccess: (_, id) => {
      removeLocalFile(id);
      invalidate();
      toast({ title: t("batches:toast.documentRemoved") });
    },
    onError: (error: Error) => toast({ title: t("batches:toast.documentRemoveFailed"), description: error.message, variant: "error" }),
  });
}
