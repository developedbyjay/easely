import { useAuthStore } from "@/store/auth-store";
import { QueryClient, useQuery } from "@tanstack/react-query";
import { queryKeys } from "./query-keys";
import { getStore, storesList } from "./queries";

export function useStoreList() {
  const token = useAuthStore((state) => state.token);
  if (!token) {
    throw new Error("Token is required to fetch stores list");
  }
  return useQuery({
    queryKey: queryKeys.stores,
    queryFn: () => storesList(token),
    enabled: !!token,
  });
}

export function useStore(storeId: string) {
  const token = useAuthStore((state) => state.token);
  if (!token) {
    throw new Error("Token is required to fetch store data");
  }
  return useQuery({
    queryKey: queryKeys.store(storeId),
    queryFn: () => getStore(token, storeId),
    enabled: !!token && !!storeId,
  });
}
