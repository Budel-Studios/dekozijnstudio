import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Brand mark "hoekprofiel": a frame corner with its rebate (sponning).
 * Outer profile inherits currentColor; inner profile is always brand lime.
 * Geometry is shared with app/icon.svg and public/brand/*.svg — keep in sync.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      focusable="false"
      className={cn("size-8 shrink-0", className)}
    >
      <path d="M5 38V5H38" fill="none" stroke="currentColor" strokeWidth="6" />
      <path d="M17 38V17H38" fill="none" stroke="var(--color-lime)" strokeWidth="6" />
    </svg>
  );
}

/** @deprecated Use LogoMark. Kept so older imports keep working. */
export const WindowMark = LogoMark;

/**
 * Wordmark + mark, as the brand SVG files (text outlined as paths, so the
 * logo does not depend on the site font). `inverse` for dark backgrounds.
 */
export function Logo({
  inverse = false,
  className,
}: {
  inverse?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="De Kozijnstudio, naar de homepage"
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      <Image
        src={inverse ? "/brand/logo-inverse.svg" : "/brand/logo.svg"}
        alt=""
        width={243}
        height={40}
        unoptimized
        loading={inverse ? "lazy" : "eager"}
        className="h-7 w-auto min-[360px]:h-8 sm:h-[2.125rem]"
      />
    </Link>
  );
}
