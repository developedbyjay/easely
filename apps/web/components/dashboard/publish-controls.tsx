"use client";

import Link from "next/link";
import { Rocket, Globe2 } from "lucide-react";

import { useStoreBuilder } from "@/store/store-builder";
import { Button, Card } from "../ui";
import { useStore } from "@/hooks/use-queries";
import { useStoreStatus } from "@/hooks/use-mutation";

export function PublishControls() {
  const activeStoreId = useStoreBuilder((s) => s.activeStoreId);
  const { data: { data } = {} } = useStore(activeStoreId || "");

  const updateStatus = useStoreStatus();
  const currentStatus = data?.status;
  const isPublished = currentStatus === "published";
  const statusLabel = isPublished ? "Published" : "Draft";
  const statusTone = isPublished
    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
    : "border-amber-200 bg-amber-50 text-amber-700";
  const actionLabel = isPublished ? "Unpublish store" : "Publish store";
  const actionTone = isPublished
    ? "bg-slate-100 text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50"
    : "bg-slate-950 text-white hover:bg-slate-800";
  if (!activeStoreId || !data) return null;

  return (
    <Card className="overflow-hidden">
      <div className="border-b border-white/60 bg-[linear-gradient(135deg,rgba(16,185,129,0.08),rgba(255,255,255,0.92)_45%,rgba(15,23,42,0.03))] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              <Rocket className="h-3.5 w-3.5" />
              Publish controls
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Control pane for {data.businessName || "Your Store"}
            </h2>
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              Review the store status, open the public route, and switch between draft and live when you are ready.
            </p>
          </div>

          <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-sm font-medium ${statusTone}`}>
            {statusLabel}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-950">
              {isPublished ? "Your storefront is live" : "Your storefront is in draft"}
            </p>
            <p className="text-sm leading-6 text-slate-500">
              Published stores are available at the public route below.
            </p>
            <Link
              href={`/store/${data.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition hover:text-slate-950"
            >
              <Globe2 className="h-4 w-4" />
              /store/{data.slug}
            </Link>
          </div>

          <Button
            className={`min-w-36 px-5 py-3 ${actionTone}`}
            onClick={() => {
              const newStatus = isPublished ? "draft" : "published";
              updateStatus.mutate(newStatus);
            }}
            disabled={updateStatus.isPending}
          >
            {updateStatus.isPending ? "Updating..." : actionLabel}
          </Button>
        </div>
      </div>
    </Card>
  );
}
