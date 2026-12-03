import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type FC, useState } from "react";

interface QueryProviderProps {
  children: React.ReactNode;
}

const QueryProvider: FC<QueryProviderProps> = ({ children }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            staleTime: 15_000,
            // Don't retry "not found" / "not allowed"; do retry network hiccups once.
            retry: (failureCount, error) => {
              const status = (error as { status?: number | null }).status;
              if (status && status >= 400 && status < 500) return false;
              return failureCount < 1;
            },
          },
        },
      }),
  );
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};

export default QueryProvider;
