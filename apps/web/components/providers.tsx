"use client";

import { toast, Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AlertDialogProvider } from "./ui/alert-dialog-provider";

const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      onError: (error) => {
        if (error.message === "NEXT_REDIRECT") return;
        toast.error(error.message || "An error occurred");
      },
      onSuccess: () => {
        toast.success("Success");
      },
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster position="bottom-right" />
      <AlertDialogProvider />
      {children}
    </QueryClientProvider>
  );
}
