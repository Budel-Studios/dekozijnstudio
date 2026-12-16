import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AanvraagDrawerProvider } from "@/components/offerte/aanvraag-drawer";
import { MobieleActiebalk } from "@/components/mobiele-actiebalk";
import { organizationSchema, websiteSchema, jsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

// Manrope (SIL OFL), self-hosted: no request to Google, and the build needs no
// network. The logo is an SVG with outlined letters and does not use this font.
const manrope = localFont({
  src: "./fonts/manrope-variable.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kozijnen in Enschede en Twente | Kozijnstudio",
    template: "%s | Kozijnstudio",
  },
  description:
    "Nieuwe kozijnen in Enschede of Twente? Vergelijk materialen, bekijk onze werkwijze en plan een adviesgesprek voor jouw woning.",
  applicationName: "Kozijnstudio",
  openGraph: {
    siteName: "Kozijnstudio",
    locale: "nl_NL",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE.url] },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="nl"
      className={`${manrope.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema(), websiteSchema()) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <AanvraagDrawerProvider>
          <a
            href="#inhoud"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
          >
            Naar de inhoud
          </a>
          <SiteHeader />
          <main id="inhoud" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
          <MobieleActiebalk />
        </AanvraagDrawerProvider>
      </body>
    </html>
  );
}
