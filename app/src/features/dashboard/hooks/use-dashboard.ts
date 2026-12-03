import { useQuery } from "@tanstack/react-query";
import { DASHBOARD_KEY } from "@/features/batches/hooks/use-batches";
import { getDashboard } from "../services/dashboard.services";

export function useDashboard() {
  return useQuery({ queryKey: [DASHBOARD_KEY], queryFn: getDashboard });
}
