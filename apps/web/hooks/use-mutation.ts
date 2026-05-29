"use client";

import { useAuthStore } from "@/store/auth-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createStoreProductWithFiles,
  deleteStore,
  deleteStoreProduct,
  generateStore,
  loginMerchant,
  logoutMerchant,
  registerMerchant,
  updateStoreContent,
  updateStoreCustomTemplate,
  updateStoreHero,
  updateStoreProduct,
  updateStoreProductWithFiles,
  updateStoreStatus,
  updateStoreTemplate,
  updateStoreTheme,
  updateThemeConfig,
  uploadThemeAsset,
} from "./mutations";
import { queryKeys } from "./query-keys";
import { useStoreBuilder } from "@/store/store-builder";
import {
  CustomTemplateConfig,
  CustomTemplateContent,
  Hero,
  ProductDto,
  StoreStatus,
  Theme,
  ThemeConfig,
} from "@autostore/shared-types";

export function useRegister() {
  const setSession = useAuthStore((state) => state.setSession);
  return useMutation({
    mutationFn: async (data: {
      email: string;
      name: string;
      password: string;
      confirmPassword: string;
    }) => {
      return await registerMerchant(data);
    },
    onSuccess: async (data) => {
      toast.success("Merchant registered successfully");
      setSession({
        token: data.accessToken,
        user: data.data,
      });
    },
  });
}

export function useLogin() {
  const setSession = useAuthStore((state) => state.setSession);
  return useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      return await loginMerchant(data);
    },
    onSuccess: async (data) => {
      toast.success("Merchant logged in successfully");
      setSession({
        token: data.accessToken,
        user: data.data,
      });
    },
  });
}

export function useLogout() {
  const clearSession = useAuthStore((state) => state.clearSession);
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      return await logoutMerchant({ token });
    },
    onSuccess: async () => {
      toast.success("Merchant logged out successfully");
      clearSession();
      await queryClient.invalidateQueries();
      window.location.href = "/login";
    },
  });
}

export function useGenerateStore() {
  const token = useAuthStore((state) => state.token);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (prompt: string) => {
      return await generateStore(token!, prompt);
    },
    onSuccess: async () => {
      toast.success("Store generation started.. This may take a few seconds.");
      // await queryClient.invalidateQueries({ queryKey: queryKeys.stores });
    },
  });
}

export function useStoreStatus() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async (status: StoreStatus) => {
      if (!accessToken) {
        throw new Error("Token is required to update store status");
      }
      if (!activeStoreId) {
        throw new Error("Store ID is required to update store status");
      }
      await updateStoreStatus(accessToken, activeStoreId, status);
    },
    onSuccess: async () => {
      toast.success("Store status updated successfully");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.store(activeStoreId!),
        }),
        queryClient.invalidateQueries({ queryKey: queryKeys.stores }),
      ]);
    },
  });
}

export function useUpdateTemplate(storeId: string) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async (templateKey: string) => {
      if (!accessToken) {
        throw new Error("Token is required to update store template");
      }
      if (!storeId) {
        throw new Error("Store ID is required to update store template");
      }
      await updateStoreTemplate(accessToken, storeId, templateKey);
    },
    onSuccess: async () => {
      toast.success("Store template updated successfully");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.store(storeId),
        }),
        queryClient.invalidateQueries({ queryKey: queryKeys.stores }),
      ]);
    },
  });
}

export function useUpdateCustomTemplate(storeId: string) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async (customTemplate: CustomTemplateConfig) => {
      if (!accessToken) {
        throw new Error("Token is required to update custom template");
      }
      if (!storeId) {
        throw new Error("Store ID is required to update custom template");
      }
      await updateStoreCustomTemplate(accessToken, storeId, customTemplate);
    },
    onSuccess: async () => {
      toast.success("Custom template saved successfully");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.store(storeId) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.stores }),
      ]);
    },
  });
}

export function useUpdateContent(storeId: string) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async (content: CustomTemplateContent) => {
      if (!accessToken) {
        throw new Error("Token is required to update store content");
      }
      if (!storeId) {
        throw new Error("Store ID is required to update store content");
      }
      await updateStoreContent(accessToken, storeId, content);
    },
    onSuccess: async () => {
      toast.success("Store content updated successfully");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.store(storeId) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.stores }),
      ]);
    },
  });
}

export function useUpdateTheme(storeId: string) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async (theme: Theme) => {
      if (!accessToken) {
        throw new Error("Token is required to update store theme");
      }
      if (!storeId) {
        throw new Error("Store ID is required to update store theme");
      }

      await updateStoreTheme(accessToken, storeId, theme);
    },
    onSuccess: async () => {
      toast.success("Store theme updated successfully");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.store(storeId),
        }),
        queryClient.invalidateQueries({ queryKey: queryKeys.stores }),
      ]);
    },
  });
}

