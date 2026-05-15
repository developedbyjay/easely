"use client";

import { BarChart3, Eye, ShoppingCart, Wallet } from "lucide-react";

import { useStoreAnalytics } from "@/hooks/use-queries";
import { useStoreBuilder } from "@/store/store-builder";
import { Card } from "../ui";

const items = [
  { label: "Views", icon: Eye, key: "views" },
  { label: "Conversions", icon: ShoppingCart, key: "conversions" },
  { label: "Revenue", icon: Wallet, key: "revenue" },
] as const;

export function AnalyticsPanel() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {} } = useStoreAnalytics(activeStoreId || "");

  if (!activeStoreId || !data) return null;

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
          <BarChart3 className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-950">Analytics</h3>
          <p className="text-sm text-slate-500">
            Track storefront health from the dashboard.
          </p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;
          const value = data?.[item.key] ?? 0;
          return (
            <div
              key={item.key}
              className="rounded-3xl bg-slate-950/95 p-5 text-white shadow-lg shadow-slate-950/30"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="text-sm text-white/70">{item.label}</div>
                <Icon className="h-5 w-5 text-white/80" />
              </div>
              <div className="text-3xl font-semibold">
                {item.key === "revenue" ? `$${value}` : value}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
