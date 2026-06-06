"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui";
import { useLogout } from "@/hooks/use-mutation";
import {
  AnalyticsPanel,
  ContentEditor,
  ProductManagement,
  PublishControls,
  StoreGenerationForm,
  StoreList,
  TemplateLibrary,
  ThemeEditor,
  ThemePage
} from "@/components/dashboard";
import { useStoreBuilder } from "@/store/store-builder";

function transformName(name: string) {
  if (!name) return "";
  const parts = name.trim().split(" ");
  return parts
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export default function DashboardPage() {
  const logout = useLogout();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const storeId = useStoreBuilder((s) => s.activeStoreId);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(15,118,110,0.1),transparent_35%)] px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-emerald-700">
              Merchant dashboard
            </div>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">
              Welcome back{user ? `, ${transformName(user.name)}.` : ""}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Generate, customize, and publish storefronts with a structured AI
              pipeline.
            </p>
          </div>
          <Button
            className="bg-white/80 text-slate-700 ring-1 ring-slate-200 hover:bg-white"
            onClick={async () => {
              await logout.mutateAsync();
              router.push("/");
            }}
          >
            Logout
          </Button>
          {/* {storeId ? (
            <Button
              className="bg-slate-950 text-white hover:bg-slate-900"
              onClick={() => router.push("/dashboard/custom-template")}
            >
              Custom templates
            </Button>
          ) : null} */}
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <StoreGenerationForm />
            <StoreList />
          </div>

          <div className="space-y-6">
            {storeId && (
              <>
                <PublishControls />
                <ProductManagement />
                <AnalyticsPanel />
                <TemplateLibrary />
                <ThemePage/>
                {/* <ThemeEditor /> */}
                {/* <ContentEditor /> */}
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
