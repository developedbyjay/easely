"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui";
import { useLogout } from "@/hooks/use-mutation";
import { StoreList } from "@/components/dashboard/store-list";
import { GenerateStoreForm } from "@/components/dashboard/generate-store-form";
import { PublishControls } from "@/components/dashboard/publish-controls";
import { AnalyticsPanel } from "@/components/dashboard/analytics-panel";
import { TemplateLibrary } from "@/components/dashboard/template-library";
import { ThemeEditor } from "@/components/dashboard/theme-editor";
import { ContentEditor } from "@/components/dashboard/content-editor";
import { ProductSetup } from "@/components/dashboard/product-setup";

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

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#dbeafe,transparent_24%),linear-gradient(180deg,#f8fafc,#eef2ff)] px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-indigo-600">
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
            className="text-slate-400 ring-1 ring-slate-200 hover:bg-slate-100"
            onClick={async () => {
              await logout.mutateAsync();
              router.push("/");
            }}
          >
            Logout
          </Button>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <GenerateStoreForm />
            <StoreList />
          </div>
          <div className="space-y-6">
            <PublishControls />
            <ProductSetup />
            <AnalyticsPanel />
            <TemplateLibrary />
            <ThemeEditor />
            <ContentEditor />
          </div>
        </div>
      </div>
    </main>
  );
}
