"use client";

import { createStore } from "@/lib/create-store";

type BuilderState = {
  activeStoreId: string | null;
  setActiveStoreId: (id: string | null) => void;
};

export const useStoreBuilder = createStore<BuilderState>(
  (set) => ({
    activeStoreId: null,
    setActiveStoreId: (id) => set({ activeStoreId: id }),
  }),
  {
    name: "store-builder",
    storage: "local",
  },
);
