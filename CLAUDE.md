# CLAUDE.md — Gewoon Puik (voorheen Kozijnstudio)

> Projectgeheugen voor Claude Code. Lees dit aan het begin van elke sessie. Bevat bedrijf, merk, stack, conventies en harde regels.

## Bedrijf
- **Naam:** Gewoon Puik (een merk van **MTB Bouw**, alleen voor kozijnen; tot januari 2027 "Kozijnstudio").
- **Tagline:** "De meest transparante kozijnleverancier van Nederland." *(merkclaim — onderbouwbaar houden of verdedigbaar herformuleren i.v.m. misleidende-reclameregels)*
- **Missie:** de kozijnenmarkt is ondoorzichtig; wij maken prijzen en proces volledig transparant en ontzorgen compleet.
- **Werkgebied:** start in Twente & Oost-Nederland, architectuur schaalbaar naar landelijk.
- **Doelen:** 1) leads genereren, 2) vertrouwen opbouwen, 3) klanten informeren.

## Drie pijlers (rode draad door site, branding en UX)
1. **Transparante prijzen** — kozijn-, montage-, materiaal- en bouwkundige kosten + subsidie + compleet investeringsoverzicht. Geen verborgen kosten of marges.
2. **Compleet ontzorgen** — via MTB Bouw ook bouwkundig werk: montage, levering-only, DIY-support, openingen vergroten, constructieve aanpassingen, metselwerk, lateien, binnenafwerking, renovatie. Eén bedrijf, één planning, één verantwoordelijkheid.
3. **Samen besparen** — lage overhead via AI/automatisering/slimme workflows; besparing terug naar klant. Referral: 3% per nieuwe klant, tot 25% cashback op eigen project (verwijst naar aparte voorwaarden).

## HARDE REGELS (altijd toepassen)
- **Taal:** alle UI-teksten en content in **Nederlands (nl-NL)**. Code, bestandsnamen en commentaar in Engels.
- **Prijzen:** consumentenprijzen **incl. btw**, "vanaf"/indicatie altijd duidelijk gelabeld. Prijzen, prijstabellen en montagetarieven **data/CMS-driven**, nooit hardcoded in componenten.
- **Subsidie (ISDE e.d.):** CMS-driven, voorzien van datum + disclaimer + link naar RVO. **Geen bedragen hardcoden** (regels wijzigen jaarlijks).
- **Referral:** mechaniek uitleggen, maar bedragen/voorwaarden via een los, makkelijk aanpasbaar voorwaarden-document; geen financiële claims als feit.
- **Geen verzonnen content:** ontbrekende prijzen, foto's, cijfers en levertijden als duidelijke placeholder markeren.
- **IP:** Kozijn.nl en concurrenten alleen als inspiratie/structuur gebruiken — originele teksten en eigen design, niets kopiëren.

## Merk & design system (actief sinds 1-1-2027, keuze eigenaar)
Richting: **dezelfde speelse stijl als Jimmik** (ook een merk van MTB Bouw), met een **eigen logo en eigen kleuren**. Ronde wolkjes, reusachtige antwoorden, effen kleurvlakken, één oranje ding per beeld. Vervangt het hoeklogo, antraciet/koraal en het hoekige ontwerp; oudere notities verderop over mint, lime, forest, Manrope, hoekmotief, "geen ronde hoeken" en de oude naam gelden niet meer.

- **Merknaam:** Gewoon Puik. In het logo altijd met "kozijnen" erbij, beide woorden even groot. `company.naam`; `company.vorigeNaam` ("Kozijnstudio") blijft alleen voor schema.org en de privacyverklaring. Domein is nog www.kozijnstudio.com (`lib/site.ts`).
- **Merkboek:** https://claude.ai/artifact/QwAjE6Yc9XpwfKvbTqQ5u3 (privé) en `/styleguide` (development en Vercel-previews).
- **Slogans:** kernslogan "Van tocht naar thuis.", afsluiter "Zo. Gewoon puik.", campagne "Het huis praat terug": een opmerking in een wolkje, daaronder groot het droge antwoord (hooguit vier woorden). Niemand is het mikpunt, en een grap is nooit een claim.
- **Tokens** in `app/globals.css` (`@theme`):
  | Token | Hex | Gebruik |
  |---|---|---|
  | `bg` / `surface` | `#FFFFFF` | hoofdachtergrond, wolkjes, kaarten |
  | `sky` (lucht) | `#CDE6FB` | kop van elke pagina, rustig vlak |
  | `butter` (boter) / `peach` (perzik) | `#FFE79E` / `#FFD8C6` | kleurvlakken |
  | `ink` / `dark` (nachtblauw) | `#16205C` | tekst / donkere sectie |
  | `muted` | `#4B5381` | toelichting |
  | `accent` (lampje; `accent-hover` `#FFA24D`) | `#FF8A1F` | primaire knop met **ink**-tekst, één ding per beeld. Nooit als tekst op licht (2,4:1) |
  | `accent-soft` | `#FFF3CE` | gekozen optie, opmerking |
  | `accent-ink` | `#2B3FB0` | links, cijfers en icoontjes op licht |
  | `border` / `border-strong` | `#D3DAEE` / `#6F7AA8` | lijnen / rand van velden |
  | `error` | `#B42318` | foutmelding, altijd met tekst |
- **Typografie:** Figtree, zelf gehost (`app/fonts`). Koppen 800, dicht op elkaar. Knoppen 700, menu 600. Geen hoofdletters met ruime spatiëring.
- **Vorm:** `rounded-full` voor knoppen en menubalk, `rounded-sm` (12 px) velden, `rounded-md` wolkjes, `rounded-lg` kaarten, `rounded-xl` grote foto's. Geen schaduwen of verlopen. `Section tone="soft"` wisselt vanzelf van kleur (boter, lucht, perzik); `tone="paper"` is wit; `tone="ink"` één keer per pagina (`CtaBlok`).
- **Wolkje:** `components/ui/bubble.tsx`, scherpe punt linksonder. `CtaBlok`: de vraag (`titel`) in het wolkje, `antwoord` groot eronder. **Illustraties:** `components/ui/illustraties.tsx`.
- **Logo:** `components/logo.tsx` (één regel in de menubalk, `stacked` in de footer), bestanden in `public/brand/`. De twee o's zijn ramen; in één brandt licht.
- **Hoofdactie:** overal "Plan een adviesgesprek" → `/offerte` (opent het aanvraagpaneel).
- **Menu:** Kozijnen · Werkwijze · Inspiratie · Contact (`lib/navigation.ts`), vanaf `lg` als ronde witte balk.
- **Beelden:** `data/inspiratie.ts`. Het zijn conceptrenders; altijd als conceptbeeld of sfeerbeeld benoemen. Vervangen zodra er eigen projectfoto's zijn.
- **Homepage-H1:** "Van tocht naar thuis." met "Kozijnen vervangen in Enschede" als klein eerste deel van dezelfde H1 (SEO-focus blijft).

