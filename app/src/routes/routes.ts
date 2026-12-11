export const Routes = {
  root: "/",
  auth: {
    root: "/auth",
    sign_in: "/auth/sign-in",
    sign_up: "/auth/sign-up",
    forgot_password: "/auth/forgot-password",
    reset_password: "/auth/reset-password",
  },
  dashboard: "/dashboard",
  templates: {
    root: "/templates",
    new: "/templates/new",
    import: "/templates/import",
    edit: (id: string) => `/templates/${id}`,
  },
  batches: {
    root: "/batches",
    /** The batches page, with the new-batch dialog open. */
    new: "/batches?new=1",
    detail: (id: string) => `/batches/${id}`,
    upload: (id: string) => `/batches/${id}/upload`,
    processing: (id: string) => `/batches/${id}/processing`,
    review: (id: string) => `/batches/${id}/review`,
    export: (id: string) => `/batches/${id}/export`,
  },
  exports: "/exports",
} as const;

/** Route patterns for react-router (with `:params`). */
export const RoutePatterns = {
  templateEdit: "/templates/:templateId",
  batch: "/batches/:batchId",
} as const;
