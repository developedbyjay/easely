import { useAuthStore } from "@/store/auth-store";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./query-keys";
import { getStore, getStoreAnalytics, storesList } from "./queries";

export function useStoreList() {
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useQuery({
    queryKey: queryKeys.stores,
    queryFn: () => storesList(accessToken),
    enabled: !!token,
  });
}

export function useStore(storeId: string) {
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useQuery({
    queryKey: queryKeys.store(storeId),
    queryFn: () => getStore(accessToken, storeId),
    enabled: !!token && !!storeId,
  });
}

export function useStoreAnalytics(storeId: string) {
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useQuery({
    queryKey: queryKeys.analytics(storeId),
    queryFn: () => getStoreAnalytics(accessToken, storeId),
    enabled: !!token && !!storeId,
  });
}
