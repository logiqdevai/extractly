import { useOutletContext } from "react-router-dom";
import type { BatchDetail } from "@/features/batches/interfaces/batches.interfaces";

export interface BatchOutletContext {
  batch: BatchDetail;
}

/** The batch loaded by the batch layout, for its step pages. */
export function useBatchContext() {
  return useOutletContext<BatchOutletContext>();
}
