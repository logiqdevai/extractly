import axiosInstance from "@/config/api/axios";
import { ApiRoutes } from "@/config/api/routes";
import { ServiceError } from "@/lib/api-error";
import type { LoggedInUser } from "@/features/user/interfaces/user.interface";
import type { AuthResponse, ForgotPasswordDto, MessageResponse, ResetPasswordDto, SignInUser, SignUpUser } from "../interfaces/auth.interface";
import { formatAuthUser } from "../utils/auth.utils";

export const signIn = async (data: SignInUser): Promise<LoggedInUser> => {
  try {
    const response = await axiosInstance.post<AuthResponse>(ApiRoutes.auth.login, data);
    return formatAuthUser(response.data);
  } catch (error) {
    throw new ServiceError(error, "Could not sign in. Please try again.");
  }
};

export const signUp = async (data: SignUpUser): Promise<LoggedInUser> => {
  try {
    const response = await axiosInstance.post<AuthResponse>(ApiRoutes.auth.register, data);
    return formatAuthUser(response.data);
  } catch (error) {
    throw new ServiceError(error, "Could not create your account. Please try again.");
  }
};

export const signOut = async (): Promise<void> => {
  try {
    await axiosInstance.post(ApiRoutes.auth.logout);
  } catch (error) {
    throw new ServiceError(error, "Could not sign out.");
  }
};

export const forgotPassword = async (data: ForgotPasswordDto): Promise<MessageResponse> => {
  try {
    const response = await axiosInstance.post<MessageResponse>(ApiRoutes.auth.forgot_password, data);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not send the reset email. Please try again.");
  }
};

export const resetPassword = async (data: ResetPasswordDto): Promise<MessageResponse> => {
  try {
    const response = await axiosInstance.post<MessageResponse>(ApiRoutes.auth.reset_password, data);
    return response.data;
  } catch (error) {
    throw new ServiceError(error, "Could not reset your password. Please try again.");
  }
};
