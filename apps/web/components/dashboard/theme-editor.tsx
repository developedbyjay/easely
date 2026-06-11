"use client";

import { useState, useEffect, useRef } from "react";
import { Palette } from "lucide-react";
import { useStoreBuilder } from "@/store/store-builder";
import { useStore } from "@/hooks/use-queries";
import { Theme } from "@easely/shared-types";
import { Button, Card, Input, Select } from "../ui";
import { useUpdateTheme } from "@/hooks/use-mutation";
import { fontFamilyOptions } from "@/lib/utils";

export function ThemeEditor() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {} } = useStore(activeStoreId || "");
  const updateTheme = useUpdateTheme(activeStoreId || "");
  const [theme, setTheme] = useState<Theme | null>();

  useEffect(() => {
    if (data?.theme) setTheme(data.theme);
  }, [data]);

  if (!activeStoreId || !theme || !data) return null;

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-amber-100 p-3 text-amber-700">
          <Palette className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Theme editor</h3>
          <p className="text-sm text-slate-500">
            Fine-tune the palette and styling tokens used by the storefront
            template.
          </p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Primary color
          </label>
          <Input
            type="color"
            className="h-6 rounded-full p-0 border-0"
            value={theme.primaryColor}
            onChange={(e) => {
              setTheme({ ...theme, primaryColor: e.target.value });
            }}
            placeholder="#111111"
          />
        </div>
        <div className="space-y-2">
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Secondary color
          </label>
          <Input
            type="color"
            className="h-6 rounded-full p-0 border-0"
            value={theme.secondaryColor}
            onChange={(e) =>
              setTheme({ ...theme, secondaryColor: e.target.value })
            }
            placeholder="#f8fafc"
          />
        </div>
        <div className="space-y-2">
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Accent color
          </label>
          <Input
            type="color"
            className="h-6 rounded-full p-0 border-0"
            value={theme.accentColor}
            onChange={(e) =>
              setTheme({ ...theme, accentColor: e.target.value })
            }
            placeholder="#d4af37"
          />
        </div>
        <div className="space-y-2">
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Font family
          </label>
          <Select
            className="h-12"
            value={theme.fontFamily}
            onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
          >
            {fontFamilyOptions.map((fontFamily) => (
              <option key={fontFamily.value} value={fontFamily.value}>
                {fontFamily.label}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div className="flex flex-col gap-1 mt-4">
        <span className="text-sm font-medium text-slate-700">
          Button radius
        </span>
        <div className="mt-4 flex gap-3">
          {(["sm", "md", "lg"] as const).map((radius) => (
            <button
              key={radius}
              onClick={() => setTheme({ ...theme, borderRadius: radius })}
              className={`rounded-full px-4 py-2 text-sm font-medium ${theme.borderRadius === radius ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-700"}`}
            >
              {radius.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 w-full flex justify-end">
        <Button
          onClick={() => updateTheme.mutate(theme)}
          disabled={updateTheme.isPending}
        >
          Save Theme
        </Button>
      </div>
    </Card>
  );
}
