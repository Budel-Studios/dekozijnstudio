import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CornerAccent } from "@/components/ui/corner-accent";
import { TextLink } from "@/components/ui/text-link";
import { inspiratieBeelden } from "@/data/inspiratie";

/**
 * Homepage hero: text on the left (about 40%), photo to the right edge of the
 * screen (about 60%). On mobile the text and buttons come first.
 *
 * The small line is part of the h1 on purpose: the homepage is the landing page
 * for "kozijnen vervangen in Enschede", and the large line alone does not say so.
 */
export function HeroHome({ href }: { href: string }) {
  const beeld = inspiratieBeelden.woning;
  return (
    <section aria-labelledby="hero-title" className="bg-bg">
      <div className="grid lg:min-h-[min(46rem,calc(100svh-5.5rem))] lg:grid-cols-[9fr_11fr] xl:grid-cols-[2fr_3fr]">
        <div className="flex flex-col justify-center px-5 pb-12 pt-10 sm:px-6 sm:pt-14 lg:py-16 lg:pl-12 lg:pr-8 xl:pl-[max(4rem,calc((100vw-80rem)/2))] xl:pr-12">
          <h1 id="hero-title" className="text-ink">
            <span className="label-caps mb-5 block text-muted">
              Kozijnen vervangen in Enschede<span className="sr-only">. </span>
            </span>
            <span className="block text-h1">
              Meer licht.
              <br />
              Meer thuis.
            </span>
          </h1>
          <p className="mt-6 max-w-[22rem] text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] leading-normal text-ink">
            Kozijnen die passen bij jouw woning.
          </p>
          <div className="mt-8 flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center lg:flex-col lg:items-start">
            <Button href={href} size="lg" className="w-full sm:w-auto">
              Plan een adviesgesprek
            </Button>
            <TextLink href="#materialen">Ontdek de mogelijkheden</TextLink>
          </div>
        </div>
        {/* Conceptrender, geen eigen project. */}
        <div className="relative aspect-[4/3] bg-border sm:aspect-[16/10] lg:aspect-auto">
          <Image
            src={beeld.src}
            alt={beeld.alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1280px) 60vw, (min-width: 1024px) 55vw, 100vw"
            className="object-cover"
            style={{ objectPosition: beeld.focus }}
          />
          <CornerAccent />
        </div>
      </div>
    </section>
  );
}
