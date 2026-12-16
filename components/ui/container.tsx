import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// 88rem = 1280 px of content plus 64 px of margin on both sides.
type ContainerWidth = "narrow" | "default" | "wide";

const widths: Record<ContainerWidth, string> = {
  narrow: "max-w-[60rem]",
  default: "max-w-[88rem]",
  wide: "max-w-[88rem]",
};

export function Container({
  children,
  className,
  width = "default",
}: {
  children: ReactNode;
  className?: string;
  width?: ContainerWidth;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-12 xl:px-16",
        widths[width],
        className,
      )}
    >
      {children}
    </div>
  );
}
