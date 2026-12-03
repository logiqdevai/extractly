import type { PublicUser } from "@/features/user/interfaces/user.interface";

export interface SignInUser {
  email: string;
  password: string;
}

export type SignUpUser = SignInUser;

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  token: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  expires_in: number;
  user: PublicUser;
}

export interface MessageResponse {
  message: string;
}
