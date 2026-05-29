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
  const [isOpen, setIsOpen] = useState(false);
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {} } = useStore(activeStoreId || "");
  const updateTemplate = useUpdateTemplate(activeStoreId || "");

  if (!activeStoreId || !data) return null;

  return (
    <>
      <Card className="p-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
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
          <Button
            className="bg-white/80 ml-auto  text-slate-700 ring-1 ring-slate-200 hover:bg-white"
            onClick={() => setIsOpen(true)}
          >
            view-templates
          </Button>
        </div>
      </Card>

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex min-h-full items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <Card
            className="relative w-full max-w-5xl overflow-hidden p-6 sm:p-8"
            // onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-emerald-700">
                  Theme templates
                </div>
                <h4 className="mt-2 text-2xl font-semibold text-slate-950">
                  Pick a new storefront layout
                </h4>
                <p className="mt-1 text-sm text-slate-600">
                  Choose a preset or jump into the custom builder to craft your
                  own layout.
                </p>
              </div>
              <Button
                className="bg-white/90 text-slate-700 ring-1 ring-slate-200 hover:bg-white"
                onClick={() => setIsOpen(false)}
              >
                Close
              </Button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {templates.map((template) => (
                <button
                  key={template.key}
                  onClick={() => {
                    if (template.key === "custom") {
                      setIsOpen(false);
                      router.push("/dashboard/custom-template");
                      return;
                    }

                    updateTemplate.mutate(template.key, {
                      onSuccess: () => setIsOpen(false),
                    });
                  }}
                  className={` overflow-hidden rounded-3xl border text-left transition hover:-translate-y-0.5 ${data.templateKey === template.key ? "border-slate-950" : "border-slate-200"}`}
                >
                  <div
                    className={`h-36 bg-linear-to-br ${template.gradient}`}
                  />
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
                    <p className="text-sm text-slate-500">
                      {template.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>
      ) : null}
    </>
  );
}
