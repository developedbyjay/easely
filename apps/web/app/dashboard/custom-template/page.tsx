"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { CustomTemplateBuilder } from "@/components/dashboard";
import { useStoreBuilder } from "@/store/store-builder";

export default function CustomTemplatePage() {
  const router = useRouter();
  const activeStoreId = useStoreBuilder((state) => state.activeStoreId);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.12),transparent_35%)] px-6 py-8">
      <div className="mx-auto max-w-[1300] space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-emerald-700">
              Merchant dashboard
            </div>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">
              Custom template builder
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Create and save a store-specific template for the active merchant
              store.
            </p>
          </div>
          <Button
            className="bg-white/80 text-slate-700 ring-1 ring-slate-200 hover:bg-white"
            onClick={() => router.push("/dashboard")}
          >
            Back to dashboard
          </Button>
        </div>

        {!activeStoreId ? (
          <div className="rounded-[28px] border border-dashed border-slate-300 bg-white/80 p-8 text-slate-600">
            Select a store from the dashboard first, then come back here to
            build a custom template.
          </div>
        ) : (
          <CustomTemplateBuilder />
        )}
      </div>
    </main>
  );
}
