"use client";

import { useAuthStore } from "@/store/auth-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { loginMerchant, registerMerchant } from "./mutations";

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
