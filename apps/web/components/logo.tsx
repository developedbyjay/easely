import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The Easely brand mark.
 *
 * `lockup` is the full horizontal logo (icon + wordmark + tagline) and already
 * contains the brand name, so it should not sit next to a repeated "Easely"
 * label. `mark` is the square icon on its own, for tight spaces like the
 * collapsed sidebar.
 *
 * Assets live in `apps/web/public`:
 *   easely-logo.png  — trimmed horizontal lockup
 *   easely-mark.png  — square, icon only
 */
type LogoProps = {
  variant?: "lockup" | "mark";
  className?: string;
  priority?: boolean;
};

const assets = {
  lockup: { src: "/easely-logo.png", width: 640, height: 160 },
  mark: { src: "/easely-mark.png", width: 256, height: 256 },
} as const;

export function Logo({
  variant = "lockup",
  className,
  priority = false,
}: LogoProps) {
  const asset = assets[variant];

  return (
    <Image
      src={asset.src}
      alt="Easely"
      width={asset.width}
      height={asset.height}
      priority={priority}
      className={cn(
        "w-auto object-contain",
        variant === "lockup" ? "h-9 sm:h-10" : "h-9",
        className,
      )}
    />
  );
}
