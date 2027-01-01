import Link from "next/link";
import { Logo } from "@/components/logo";
import { ArrowUpRightIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { footerGroups, legalLinks, werkgebiedLinks } from "@/lib/navigation";
import { company } from "@/data/company";
import { ContactLink } from "@/components/contact-link";

/**
 * Footer on the dark brand colour: logo, sitemap, confirmed company details
 * (data/company.ts) and the legal line. The closing call to action is the
 * contact section (CtaBlok) on the page itself, so it is not repeated here.
 */
export function SiteFooter() {
  // Bottom padding on small screens keeps the last line clear of the mobile action bar.
  return (
    <footer className="bg-dark pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-on-dark lg:pb-0" data-tone="dark">
      <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-6 lg:px-12 xl:px-16">
        {/* Columns: brand, sitemap, contact */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 border-t-2 border-on-dark/20 py-16 sm:grid-cols-3 lg:grid-cols-4 lg:py-20 xl:grid-cols-7">
          <div className="col-span-2 sm:col-span-3 lg:col-span-4 xl:col-span-2 xl:pr-10">
            <Logo inverse stacked />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-on-dark/75">
              Kozijnen vervangen in Enschede en Twente, met een voorstel waarin elk onderdeel apart staat.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-on-dark/75">
              Gewoon Puik is onderdeel van{" "}
              <Link href="/mtb-bouw" className="text-on-dark underline underline-offset-4 hover:text-accent">
                MTB Bouw
              </Link>
              , het bouwbedrijf uit Enschede voor renovatie, verbouw en aanbouw.
            </p>
            <a
              href="https://www.mtbbouw.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-on-dark/75 transition-colors hover:text-accent"
            >
              mtbbouw.com
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <p className="text-sm font-semibold text-on-dark">{group.label}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-on-dark/80 transition-colors hover:text-accent">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="text-sm font-semibold text-on-dark">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-on-dark/80">
              <li>
                <address className="not-italic leading-relaxed">
                  {company.entiteit}
                  <br />
                  {company.adres}
                  <br />
                  {company.postcodePlaats}
                  <br />
                  <span className="text-on-dark/70">
                    {company.openingstijden} · bezoek op afspraak
                  </span>
                </address>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="transition-colors hover:text-accent">
                  {company.email}
                </a>
              </li>
              <li>
                <ContactLink kind="phone" location="footer-contact" className="transition-colors hover:text-accent">
                  {company.telefoon}
                </ContactLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Werkgebied */}
        <nav aria-label="Werkgebied" className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <p className="text-sm font-semibold text-on-dark">Werkgebied</p>
          {werkgebiedLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-on-dark/75 transition-colors hover:text-accent">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Brand closer */}
        <div className="mt-14 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <p className="text-h1 font-extrabold">Zo. Gewoon puik.</p>
          <p className="text-sm leading-snug lg:pb-3 lg:text-right">
            <span className="block text-base font-extrabold">Kozijnen vervangen in heel Twente</span>
            <span className="font-semibold">Een merk van MTB Bouw</span>
          </p>
        </div>

        {/* Bottom bar: social + legal */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-on-dark/20 py-8 lg:flex-row lg:items-center">
          <div className="flex gap-2">
            <ContactLink
              kind="whatsapp"
              location="footer"
              className="flex size-12 items-center justify-center rounded-full border-2 border-on-dark/25 text-on-dark/80 transition-colors hover:bg-surface hover:text-ink"
            >
              <WhatsAppIcon className="size-5" />
              <span className="sr-only">WhatsApp</span>
            </ContactLink>
            <a
              href={company.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram van MTB Bouw"
              className="flex size-12 items-center justify-center rounded-full border-2 border-on-dark/25 text-on-dark/80 transition-colors hover:bg-surface hover:text-ink"
            >
              <InstagramIcon className="size-5" />
            </a>
          </div>
          <div className="flex flex-col items-start gap-x-5 gap-y-3 lg:flex-row lg:items-center">
            <nav aria-label="Juridisch" className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-on-dark/75 transition-colors hover:text-on-dark"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="text-sm text-on-dark/75">
              © {new Date().getFullYear()} {company.naam} · {company.entiteit} · KvK {company.kvk}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
