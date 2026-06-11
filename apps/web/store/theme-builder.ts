"use client";

import { apiClient } from "@/lib/request";
import { createStore } from "@/lib/create-store";
import { useAuthStore } from "@/store/auth-store";
import { useStoreBuilder } from "@/store/store-builder";
import type {
  ThemeConfig,
  ThemePageConfig,
  ThemeSectionConfig,
} from "@easely/shared-types";

const defaultThemeConfig = (storeId: string): ThemeConfig => ({
  storeId,
  pages: [
    {
      key: "home",
      title: "Home page",
      sections: [
        {
          id: "logo-1",
          type: "LogoBar",
          settings: {
            logoUrl:
              "https://images.unsplash.com/photo-1758881649239-b42ecbf616fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MzE4NDd8MHwxfHNlYXJjaHwyfHxCdWlsZCUyMGElMjBoaWdoLWVuZCUyMHRlY2glMjBnYWRnZXQlMjBzdG9yZSUyMGZvciUyMHByb2Zlc3Npb25hbHMlMjBpbiUyMFRva3lvJTJDJTIwd2l0aCUyMGElMjBzbGVlayUyMGJsYWNrJTIwYW5kJTIwc2lsdmVyJTIwY29sb3IlMjBzY2hlbWUlMkMlMjBmdXR1cmlzdGljJTIwZGVzaWduJTIwZWxlbWVudHMlMkMlMjBhbmQlMjBjb25jaXNlJTJDJTIwaW5mb3JtYXRpdmUlMjBjb3B5LiUyMFRva3lvJTIwUHJvJTIwTGFwdG9wJTIwcHJvZHVjdHxlbnwxfDJ8fHwxNzgwMDgzNzc5fDA&ixlib=rb-4.1.0&q=80&w=1080",
            logoAlt: "Store logo",
            alignment: "left",
            backgroundColor: "#ffffff",
            paddingY: 24,
            logoHeight: 36,
          },
        },
        {
          id: "hero-1",
          type: "HeroSection",
          settings: {
            title: "Welcome to our store",
            subtitle: "Build your storefront like Shopify",
            ctaText: "Shop now",
            paddingY: 80,
            paddingX: 24,
          },
        },
        {
          id: "features-1",
          type: "FeatureList",
          settings: {
            title: "Why shoppers love us",
            items: "Fast shipping\nSecure checkout\nNew drops weekly",
            backgroundColor: "#f8fafc",
            paddingY: 56,
            paddingX: 24,
          },
        },
        {
          id: "promo-1",
          type: "PromoBanner",
          settings: {
            headline: "Mid-season release",
            body: "Limited edition pieces are live now.",
            ctaText: "Explore the drop",
            backgroundColor: "#0f172a",
            textColor: "#ffffff",
            paddingY: 48,
            paddingX: 24,
          },
        },
        {
          id: "product-grid-1",
          type: "ProductGrid",
          settings: {
            title: "Featured products",
            columns: 3,
            paddingY: 64,
            paddingX: 24,
          },
        },
        {
          id: "testimonials-1",
          type: "Testimonials",
          settings: {
            title: "Loved by shoppers",
            testimonials:
              "Ava — Beautiful quality and fast delivery.\nJordan — The packaging is premium.\nRiley — Customer support was instant.",
            backgroundColor: "#ffffff",
            paddingY: 56,
            paddingX: 24,
          },
        },
        {
          id: "faq-1",
          type: "FAQ",
          settings: {
            title: "FAQ",
            items:
              "Shipping time - 2 to 4 business days.\nReturns - 30 day returns, no questions asked.\nSupport - Chat with us 24/7.",
            backgroundColor: "#f8fafc",
            paddingY: 56,
            paddingX: 24,
          },
        },
        {
          id: "newsletter-1",
          type: "Newsletter",
          settings: {
            title: "Stay in the loop",
            subtitle: "New drops, early access, and member-only offers.",
            buttonText: "Join the list",
            backgroundColor: "#0f172a",
            textColor: "#ffffff",
            paddingY: 56,
            paddingX: 24,
          },
        },
      ],
    },
  ],
});

const getPrimaryPage = (config: ThemeConfig | null): ThemePageConfig | null => {
  if (!config?.pages?.length) return null;
  return config.pages[0] ?? null;
};

