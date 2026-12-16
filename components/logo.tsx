import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Brand mark: two opposite corners that suggest an open square. The top-left
 * corner inherits currentColor, the bottom-right corner is always the accent.
 * Geometry is shared with public/brand/logo-mark.svg — keep in sync.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden focusable="false" className={cn("size-8 shrink-0", className)}>
      <path fill="currentColor" d="M0 0H40V2.44H2.44V40H0Z" />
      <path fill="var(--color-accent)" d="M64 64H24V61.56H61.56V24H64Z" />
    </svg>
  );
}

/** @deprecated Use LogoMark. Kept so older imports keep working. */
export const WindowMark = LogoMark;

/**
 * Horizontal logo, from the brand SVG files (letters are outlines, so it does
 * not depend on a font). `inverse` for dark backgrounds. Keep a quarter of the
 * mark's height free around it.
 */
export function Logo({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Kozijnstudio, naar de homepage"
      className={cn("inline-flex min-h-12 shrink-0 items-center", className)}
    >
      <Image
        src={inverse ? "/brand/logo-inverse.svg" : "/brand/logo.svg"}
        alt=""
        width={285}
        height={40}
        unoptimized
        loading={inverse ? "lazy" : "eager"}
        className="h-7 w-auto sm:h-8 xl:h-10"
      />
    </Link>
  );
}
