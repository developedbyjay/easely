import { cn } from "@/lib/utils";

/**
 * The Easely brand mark, drawn inline rather than loaded from `public/`.
 *
 * An <Image> pointing at a logo file renders a broken-image icon on every page
 * if the asset is missing or fails to deploy, which is exactly what happened in
 * production. Inline SVG has nothing to 404, stays crisp at any size, and adds
 * no network request.
 *
 * To use the original artwork instead, drop the file in `apps/web/public` and
 * swap `<LogoMark />` below for a next/image pointing at it.
 */
type LogoProps = {
  variant?: "lockup" | "mark";
  className?: string;
};

const BRAND_START = "#2F6BFF";
const BRAND_END = "#6D28D9";

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Easely"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <defs>
        <linearGradient
          id="easely-brand"
          x1="8"
          y1="6"
          x2="54"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={BRAND_START} />
          <stop offset="1" stopColor={BRAND_END} />
        </linearGradient>
      </defs>
      {/* the "e": a ring left open at the lower right */}
      <path
        d="M 44.44 21.19 A 13.5 13.5 0 1 0 39.3 33.4"
        stroke="url(#easely-brand)"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      <path
        d="M 21.5 22.5 H 42.5"
        stroke="url(#easely-brand)"
        strokeWidth="8.5"
        strokeLinecap="round"
      />
      {/* cart basket and wheels */}
      <path d="M 13 43 H 49 L 41.5 52.5 H 20.5 Z" fill="url(#easely-brand)" />
      <circle cx="26.5" cy="58" r="3.2" fill="url(#easely-brand)" />
      <circle cx="37.5" cy="58" r="3.2" fill="url(#easely-brand)" />
    </svg>
  );
}

export function Logo({ variant = "lockup", className }: LogoProps) {
  if (variant === "mark") return <LogoMark className={className} />;

  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-xl font-semibold tracking-tight text-[#0B1533] sm:text-2xl">
          easely
        </span>
        {/* Hidden on very small screens so the header stays on one line. */}
        <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500 sm:block">
          Build. Manage. Grow.
        </span>
      </span>
    </span>
  );
}
