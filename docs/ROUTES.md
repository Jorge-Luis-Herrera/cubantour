# Routes, Metadata, and Page Structure

## Route map (clean App Router paths)

| Legacy file | Next.js route | `src/app` file | Page key (`data-page` / meta prefix) | Content key prefix notes |
| --- | --- | --- | --- | --- |
| `Frontend/index.html` | `/` | `src/app/page.tsx` | `home` | most content uses `index.*`; shared `cta.*`, `nav.*`, etc. |
| `Frontend/reis.html` | `/reis` | `src/app/reis/page.tsx` | `reis` | `reis.*`, `days.*`, shared keys |
| `Frontend/excursies.html` | `/excursies` | `src/app/excursies/page.tsx` | `excursies` | `excp.*`, `exc.*`, shared keys |
| `Frontend/duurzaam.html` | `/duurzaam` | `src/app/duurzaam/page.tsx` | `duurzaam` | `dur.*`, `aware.*`, `values.*`, shared keys |
| `Frontend/over-ons.html` | `/over-ons` | `src/app/over-ons/page.tsx` | `overons` | `over.*` (page meta keys are `overons.meta.*`), shared keys |
| `Frontend/contact.html` | `/contact` | `src/app/contact/page.tsx` | `contact` | `contact.*`, `form.*`, `card.*`, `mailto.*`, `msg.*`, shared keys |

> Note the key mismatch: metadata keys for Over ons are `overons.meta.title` / `overons.meta.desc`, while its page content uses `over.*`.

All routes share the root layout (`frontend/src/app/layout.tsx`), header, mobile drawer, footer, scroll progress bar, floating buttons, and language provider.

## Redirects (legacy `.html` → clean routes)

Add permanent redirects in `frontend/next.config.ts` (inside `redirects()`), preserving query strings (Next preserves query on redirect by default):

| Source | Destination |
| --- | --- |
| `/index.html` | `/` |
| `/reis.html` | `/reis` |
| `/excursies.html` | `/excursies` |
| `/duurzaam.html` | `/duurzaam` |
| `/over-ons.html` | `/over-ons` |
| `/contact.html` | `/contact` |

(Verify Next.js 16 `redirects` syntax in `frontend/node_modules/next/dist/docs/` before implementing; also check whether adding `redirects()` is compatible with Cache Components — read the config docs.) Also ensure trailing-slash and redirect behavior match the legacy static host. Structured data/JSON-LD URLs should use the clean canonical URLs.

## Metadata per page

Host: `https://www.cubayerdystour.com`. Legacy pages have title, description, canonical, Open Graph (type, locale, alternate locales `es_ES`, `en_GB`, `it_IT`, site_name, title, description, url, image), Twitter card (`summary_large_image`, title, description, image), 4 `hreflang` alternates (`?lang=nl|es|en|it`), theme-color `#064e3b`, and a `TravelAgency` JSON-LD block (present on all pages in legacy head — copy structure).

New canonical URLs use clean paths (e.g. `https://www.cubayerdystour.com/reis`). Hreflang alternate links follow `https://www.cubayerdystour.com/<path>?lang=<code>`; home uses `https://www.cubayerdystour.com/?lang=<code>`.

### Dutch (default) metadata values

| Route | Title | Description | OG image |
| --- | --- | --- | --- |
| `/` | Cuba Yerdys Tour — Duurzaam reizen door Cuba | Duurzame excursies en een 21-daagse groepsreis door heel Cuba met reisleider Erwin Alfonso Yerdys. Over land, in kleine groepen, met CO₂-compensatie via natuurherstel. | `/images/hero-vinales.jpg` |
| `/reis` | De 21-daagse reis door Cuba — dagprogramma \| Cuba Yerdys Tour | 21 dagen Cuba over land met Erwin Alfonso Yerdys: van La Habana en Viñales via mangroves en Trinidad naar de Sierra Maestra, Santiago en Varadero. | `/images/hero-reis.jpg` |
| `/excursies` | Duurzame excursies door Cuba \| Cuba Yerdys Tour | Losse excursies met een verhaal: Viñales en agroforestry, mangroves en blue carbon, koraalriffen, La Habana te voet, trekking in de Sierra Maestra en koffiecoöperaties. | `/images/hero-excursies.jpg` |
| `/duurzaam` | Duurzaam reizen & CO₂-compensatie \| Cuba Yerdys Tour | Meten, verminderen, compenseren: hoe wij de voetafdruk van elke reis berekenen en compenseren via herbebossing, mangroveherstel en agroforestry. | `/images/hero-duurzaam.jpg` |
| `/over-ons` | Over ons — reisleider Erwin Alfonso Yerdys \| Cuba Yerdys Tour | Cuba Yerdys Tour is het reisgezelschap van Erwin Alfonso Yerdys: duurzame excursies en groepsreizen voor mensen die verder willen kijken dan het strand. | `/images/hero-overons.jpg` |
| `/contact` | Contact & reis plannen \| Cuba Yerdys Tour | Plan je reis naar Cuba: bel, mail of app Erwin Alfonso Yerdys voor data, routes, excursies en reizen op maat. | `/images/hero-overons.jpg` |