## Tech & conventies
- **Next.js (App Router) + TypeScript + TailwindCSS.** Server Components voor content/SEO-pagina's.
- **Supabase** voor data/auth/storage (offertes, portaal, configurator-data, referral) — toe te voegen vanaf fase 4.
- Herbruikbare componenten, mobile-first responsive, WCAG AA toegankelijk (semantische HTML, alt, focus, contrast).
- SEO: per-page metadata, Open Graph, JSON-LD (`Organization`/`LocalBusiness`, `FAQPage`, `Article` voor kennisbank), sitemap.xml, robots.txt, schone URL-slugs (nl).
- Performance: `next/image`, lazy-loading, statische generatie waar mogelijk.
- CMS-ready: content (kennisbank, prijzen, subsidie) via MDX content-collecties óf Supabase-tabellen — losgekoppeld van de componenten.
- Schaalbaar voor latere modules: klantlogin, configurator, projecttracking, document-upload, planning, referral-dashboard, AI-chatbot, online inmeten, subsidiecalculator.

## SEO-doelkeywords
kozijnen · kunststof kozijnen · houten kozijnen · aluminium kozijnen · schüco kozijnen · gealan kozijnen · kozijnen plaatsen · kozijnen prijzen · kozijnen twente · kozijnen oost nederland · isde subsidie kozijnen · kozijnen offerte

## Producten (referentie)
- Materialen: PVC, hout, aluminium.
- Profielen: Schüco (primair), Gealan, Aluprof, Reynaers, Meranti (hout).
- Producten: vaste ramen, draaikiepramen, voordeuren, achterdeuren, schuifpuien/-systemen, complete beglazing.

## Vaste feiten (CMS-instelbaar)
- Inmeetservice: €49, volledig verrekend bij doorgang.
- Levertijd: vanaf ± 8 weken. Montage doorgaans binnen één week; meerdere kozijnen per dag om overlast te beperken.
- Betaling: kleine aanbetaling voor maatwerk, montage achteraf.

## Sitemap
Home · Over ons · Kunststof kozijnen · Houten kozijnen · Aluminium kozijnen · Montage · DIY · Bouwkundige aanpassingen · ISDE-subsidie · Prijzen · Referral · Projecten · Kennisbank · FAQ · Contact · Offerte aanvragen · (later) Klantportaal · (later) Configurator.

## Fasering (zie aparte fase-prompts)
1. Design system + sitemap + wireframes. 2. Marketingwebsite. 3. CMS + kennisbank. 4. Offerteflow + klantportaal. 5. Configurator. 6. Referral-dashboard + AI-assistent.
**Bouw per fase; niet alles in één keer. Stop aan het eind van elke fase en wacht op review.**

---

## Gemaakte keuzes & status (bijwerken per fase)

### Omgeving
- Projectlocatie: `C:\dev\dekozijnstudio` (bewust buiten OneDrive i.v.m. node_modules sync/locks).
- Node.js LTS (v24) + npm. Next.js 16 (App Router), React 19, **TailwindCSS v4** (CSS-based `@theme` in `app/globals.css`, géén `tailwind.config.js`).
- Let op: dit is Next.js 16 met breaking changes — zie `AGENTS.md` / `node_modules/next/dist/docs/` voor afwijkingen t.o.v. oudere versies.

### Fase 1 — afgerond (fundament)
- **Design-tokens** in `app/globals.css` onder `@theme` (kleuren ink/paper/paper-soft/wood/forest/mist + **lime `#ABE000` = MTB Bouw merkaccent**, type-schaal `display-sm|display|display-lg`, radius `card|pill`, shadow `soft`). Light-only merk (geen dark mode).
- **MTB-lime gebruikt als subtiel accent** (keuze gebruiker): logo-puntje (header + footer), lime streepje in elke `Eyebrow` (`components/ui/eyebrow.tsx`), en de tekstselectie-highlight. NB: lime heeft te laag contrast als tekst op wit → alleen als vlak/streepje/punt of op donkere achtergrond. CTA-kleur blijft `forest`.
- **Fonts** via `next/font`: **Inter** (body, `--font-inter` → `font-sans`), **Sora** (display/koppen, `--font-sora` → `font-display`).
- **Componentbibliotheek** in `components/`:
  - `ui/`: `Button` (primary/secondary/ghost · sm/md/lg · polymorf link/button), `Container`, `Section` (tone paper/soft/ink), `Card` (+Eyebrow/Title/Body), `Breadcrumbs`, `FAQ` (native `<details>`, geen client-JS), `PriceTable` (shell, data-driven rows, "vanaf" + incl. btw), `Hero` (shell), `Placeholder` + `PlaceholderTag`.
  - `site-header.tsx` (client; volledige sitemap, desktop dropdowns + mobiel menu), `site-footer.tsx`, `wireframe-stub.tsx`, `icons.tsx`.
- **Navigatie/sitemap** als single source of truth in `lib/navigation.ts`. Placeholder-copy in `lib/placeholder.ts`. Helper `cn` in `lib/utils.ts`.
- **Routes**: alle sitemap-pagina's als stubs (`/`, `/over-ons`, `/kunststof|houten|aluminium-kozijnen`, `/montage`, `/diy`, `/bouwkundige-aanpassingen`, `/isde-subsidie`, `/prijzen`, `/referral`, `/projecten`, `/kennisbank`, `/faq`, `/contact`, `/offerte-aanvragen`) + **`/styleguide`** (toont alle tokens en componenten).
- **NIET in fase 1** (volgt later): echte copy, echte prijzen, per-page SEO-metadata/OG/JSON-LD, sitemap.xml/robots.txt, CMS, Supabase/backend.

