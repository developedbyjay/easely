import Link from "next/link";
import { ShoppingBag, WandSparkles } from "lucide-react";


export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#e0e7ff,transparent_35%),linear-gradient(180deg,#f8fafc,#eef2ff)]">
      <header className="mx-auto flex max-w-7xl items-center justify-between p-6">
        <Link href="/" className="flex items-center gap-3 text-slate-950">
          <div className="rounded-2xl bg-slate-950 p-2 text-white">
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
            className="rounded-full bg-white/80 px-4 py-2 font-medium text-slate-700 shadow-sm"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-slate-700 px-4 py-2 font-medium text-white shadow-lg"
          >
            <WandSparkles className="h-4 w-4" /> Start Building
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
