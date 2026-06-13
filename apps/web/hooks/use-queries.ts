import { useAuthStore } from "@/store/auth-store";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./query-keys";
import {
  apiHealthCheck,
  getStoreAnalytics,
  getStoreByID,
  getStoreBySlug,
  getStoreProducts,
  getThemeConfig,
  storesList,
} from "./queries";

export function useApiHealthCheck() {
  return useQuery({
    queryKey: queryKeys.apiHealthCheck,
    queryFn: () => apiHealthCheck(),
  });
}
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
    queryFn: () => getStoreByID(accessToken, storeId),
    enabled: !!token && !!storeId,
  });
}

export function useStoreBySlug(slug: string) {
  return useQuery({
    queryKey: queryKeys.storeBySlug(slug),
    queryFn: () => getStoreBySlug(slug),
    enabled: !!slug,
  });
}

export function useStoreProducts(storeId: string) {
  return useQuery({
    queryKey: queryKeys.products(storeId),
    queryFn: () => getStoreProducts(storeId),
    enabled: !!storeId,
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

export function useThemeConfig(storeId: string) {
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useQuery({
    queryKey: queryKeys.theme(storeId),
    queryFn: () => getThemeConfig(accessToken, storeId),
    enabled: !!token && !!storeId,
  });
}