Translated titles/descriptions live in the dictionaries under `<pageKey>.meta.title` and `<pageKey>.meta.desc` (e.g. `home.meta.title`, `overons.meta.desc`). Legacy `i18n.js` updates `document.title`, `meta[name=description]`, and `og:locale` on language change; the React port must keep this behavior (see `docs/I18N.md`). Because language is client-driven, server metadata renders the Dutch default, and the client updates it after language detection.

### Shared head/meta from legacy

- `<html lang="nl">` default (updated client-side on language change).
- `<meta name="theme-color" content="#064e3b">`.
- Open Graph: `og:type=website`, `og:site_name=Cuba Yerdys Tour`, `og:locale` + alternates (`nl_NL`, `es_ES`, `en_GB`, `it_IT`), title/description/url/image per page.
- Twitter: `twitter:card=summary_large_image`, title/description/image.
- Favicon: `type="image/svg+xml"` → `/favicon.svg`; `apple-touch-icon` → `/favicon.svg`.
- JSON-LD `TravelAgency`: name, description, url, founder `Erwin Alfonso Yerdys` (jobTitle “Reisleider & oprichter”), telephone `+31685813815`, email `info@solutionsforcarbon.com`, postal address (Nederland).
- `hreflang` alternates for `nl`, `es`, `en`, `it` with the `?lang=` query, plus `x-default` pointing to the clean Dutch URL.
- Generated `robots.txt` (`src/app/robots.ts`) allow-all with `Sitemap: https://www.cubayerdystour.com/sitemap.xml`; generated `sitemap.xml` (`src/app/sitemap.ts`) lists all six clean routes with `nl/es/en/it` and `x-default` alternates.

## Shared navigation

Desktop nav and mobile drawer list (order fixed):

| `data-nav` | Label (nl key) | Route |
| --- | --- | --- |
| `home` | Home (`nav.home`) | `/` |
| `reis` | 21-daagse reis (`nav.reis`) | `/reis` |
| `excursies` | Excursies (`nav.exc`) | `/excursies` |
| `duurzaam` | Duurzaam reizen (`nav.dur`) | `/duurzaam` |
| `overons` | Over ons (`nav.about`) | `/over-ons` |
| `contact` | Contact (`nav.contact`) | `/contact` |

- Desktop nav also has a CTA pill: “Boek je reis” (`nav.cta`) → `/contact`, with arrow icon.
- Active page gets `aria-current="page"` (desktop nav and drawer) based on current route.
- Drawer has the same links, a coral “Boek je reis” CTA, language chips (`NL/ES/EN/IT`), and a meta block: Erwin Alfonso Yerdys, phone, email.
- Footer has brand block (logo, tagline, description; hidden social links), navigation column, contact column (Erwin, role, phone, email, locations, KVK), bottom line with dynamic year `© <year> Cuba Yerdys Tour. Alle rechten voorbehouden.` and tagline.
- Floating WhatsApp button (`https://wa.me/31685813815`, target `_blank`, `rel="noopener"`) and back-to-top button.

## Page section outlines

Content and copy must be copied verbatim from the legacy HTML + dictionaries. Use these outlines to structure components and verify completeness.

### Home — `/` (legacy `index.html`, 638 lines)

1. Hero (full-bleed image `hero-vinales.jpg`, kicker, H1 with `index.hero.title`, lead, 2 CTAs → `/reis` and `/excursies`, scroll indicator).
2. Section: “Reizen + bewust worden, in één reis” (`index.how.title`) — 3 feature cards / values.
3. Dark section: “21 dagen Cuba met Erwin Alfonso Yerdys” (`index.sig.title`) — itinerary highlight/timeline, CTA to `/reis`.
4. Excursions preview section (`index.excprev.title`) — 4 excursion cards + link to `/excursies`.
5. Dark section: “Zien wat er op het spel staat” (`index.bew.title`) — awareness feature with image `bewust-coraal.jpg`, link to `/duurzaam`.
6. Destinations section: “Van vlakte tot bergketen” (`index.island.title`) — destination tiles (`dest-*.jpg`) + Cuba SVG map (“La isla”).
7. CTA band (`cta.title` etc.) with contact + trip buttons.
8. Footer, floating buttons, scripts.

