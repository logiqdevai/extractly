import axiosInstance from "@/config/api/axios";
import { ApiRoutes } from "@/config/api/routes";
import { ServiceError } from "@/lib/api-error";
import type { DashboardStats } from "../interfaces/dashboard.interfaces";

export const getDashboard = async (): Promise<DashboardStats> => {
  try {
    const response = await axiosInstance.get<DashboardStats>(ApiRoutes.dashboard);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not load the dashboard.");
  }
};
