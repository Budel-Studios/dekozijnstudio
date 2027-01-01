import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CalloutVariant = "info" | "warning" | "disclaimer";

const styles: Record<CalloutVariant, string> = {
  info: "bg-accent-soft text-ink",
  warning: "bg-accent-soft text-ink",
  disclaimer:
    "border border-border bg-bg text-muted text-sm",
};

/**
 * Highlighted info / disclaimer box.
 * Used for ISDE disclaimers, pricing notes, and legal caveats.
 */
export function Callout({
  variant = "info",
  title,
  children,
  className,
}: {
  variant?: CalloutVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "self-start rounded-md rounded-bl-none px-6 py-5",
        styles[variant],
        className,
      )}
    >
      {title && <p className="mb-1.5 font-semibold">{title}</p>}
      <div>{children}</div>
    </div>
  );
}
