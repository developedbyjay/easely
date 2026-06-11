"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutTemplate } from "lucide-react";
import { Button, Card } from "../ui";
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
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
            <LayoutTemplate className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-950">
              Template library
            </h3>
            <p className="text-sm text-slate-500">
              Choose from our beautiful templates and customize them to match
              your brand
            </p>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
            className={`group relative overflow-hidden rounded-2xl border-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
              data.templateKey === template.key
                ? "border-emerald-600 shadow-lg shadow-emerald-600/20"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            {/* Template Preview */}
            <div className={`h-48 bg-gradient-to-br ${template.gradient}`} />

            {/* Template Info */}
            <div className="space-y-3 bg-white p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-950">
                    {template.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-600">
                    {template.description}
                  </p>
                </div>
                {data.templateKey === template.key && (
                  <span className="flex-shrink-0 rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
                    Active
                  </span>
                )}
              </div>

              {/* Select Button */}
              {data.templateKey !== template.key && (
                <Button
                  className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (template.key === "custom") {
                      router.push("/dashboard/custom-template");
                      return;
                    }
                    updateTemplate.mutate(template.key);
                  }}
                >
                  Select Template
                </Button>
              )}
              {data.templateKey === template.key && (
                <div className="rounded-lg bg-emerald-50 px-3 py-2 text-center text-sm font-medium text-emerald-700">
                  ✓ Currently Active
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
