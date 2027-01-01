import Image from "next/image";
import { Bubble } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { Container } from "@/components/ui/container";
import { inspiratieBeelden } from "@/data/inspiratie";

/**
 * Homepage hero: slogan on the left, photo with a remark and its answer on the
 * right. On mobile the text and buttons come first.
 *
 * The small line is part of the h1 on purpose: the homepage is the landing page
 * for "kozijnen vervangen in Enschede", and the large line alone does not say so.
 */
export function HeroHome({ href }: { href: string }) {
  const beeld = inspiratieBeelden.woning;
  return (
    <section aria-labelledby="hero-title" className="bg-sky">
      <Container className="grid items-center gap-12 pb-14 pt-8 sm:pt-12 lg:min-h-[min(46rem,calc(100svh-6.5rem))] lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-16 lg:pt-6">
        <div>
          <h1 id="hero-title" className="text-ink">
            <span className="mb-4 block text-lg font-semibold tracking-normal">
              Kozijnen vervangen in Enschede<span className="sr-only">. </span>
            </span>
            <span className="block text-h1">
              Van tocht
              <br />
              naar thuis.
            </span>
          </h1>
          <p className="mt-6 max-w-[27rem] text-[clamp(1.125rem,1rem+0.5vw,1.5rem)] leading-snug text-ink">
            In je voorstel staat per onderdeel wat je betaalt. De montage regelen wij.
          </p>
          <div className="mt-8 flex flex-col items-start gap-x-8 gap-y-3 sm:flex-row sm:items-center lg:max-xl:flex-col lg:max-xl:items-start">
            <Button href={href} size="lg" className="w-full whitespace-nowrap sm:w-auto">
              Plan een adviesgesprek
            </Button>
            <TextLink href="#materialen">Ontdek de mogelijkheden</TextLink>
          </div>
        </div>
        {/* Conceptrender, geen eigen project. */}
        <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:max-h-[38rem] lg:min-h-[28rem]">
          <Image
            src={beeld.src}
            alt={beeld.alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1408px) 620px, (min-width: 1024px) 48vw, 100vw"
            className="rounded-xl object-cover"
            style={{ objectPosition: beeld.focus }}
          />
          <p className="absolute -left-2 bottom-4 flex flex-col items-start gap-2 sm:bottom-10 lg:-left-10">
            <Bubble>Mag het licht uit?</Bubble>
            <Bubble tone="dark" className="text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-extrabold">
              Dat is de zon.
            </Bubble>
          </p>
        </div>
      </Container>
    </section>
  );
}
