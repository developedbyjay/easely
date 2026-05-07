"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { useEffect } from "react";
import { Button } from "@/components/ui";
import { useLogout } from "@/hooks/use-mutation";
import { StoreList } from "@/components/dashboard/store-list";
import { GenerateStoreForm } from "@/components/dashboard/generate-store-form";

export default function DashboardPage() {
  const logout = useLogout();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const token = useAuthStore((s) => s.token);

  useEffect(() => {
    if (!token) router.push("/login");
  }, [token, router]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#dbeafe,transparent_24%),linear-gradient(180deg,#f8fafc,#eef2ff)] px-6 py-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-indigo-600">
              Merchant dashboard
            </div>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">
              Welcome back{user ? `, ${user.name}` : ""}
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
          {/* <div className="space-y-6">
            <PublishControls />
            <AnalyticsPanel />
            <TemplateLibrary />
            <ThemeEditor />
            <ContentEditor />
          </div> */}
        </div>
      </div>
    </main>
  );
}
