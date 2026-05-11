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


  if (!activeStoreId || !data) return null;

  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
          <Rocket className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Publish controls</h3>
          <p className="text-sm text-slate-500">
            Launch your store publicly or pull it back to draft while you keep
            iterating.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
        <div>
          <div className="text-sm font-semibold text-slate-950">
            Current status:{" "}
            {currentStatus === "published" ? "Published" : "Draft"}
          </div>
          <p className="text-sm text-slate-500">
            Published stores are available at the public route below.
          </p>
          <Link
            href={`/store/${data.slug}`}
            className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-slate-700"
          >
            <Globe2 className="h-4 w-4" /> /store/{data.slug}
          </Link>
        </div>
        <div className="flex gap-3">
          <Button
            className="bg-gray-100 text-slate-900 ring-1 ring-slate-200 hover:bg-slate-100"
            onClick={() => {
              const newStatus =
                currentStatus === "published" ? "draft" : "published";
              updateStatus.mutate(newStatus);
            }}
            disabled={updateStatus.isPending}
          >
            {currentStatus === "published" ? "Unpublish" : "Publish"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