Images used: `hero-vinales`, `dest-*` (all 9), `exc-coral`, `exc-habana`, `exc-mangrove`, `exc-vinales`, `bewust-coraal`, `trip-vinales`.

### Reis — `/reis` (legacy `reis.html`, 467 lines)

1. Page hero (`hero-reis.jpg`) with breadcrumb (Home / 21-daagse reis), H1 `reis.hero.title`, lead.
2. Itinerary section: “Wat te ontdekken, dag voor dag” (`reis.prog.title`) — 21 day cards/timeline (`grid--days`), included/excluded checklists (`reis.inc.*`), CTA to contact/trip.
3. Dark section: “Over land, van west naar oost” (`reis.route.title`) — route figure/photo strip (`dest-santiago`, `dest-trinidad`, `dest-varadero`) + Cuba SVG map (“La ruta”).
4. CTA band.
5. Footer.

### Excursies — `/excursies` (legacy `excursies.html`, 398 lines)

1. Page hero (`hero-excursies.jpg`) with breadcrumb, H1 `excp.hero.title`, lead.
2. Excursions grid (`grid--excursions`): 6 excursion cards using `exc-vinales`, `exc-mangrove`, `exc-coral`, `exc-habana`, `exc-sierra`, `exc-koffie`; each with badge, meta (duration/group/etc.), description, link “Vraag deze excursie aan” → `/contact`.
3. Custom program section: “Een programma voor jouw groep” (`excp.custom.title`) with `opmaat-boer.jpg`.
4. CTA band.
5. Footer.

### Duurzaam — `/duurzaam` (legacy `duurzaam.html`, 432 lines)

1. Page hero (`hero-duurzaam.jpg`) with breadcrumb, H1 `dur.hero.title`, lead.
2. Steps section: “Meten, verminderen, compenseren” (`dur.steps.title`) — 4 step cards.
3. Dark section: “Wat zijn carbon credits eigenlijk?” (`dur.carbon.title`) — carbon credit types/diagram cards (3), featured card with flag, figure `bewust-coraal.jpg` / caption.
4. Awareness section: “Een leefbare planeet begint bij begrijpen” (`dur.aware.title`) — values/cards.
5. FAQ section: “Goed om te weten” (`dur.faq.title`) — 6 exclusive `<details>` items (`dur.faq.1q/1a` … `6q/6a`).
6. CTA band.
7. Footer.

### Over ons — `/over-ons` (legacy `over-ons.html`, 353 lines)

1. Page hero (`hero-overons.jpg`) with breadcrumb, H1 `over.hero.title`, lead.
2. Section: “Reisleider Erwin Alfonso Yerdys” (`over.erwin.title`) — bio (`over.erwin.bio` HTML-valued), image `overons-boer.jpg`.
3. Values section: “Vier vaste uitgangspunten” (`over.values.title`) — 4 value cards with icons.
4. CTA band.
5. Footer.

### Contact — `/contact` (legacy `contact.html`, 342 lines)

1. Section (no pagehero image; top padding `calc(header + 48px)`) with eyebrow, H1 `contact.title`, lead.
2. Two-column contact layout:
   - Contact form card (`contactForm`): fields `naam*`, `email*`, `telefoon`, `gezelschap`, `land`, `interesse` select, `bericht*`, submit button, note, hidden success block with `mailtoBtn`.
   - Contact details card: Erwin Alfonso Yerdys, role, phone (+ WhatsApp note), email, website, locations, KVK-42142697.
3. Footer.

## Section building blocks (CSS class vocabulary)

Legacy utility/section classes to map to components/utilities: `.container`, `.container--narrow`, `.section`, `.section--tight`, `.section--dark`, `.eyebrow`, `.section-title`, `.section-lead`, `.sub-heading`, `.body-text`, `.grid` (`--values`, `--two`, `--days`, `--excursions`, `--destinations`, `--steps`), `.card`, `.step-card`, `.carbon-types`/`.carbon-card`, `.timeline`/`.timeline__item`, `.exc-card`, `.dest-tile`, `.figure`, `.photo-strip`, `.check-list`, `.faq`, `.cta-band`, `.stats`, `.hero`, `.pagehero`, `.breadcrumb`, `.reveal`, `.map-card`/`.map__*`.
