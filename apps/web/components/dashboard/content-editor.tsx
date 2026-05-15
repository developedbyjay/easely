"use client";

import { useEffect, useState } from "react";
import { Type } from "lucide-react";
import { Button, Card, Input, Textarea } from "../ui";
import { useStoreBuilder } from "@/store/store-builder";
import { useStore } from "@/hooks/use-queries";
import { Hero } from "@autostore/shared-types";
import { useUpdateHero } from "@/hooks/use-mutation";

export function ContentEditor() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {} } = useStore(activeStoreId || "");
  const updateHero = useUpdateHero(activeStoreId || "");
  const [hero, setHero] = useState<Hero | null>(null);

  useEffect(() => {
    if (data?.hero) setHero(data.hero);
  }, [data]);

  if (!activeStoreId || !hero) return null;

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
          <Type className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-950">
            Content editor
          </h3>
          <p className="text-sm text-slate-500">
            Refine the hero headline, supporting line, and CTA.
          </p>
        </div>
      </div>
      <div className="space-y-4">
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Hero title
        </label>
        <Input
          value={hero.title}
          onChange={(e) => setHero({ ...hero, title: e.target.value })}
        />
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Hero subtitle
        </label>
        <Textarea
          rows={4}
          value={hero.subtitle}
          onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
        />
        <label className="mb-1 block text-sm font-medium text-slate-700">
          CTA text
        </label>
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
