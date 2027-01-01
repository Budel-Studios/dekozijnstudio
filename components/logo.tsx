import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Brand mark: a window with the light on. The frame inherits currentColor, the
 * panes are always the accent. Same geometry as public/brand/logo-mark.svg.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden focusable="false" className={cn("size-8 shrink-0", className)}>
      <rect width="64" height="64" rx="16" fill="currentColor" />
      <g fill="var(--color-accent)">
        <rect x="13" y="13" width="17" height="17" rx="4" />
        <rect x="34" y="13" width="17" height="17" rx="4" />
        <rect x="13" y="34" width="17" height="17" rx="4" />
        <rect x="34" y="34" width="17" height="17" rx="4" />
      </g>
    </svg>
  );
}

/** @deprecated Use LogoMark. Kept so older imports keep working. */
export const WindowMark = LogoMark;

/**
 * Logo from the brand SVG files (letters are outlines, so it does not depend on
 * a font). One line for the header; `stacked` for the footer and larger spots.
 * `inverse` for dark backgrounds.
 */
export function Logo({
  inverse = false,
  stacked = false,
  className,
}: {
  inverse?: boolean;
  stacked?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Gewoon Puik kozijnen, naar de homepage"
      className={cn("inline-flex min-h-12 shrink-0 items-center rounded-xs", className)}
    >
      <Image
        src={`/brand/logo${stacked ? "" : "-regel"}${inverse ? "-inverse" : ""}.svg`}
        alt=""
        width={stacked ? 377 : 794}
        height={stacked ? 169 : 108}
        unoptimized
        loading={inverse ? "lazy" : "eager"}
        className={stacked ? "h-24 w-auto" : "h-6 w-auto sm:h-7 xl:h-8"}
      />
    </Link>
  );
}
