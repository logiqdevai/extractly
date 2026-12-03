import axiosInstance from "@/config/api/axios";
import { ApiRoutes } from "@/config/api/routes";
import { environments } from "@/config/environments";
import { ServiceError } from "@/lib/api-error";
import type { PageQuery, Paginated } from "@/interfaces/pagination/pagination.interface";
import type { Batch, BatchDetail, CreateBatchDto, EventStreamToken, UpdateBatchDto, ValidationSummary } from "../interfaces/batches.interfaces";

export const getBatches = async (query: PageQuery = {}): Promise<Paginated<Batch>> => {
  try {
    const response = await axiosInstance.get<Paginated<Batch>>(ApiRoutes.batches.root, { params: query });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not load batches.");
  }
};

export const getBatch = async (id: string): Promise<BatchDetail> => {
  try {
    const response = await axiosInstance.get<BatchDetail>(ApiRoutes.batches.detail(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not load the batch.");
  }
};

export const createBatch = async (data: CreateBatchDto): Promise<BatchDetail> => {
  try {
    const response = await axiosInstance.post<BatchDetail>(ApiRoutes.batches.root, data);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not create the batch.");
  }
};

export const updateBatch = async (id: string, data: UpdateBatchDto): Promise<BatchDetail> => {
  try {
    const response = await axiosInstance.patch<BatchDetail>(ApiRoutes.batches.detail(id), data);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not rename the batch.");
  }
};

export const changeBatchTemplate = async (id: string, templateId: string): Promise<BatchDetail> => {
  try {
    const response = await axiosInstance.post<BatchDetail>(ApiRoutes.batches.template(id), { template_id: templateId });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not switch the template.");
  }
};

export const deleteBatch = async (id: string): Promise<void> => {
  try {
    await axiosInstance.delete(ApiRoutes.batches.detail(id));
  } catch (error) {
    throw new ServiceError(error, "Could not delete the batch.");
  }
};

export const getValidationSummary = async (id: string): Promise<ValidationSummary> => {
  try {
    const response = await axiosInstance.get<ValidationSummary>(ApiRoutes.batches.validation(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not check the batch.");
  }
};

export const getEventStreamToken = async (id: string): Promise<EventStreamToken> => {
  try {
    const response = await axiosInstance.post<EventStreamToken>(ApiRoutes.batches.events_token(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not connect to live updates.");
  }
};

/** Full URL for the batch's Server-Sent Events stream (EventSource cannot send headers, so the token goes in the query). */
export const eventStreamUrl = (id: string, token: string): string =>
  `${environments.API_URL}${ApiRoutes.batches.events(id)}?token=${encodeURIComponent(token)}`;
