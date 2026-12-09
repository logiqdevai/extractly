import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/stores/auth";
import { Routes } from "@/routes/routes";
import { t } from "@/i18n";
import { toast } from "@/hooks/use-toast";
import { clearLocalFiles } from "@/stores/local-files";
import { forgotPassword, resetPassword, signIn, signOut, signUp } from "../services/auth";
import type { ForgotPasswordDto, ResetPasswordDto, SignInUser, SignUpUser } from "../interfaces/auth.interface";

export function useSignin() {
  const login = useAuthStore((state) => state.login);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SignInUser) => signIn(data),
    onSuccess: (user) => {
      queryClient.clear();
      login(user);
      // The guest-only route guard sends the user on (back to the page they wanted, or the dashboard).
      toast({ title: t("auth:toast.welcome"), duration: 2000 });
    },
    onError: (error: Error) => {
      toast({ title: t("auth:toast.signInFailed"), description: error.message, variant: "error" });
    },
  });
}

export function useSignup() {
  const login = useAuthStore((state) => state.login);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SignUpUser) => signUp(data),
    onSuccess: (user) => {
      queryClient.clear();
      login(user);
      // The guest-only route guard sends new accounts to the template editor.
      toast({ title: t("auth:toast.accountReady"), description: t("auth:toast.accountReadyHint"), duration: 3000 });
    },
    onError: (error: Error) => {
      toast({ title: t("auth:toast.signUpFailed"), description: error.message, variant: "error" });
    },
  });
}

export function useSignout() {
  const logout = useAuthStore((state) => state.logout);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => signOut(),
    onSettled: () => {
      clearLocalFiles();
      queryClient.clear();
      logout();
    },
    onSuccess: () => toast({ title: t("auth:toast.signedOut"), duration: 2000 }),
    onError: () => toast({ title: t("auth:toast.signedOutLocal"), description: t("auth:toast.serverUnreachable"), variant: "warning" }),
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: ForgotPasswordDto) => forgotPassword(data),
    onSuccess: (data) => toast({ title: t("auth:toast.checkEmail"), description: data.message }),
    onError: (error: Error) => toast({ title: t("auth:toast.emailFailed"), description: error.message, variant: "error" }),
  });
}

export function useResetPassword() {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (data: ResetPasswordDto) => resetPassword(data),
    onSuccess: (data) => {
      toast({ title: t("auth:toast.passwordChanged"), description: data.message });
      navigate(Routes.auth.sign_in);
    },
    onError: (error: Error) => toast({ title: t("auth:toast.resetFailed"), description: error.message, variant: "error" }),
  });
}
