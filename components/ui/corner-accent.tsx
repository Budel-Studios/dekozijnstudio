import { cn } from "@/lib/utils";

/**
 * The orange corner from the logo, placed on the bottom-right of a photo.
 * Use it once per screen and never on cards. The parent must be `relative`.
 */
export function CornerAccent({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute bottom-5 right-5 size-14 border-b-4 border-r-4 border-accent sm:bottom-8 sm:right-8 sm:size-20 lg:bottom-10 lg:right-12 lg:size-24 lg:border-b-[5px] lg:border-r-[5px]",
        className,
      )}
    />
  );
}
