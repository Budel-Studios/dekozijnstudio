import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Underlined link next to a button, or as the closing line of a block. */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "inline-flex min-h-12 items-center font-medium text-ink underline decoration-1 underline-offset-[6px] transition-colors hover:text-accent-ink hover:decoration-2",
        className,
      )}
      {...props}
    />
  );
}