### Fase 2 — afgerond (marketingwebsite)
- Alle 16 marketingpagina's uitgebouwd met echte nl-NL copy.
- Per-page `metadata` (title, description, canonical, OG), Organization JSON-LD sitebreed, FAQPage JSON-LD op /faq.
- `data/prices.ts` (prijsdata, nooit hardcoded in components), `data/subsidie.ts` (ISDE-info, gedateerd juni 2025, disclaimer + RVO-link).
- `sitemap.xml` + `robots.txt` via Next.js App Router (`app/sitemap.ts`, `app/robots.ts`).
- Header herbouwd: glassmorphism floating header, ink top-bar met lime trust-dots, mega menu met trust-signalen (keuze gebruiker), lime underline-animatie, mobiel accordion-menu.
- Mega-menu data in `lib/mega-menu.ts`.

### Fase 3 — afgerond (CMS + kennisbank)
- **Content-laag**: MDX-bestanden in `content/kennisbank/*.mdx`, gelezen via `lib/content.ts` (gray-matter, fs). Swap-baar naar Supabase in fase 4+. How-to staat als comment in `lib/content.ts`.
- **Packages**: `next-mdx-remote` (RSC), `gray-matter`, `@tailwindcss/typography`, `remark-gfm`, `rehype-slug`, `rehype-autolink-headings`.
- **11 kennisbank-artikelen** (nl-NL, SEO-geoptimaliseerd): wat-kosten-kozijnen, pvc-hout-aluminium, isde-subsidie-kozijnen, zelf-kozijnen-plaatsen, levensduur-kozijnen, hr-plus-plus-triple-glas, montageproces, bouwkundige-aanpassingen-kozijnen + (juli 2026) kozijnen-en-vergunningen (categorie "Regelgeving"), condens-op-ramen, kozijnen-onderhouden.
- **Sitemap bevat artikelen**: `app/sitemap.ts` voegt alle kennisbank-slugs toe via `getAllArticles()` (lastModified = artikeldatum) — nieuwe artikelen verschijnen automatisch in sitemap.xml.
- **Artikel-template** (`app/kennisbank/[slug]/page.tsx`): MDXRemote rendering, TOC sidebar (desktop, `components/kennisbank/article-toc.tsx`), Article JSON-LD + BreadcrumbList JSON-LD, gerelateerde artikelen (`components/kennisbank/related-articles.tsx`), in-article CTA box.
- **Kennisbank-index** (`app/kennisbank/page.tsx`) is volledig dynamisch — lees `getAllArticles()` uit content-laag, gegroepeerd per categorie.
- **TOC-extractie**: `lib/toc.ts` — parst `## / ###` headings, genereert IDs conform github-slugger (matcht rehype-slug output).
- **Article JSON-LD**: `articleSchema()` toegevoegd aan `lib/jsonld.ts`.
- **Typography**: `@tailwindcss/typography` geladen via `@plugin` in globals.css, custom prose-overrides voor brand-kleuren (lime bullets, forest links, Sora headings).
- Nieuw artikel toevoegen: maak `content/kennisbank/<slug>.mdx` met verplichte frontmatter (title, description, date, category, related, readTime, keywords). Pagina verschijnt automatisch.

### Fase 4 — afgerond (offerteflow, vereenvoudigd)
- **Scope-wijziging (keuze gebruiker):** GEEN Supabase, GEEN klantlogin/portaal, GEEN checkout. Alleen een meerstaps offerteformulier dat per **SMTP** naar de mailbox mailt. Facturatie gebeurt apart via het boekhoudsysteem.
- **Wizard** (`components/offerte/offerte-wizard.tsx`, client): 6 stappen — product → maat/aantal → uitvoering → bouwkundig → contact → samenvatting. Per-stap validatie, progress-bar (lime), successcherm. Honeypot-veld tegen spam.
- **Validatie**: zod v4 schema in `lib/offerte-schema.ts` (gedeeld client + server). AVG: minimale data + verplicht privacy-akkoord.
- **Verzending**: `lib/email.ts` (Nodemailer, `import "server-only"`), aangeroepen via server action `app/offerte-aanvragen/actions.ts`. Reply-to = e-mail van de klant. Nette HTML-mail in brand-stijl. Niets wordt opgeslagen — de e-mail is het record.
- **Config** via env (`.env.example` → `.env.local`): `SMTP_HOST/PORT/SECURE/USER/PASS`, `OFFERTE_FROM_EMAIL`, `OFFERTE_TO_EMAIL`. Zonder config: server action logt reden en geeft nette foutmelding. Setup-gids: `docs/offerteformulier-setup.md`.
- **Packages toegevoegd**: `nodemailer`, `@types/nodemailer`, `zod`, `server-only`.
- **Nog te doen door gebruiker**: `.env.local` invullen met SMTP-gegevens om live te versturen; daarna testen via `/offerte-aanvragen`.

### Fase 5 — afgerond (kozijnconfigurator)
- **Eigen module/route** `/configurator` (`components/configurator/configurator.tsx`, client). 7 stappen: materiaal+profiel → producttype → afmetingen → glas → afwerking+opties → uitvoering → resultaat. Voortgangsbalk (lime) + **live samenvatting-sidebar** met meelopende richtprijs.
- **Config-driven prijsmodel**: data in `data/configurator.ts` (PLACEHOLDER richtprijzen, incl. btw — vervangen vóór livegang), pure berekening in `lib/configurator-price.ts` (basis = materiaal × producttype-factor, + glas/m², + afwerking-%, + opties/stuk, + montage/stuk, × aantal). Richtprijs met prominente disclaimer (niet bindend; echte prijs na inmeting).
- **Koppeling met offerteflow (fase 4)**: `lib/configurator-handoff.ts` schrijft een handoff-object (prefill + leesbare samenvatting incl. richtprijs) naar `sessionStorage` (key `kozijn-configuratie`). De offerte-wizard leest dit on mount, prefilt materiaal/producttype/aantal/uitvoering, toont een "configuratie geladen"-banner, en stuurt de volledige samenstelling mee in de e-mail (nieuw optioneel veld `configuratie` in `lib/offerte-schema.ts`, gerenderd in `lib/email.ts`). GEEN Supabase (conform fase 4-scope).
- **Navigatie**: `/configurator` toegevoegd aan header (direct links) + footer (infoLinks) + sitemap.

