import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "paper" | "soft" | "ink";

const tones: Record<Tone, string> = {
  paper: "border-t border-border bg-bg text-ink",
  soft: "border-t border-border bg-bg text-ink",
  ink: "bg-dark text-on-dark",
};

/**
 * Vertical rhythm wrapper for page sections.
 * Light sections share one off-white and are split by a thin line; "ink" is the dark
 * closing section (one per page). `tone` switches the background; `as` allows semantic tags (section/header/...).
 */
export function Section({
  children,
  className,
  tone = "paper",
  as: Tag = "section",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: Tone;
  as?: ElementType;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      data-tone={tone === "ink" ? "dark" : undefined}
      className={cn("py-section", tones[tone], className)}
    >
      {children}
    </Tag>
  );
}
