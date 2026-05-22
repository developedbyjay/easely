"use client";

import { useRouter } from "next/navigation";
import { LayoutTemplate } from "lucide-react";
import { Card } from "../ui";
import { templates } from "@/lib/utils";
import { useStoreBuilder } from "@/store/store-builder";
import { useStore } from "@/hooks/use-queries";
import { useUpdateTemplate } from "@/hooks/use-mutation";

export function TemplateLibrary() {
  const router = useRouter();
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {} } = useStore(activeStoreId || "");
  const updateTemplate = useUpdateTemplate(activeStoreId || "");

  if (!activeStoreId || !data) return null;

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
          <LayoutTemplate className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-950">
            Template library
          </h3>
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
            onClick={() => {
              if (template.key === "custom") {
                router.push("/dashboard/custom-template");
                return;
              }

              updateTemplate.mutate(template.key);
            }}
            className={` overflow-hidden rounded-3xl border text-left transition hover:-translate-y-0.5 ${data.templateKey === template.key ? "border-slate-950" : "border-slate-200"}`}
          >
            <div className={`h-36 bg-linear-to-br ${template.gradient}`} />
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