export function useUpdateThemeConfig(storeId: string) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async (themeConfig: ThemeConfig) => {
      if (!accessToken) {
        throw new Error("Token is required to update theme config");
      }
      if (!storeId) {
        throw new Error("Store ID is required to update theme config");
      }
      await updateThemeConfig(accessToken, storeId, themeConfig);
    },
    onSuccess: async () => {
      toast.success("Theme config updated successfully");
      await queryClient.invalidateQueries({
        queryKey: queryKeys.theme(storeId),
      });
    },
  });
}

export function useUpdateHero(storeId: string) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async (hero: Hero) => {
      if (!accessToken) {
        throw new Error("Token is required to update store hero");
      }
      if (!storeId) {
        throw new Error("Store ID is required to update store hero");
      }
      await updateStoreHero(accessToken, storeId, hero);
    },
    onSuccess: async () => {
      toast.success("Store hero updated successfully");
      await queryClient.invalidateQueries({ queryKey: queryKeys.stores });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async ({
      productId,
      storeId,
    }: {
      productId: string;
      storeId: string;
    }) => {
      if (!accessToken) {
        throw new Error("Token is required to delete product");
      }
      if (!storeId) {
        throw new Error("Store ID is required to delete product");
      }
      if (!productId) {
        throw new Error("Product ID is required to delete product");
      }
      await deleteStoreProduct(accessToken, productId, storeId);
    },
    onSuccess: async (_data, variables) => {
      toast.success("Product deleted successfully");
      await queryClient.invalidateQueries({
        queryKey: queryKeys.products(variables.storeId),
      });
    },
  });
}

export function useDeleteStore() {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async (storeId: string) => {
      if (!accessToken) {
        throw new Error("Token is required to delete store");
      }
      if (!storeId) {
        throw new Error("Store ID is required to delete store");
      }
      await deleteStore(accessToken, storeId);
    },
    onSuccess: async () => {
      toast.success("Store deleted successfully");
      await queryClient.invalidateQueries({ queryKey: queryKeys.stores });
      useStoreBuilder.setState({ activeStoreId: null });
      window.location.reload();
    },
  });
}

export function useUpdateProduct(storeId: string) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async ({
      productId,
      updates,
    }: {
      productId: string;
      updates?: Partial<ProductDto> | FormData;
    }) => {
      if (!accessToken) {
        throw new Error("Token is required to update product");
      }
      if (!storeId) {
        throw new Error("Store ID is required to update product");
      }
      if (!productId) {
        throw new Error("Product ID is required to update product");
      }
      console.log("came here with updates:", updates);

      if (updates) {
        if (updates instanceof FormData) {
          await updateStoreProductWithFiles(
            accessToken,
            productId,
            storeId,
            updates,
          );
        } else {
          await updateStoreProduct(accessToken, productId, storeId, updates);
        }
      } else {
        throw new Error("Updates are required");
      }
    },
    onSuccess: async () => {
      toast.success("Product updated successfully");
      await queryClient.invalidateQueries({
        queryKey: queryKeys.products(storeId),
      });
    },
  });
}

export function useCreateProduct(storeId: string) {
  const queryClient = useQueryClient();
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async ({
      storeId: payloadStoreId,
      payload,
    }: {
      storeId: string;
      payload: Omit<ProductDto, "images"> & { images: File[] };
    }) => {
      if (!accessToken) {
        throw new Error("Token is required to create product");
      }
      if (!payloadStoreId || !storeId) {
        throw new Error("Store ID is required to create product");
      }

      const formData = new FormData();
      formData.append("name", payload.name);
      formData.append("description", payload.description);
      formData.append("price", payload.price.toString());
      formData.append("category", payload.category);
      formData.append("productType", payload.productType);
      formData.append("stock", payload.stock.toString());
      formData.append("currency", payload.currency);
      formData.append("isCustomProduct", String(payload.isCustomProduct));

      payload.badge.forEach((badge) => formData.append("badge", badge));
      payload.images.forEach((image) => formData.append("images", image));

      await createStoreProductWithFiles(accessToken, payloadStoreId, formData);
    },
    onSuccess: async () => {
      toast.success("Product created successfully");
      await queryClient.invalidateQueries({
        queryKey: queryKeys.products(storeId),
      });
    },
  });
}

export function useUploadThemeAsset(storeId: string) {
  const token = useAuthStore((state) => state.token);
  const accessToken = token ?? "";
  return useMutation({
    mutationFn: async ({
      file,
      assetType,
    }: {
      file: File;
      assetType: string;
    }) => {
      if (!accessToken) {
        throw new Error("Token is required to upload assets");
      }
      if (!storeId) {
        throw new Error("Store ID is required to upload assets");
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("assetType", assetType);

      return uploadThemeAsset(accessToken, storeId, formData);
    },
    onSuccess: () => {
      toast.success("Asset uploaded successfully");
    },
  });
}
