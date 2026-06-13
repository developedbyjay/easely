export const queryKeys = {
  apiHealthCheck: ["api-health-check"] as const,
  stores: ["stores"] as const,
  store: (id: string) => ["store", id] as const,
  analytics: (id: string) => ["analytics", id] as const,
  storeBySlug: (slug: string) => ["store-by-slug", slug] as const,
  products: (storeId: string) => ["products", storeId] as const,
  theme: (storeId: string) => ["theme", storeId] as const,
};
