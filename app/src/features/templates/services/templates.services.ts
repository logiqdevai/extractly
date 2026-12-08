import axiosInstance from "@/config/api/axios";
import { ApiRoutes } from "@/config/api/routes";
import { ServiceError } from "@/lib/api-error";
import type { PageQuery, Paginated } from "@/interfaces/pagination/pagination.interface";
import type { ColumnSuggestion, CreateTemplateDto, Template, TemplateDraft, UpdateTemplateDto } from "../interfaces/templates.interfaces";

export const getTemplates = async (query: PageQuery = {}): Promise<Paginated<Template>> => {
  try {
    const response = await axiosInstance.get<Paginated<Template>>(ApiRoutes.templates.root, { params: query });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not load templates.");
  }
};

export const getTemplate = async (id: string): Promise<Template> => {
  try {
    const response = await axiosInstance.get<Template>(ApiRoutes.templates.detail(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not load the template.");
  }
};

export const createTemplate = async (data: CreateTemplateDto): Promise<Template> => {
  try {
    const response = await axiosInstance.post<Template>(ApiRoutes.templates.root, data);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not save the template.");
  }
};

export const updateTemplate = async (id: string, data: UpdateTemplateDto): Promise<Template> => {
  try {
    const response = await axiosInstance.patch<Template>(ApiRoutes.templates.detail(id), data);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not save the template.");
  }
};

export const deleteTemplate = async (id: string): Promise<void> => {
  try {
    await axiosInstance.delete(ApiRoutes.templates.detail(id));
  } catch (error) {
    throw new ServiceError(error, "Could not delete the template.");
  }
};

export const duplicateTemplate = async (id: string): Promise<Template> => {
  try {
    const response = await axiosInstance.post<Template>(ApiRoutes.templates.duplicate(id));
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not duplicate the template.");
  }
};

export const importTemplate = async (file: File): Promise<TemplateDraft> => {
  try {
    const body = new FormData();
    body.append("file", file);
    const response = await axiosInstance.post<TemplateDraft>(ApiRoutes.templates.import, body, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not read that Excel file.");
  }
};

export const getColumnSuggestion = async (name: string): Promise<ColumnSuggestion> => {
  try {
    const response = await axiosInstance.get<ColumnSuggestion>(ApiRoutes.templates.column_suggestion, { params: { name } });
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not suggest a column type.");
  }
};