type ThemeBuilderState = {
  themeConfig: ThemeConfig | null;
  activeSectionId: string | null;
  setThemeConfig: (config: ThemeConfig) => void;
  setActiveSectionId: (id: string | null) => void;
  updateSectionSettings: (
    sectionId: string,
    newSettings: Record<string, unknown>,
  ) => void;
  addSection: (section: ThemeSectionConfig) => void;
  removeSection: (sectionId: string) => void;
  reorderSections: (oldIndex: number, newIndex: number) => void;
  loadThemeFromDatabase: () => Promise<void>;
  saveThemeToDatabase: () => Promise<void>;
};

export const useThemeBuilder = createStore<ThemeBuilderState>(
  (set, get) => ({
    themeConfig: null,
    activeSectionId: null,
    setThemeConfig: (config) => set({ themeConfig: config }),
    setActiveSectionId: (id) => set({ activeSectionId: id }),
    updateSectionSettings: (sectionId, newSettings) =>
      set((state) => {
        const page = getPrimaryPage(state.themeConfig);
        if (!page) return state;

        const updatedSections = page.sections.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                settings: {
                  ...(section.settings ?? {}),
                  ...newSettings,
                },
              }
            : section,
        );

        return {
          ...state,
          themeConfig: {
            ...state.themeConfig!,
            pages:
              state.themeConfig?.pages.map((p) =>
                p.key === page.key ? { ...p, sections: updatedSections } : p,
              ) ?? [],
          },
        };
      }),
    addSection: (section) =>
      set((state) => {
        const page = getPrimaryPage(state.themeConfig);
        if (!page) return state;

        return {
          ...state,
          activeSectionId: section.id,
          themeConfig: {
            ...state.themeConfig!,
            pages: [
              {
                ...page,
                sections: [...page.sections, section],
              },
              ...state.themeConfig!.pages.slice(1),
            ],
          },
        };
      }),
    removeSection: (sectionId) =>
      set((state) => {
        const page = getPrimaryPage(state.themeConfig);
        if (!page) return state;

        const sections = page.sections.filter(
          (section) => section.id !== sectionId,
        );
        if (sections.length === page.sections.length) return state;

        const nextActive =
          state.activeSectionId === sectionId
            ? (sections[0]?.id ?? null)
            : state.activeSectionId;

        return {
          ...state,
          activeSectionId: nextActive,
          themeConfig: {
            ...state.themeConfig!,
            pages: [
              {
                ...page,
                sections,
              },
              ...state.themeConfig!.pages.slice(1),
            ],
          },
        };
      }),
    reorderSections: (oldIndex, newIndex) =>
      set((state) => {
        const page = getPrimaryPage(state.themeConfig);
        if (!page) return state;

        if (oldIndex === newIndex) return state;
        if (oldIndex < 0 || newIndex < 0) return state;
        if (oldIndex >= page.sections.length) return state;
        if (newIndex >= page.sections.length) return state;

        const sections = [...page.sections];
        const [moved] = sections.splice(oldIndex, 1);
        // const adjustIndex = oldIndex < newIndex ? newIndex - 1 : newIndex;
        sections.splice(newIndex, 0, moved as ThemeSectionConfig);

        return {
          ...state,
          themeConfig: {
            ...state.themeConfig!,
            pages: [
              {
                ...page,
                sections,
              },
              ...state.themeConfig!.pages.slice(1),
            ],
          },
        };
      }),
    loadThemeFromDatabase: async () => {
      const storeId = useStoreBuilder.getState().activeStoreId;
      if (!storeId) return;

      const token = useAuthStore.getState().token;
      if (!token) return;

      const response = await apiClient.get<{ data: ThemeConfig }>(
        `/theme/${storeId}`,
        token,
      );
      const hasPages =
        response?.data &&
        Array.isArray(response.data.pages) &&
        response.data.pages.length > 0;
      const config = hasPages
        ? (response.data as ThemeConfig)
        : defaultThemeConfig(storeId);

      console.log("Loaded theme config from database", config);
      set({
        themeConfig: config,
        activeSectionId: config.pages?.[0]?.sections?.[0]?.id ?? null,
      });
    },

    saveThemeToDatabase: async () => {
      const storeId = useStoreBuilder.getState().activeStoreId;

      if (!storeId) {
        throw new Error("Store ID is required to save theme config");
      }

      const token = useAuthStore.getState().token;
      if (!token) {
        throw new Error("Token is required to save theme config");
      }

      const config = get().themeConfig ?? defaultThemeConfig(storeId);
      await apiClient.put(`/theme/${storeId}`, { themeConfig: config }, token);
    },
  }),
  {
    skipPersist: true,
  },
);
