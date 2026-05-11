import { executeActions } from "@/lib/execute-action";
import { apiClient } from "@/lib/request";
import { StoreBlueprint } from "@autostore/shared-types/index";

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
  if(!token) {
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
      return apiClient.patch(
        `/store/${storeId}/status`,
        { status },
        token
      );
    },
  });
}