#### Fase 5+ — live tekening & kleuren (uitbreiding, keuze gebruiker, Kozijn.nl-stijl)
- **Live SVG-tekening** `components/configurator/kozijn-preview.tsx`: schematisch 2D-aanzicht dat live meebeweegt met de configuratie. Reflecteert producttype (indeling + opening-symbolen: draaikiep-driehoeken, schuifpui-pijl, vouwwand-panelen, deurpaneel+greep), materiaal (**profieldikte** via `PROFIEL_DIKTE` in data — aluminium dunner, kunststof/hout dikker), afmetingen (verhouding + maatlijnen in cm), en kleur (profielkleur). Staat in de sticky sidebar; op mobiel bovenaan (CSS `order`).
- **Kleurenpalet met echte swatches**: `CONFIG_AFWERKING` vervangen door **`CONFIG_KLEUREN`** in `data/configurator.ts` — elk met `hex`, `ral`, `category` (standaard/ral/hout) en `surchargePct`. De config-stap "Afwerking" heet nu "Kleur" en toont kleurrondjes gegroepeerd per categorie. Veld `KozijnConfig.afwerking` → **`kleur`** (in price + handoff + component bijgewerkt).
- Supabase blijft offline (keuze gebruiker): "eerst alles offline, later bekijken of een database nodig is".

#### Productcatalogus / "webshop" (keuze gebruiker, Kozien.nl-model)
- **Doel**: laagdrempelige webshop-achtige instap die doorlinkt naar de configurator (geen checkout/betaling).
- **Preset-data** in `data/preset-configuraties.ts`: ~50 voorgeconfigureerde samenstellingen, gegroepeerd in families (Vast glas, Draaikiepraam, Openslaande ramen, Valramen, Tuindeuren, Voordeuren, Achterdeur, Schuifpuien) met een `categorie` (ramen/deuren/schuifpuien). Elke preset is een **layout-boom** (`Cell`) + een `configType` (dichtstbijzijnde CONFIG_PRODUCTTYPES-waarde voor prijs + "Stel samen"). **"Vanaf"-prijzen** via `presetVanafPrice()` (computePrice met kunststof · HR++ · wit · zonder montage op standaardmaat) — richtprijs incl. btw, PLACEHOLDER met disclaimer. Géén hardcoded prijzen.
- **Compositie-tekening** (`components/configurator/preset-preview.tsx`): recursieve SVG-renderer die elke layout-boom tekent (zijlichten, bovenlichten, meerdere vlakken, dubbele draaikiep, deuren) op een **vast canvas zonder maatlijnen** → alle kaartplaatjes even groot. De configurator zelf gebruikt nog `kozijn-preview.tsx` (enkelvoudig, mét maatlijnen).
- **Productkaart** (`components/catalog/preset-card.tsx`): `PresetPreview` in een vaste-hoogte beeldvak + naam + "vanaf"-prijs. Klik → `/configurator?type=<configType>`.
- **Routes**: `/producten` (hub met 3 categoriesecties) + `/producten/[categorie]` (ramen/deuren/schuifpuien, SSG). 
- **Deep-link voorselectie**: `app/configurator/page.tsx` is nu async, leest `searchParams.type`, valideert tegen CONFIG_PRODUCTTYPES en geeft `initialProducttype` door; `Configurator` toont dan een "Gekozen product"-banner en preselecteert het type. (configurator-route is hierdoor dynamic ƒ).
- **Homepage**: `components/catalog/featured-products.tsx` ("Meest gekozen / Populaire producten") met de `featured`-producten.
- **Navigatie**: productcategorieën toegevoegd aan het **Kozijnen mega menu** (`lib/mega-menu.ts`, CTA → /producten) + footer `productLinks` + sitemap.
- **Geen verzonnen reviews/sterren** (CLAUDE-regel) — bewust weggelaten.

#### MTB Bouw-verwijzing (keuze gebruiker: sterk + eigen pagina)
- **Doel**: De Kozijnstudio sterk positioneren als onderdeel van **MTB Bouw** (moederbedrijf + betrouwbare bouwpartner voor renovatie/verbouw). Uitgelichte diensten (keuze gebruiker): **Verbouw & Renovatie** en **Aan- & Uitbouw**. Diensten ontleend aan mtbbouw.com — geen verzonnen claims.
- **Content-data**: `data/mtb-bouw.ts` (MTB_URL, featured services, volledige dienstenlijst, klantvoordelen).
- **Herbruikbaar blok**: `components/mtb-bouw-band.tsx` met `tone`-prop (paper/soft/ink, incl. dark-variant). Geplaatst op **home** (tone ink), **montage** en **bouwkundige-aanpassingen** (tone paper) — telkens vóór de slot-CTA.
- **Eigen pagina** `/mtb-bouw` (`app/mtb-bouw/page.tsx`): partnerschap, uitgelichte diensten + volledige lijst (pills), klantvoordelen, CTA's naar mtbbouw.com en offerte.
- **Navigatie**: toegevoegd aan Diensten mega menu (`lib/mega-menu.ts`), footer companyLinks, en de **footer-brandkolom** met een echte link-box naar /mtb-bouw + mtbbouw.com. Op /over-ons een extra "Over het partnerschap"-knop. Sitemap bijgewerkt.

#### Checkout-offerte `/offerte` + dynamische montage + ISDE (keuze gebruiker)
- **Doel**: checkout-achtige offertepagina (kozien.nl-logica, eigen uitvoering) met volledig prijsoverzicht. **Geen betaling** — verstuurt per SMTP (zoals fase 4). Coëxisteert met het korte formulier (`/offerte-aanvragen` blijft als 'snelle offerte').
- **Flow**: configurator-CTA routet nu naar **`/offerte`** (i.p.v. /offerte-aanvragen). Handoff (`lib/configurator-handoff.ts`) bevat nu ook de volledige `config` (KozijnConfig) naast prefill + summary, via sessionStorage.
- **Onderhoudbare montage-prijslijst**: **`data/montage-prijslijst.json`** (door eigenaar zelf te bewerken; admin-scherm later met backend). Prijzen **excl. btw**; site toont **incl. btw**. Doc: `docs/montage-prijslijst-onderhoud.md`. Logica in `lib/montage.ts` (laden, `montagePrefill(config)` slim voorinvullen uit configuratie, `computeMontage`).
- **Berekening**: `lib/checkout.ts` — `computeCheckout(config, aantallen)` combineert productprijs (configurator, excl. configurator-montage) + montage (prijslijst) + **ISDE**. Btw consistent: subtotaal/btw/totaal, alles incl. btw getoond met "waarvan btw".
- **ISDE-sectie (automatisch)**: `computeIsde(config)` o.b.v. glas-m² × tarief uit `data/subsidie.ts` → `isdeBerekening` (PLACEHOLDER tarieven `ratePerM2` hr-plus/triple, `minM2`, gedateerd + disclaimer + RVO-link). Alleen bij HR++/triple. **Verwijst altijd naar MTB Bouw** voor de wettelijke combinatie-eis (andere isolatiemaatregelen) — link naar /mtb-bouw. Toont minimum-drempelwaarschuwing.
- **UI**: `components/offerte/checkout.tsx` (client) — 4 secties (product / montage / ISDE / gegevens) + sticky prijsoverzicht. Klant past montage-aantallen aan (voorin­gevuld). Skeleton in productblok tot config uit sessionStorage geladen is (geen hydration-mismatch).
- **Verzending**: server action `app/offerte/actions.ts` → `sendCheckoutEmail` in `lib/email.ts` (herberekent server-side, nette HTML-mail met klant + configuratie + montage-regels + uren + volledig prijsoverzicht). `/offerte` is `robots: noindex` (flow-pagina).

