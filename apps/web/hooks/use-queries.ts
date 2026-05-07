import { useAuthStore } from "@/store/auth-store";
import { useStoreBuilderStore } from "@/store/store-builder";
import { QueryClient, useMutation } from "@tanstack/react-query";
import { generateStore } from "./queries";
import { queryKeys } from "./query-keys";

export function useGenerateStore() {
  const token = useAuthStore((s) => s.token);
  const queryClient = new QueryClient();
  const setActiveStoreId = useStoreBuilderStore((s) => s.setActiveStoreId);

  return useMutation({
    mutationFn: (prompt: string) => {
      return generateStore(token!, prompt);
    },
    onSuccess: (data) => {
      setActiveStoreId(data.data._id);
      queryClient.invalidateQueries({ queryKey: queryKeys.stores });
    },
  });
}
