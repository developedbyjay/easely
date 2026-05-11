import { executeActions } from "@/lib/execute-action";
import { apiClient } from "@/lib/request";
import { StoreBlueprint } from "@autostore/shared-types";

export function storesList(token: string): Promise<{
  data: Omit<StoreBlueprint, "hero" | "theme" | "layout" | "analytics">[];
}> {
  return executeActions({
    actionFn: async () => {
      return apiClient.get("/store/get-all", token);
    },
  });
}

export function getStore(token: string, storeId: string): Promise<{
  data: StoreBlueprint;
}> {
  return executeActions({
    actionFn: async () => {
      return apiClient.get(`/store/${storeId}/get-by-id`, token);
    },
  });
}
