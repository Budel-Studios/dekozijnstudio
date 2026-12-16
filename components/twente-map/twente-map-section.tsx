"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import { TextLink } from "@/components/ui/text-link";
import { Container } from "@/components/ui/container";
import { TwenteMapFigure, useInView, useMapTour } from "@/components/twente-map/twente-map-figure";
import type { MapPlace } from "@/lib/werkgebied-kaart";
import { cn } from "@/lib/utils";

/**
 * Werkgebied section with the Twente map and the list of place pages (same
 * structure as on mtbbouw.com). List and map light up together. The list
 * holds real text links, so every page is reachable without the map.
 */
export function TwenteMapSection({
  svg,
  places,
  eyebrow = "Werkgebied",
  title,
  intro,
  id = "werkgebied",
}: {
  svg: ReactNode;
  places: MapPlace[];
  eyebrow?: string;
  title: string;
  intro: ReactNode;
  id?: string;
}) {
  const listed = places.filter((p) => p.hasPage);
  const [hovered, setHovered] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);
  const { current: tourSlug, stop } = useMapTour(
    listed.map((p) => p.slug),
    inView,
  );
  const active = hovered ?? tourSlug;

  const setActive = (slug: string | null) => {
    if (slug) stop();
    setHovered(slug);
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-20 overflow-hidden border-t border-border bg-bg text-ink"
    >
      <Container width="wide" className="py-section">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-caps text-muted">{eyebrow}</p>
            <h2
              id={`${id}-title`}
              className="mt-4 text-h2"
            >
              {title}
            </h2>
          </div>
          <div className="max-w-md text-muted lg:col-span-5 lg:justify-self-end">
            {intro}
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <nav aria-label="Kozijnen per plaats in Twente" className="order-2 lg:order-1 lg:col-span-5">
            <ul className="border-t border-border">
              {listed.map((p, i) => {
                const isActive = p.slug === active;
                return (
                  <li key={p.slug} className="border-b border-border">
                    <Link
                      href={p.href}
                      onMouseEnter={() => setActive(p.slug)}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive(p.slug)}
                      onBlur={() => setActive(null)}
                      className="group flex items-start gap-4 py-4"
                    >
                      <span
                        className={cn(
                          "label-num mt-0.5 w-7 transition-colors",
                          isActive ? "text-accent-ink" : "text-muted",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block text-lg font-medium leading-snug transition-colors",
                            isActive ? "text-accent-ink" : "text-ink",
                          )}
                        >
                          Kozijnen in {p.name}
                        </span>
                        <span className="mt-0.5 block text-sm text-muted">{p.tagline}</span>
                      </span>
                      <ArrowUpRightIcon
                        className={cn(
                          "mt-1 size-4 shrink-0 transition-all duration-300",
                          isActive ? "translate-x-0 text-accent-ink opacity-100" : "-translate-x-1 opacity-60",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <TextLink href="/werkgebied" className="mt-6">
              Heel Twente, alle plaatsen
            </TextLink>
          </nav>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
            <TwenteMapFigure svg={svg} places={places} activeSlug={active} onActiveChange={setActive} />
          </div>
        </div>
      </Container>
    </section>
  );
}
