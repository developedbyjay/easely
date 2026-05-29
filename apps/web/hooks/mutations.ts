import { executeActions } from "@/lib/execute-action";
import { apiClient } from "@/lib/request";
import {
  CustomTemplateConfig,
  CustomTemplateContent,
  Hero,
  StoreBlueprint,
  Theme,
  ThemeConfig,
} from "@autostore/shared-types/index";
import type { ProductDto } from "@autostore/shared-types";

export async function registerMerchant(payLoad: {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
}): Promise<{
  data: {
    _id: string;
    email: string;
    name: string;
    stores: StoreBlueprint[];
  };
  accessToken: string;
}> {
  return await executeActions({
    actionFn: async () => {
      return apiClient.post("/auth/register", payLoad);
    },
  });
}

export async function loginMerchant(payLoad: {
  email: string;
  password: string;
}): Promise<{
  data: {
    _id: string;
    email: string;
    name: string;
    stores: StoreBlueprint[];
  };
  accessToken: string;
}> {
  return await executeActions({
    actionFn: async () => {
      return apiClient.post("/auth/login", payLoad, undefined);
    },
  });
}

export async function logoutMerchant({
  token,
}: {
  token: string | null;
}): Promise<void> {
  if (!token) {
    throw new Error("Token is required to logout");
  }
  return await executeActions({
    actionFn: async () => {
      return apiClient.delete("/auth/logout", token);
    },
  });
}

export function generateStore(
  token: string,
  prompt: string,
): Promise<{ data: { jobId: string } }> {
  if (!token) {
    throw new Error("Token is required to generate store");
  }
  return executeActions({
    actionFn: async () => {
      return apiClient.post(
        "/store/create-store-from-prompt",
        { prompt },
        token,
      );
    },
  });
}

export function updateStoreStatus(
  token: string,
  storeId: string,
  status: "draft" | "published",
): Promise<{ data: StoreBlueprint }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.patch(`/store/${storeId}/status`, { status }, token);
    },
  });
}

export function updateStoreTemplate(
  token: string,
  storeId: string,
  templateKey: string,
): Promise<{ data: StoreBlueprint }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.patch(
        `/store/${storeId}/template`,
        { templateKey },
        token,
      );
    },
  });
}

export function updateStoreCustomTemplate(
  token: string,
  storeId: string,
  customTemplate: CustomTemplateConfig,
): Promise<{ data: StoreBlueprint }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.patch(
        `/store/${storeId}/custom-template`,
        { customTemplate },
        token,
      );
    },
  });
}

export function updateStoreTheme(
  token: string,
  storeId: string,
  theme: Theme,
): Promise<{ data: StoreBlueprint }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.patch(`/store/${storeId}/theme`, { ...theme }, token);
    },
  });
}

export function updateStoreHero(
  token: string,
  storeId: string,
  hero: Hero,
): Promise<{ data: StoreBlueprint }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.patch(`/store/${storeId}/hero`, { ...hero }, token);
    },
  });
}

export function updateStoreContent(
  token: string,
  storeId: string,
  content: CustomTemplateContent,
): Promise<{ data: StoreBlueprint }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.patch(`/store/${storeId}/content`, { content }, token);
    },
  });
}

export function updateThemeConfig(
  token: string,
  storeId: string,
  themeConfig: ThemeConfig,
): Promise<{ data: ThemeConfig }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.put(`/theme/${storeId}`, { themeConfig }, token);
    },
  });
}

export function uploadThemeAsset(
  token: string,
  storeId: string,
  payload: FormData,
): Promise<{ data: { url: string } }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.postFormData(`/theme/${storeId}/asset`, payload, token);
    },
  });
}

export function deleteStoreProduct(
  token: string,
  productId: string,
  storeId: string,
): Promise<void> {
  return executeActions({
    actionFn: async () => {
      return apiClient.delete(
        `/product/${productId}/store/${storeId}/delete`,
        token,
      );
    },
  });
}

export function updateStoreProduct(
  token: string,
  productId: string,
  storeId: string,
  updates: Partial<ProductDto>,
): Promise<{ data: { product: ProductDto } }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.patch(
        `/product/${productId}/store/${storeId}/update`,
        updates,
        token,
      );
    },
  });
}

export function updateStoreProductWithFiles(
  token: string,
  productId: string,
  storeId: string,
  payload: FormData,
): Promise<{ data: { product: ProductDto } }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.patchFormData(
        `/product/${productId}/store/${storeId}/update`,
        payload,
        token,
      );
    },
  });
}

export function createStoreProductWithFiles(
  token: string,
  storeId: string,
  payload: FormData,
): Promise<{ data: { product: ProductDto } }> {
  return executeActions({
    actionFn: async () => {
      return apiClient.postFormData(
        `/product/${storeId}/create`,
        payload,
        token,
      );
    },
  });
}

export function deleteStore(token: string, storeId: string): Promise<void> {
  return executeActions({
    actionFn: async () => {
      return apiClient.delete(`/store/${storeId}/delete`, token);
    },
  });
}
