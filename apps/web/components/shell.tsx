import Link from "next/link";
import { ShoppingBag, WandSparkles } from "lucide-react";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(15,118,110,0.12),transparent_40%)]">
      <header className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/60 p-4 md:p-6">
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3 text-slate-950"
        >
          <div className="rounded-2xl bg-slate-950 p-2 text-white shadow-sm shadow-slate-950/20">
            <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide sm:text-base">
              Shopease
            </div>
            {/* Hidden on extra small screens to save space */}
            <div className="hidden text-xs text-slate-500 sm:block">
              Prompt to polished commerce
            </div>
          </div>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
          <Link
            href="/login"
            className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1.5 font-medium text-slate-700 shadow-sm sm:px-4 sm:py-2"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-3 py-1.5 font-semibold text-white shadow-sm shadow-slate-950/20 sm:gap-2 sm:px-4 sm:py-2"
          >
            <WandSparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Start Building
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
