import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AanvraagDrawerProvider } from "@/components/offerte/aanvraag-drawer";
import { MobieleActiebalk } from "@/components/mobiele-actiebalk";
import { organizationSchema, websiteSchema, jsonLd } from "@/lib/jsonld";
import { SITE_URL } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

// Rebrand 2026: one Swiss grotesque for headings and body (free alternative to
// Suisse Int'l). The logo wordmark is an SVG file and does not use this font.
const grotesk = Hanken_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kozijnen in Enschede en Twente | De Kozijnstudio",
    template: "%s | De Kozijnstudio",
  },
  description:
    "Nieuwe kozijnen in Enschede of Twente? Vergelijk materialen, bekijk onze werkwijze en vraag een voorstel aan voor jouw woning.",
  applicationName: "De Kozijnstudio",
  openGraph: {
    siteName: "De Kozijnstudio",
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
      className={`${grotesk.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organizationSchema(), websiteSchema()) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-paper-soft text-ink">
        <AanvraagDrawerProvider>
          <a
            href="#inhoud"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:bg-lime focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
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
