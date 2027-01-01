"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ContactLink } from "@/components/contact-link";
import { PhoneIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/** Pages where the bar would compete with the form or flow on the page itself. */
const HIDDEN_ON = ["/offerte", "/bedankt", "/project", "/configurator"];

/** Scroll distance after which the bar appears (roughly: the hero is out of view). */
const SHOW_AFTER_PX = 480;

/**
 * Mobile action bar: "Bel" + "Plan een adviesgesprek", fixed to the bottom of the
 * screen once the visitor scrolls past the hero (below the `lg` breakpoint,
 * where the header has no request button of its own). On the homepage — the
 * landing page for "kozijnen vervangen in Enschede" — the request link fills
 * in step 1 of the panel. Rendered only after hydration, so visitors without
 * JavaScript never see a bar that does nothing.
 */
export function MobieleActiebalk() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShown(window.scrollY > SHOW_AFTER_PX);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  if (HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;

  const href = pathname === "/" ? "/offerte?wens=kozijnen&situatie=vervangen" : "/offerte";

  return (
    <div
      data-actiebalk
      aria-hidden={!shown || undefined}
      inert={!shown || undefined}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 ease-out lg:hidden",
        shown ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-lg gap-2">
        <ContactLink
          kind="phone"
          location="actiebalk"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-ink px-4 text-[1rem] font-semibold text-ink"
        >
          <PhoneIcon className="size-4" />
          Bel
        </ContactLink>
        <Link
          href={href}
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-accent px-3 text-[1rem] font-bold text-ink transition-colors hover:bg-accent-hover"
        >
          Plan een adviesgesprek
        </Link>
      </div>
    </div>
  );
}