#### Project-mandje, montage in configurator, betaalsplitsing & Aanbrengbonus (keuze gebruiker)
- **Montage volledig in de configurator**: nieuwe stap "Montage" (volledige prijslijst-regels, vooringevuld via `montagePrefill`, bevroren zodra de klant iets aanpast). DIY/levering → geen montage. Gedeelde componenten: `components/offerte/montage-editor.tsx` en `components/offerte/price-summary.tsx` (gebruikt in configurator én /offerte). Configurator-zijbalk toont nu het **volledige live prijsoverzicht**.
- **/offerte = "Jouw project" (mandje)**: toont kozijn + montage per onderdeel + ISDE + volledig prijsoverzicht. Handoff (`configurator-handoff.ts`) draagt nu ook `montageAantallen` mee.
- **Betaalmodel** (`computeCheckout` in `lib/checkout.ts`): **bruto** (product + montage incl. btw, = wat aan ons betaald wordt), **ISDE** als aparte RVO-teruggave → **netto investering**. **Aanbetaling** = `AANBETALING_KOZIJN_AANDEEL` (0.8) × kozijnprijs (in `data/prices.ts`; naar de klant altijd als "aanbetaling voor maatwerkproductie"). **Restant bij oplevering** = bruto − aanbetaling. Email (`sendCheckoutEmail`) toont bruto/netto/aanbetaling/restant.
- **Referral → "Aanbrengbonus"**: route `/referral` hernoemd naar **`/aanbrengbonus`** (oude verwijderd). Nadruk: draag **binnen 12 maanden** (aanbrengjaar) iemand aan → 3% per klant, tot 25% cashback. Bijgewerkt: navigatie (companyLinks), sitemap, home-pijler.
- **Mega menu hover definitief gefixt**: `onMouseLeave`/`onMouseEnter` staan nu op het hele `<header>` (paneel is DOM-kind van header → hoveren ervan triggert nooit sluiten). Directe links sluiten het paneel bij hover. Plus klik-om-te-openen op de triggers (touch-vriendelijk) en sluiten bij navigatie. Sluit-vertraging 160 ms als extra marge.
- NB: na het verwijderen van een route de stale typecache opruimen (`.next/types`, `.next/dev/types`) en dev-server herstarten, anders faalt `next build` op een verwijzing naar de oude route.

#### Juridische pagina's (concept, te toetsen)
- **Pagina's**: `/privacy` (AVG-privacyverklaring), `/algemene-voorwaarden`, `/cookiebeleid`, `/aanbrengbonus-voorwaarden`. Gedeelde lay-out `components/legal/legal-layout.tsx` met **concept-disclaimer** (juridisch te toetsen vóór livegang) + prose-styling.
- **Bedrijfsgegevens** centraal in `data/company.ts` — PLACEHOLDER-velden (KvK, adres, e-mail, telefoon) tussen [haken], nog invullen. `LEGAL_LAST_UPDATED` voor de datum.
- **Koppelingen**: footer-onderbalk toont nu de juridische links (`legalLinks` in `navigation.ts`); privacy-consent in offerte-wizard én checkout linkt naar `/privacy`; aanbrengbonus-pagina linkt naar de voorwaarden. Sitemap bijgewerkt.
- **Belangrijk**: dit zijn concepten met placeholders — geen verzonnen juridische feiten als definitief; laat toetsen door een jurist en vul bedrijfsgegevens in.

#### Lokale SEO-landingspagina's (regio)
- **Routes**: `/kozijnen-twente` (regio-hub) + plaatspagina's `/kozijnen-enschede`, `/kozijnen-hengelo`, `/kozijnen-almelo`, `/kozijnen-oldenzaal`, `/kozijnen-haaksbergen` — statisch, gericht op "kozijnen twente"-achtige zoektermen.
- **Data-driven**: alle content per pagina in `data/regio.ts` (`REGIO_PAGINAS`); gedeelde template `components/regio/regio-pagina.tsx` (hero, lokale USP's, werkgebied-chips, materialen, unieke lokale context, FAQ + FAQPage/Breadcrumb JSON-LD, CTA).
- **Interne links**: werkgebied-chips die zelf een landingspagina hebben worden automatisch links (naam-match in de template) — de Twente-hub linkt zo naar alle plaatspagina's.
- **Anti-doorway-regel**: lokale alinea's en FAQ zijn per pagina uniek geschreven — nooit gedeelde lappen tekst hergebruiken bij nieuwe plaatsen. Elke stad heeft een eigen invalshoek (Hengelo: bouwperiodes/beschermd stadsgezicht 't Lansink; Almelo: naoorlogse verduurzaming + West-Twente; Oldenzaal: binnenstad + Noordoost-Twente; Haaksbergen: vrijstaand/buitengebied/schuifpuien).
- **Nieuwe plaats toevoegen** = entry in `data/regio.ts` + dun page-bestand `app/kozijnen-<plaats>/page.tsx` + regel in `app/sitemap.ts` + link in `werkgebiedLinks` (`lib/navigation.ts`, footer "Werkgebied").
- Projectfoto's per regio zijn nog Placeholder — echte foto's volgen.

#### Bedrijfsgegevens ingevuld (keuze gebruiker: MTB Bouw-gegevens "voor nu")
- `data/company.ts`: **entiteit = MTB Bouw B.V.** (De Kozijnstudio = handelsnaam; eigen B.V. mogelijk later), adres Heersenkampweg 5, 7546 PG Enschede, tel 053 206 50 71, WhatsApp +31 6 42 99 70 18, openingstijden ma–vr 08:00–17:00. **Btw-nummer nog placeholder** (niet gerenderd op de site).
- Juridische pagina's (privacy, algemene voorwaarden) tonen nu "handelsnaam van MTB Bouw B.V." — dubbele "(onderdeel van MTB Bouw)" verwijderd.
- **Organization/LocalBusiness JSON-LD** (`lib/jsonld.ts`) gevuld met echt adres, telefoon, e-mail, openingstijden, Instagram en uitgebreid `areaServed` — goed voor lokale SEO.
- **Contactpagina** geactualiseerd: stale "formulier volgt in fase 4"-melding vervangen door direct contact (mail/WhatsApp-knoppen + offerte/configurator-CTA), WhatsApp- en adreskaart toegevoegd, locatiesectie toont het echte adres (bezoek op afspraak). Kaart-embed nog Placeholder.
- **Fase 6 geparkeerd** (keuze gebruiker) en **richtprijzen configurator volgen later** — content eerst.

