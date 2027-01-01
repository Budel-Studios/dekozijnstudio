import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "paper" | "soft" | "ink";

const tones: Record<Tone, string> = {
  paper: "bg-bg text-ink",
  soft: "text-ink",
  ink: "bg-dark text-on-dark",
};

/**
 * Vertical rhythm wrapper for page sections.
 * "paper" is white, "soft" is a flat brand colour (butter, sky, peach in turn, see
 * globals.css), "ink" is the dark closing section (one per page). `tone` switches the background; `as` allows semantic tags (section/header/...).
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
      data-tone={tone === "ink" ? "dark" : tone}
      className={cn("py-section", tones[tone], className)}
    >
      {children}
    </Tag>
  );
}
