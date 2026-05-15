import Link from "next/link";
import { ShoppingBag, WandSparkles } from "lucide-react";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(15,118,110,0.12),transparent_40%)]">
      <header className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/60 p-6">
        <Link href="/" className="flex items-center gap-3 text-slate-950">
          <div className="rounded-2xl bg-slate-950 p-2 text-white shadow-sm shadow-slate-950/20">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide">
              Auto Storefront
            </div>
            <div className="text-xs text-slate-500">
              Prompt to polished commerce
            </div>
          </div>
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link
            href="/login"
            className="rounded-full border border-slate-200/70 bg-white/80 px-4 py-2 font-medium text-slate-700 shadow-sm"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 font-semibold text-white shadow-sm shadow-slate-950/20"
          >
            <WandSparkles className="h-4 w-4" /> Start Building
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
