import { z } from "zod";

const email = z.string().trim().min(1, { message: "Enter your email" }).email({ message: "Enter a valid email address" });
const newPassword = z
  .string()
  .min(8, { message: "Use at least 8 characters" })
  .max(128, { message: "Use at most 128 characters" });

export const SignInSchema = z.object({
  email,
  password: z.string().min(1, { message: "Enter your password" }),
});

export const SignUpSchema = z
  .object({
    email,
    password: newPassword,
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "The passwords don't match",
    path: ["confirm_password"],
  });

export const ForgotPasswordSchema = z.object({ email });

export const ResetPasswordSchema = z
  .object({
    password: newPassword,
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "The passwords don't match",
    path: ["confirm_password"],
  });

export type SignInFormValues = z.infer<typeof SignInSchema>;
export type SignUpFormValues = z.infer<typeof SignUpSchema>;
export type ForgotPasswordFormValues = z.infer<typeof ForgotPasswordSchema>;
export type ResetPasswordFormValues = z.infer<typeof ResetPasswordSchema>;
