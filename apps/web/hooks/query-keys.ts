export const queryKeys = {
  stores: ["stores"] as const,
  store: (id: string) => ["store", id] as const,
  analytics: (id: string) => ["analytics", id] as const,
};
