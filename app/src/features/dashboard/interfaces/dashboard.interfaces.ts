import type { Batch } from "@/features/batches/interfaces/batches.interfaces";

export interface DashboardStats {
  templates: number;
  batches: number;
  documents: number;
  processing: number;
  processed: number;
  needs_review: number;
  failed: number;
  approved: number;
  exports: number;
  recent_batches: Batch[];
}
