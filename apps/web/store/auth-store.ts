"use client";

import { createStore } from "@/lib/create-store";

type User = {
  _id: string;
  email: string;
  name: string;
} | null;

type AuthState = {
  token: string | null;
  user: User;
  setSession: (payload: { token: string; user: NonNullable<User> }) => void;
  clearSession: () => void;
};

export const useAuthStore = createStore<AuthState>(
  (set) => ({
    token: null,
    user: null,
    setSession: ({ token, user }) => set({ token, user }),
    clearSession: () => set({ token: null, user: null }),
  }),
  {
    name: "auth-store",
    storage: "local",
  },
);
