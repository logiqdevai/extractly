import axiosInstance from "@/config/api/axios";
import { ApiRoutes } from "@/config/api/routes";
import { ServiceError } from "@/lib/api-error";
import type { Paginated } from "@/interfaces/pagination/pagination.interface";
import type {
  ApproveDocumentsDto,
  DocumentDetail,
  DocumentRecord,
  DocumentRow,
  DocumentsQuery,
  FieldChange,
  RecordsQuery,
  UploadLimits,
  UploadResult,
} from "../interfaces/documents.interfaces";
import { t } from "@/i18n";

export const getUploadLimits = async (): Promise<UploadLimits> => {
  try {
    const response = await axiosInstance.get<UploadLimits>(ApiRoutes.documents.upload_limits);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotLoadUploadLimits"));
  }
};

/** Sends one group of files. Files go straight to the server's memory for reading and are never stored. */
export const uploadDocuments = async (batchId: string, files: File[], onProgress?: (loaded: number) => void): Promise<UploadResult> => {
  try {
    const body = new FormData();
    files.forEach((file) => body.append("files", file, file.name));
    const response = await axiosInstance.post<UploadResult>(ApiRoutes.batches.documents(batchId), body, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (event) => onProgress?.(event.loaded),
    });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.theUploadFailedPleaseTryAgain"));
  }
};

export const getDocuments = async (batchId: string, query: DocumentsQuery): Promise<Paginated<DocumentRow>> => {
  try {
    const response = await axiosInstance.get<Paginated<DocumentRow>>(ApiRoutes.batches.documents(batchId), { params: query });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotLoadDocuments"));
  }
};

export const getDocument = async (id: string): Promise<DocumentDetail> => {
  try {
    const response = await axiosInstance.get<DocumentDetail>(ApiRoutes.documents.detail(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotLoadTheDocument"));
  }
};

export const getDocumentHistory = async (id: string): Promise<Paginated<FieldChange>> => {
  try {
    const response = await axiosInstance.get<Paginated<FieldChange>>(ApiRoutes.documents.history(id), { params: { limit: 100 } });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotLoadTheChangeHistory"));
  }
};

export const getDocumentRecords = async (id: string, query: RecordsQuery): Promise<Paginated<DocumentRecord>> => {
  try {
    const response = await axiosInstance.get<Paginated<DocumentRecord>>(ApiRoutes.documents.records(id), { params: query });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotLoadTheRowsOfThisDocument"));
  }
};

export const updateField = async (id: string, recordId: string, columnKey: string, value: string | null): Promise<DocumentRecord> => {
  try {
    const response = await axiosInstance.patch<DocumentRecord>(ApiRoutes.documents.field(id, recordId, columnKey), { value });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotSaveTheValue"));
  }
};

export const deleteRecord = async (id: string, recordId: string): Promise<void> => {
  try {
    await axiosInstance.delete(ApiRoutes.documents.record(id, recordId));
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotRemoveTheRow"));
  }
};

export const approveDocument = async (id: string): Promise<DocumentDetail> => {
  try {
    const response = await axiosInstance.post<DocumentDetail>(ApiRoutes.documents.approve(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotApproveTheDocument"));
  }
};

export const unapproveDocument = async (id: string): Promise<DocumentDetail> => {
  try {
    const response = await axiosInstance.post<DocumentDetail>(ApiRoutes.documents.unapprove(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotUndoTheApproval"));
  }
};

export const approveDocuments = async (batchId: string, data: ApproveDocumentsDto): Promise<{ approved: number }> => {
  try {
    const response = await axiosInstance.post<{ approved: number }>(ApiRoutes.batches.approve(batchId), data);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotApproveTheDocuments"));
  }
};

export const retryDocument = async (id: string): Promise<DocumentDetail> => {
  try {
    const response = await axiosInstance.post<DocumentDetail>(ApiRoutes.documents.retry(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotRetryTheDocument"));
  }
};

export const reextractDocument = async (id: string): Promise<DocumentDetail> => {
  try {
    const response = await axiosInstance.post<DocumentDetail>(ApiRoutes.documents.reextract(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotRunTheExtractionAgain"));
  }
};

/** Re-uploads the original file (same content) so its pages can be read again. */
export const reuploadDocument = async (id: string, file: File): Promise<DocumentDetail> => {
  try {
    const body = new FormData();
    body.append("file", file, file.name);
    const response = await axiosInstance.post<DocumentDetail>(ApiRoutes.documents.file(id), body, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotUploadTheFile"));
  }
};

export const deleteDocument = async (id: string): Promise<void> => {
  try {
    await axiosInstance.delete(ApiRoutes.documents.detail(id));
  } catch (error) {
    throw new ServiceError(error, t("batches:services.couldNotRemoveTheDocument"));
  }
};
