import { z } from "zod";
import { t } from "@/i18n";

const email = z.string().trim().min(1, { error: () => t("auth:validation.emailRequired") }).email({ error: () => t("auth:validation.emailInvalid") });
const newPassword = z
  .string()
  .min(8, { error: () => t("auth:validation.passwordMin") })
  .max(128, { error: () => t("auth:validation.passwordMax") });

export const SignInSchema = z.object({
  email,
  password: z.string().min(1, { error: () => t("auth:validation.passwordRequired") }),
});

export const SignUpSchema = z
  .object({
    email,
    password: newPassword,
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    error: () => t("auth:validation.passwordMismatch"),
    path: ["confirm_password"],
  });

export const ForgotPasswordSchema = z.object({ email });

export const ResetPasswordSchema = z
  .object({
    password: newPassword,
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    error: () => t("auth:validation.passwordMismatch"),
    path: ["confirm_password"],
  });

export type SignInFormValues = z.infer<typeof SignInSchema>;
export type SignUpFormValues = z.infer<typeof SignUpSchema>;
export type ForgotPasswordFormValues = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof ResetPasswordSchema>;
