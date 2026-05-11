"use client";

import { useAuthStore } from "@/store/auth-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  generateStore,
  loginMerchant,
  logoutMerchant,
  registerMerchant,
  updateStoreStatus,
} from "./mutations";
import { queryKeys } from "./query-keys";
import { useStoreBuilder } from "@/store/store-builder";
import { StoreStatus } from "@autostore/shared-types";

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
      queryClient.invalidateQueries();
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
      queryClient.invalidateQueries({ queryKey: queryKeys.stores });
    },
  });
}


export function useStoreStatus() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const token = useAuthStore((state) => state.token);
  if (!token) {
    throw new Error("Token is required to update store status");
  }
  return useMutation({
    mutationFn: async (status: StoreStatus) => {
      if (!activeStoreId) {
        throw new Error("Store ID is required to update store status");
      }
      return await updateStoreStatus(token, activeStoreId, status);
    },
  });
}
