import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// A caller-supplied text colour replaces the default (cn does not merge conflicts).
const hasTextColor = /(^|\s)text-(ink|on-dark|accent|muted)/;

/** Small uppercase label above a heading. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("label-caps", !hasTextColor.test(className ?? "") && "text-muted", className)}>{children}</p>
  );
}
