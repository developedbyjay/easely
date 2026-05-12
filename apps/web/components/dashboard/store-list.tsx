"use client";

import Link from "next/link";
import { Store, Globe2 } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { useStoreBuilder } from "@/store/store-builder";
import { useStoreList } from "@/hooks/use-queries";
import { Badge, Card } from "../ui";

export function StoreList() {
  const token = useAuthStore((s) => s.token);
  const { data, isPending } = useStoreList();
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const setActiveStoreId = useStoreBuilder((s) => s.setActiveStoreId);

  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-950">Your stores</h3>
          <p className="text-sm text-slate-500">
            Open a store to edit the theme, hero content, template, and publish
            settings.
          </p>
        </div>
      </div>
      <div className="space-y-3 max-h-100 overflow-y-auto">
        {!token ? (
          <p className="text-sm text-slate-500">Sign in to load your stores.</p>
        ) : isPending ? (
          <p className="text-sm text-slate-500">Loading stores...</p>
        ) : null}
        {data?.data?.map((store) => (
          <button
            key={store._id}
            onClick={() => setActiveStoreId(store._id as string)}
            className={`w-full rounded-3xl border p-4 text-left transition ${activeStoreId === store._id ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 bg-white hover:border-slate-300"}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className={`rounded-2xl p-2 ${activeStoreId === store._id ? "bg-white/10" : "bg-slate-100 text-slate-700"}`}
                >
                  <Store className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">{store.businessName}</div>
                  <div
                    className={`text-sm ${activeStoreId === store._id ? "text-white/70" : "text-slate-500"}`}
                  >
                    /{store.slug} · {store.templateKey}
                  </div>
                </div>
              </div>
              <Badge
                className={
                  activeStoreId === store._id
                    ? "border-white/20 bg-white/10 text-white"
                    : ""
                }
              >
                {store.status}
              </Badge>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
              <Badge
                className={
                  activeStoreId === store._id
                    ? "border-white/20 bg-white/10 text-white"
                    : ""
                }
              >
                {store.category}
              </Badge>
              <Badge
                className={
                  activeStoreId === store._id
                    ? "border-white/20 bg-white/10 text-white"
                    : ""
                }
              >
                {store.tone}
              </Badge>
              <Link
                href={`/store/${store.slug}`}
                className={`inline-flex items-center gap-1 ${activeStoreId === store._id ? "text-white" : "text-slate-700"}`}
              >
                <Globe2 className="h-3.5 w-3.5" /> View storefront
              </Link>
            </div>
          </button>
        ))}
        {!isPending && !data?.data?.length ? (
          <p className="text-sm text-slate-500">
            No stores yet. Generate your first store above.
          </p>
        ) : null}
      </div>
    </Card>
  );
}
