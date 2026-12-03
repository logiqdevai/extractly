import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/auth";
import { isTokenExpired } from "@/lib/token";
import { Routes } from "@/routes/routes";

interface ProtectedRouteProps {
  children: ReactNode;
  /** true: only for signed-in users; false: only for signed-out users (auth pages). */
  loggedIn: boolean;
}

export default function ProtectedRoute({ children, loggedIn }: ProtectedRouteProps) {
  const { isLoggedIn, access_token, expires_in } = useAuthStore();
  const location = useLocation();
  const signedIn = !!isLoggedIn && !!access_token && !(expires_in && isTokenExpired(expires_in));

  if (loggedIn && !signedIn) {
    return <Navigate to={Routes.auth.sign_in} replace state={{ from: location.pathname }} />;
  }
  if (!loggedIn && signedIn) {
    // Just signed in on an auth page: new accounts start with a template; others return to where they were going.
    const from = (location.state as { from?: string } | null)?.from;
    const target = location.pathname === Routes.auth.sign_up ? Routes.templates.new : from && from.startsWith("/") && !from.startsWith(Routes.auth.root) ? from : Routes.dashboard;
    return <Navigate to={target} replace />;
  }
  return <>{children}</>;
}