@AGENTS.md

#### Logo "hoekprofiel" (okt 2026) — VERVALLEN, zie "Merk & design system" bovenaan
- **Beeldmerk**: kozijnhoek met sponning — buitenste L in `currentColor` (ink / paper), binnenste L altijd `lime`. Geometrie (viewBox 40): `M5 38V5H38` + `M17 38V17H38`, stroke 6, rechte uiteinden.
- **Woordmerk**: "de **kozijn**studio" in kleine letters, Bricolage Grotesque 500/800, tracking −0.03em, als paden in de SVG-bestanden. Component: `components/logo.tsx` toont `public/brand/logo.svg` / `logo-inverse.svg` (dus los van het sitefont); `LogoMark` = alleen het beeldmerk. Sinds de rebrand (15-12-2026) is de donkere kleur `#15302B`.
- **Bestanden**: `public/brand/logo.svg`, `logo-inverse.svg`, `logo-mark.svg`, `logo-mark-inverse.svg` (tekst als paden, font-onafhankelijk). App-iconen: `app/icon.svg` + `app/favicon.ico` (ink tegel, wit/lime merk), `app/apple-icon.png`, sitebreed deelbeeld `public/og/default.jpg` (via `lib/seo.ts`), logo voor schema `public/brand/logo-512.png`.
- **Header**: volledig desktopmenu vanaf `xl` (1280px); daaronder hamburgermenu (bij `lg` paste het menu niet meer).
- **Opschoning**: interne `TODO:`-notities in `data/kozijnen-gids.ts` worden niet meer getoond (gestript in `product-specs.tsx`, rij verborgen als er niets overblijft — de data blijft de checklist). Footer-claim vervangen door "Kozijnen met transparante prijzen, van inmeten tot montage." `/styleguide` op noindex. Lint schoon.

