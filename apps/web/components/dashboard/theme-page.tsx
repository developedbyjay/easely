import { Badge, Button, Card } from "@/components/ui";
import { useRouter } from "next/navigation";

export function ThemePage() {
  const router = useRouter();
  return (
    <Card className="relative overflow-hidden p-6 sm:p-8">
      <div className="pointer-events-none absolute -right-20 -top-24 h-60 w-60 rounded-full bg-emerald-200/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-10 h-64 w-64 rounded-full bg-sky-200/50 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Badge className="bg-white/90 text-emerald-700">Theme studio</Badge>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl font-[family:'Outfit',sans-serif]">
            Shape the storefront mood in minutes
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
            Edit layout, typography, and section order without touching code.
            Build a distinct look for every store and publish instantly.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              onClick={() => router.push("/dashboard/theme")}
              className="bg-slate-950 text-white hover:bg-slate-900"
            >
              Open theme builder
            </Button>
            <Button
              className="bg-white/80 text-slate-700 ring-1 ring-slate-200 hover:bg-white"
              onClick={() => router.push("/dashboard/custom-template")}
            >
              Explore templates
            </Button>
          </div>


        </div>

        <div className="rounded-[24px] border border-white/60 bg-white/80 p-5 shadow-[0_25px_60px_-40px_rgba(15,23,42,0.5)]">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">
              Current vibe
            </div>
            <Badge className="bg-emerald-50 text-emerald-700">Editable</Badge>
          </div>
          <div className="mt-4 h-28 rounded-2xl bg-[linear-gradient(135deg,rgba(15,118,110,0.25),rgba(14,116,144,0.2))]" />
          <div className="mt-4 grid gap-3">
            <div className="rounded-2xl border border-slate-200/70 bg-white px-4 py-3">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Hero
              </div>
              <div className="mt-2 h-3 w-4/5 rounded-full bg-slate-200" />
              <div className="mt-2 h-3 w-2/3 rounded-full bg-slate-100" />
            </div>
            <div className="rounded-2xl border border-slate-200/70 bg-white px-4 py-3">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Features
              </div>
              <div className="mt-2 h-3 w-3/4 rounded-full bg-slate-200" />
              <div className="mt-2 h-3 w-1/2 rounded-full bg-slate-100" />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
