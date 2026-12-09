import axiosInstance from "@/config/api/axios";
import { ApiRoutes } from "@/config/api/routes";
import { ServiceError } from "@/lib/api-error";
import { t } from "@/i18n";
import type { LoggedInUser } from "@/features/user/interfaces/user.interface";
import type { AuthResponse, ForgotPasswordDto, MessageResponse, ResetPasswordDto, SignInUser, SignUpUser } from "../interfaces/auth.interface";
import { formatAuthUser } from "../utils/auth.utils";

export const signIn = async (data: SignInUser): Promise<LoggedInUser> => {
  try {
    const response = await axiosInstance.post<AuthResponse>(ApiRoutes.auth.login, data);
    return formatAuthUser(response.data);
  } catch (error) {
    throw new ServiceError(error, t("auth:errors.signIn"));
  }
};

export const signUp = async (data: SignUpUser): Promise<LoggedInUser> => {
  try {
    const response = await axiosInstance.post<AuthResponse>(ApiRoutes.auth.register, data);
    return formatAuthUser(response.data);
  } catch (error) {
    throw new ServiceError(error, t("auth:errors.signUp"));
  }
};

export const signOut = async (): Promise<void> => {
  try {
    await axiosInstance.post(ApiRoutes.auth.logout);
  } catch (error) {
    throw new ServiceError(error, t("auth:errors.signOut"));
  }
};

export const forgotPassword = async (data: ForgotPasswordDto): Promise<MessageResponse> => {
  try {
    const response = await axiosInstance.post<MessageResponse>(ApiRoutes.auth.forgot_password, data);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("auth:errors.forgot"));
  }
};

export const resetPassword = async (data: ResetPasswordDto): Promise<MessageResponse> => {
  try {
    const response = await axiosInstance.post<MessageResponse>(ApiRoutes.auth.reset_password, data);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, t("auth:errors.reset"));
  }
};
