"use client";

import { useEffect, useState } from "react";
import { Type } from "lucide-react";
import type { HeroDto } from "@ai-storefront/shared";
import { useStoreBuilderStore } from "@/store/store-builder-store";
import { useStore, useUpdateHero } from "@/hooks/use-store-data";
import { Button, Card, Input, Textarea } from "./ui";

export function ContentEditor() {
  const activeStoreId = useStoreBuilderStore((s) => s.activeStoreId);
  const { data } = useStore(activeStoreId || undefined);
  const updateHero = useUpdateHero(activeStoreId || "");
  const [hero, setHero] = useState<HeroDto | null>(null);

  useEffect(() => {
    if (data?.hero) setHero(data.hero);
  }, [data]);

  if (!activeStoreId || !hero) return null;

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-sky-100 p-3 text-sky-700">
          <Type className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Content editor</h3>
          <p className="text-sm text-slate-500">
            Refine the hero headline, supporting line, and CTA.
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <Input
          value={hero.title}
          onChange={(e) => setHero({ ...hero, title: e.target.value })}
        />
        <Textarea
          rows={4}
          value={hero.subtitle}
          onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
        />
        <Input
          value={hero.ctaText}
          onChange={(e) => setHero({ ...hero, ctaText: e.target.value })}
        />
      </div>
      <div className="mt-6 flex justify-end">
        <Button
          onClick={() => updateHero.mutate(hero)}
          disabled={updateHero.isPending}
        >
          Save Hero Copy
        </Button>
      </div>
    </Card>
  );
}