#### SEO-herbouw P0 (29-10-2026, op basis van de SEO-strategie (privé, in het claude.ai-project KozijnStudio: `claude/seo-strategie-2026-10.md`)) — gaat vóór eerdere afwijkende notities hierboven
- **Strategie (intern, nooit publiceren):** de SEO-strategie (privé, in het claude.ai-project KozijnStudio: `claude/seo-strategie-2026-10.md`). **Schrijfwijzer (bindend):** `docs/schrijfwijzer.md` — **je-vorm**, merknaam "Kozijnstudio", primaire actie overal **"Plan een adviesgesprek" → `/offerte`**.
- **Feitenregister:** `data/feiten.ts` (`verified` / `needs_confirmation`). Alleen `verified` claims mogen publiek. Gebruik `feit(key)` / `isVerified(key)` in componenten. Nu nog onbevestigd: inmeetservice € 49, levertijd, montageduur, montage door MTB Bouw, montageprijslijst, profielen/keurmerken, montagescope-status, reactie- en offertetermijnen.
- **Modules:** `MODULES` in `lib/site.ts` (configurator, aanbrengbonus, plaatspagina's aan; DIY uit). Uitgeschakelde modules → `notFound()`, buiten menu en sitemap. `SHOW_INTERNAL_PAGES` → styleguide/hero-opties alleen in development.
- **URL's:** zie `docs/seo-migratie.md` (redirects in `next.config.ts`). `/kosten`, `/subsidie`, `/kennis/<slug>`, `/werkgebied` + `/werkgebied/<plaats>` (data-driven via `data/regio.ts`, één dynamische route), `/offerte` = 3-staps formulier, `/project` = configurator-mandje (noindex), `/bedankt` (noindex). Homepage bedient "kozijnen Enschede" — géén aparte Enschede-pagina.
- **Metadata:** altijd via `pageMetadata()` uit `lib/seo.ts` (title zonder merk; template voegt " | Kozijnstudio" toe; complete OG/Twitter met `/og/default.jpg`; absolute self-canonical via metadataBase). Sitemap (`app/sitemap.ts`) bevat alleen publiceerbare 200-URL's, `lastModified` = echte inhoudsdatum.
- **Structured data:** organisatie met vaste `@id` `${SITE_URL}/#organization` (`HomeAndConstructionBusiness`, handelsnaam + legalName MTB Bouw B.V.). Breadcrumbs per pagina, Article voor kennis. **Geen FAQPage-schema** (Google toont geen FAQ-resultaten meer) en geen eigen review/rating-schema.
- **Header/footer:** klein menu (Kozijnen · Montage en werkwijze · Kosten · Over ons) via `lib/navigation.ts`; alle menulinks staan in de server-HTML (dropdowns met `hidden`, niet uit de DOM).
- **Aanvraag:** `components/offerte/voorstel-form.tsx` (wens → situatie → contact, foto's optioneel, client-side verkleind, max 6) → server action `app/offerte/actions.ts` → `sendVoorstelEmail` (foto's als mailbijlage, niets opgeslagen). Succes pas na SMTP-acceptatie → `/bedankt`.
- **Meetplan:** `lib/track.ts` pusht alleen naar `window.dataLayer` (geen tool actief, geen cookies): `form_start`, `generate_lead` (na backendbevestiging), `click_phone`, `click_whatsapp` (via `components/contact-link.tsx`). Nooit persoonsgegevens meesturen.
- **Subsidie:** `data/subsidie.ts` gecontroleerd op rvo.nl op 29-10-2026; **geen bedragen** zolang `isdeBerekening.tarievenGecontroleerd` false is (ook niet in configurator/project). Elk kwartaal en vóór 1 januari opnieuw controleren.
- **Bewijs:** `data/projecten.ts` (alleen echte cases met toestemming; leeg = /projecten 404) en `data/prijsvoorbeelden.ts` (alleen gecontroleerde calculaties; leeg = sectie verborgen).
- **Montage-scope:** `data/montage-scope.ts` + `components/montage/scope-tabel.tsx`; statuskolom pas zichtbaar na `montagescope` verified.
- **Releasechecklist:** `docs/releasechecklist.md`.
- **Aanvraagpaneel (29-10-2026, keuze gebruiker: "zelfde als MTB Bouw"):** `components/offerte/aanvraag-drawer.tsx` — slide-over van rechts (nagebouwd op de offerte-drawer van mtbbouw.com), met `VoorstelForm variant="drawer"`. Provider in `app/layout.tsx`. **Elke same-site link naar `/offerte` opent het paneel** (capture-listener; crawlers/no-JS volgen gewoon de link; uitzondering per link met `data-no-drawer`; op /offerte zelf blijft het inline formulier). Succes = bedankscherm in het paneel; formulier blijft bewaard bij sluiten tot er verstuurd is.
- **Preview via GitHub Codespaces:** `.devcontainer/devcontainer.json` (Node 24, `npm ci`, start `npm run dev`, opent poort 3000). `next.config.ts` staat alleen binnen een codespace (`CODESPACES=true`) de `*.app.github.dev`-host toe voor dev-assets en server actions. Mail in de preview werkt alleen met `RESEND_API_KEY` + `MAIL_FROM` als Codespaces-secrets.
- **Mail:** `lib/mail-transport.ts` — Resend (zelfde sleutel en afzenderdomein als de MTB Bouw-site: `RESEND_API_KEY`, `MAIL_FROM=website@mtbbouw.com`), SMTP als fallback. **Leads gaan voorlopig naar info@mtbbouw.com** (`company.email`; ander adres via `OFFERTE_TO_EMAIL`). Klant met e-mailadres krijgt een bevestigingsmail; mislukte bevestiging laat de aanvraag niet falen.
- **MTB Bouw-opbouw (30-10-2026, keuze gebruiker: "zelfde opbouw als MTB Bouw", zodat herkenbaar is dat de site van MTB Bouw is):** header en footer volgen de structuur van mtbbouw.com. **Header** (`components/site-header.tsx`): één lichte balk (h-16, max-w 96rem, geen topbalk meer), logo + label "Een merk van MTB Bouw" (→ /mtb-bouw), menu direct naast het logo met lime onderstreep bij open groep, mega-menu met intro-kolom (`NavGroup.intro` in `lib/navigation.ts`) en genummerde links (01, 02 …), rechts "Vraag een voorstel" + telefoonknop; "Jouw project" pas vanaf 2xl. Mobiel: "Bel" (onder 380px alleen icoon) + "Menu" met schermvullend accordeonmenu. **Footer** (`components/site-footer.tsx`): ink met lime lijn, grote afsluiter "Klaar voor nieuwe kozijnen? ↗" (opent het aanvraagpaneel), kolommen met mono-koppen + contactkolom, werkgebied, onderbalk met WhatsApp/Instagram en juridische regel. Labelstijl als op mtbbouw.com: utilities `label-mono` en `label-num` onderaan `app/globals.css`. NB: na het toevoegen van een `@utility` de dev-cache (`.next/dev`) wissen als de klasse niet verschijnt. Lokaal bouwen zonder Google Fonts-toegang: `next build --webpack` met `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` (alleen ter controle).
- **Hoekig ontwerp (31-10-2026, keuze gebruiker: "een kozijn is altijd vierkant", aansluiting op MTB Bouw):** geen ronde hoeken meer. In `app/globals.css` is de radius-schaal van Tailwind leeggemaakt (`--radius-*: initial`), dus `rounded-sm … rounded-4xl` bestaan niet; gebruik ook geen `rounded-full` of `rounded-[…]` (uitzondering: decoratieve blur-vlakken op de interne hero-optiespagina). Knoppen (`components/ui/button.tsx`) zijn vlak met een harde hover (geen zwevende schaduw of translate); kaarten worden gescheiden door `border-mist`, hover = `hover:border-ink/40`. Ook de HTML-mails zijn hoekig. Vervangt de oudere "REBRAND"-notitie over `[class*="rounded"]`.
- **Twente-kaart (31-10-2026, keuze gebruiker: "zelfde idee als MTB Bouw"):** dezelfde kaart als mtbbouw.com — data `lib/twente-map-data.ts` + wegenlaag `public/images/twente-wegen.svg` (CBS/PDOK + OpenStreetMap, ODbL; bronvermelding staat zichtbaar onder de kaart; genereren in de MTB-repo met `scripts/simplify-twente-map.py`). Componenten in `components/twente-map/`: `TwenteMapSvg` (server, elke gemeente een echte `<a href>`), `TwenteMapFigure` (client: hover/focus/rondleiding, tooltip), `TwenteMapSection` (donkere homepagesectie met genummerde plaatslijst). Links via `lib/werkgebied-kaart.ts` (`mapPlaces`): Enschede → `/` (op de homepage `#kozijnen-enschede`), plaatsen met pagina → `/werkgebied/<plaats>` (tagline = `kaartRegel` in `data/regio.ts`), overige gemeenten → `/werkgebied`. Kaart staat op de homepage en in de hero van `/werkgebied` (rondleiding) en elke plaatspagina (eigen gemeente licht op, `aria-current`). Kaartstijl onderaan `app/globals.css` (land = ink, actief = lime, vierkante markers).
- **Enschede-SEO (31-10-2026):** homepage blijft de Enschede-pagina (geen `/kozijnen-enschede`). Homepage-sectie `#kozijnen-enschede` met adres, stadsdelen/kernen en woningtypen per bouwperiode; `components/regio/lokaal-blok.tsx` (eigen tekst per pagina, gedeelde plaatslinks) op `/kunststof-kozijnen` (de versie voor vervangen is opgegaan in de homepage); footer-werkgebied begint met "Enschede" → `/`; `areaServed` = Enschede + plaatspagina's + Twente. Analyse en to-do's voor Robbert (Bedrijfsprofiel, foto's, projecten, link vanaf mtbbouw.com): `claude/seo-analyse-enschede-2026-10.md` in het claude.ai-project (intern, niet in de repo).
- **SEO-focus "kozijnen vervangen in Enschede" (1-11-2026, keuze gebruiker: "volledig richten op kozijnen vervangen in Enschede, de rest komt later") — gaat vóór eerdere notities over de homepage:** de **homepage is de landingspagina** voor die zoekopdracht (title/H1 "Kozijnen vervangen in Enschede", `Service`-schema `serviceSchema()` in `lib/jsonld.ts`). De oude pagina `/kozijnen-vervangen` is samengevoegd in de homepage en stuurt door naar `/` (308, `next.config.ts`). Homepagesecties met ankers: `#wanneer-vervangen`, `#zo-gaat-het`, `#kozijnen-enschede`. Interne links over vervangen wijzen naar `/` of die ankers (nooit meer naar `/kozijnen-vervangen`). Menu: **Kozijnen vervangen** (eerste groep, eerste link = `/`) · Materialen · Kosten · Over ons; footer idem. `/kosten` heet "Kosten kozijnen vervangen, inclusief montage" (sinds 16-12-2026). Maak géén tweede pagina die op "kozijnen vervangen (in Enschede)" mikt; andere pagina's ondersteunen met links. Meetpunt: in Search Console moet `/` de pagina zijn die op "kozijnen vervangen enschede" verschijnt.
- **Aanvragen, toegankelijkheid en homepage (16-12-2026, keuze gebruiker: "fase 1 + 2" uit de interne analyse, plus de rebrand uit dit bestand als leidend merk):**
  - **Rebrand actief** (zie de REBRAND-tabel bovenaan): tokens in `app/globals.css`, Hanken Grotesk in `app/layout.tsx`, logo uit `public/brand/*.svg`, favicon/app-iconen/OG-beeld/mails in donkergroen en mint. Gedempte tekst = `text-muted` (nooit `text-ink/45…65`: haalt AA niet op mint).
  - **Homepage** (`app/page.tsx`), 9 blokken: hero (vertrouwensregel "Een merk van MTB Bouw · adres", knoppen "Vraag een voorstel" + "Bekijk de prijsopbouw") → wanneer vervangen → `#kozijnen-enschede` → `#zo-gaat-het` (met planning) → `#je-voorstel` ("Zo ziet je voorstel eruit", `components/home/voorstel-voorbeeld.tsx`: alle regels, **geen bedragen**) → materialen → Twente-kaart → MTB Bouw (`MtbBouwBand variant="kozijnwerk"`, geen externe link) → vragen. Geen productblok zolang er geen bevestigde prijzen zijn; de footer is de enige afsluiter.
  - **Voorinvullen:** een link `/offerte?wens=kozijnen&situatie=vervangen` vult stap 1 van het paneel (en het formulier op /offerte) in; alleen lege antwoorden (`parsePrefill` in `lib/offerte-schema.ts`). Materiaal staat in stap 2. Alle aanvraaglinks op de homepage gebruiken deze link.
  - **Aanvraagpaneel:** focus naar het eerste ongeldige veld (met `aria-invalid` + gekoppelde melding), focus terug naar de opener na sluiten, focus naar de foutmelding bij mislukte verzending, bedankscherm met vervolgstappen (zonder termijnen). Scrollvergrendeling via `lib/scroll-lock.ts` (teller; paneel en mobiel menu delen hem).
  - **Mobiele actiebalk** (`components/mobiele-actiebalk.tsx`): onder `xl` na 480 px scrollen "Bel" + "Vraag een voorstel"; niet op /offerte, /bedankt, /project, /configurator; pas na hydratie zichtbaar.
  - **Toetsenbord:** skiplink "Naar de inhoud" (`<main id="inhoud">`), mobiel menu modaal (main/footer inert), megamenu focust met Enter de eerste link en Escape gaat terug naar de knop. Donkere vlakken krijgen `data-tone="dark"` (lime focusring).
  - **Kaart:** rondleiding één ronde, alleen in beeld, niet bij minder beweging (`useMapTour` + `useInView`); `TwenteMapSvg linksFocusable={false}` waar een lijst ernaast dezelfde links heeft (homepage).
  - **SEO-details:** `openingHoursSpecification` op het bedrijf, `websiteSchema()` sitebreed, `/werkgebied/enschede` → `/` (308), `poweredByHeader: false`. Zinnen die eindigen op de entiteit gebruiken `zinEinde()` (`lib/utils.ts`) tegen "B.V..". Het kennisartikel `/kennis/wat-kosten-kozijnen` gaat over offertes vergelijken; de prijsopbouw staat alleen op `/kosten`.
  - **Bewust nog niet:** eigen projectfoto's in de hero (sfeerbeeld blijft tot er echte foto's zijn), bedragen of termijnen die in `data/feiten.ts` nog `needs_confirmation` zijn, `sameAs`/`hasMap` naar het eigen Google Bedrijfsprofiel (keuze gebruiker: eigen profiel; koppelen zodra het bestaat).
- **Designskill Impeccable (14-12-2026, keuze gebruiker):** `.claude/skills/impeccable` plus de subagents `.claude/agents/impeccable-*.md` (versie 4.13.8, Apache-2.0; bron, commit en updatepad in `.claude/skills/impeccable/SOURCE.txt`). Bewust **zonder** de design-hook gekopieerd (hooks draaien buiten goedkeuring om en downloaden de engine); wie die wil, draait lokaal `npx impeccable install`. Gebruik: `/impeccable init` (legt PRODUCT.md vast), daarna bv. `/impeccable audit`, `critique`, `polish` of `layout`. De merk- en harde regels in dit bestand gaan vóór: hoekig, merkkleuren, je-vorm, geen verzonnen content of beelden. Bij de eerste nieuwe ontwerprichting vraagt de skill eenmalig om telemetrie (uit: `IMPECCABLE_OFFLINE=1` of `npx impeccable telemetry off`). ESLint negeert `.claude/**`.
- **SEO-skills Claude SEO (14-12-2026, keuze gebruiker: "gebruik mijn GitHub repo"):** AgriciDaniel/claude-seo v2.7.1 (MIT) staat in de repo: `.claude/skills/seo` (orchestrator, met `scripts/`, `data/`, `schema/`), de sub-skills `.claude/skills/seo-*` en de subagents `.claude/agents/seo-*.md`. Paden zijn herschreven van `${CLAUDE_PLUGIN_ROOT}` naar `.claude/skills/` en `"$(git rev-parse --show-toplevel)/.claude/skills/seo/scripts/claude-seo"`; bron en commit in `.claude/skills/seo/SOURCE.txt`. **Niet** meegekopieerd: hooks en de betaalde extensies. De Python-runtime bouwt zichzelf bij de eerste run in `~/.local/share/claude-seo` (Python 3.11–3.14). Gebruik: `/seo page <url>`, `/seo local`, `/seo geo`, `/seo schema`, `/seo technical`, `/seo plan`. De harde regels in dit bestand gaan vóór de adviezen van de skill (geen FAQPage-schema, geen eigen reviews/ratings, geen verzonnen feiten; llms.txt heeft voor Google geen effect).
