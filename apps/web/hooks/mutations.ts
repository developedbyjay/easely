import { executeActions } from "@/lib/execute-action";
import { apiClient } from "@/lib/request";
import { StoreBlueprint } from "@autostore/shared-types";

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
  return await executeActions({
    actionFn: async () => {
      return apiClient.delete("/auth/logout", token!);
    },
  });
}
