import { executeActions } from "@/lib/execute-action";
import { apiClient } from "@/lib/request";
import {
  ProductDto,
  StoreAnalytics,
  StoreBlueprint,
  ThemeConfig,
} from "@easely/shared-types";

export function apiHealthCheck(): Promise<{
  data: { status: string };
}> {
  return executeActions({
    actionFn: async () => {
      return apiClient.get("/");
    },
  });
}
export function storesList(token: string): Promise<{
  data: Omit<StoreBlueprint, "hero" | "theme" | "layout" | "analytics">[];
}> {
  return executeActions({
    actionFn: async () => {
      return apiClient.get("/store/get-all", token);
    },
  });
}

export function getStoreByID(
  token: string,
  storeId: string,
): Promise<{
  data: StoreBlueprint;
}> {
  return executeActions({
    actionFn: async () => {
      return apiClient.get(`/store/${storeId}/get-by-id`, token);
    },
  });
}

export function getStoreBySlug(slug: string): Promise<{
  data: StoreBlueprint;
}> {
  return executeActions({
    actionFn: async () => {
      return apiClient.get(`/store/${slug}/get-by-slug`);
    },
  });
}

export function getStoreProducts(storeId: string): Promise<{
  data: ProductDto[];
}> {
  return executeActions({
    actionFn: async () => {
      return apiClient.get(`/product/${storeId}/get-all`);
    },
  });
}

export function getStoreAnalytics(
  token: string,
  storeId: string,
): Promise<{
  data: StoreAnalytics;
}> {
  return executeActions({
    actionFn: async () => {
      return apiClient.get(`/store/${storeId}/analytics`, token);
    },
  });
}

export function getThemeConfig(
  token: string,
  storeId: string,
): Promise<{
  data: ThemeConfig;
}> {
  return executeActions({
    actionFn: async () => {
      return apiClient.get(`/theme/${storeId}`, token);
    },
  });
}
