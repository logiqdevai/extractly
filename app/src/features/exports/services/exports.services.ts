import axiosInstance from "@/config/api/axios";
import { ApiRoutes } from "@/config/api/routes";
import { ServiceError } from "@/lib/api-error";
import { t } from "@/i18n";
import type { PageQuery, Paginated } from "@/interfaces/pagination/pagination.interface";
import type { ExportRecord } from "../interfaces/exports.interfaces";

export const createExport = async (batchId: string): Promise<ExportRecord> => {
  try {
    const response = await axiosInstance.post<ExportRecord>(ApiRoutes.batches.exports(batchId));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("exports:errors.create"));
  }
};

export const getBatchExports = async (batchId: string, query: PageQuery = {}): Promise<Paginated<ExportRecord>> => {
  try {
    const response = await axiosInstance.get<Paginated<ExportRecord>>(ApiRoutes.batches.exports(batchId), { params: query });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("exports:errors.loadHistory"));
  }
};

export const getExports = async (query: PageQuery = {}): Promise<Paginated<ExportRecord>> => {
  try {
    const response = await axiosInstance.get<Paginated<ExportRecord>>(ApiRoutes.exports.root, { params: query });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("exports:errors.load"));
  }
};

/** Downloads the Excel file, generated again by the server from the export's saved snapshot. */
export const downloadExport = async (exportRecord: ExportRecord): Promise<void> => {
  try {
    const response = await axiosInstance.get<Blob>(ApiRoutes.exports.download(exportRecord.id), { responseType: "blob" });
    const url = URL.createObjectURL(response.data);
    const link = document.createElement("a");
    link.href = url;
    link.download = exportRecord.file_name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
  } catch (error) {
    throw new ServiceError(error, t("exports:errors.download"));
  }
};
