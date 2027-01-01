import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Speech bubble from the brand campaign "Het huis praat terug": round, with one
 * sharp corner at the bottom left. Holds a short remark; the answer follows
 * right below it in a large heading.
 */
export function Bubble({
  children,
  as: Tag = "span",
  tone = "light",
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  tone?: "light" | "dark" | "sky";
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "inline-block w-fit rounded-md rounded-bl-none px-5 py-2.5 text-lg font-bold leading-snug tracking-[-0.015em]",
        tone === "light" && "bg-surface text-ink",
        tone === "dark" && "bg-dark text-on-dark",
        tone === "sky" && "bg-sky text-ink",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
