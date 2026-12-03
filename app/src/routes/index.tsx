import { lazy, Suspense, type ReactNode } from "react";
import { Navigate, Route, Routes as RouterRoutes } from "react-router-dom";
import { Routes } from "@/routes/routes";
import ProtectedRoute from "@/routes/protected-route";
import { Skeleton } from "@/components/ui/skeleton";
import AuthLayout from "@/pages/auth/layout";
import SignInPage from "@/pages/auth/pages/sign-in";
import SignUpPage from "@/pages/auth/pages/sign-up";
import ForgotPasswordPage from "@/pages/auth/pages/forgot-password";
import ResetPasswordPage from "@/pages/auth/pages/reset-password";
import AppLayout from "@/components/layout/app-layout";
import BatchLayout, { BatchIndexRedirect } from "@/pages/batches/pages/batch";

// Signed-in pages load on demand so the sign-in screen opens fast.
const DashboardPage = lazy(() => import("@/pages/dashboard"));
const TemplatesPage = lazy(() => import("@/pages/templates"));
const TemplateEditorPage = lazy(() => import("@/pages/templates/pages/template-editor"));
const ImportTemplatePage = lazy(() => import("@/pages/templates/pages/import-template"));
const BatchesPage = lazy(() => import("@/pages/batches"));
const NewBatchPage = lazy(() => import("@/pages/batches/pages/new-batch"));
const UploadPage = lazy(() => import("@/pages/batches/pages/batch/pages/upload"));
const ProcessingPage = lazy(() => import("@/pages/batches/pages/batch/pages/processing"));
const ReviewPage = lazy(() => import("@/pages/batches/pages/batch/pages/review"));
const ExportPage = lazy(() => import("@/pages/batches/pages/batch/pages/export"));
const ExportsPage = lazy(() => import("@/pages/exports"));

function PageFallback() {
  return (
    <div className="flex flex-col gap-4" aria-hidden="true">
      <Skeleton className="h-10 w-56 max-w-full" />
      <Skeleton className="h-40 rounded-xl" />
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}

const page = (element: ReactNode) => <Suspense fallback={<PageFallback />}>{element}</Suspense>;

export default function AppRoutes() {
  return (
    <RouterRoutes>
      {/* Reset links must open whether or not someone is signed in on this device. */}
      <Route element={<AuthLayout />}>
        <Route path={Routes.auth.reset_password} element={<ResetPasswordPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute loggedIn={false}>
            <AuthLayout />
          </ProtectedRoute>
        }
      >
        <Route path={Routes.auth.sign_in} element={<SignInPage />} />
        <Route path={Routes.auth.sign_up} element={<SignUpPage />} />
        <Route path={Routes.auth.forgot_password} element={<ForgotPasswordPage />} />
        <Route path={Routes.auth.root} element={<Navigate to={Routes.auth.sign_in} replace />} />
      </Route>

      <Route
        element={
          <ProtectedRoute loggedIn>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path={Routes.dashboard} element={page(<DashboardPage />)} />
        <Route path={Routes.templates.root} element={page(<TemplatesPage />)} />
        <Route path={Routes.templates.new} element={page(<TemplateEditorPage />)} />
        <Route path={Routes.templates.import} element={page(<ImportTemplatePage />)} />
        <Route path={Routes.templates.edit(":templateId")} element={page(<TemplateEditorPage />)} />
        <Route path={Routes.batches.root} element={page(<BatchesPage />)} />
        <Route path={Routes.batches.new} element={page(<NewBatchPage />)} />
        <Route path={Routes.batches.detail(":batchId")} element={<BatchLayout />}>
          <Route index element={<BatchIndexRedirect />} />
          <Route path={Routes.batches.upload(":batchId")} element={page(<UploadPage />)} />
          <Route path={Routes.batches.processing(":batchId")} element={page(<ProcessingPage />)} />
          <Route path={Routes.batches.review(":batchId")} element={page(<ReviewPage />)} />
          <Route path={Routes.batches.export(":batchId")} element={page(<ExportPage />)} />
        </Route>
        <Route path={Routes.exports} element={page(<ExportsPage />)} />
      </Route>

      <Route path={Routes.root} element={<Navigate to={Routes.dashboard} replace />} />
      <Route path="*" element={<Navigate to={Routes.root} replace />} />
    </RouterRoutes>
  );
}
