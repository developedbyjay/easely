"use client";

import type { TemplateKey } from "@ai-storefront/shared";
import { LayoutTemplate } from "lucide-react";
import { useStoreBuilderStore } from "@/store/store-builder-store";
import { useStore, useUpdateTemplate } from "@/hooks/use-store-data";
import { Card } from "./ui";

const templates: Array<{
  key: TemplateKey;
  title: string;
  description: string;
  gradient: string;
}> = [
  {
    key: "luxury-fashion",
    title: "Luxury Fashion",
    description:
      "Dark editorial layout with premium cards and refined contrast.",
    gradient: "from-zinc-950 via-zinc-800 to-amber-400",
  },
  {
    key: "beauty-modern",
    title: "Beauty Modern",
    description:
      "Soft-glow design with rounded sections and aspirational imagery.",
    gradient: "from-rose-200 via-fuchsia-100 to-zinc-100",
  },
  {
    key: "minimal-tech",
    title: "Minimal Tech",
    description:
      "Sharp, clean product-first composition for electronics and gadgets.",
    gradient: "from-slate-950 via-slate-800 to-cyan-400",
  },
  {
    key: "organic-grocery",
    title: "Organic Grocery",
    description:
      "Fresh lifestyle layout with ingredient-led storytelling and wellness cues.",
    gradient: "from-emerald-700 via-lime-500 to-amber-200",
  },
  {
    key: "home-furniture",
    title: "Home Furniture",
    description: "Warm, spacious catalog layout for elevated interior brands.",
    gradient: "from-amber-950 via-stone-700 to-orange-200",
  },
];

export function TemplateLibrary() {
  const activeStoreId = useStoreBuilderStore((s) => s.activeStoreId);
  const { data } = useStore(activeStoreId || undefined);
  const updateTemplate = useUpdateTemplate(activeStoreId || "");

  if (!activeStoreId || !data) return null;

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-violet-100 p-3 text-violet-700">
          <LayoutTemplate className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Template library</h3>
          <p className="text-sm text-slate-500">
            Switch the presentation layer without changing your products or
            store settings.
          </p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {templates.map((template) => (
          <button
            key={template.key}
            onClick={() => updateTemplate.mutate(template.key)}
            className={`overflow-hidden rounded-3xl border text-left transition hover:translate-y-[-2px] ${data.templateKey === template.key ? "border-slate-950" : "border-slate-200"}`}
          >
            <div className={`h-36 bg-gradient-to-br ${template.gradient}`} />
            <div className="space-y-2 p-4">
              <div className="flex items-center justify-between">
                <div className="font-semibold text-slate-950">
                  {template.title}
                </div>
                {data.templateKey === template.key ? (
                  <span className="rounded-full bg-slate-950 px-2 py-1 text-xs text-white">
                    Active
                  </span>
                ) : null}
              </div>
              <p className="text-sm text-slate-500">{template.description}</p>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}
