"use client";

import { useState, useEffect } from "react";
import { Palette } from "lucide-react";
import type { ThemeDto } from "@ai-storefront/shared";
import { useStoreBuilderStore } from "@/store/store-builder-store";
import { useStore, useUpdateTheme } from "@/hooks/use-store-data";
import { Button, Card, Input } from "./ui";

export function ThemeEditor() {
  const activeStoreId = useStoreBuilderStore((s) => s.activeStoreId);
  const { data } = useStore(activeStoreId || undefined);
  const updateTheme = useUpdateTheme(activeStoreId || "");
  const [theme, setTheme] = useState<ThemeDto | null>(null);

  useEffect(() => {
    if (data?.theme) setTheme(data.theme);
  }, [data]);

  if (!activeStoreId || !theme) return null;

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
        <Input
          value={theme.primaryColor}
          onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
          placeholder="#111111"
        />
        <Input
          value={theme.secondaryColor}
          onChange={(e) =>
            setTheme({ ...theme, secondaryColor: e.target.value })
          }
          placeholder="#f8fafc"
        />
        <Input
          value={theme.accentColor}
          onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
          placeholder="#d4af37"
        />
        <Input
          value={theme.fontFamily}
          onChange={(e) => setTheme({ ...theme, fontFamily: e.target.value })}
          placeholder="Inter"
        />
      </div>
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
      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2">
          <span
            className="h-10 w-10 rounded-full border"
            style={{ background: theme.primaryColor }}
          />
          <span
            className="h-10 w-10 rounded-full border"
            style={{ background: theme.secondaryColor }}
          />
          <span
            className="h-10 w-10 rounded-full border"
            style={{ background: theme.accentColor }}
          />
        </div>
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
