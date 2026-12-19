import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border py-3 text-center text-[1rem] font-semibold leading-tight transition-colors duration-200 [&_svg]:size-4 [&_svg]:shrink-0";

// Flat buttons, radius 4 px, at least 48 px high. Only the colour changes on
// hover. Orange always carries dark text (4.8:1), never white.
const variants: Record<Variant, string> = {
  primary: "border-transparent bg-accent text-ink hover:bg-accent-hover",
  secondary: "border-ink bg-transparent text-ink hover:bg-dark hover:text-on-dark",
  ghost: "border-transparent text-ink underline decoration-1 underline-offset-[6px] hover:text-accent-ink",
  light: "border-on-dark/50 bg-transparent text-on-dark hover:border-on-dark hover:bg-on-dark hover:text-ink",
};

const sizes: Record<Size, string> = {
  sm: "px-5",
  md: "px-6",
  lg: "min-h-14 px-7",
};

type SharedProps = {
  variant?: Variant;
  size?: Size;
  /** Shows a spinner, sets aria-busy and blocks a second click (buttons only). */
  loading?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonProps =
  | (SharedProps & ComponentProps<"button"> & { href?: undefined })
  | (SharedProps &
      Omit<ComponentProps<typeof Link>, "href"> & { href: string });

/**
 * Polymorphic button: renders a Next.js <Link> when `href` is set,
 * otherwise a native <button>.
 */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  className,
  ...props
}: ButtonProps) {
  const off = "disabled" in props && props.disabled && !loading;
  const classes = cn(
    base,
    off ? "cursor-not-allowed border-transparent bg-border text-muted" : variants[variant],
    loading && "cursor-progress",
    // A text button lines up with the text above it, so no side padding.
    variant === "ghost" ? "text-left" : sizes[size],
    className,
  );

  if ("href" in props && props.href !== undefined) {
    // Externe links openen automatisch in een nieuw tabblad.
    const isExternal = /^https?:\/\//.test(props.href);
    const externalAttrs = isExternal
      ? { target: "_blank" as const, rel: "noopener noreferrer" }
      : {};
    return <Link className={classes} {...externalAttrs} {...props} />;
  }

  const { children, disabled, ...rest } = props as ComponentProps<"button">;
  return (
    <button className={classes} {...rest} disabled={disabled || loading} aria-busy={loading || undefined}>
      {loading && (
        <span
          aria-hidden
          className="size-4 shrink-0 rounded-[50%] border-2 border-current border-r-transparent motion-safe:animate-spin"
        />
      )}
      {children}
    </button>
  );
}
