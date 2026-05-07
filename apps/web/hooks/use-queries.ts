import { useAuthStore } from "@/store/auth-store";
import { QueryClient, useQuery } from "@tanstack/react-query";
import { queryKeys } from "./query-keys";
import { storesList } from "./queries";

export function useStoreList() {
  const token = useAuthStore((state) => state.token);
  return useQuery({
    queryKey: queryKeys.stores,
    queryFn: () => storesList(token!),
    enabled: !!token,
  });
}
