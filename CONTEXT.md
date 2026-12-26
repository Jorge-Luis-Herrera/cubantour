# CONTEXT.md — Cuba Yerdys Tour

This file is the shared source of truth for the port of the legacy static site in `Frontend/` to the Next.js App Router project in `frontend/`. Read it with `AGENTS.md` and the topic docs in `docs/`.

## Goal

Port the complete legacy website (6 pages, 4 languages, all interactions) into the existing Next.js project:

- Same visual style, layout, typography, colors, imagery, animations, and responsive behavior as the legacy page.
- Rebuilt with **Tailwind CSS v4** + **shadcn/ui** components (no legacy CSS/JS imported).
- **Next.js App Router** routes under `frontend/src/app/`.
- Images copied to `frontend/public/images/`; favicon wired up; metadata/SEO preserved.
- All interactive behavior ported 1:1.
- Documentation and working-environment setup completed at the repository root (this phase); **no porting code has been written yet.**

## Repository layout

```
cubantour/
├── AGENTS.md              # Canonical agent instructions (this repo, root)
├── CONTEXT.md             # This file: context, decisions, status
├── README.md              # Project entry point / doc index
├── docs/
│   ├── DESIGN_SYSTEM.md   # Legacy tokens + Tailwind/shadcn mapping plan
│   ├── ROUTES.md          # Legacy pages → Next.js routes, metadata, redirects
│   ├── I18N.md            # 4-language engine + target React design
│   ├── COMPONENT_MAP.md   # Markup/JS → React/shadcn component mapping
│   ├── ASSETS.md          # Images, favicon, robots, fonts inventory
│   └── MIGRATION_PLAN.md  # Phased implementation plan + acceptance criteria
├── Frontend/              # Legacy static site — READ-ONLY REFERENCE
└── frontend/              # Target Next.js project — application code goes here
```

`Frontend/` (capital F) and `frontend/` (lowercase f) are two different directories on Linux. Never confuse them or modify `Frontend/`.

## Current status

- Legacy site in `Frontend/` is complete and serves as the reference.
- **Phase 1 (Foundation) implemented in `frontend/`:**
  - Assets copied to `frontend/public/` (23 images, favicon, robots); scaffold assets/icons removed.
  - Playfair Display + Inter via `next/font/google`; brand tokens, legacy breakpoints, base styles, reduced-motion and print rules in `src/app/globals.css`.
  - Typed TS dictionaries (317 keys × 4 languages), `LanguageProvider` (`?lang=` → localStorage → browser → `nl`, URL sync, html lang), `usePageMetadata` + `RouteMetadata` (client title/description/og:locale updates), `RichText`.
  - Shared shell: `SiteHeader` (scroll state, active nav, CTA), `MobileDrawer` (shadcn `Sheet` restyled, focus restore), `LanguageSwitcher` (shadcn `DropdownMenu` radio group), `SiteFooter` (dynamic year), `PageProgress`, `FloatingActions` (WhatsApp + to-top), `SkipLink`, `Reveal`, `Hero`, `PageHero` (shadcn `Breadcrumb`), `SectionHeading`, `CtaBand`, `BrandMark` (unique gradient id), legacy `IconSprite`/`Icon`.
  - shadcn components added and/or restyled: `button` (brand variants + CTA sizes; navigation uses `buttonVariants` on Next `Link` to keep anchor semantics), `sheet`, `dropdown-menu`, `breadcrumb`, plus `input`, `textarea`, `label`, `select`, `accordion` added for the upcoming form/FAQ phases (`breadcrumb.tsx` fixed to remove non-interactive `role="link"`; `label.tsx` has an intentional Biome suppression for the generic primitive).
  - Routes `/`, `/reis`, `/excursies`, `/duurzaam`, `/over-ons`, `/contact` exist with Dutch default metadata (clean canonical URLs, OG/Twitter, hreflang alternates, JSON-LD) and static rendering; `.html` → clean-path permanent redirects configured. Each route currently renders its real hero/intro + CTA band only; the remaining sections are Phase 2–7.
  - Verified: `bun run lint` clean, `bun run build` static build passes, browser checks for language switch/persistence/metadata, drawer open/Esc/focus restore, scroll header/progress/to-top, client navigation and redirects.
- **Status:** complete. Final verification passed (see Phase 8 below); no pending pages or phases.

### Post-Phase 8 accessibility & SEO pass

- **Accessibility:** `tabIndex={-1}` + `outline-none` on every `<main>` so the skip link moves focus; footer headings corrected from `h4` to `h2`; accent/body contrast increased on dark sections (footer, stats, timeline, carbon cards, CTA band, pagehero breadcrumb, figure captions) and form placeholders; drawer sheet now has `id="drawer"` matching the toggle's `aria-controls`; language options carry `lang` attributes; language menu trigger exposes `aria-haspopup="menu"`; drawer language chips have `lang`; contact form adds `aria-label`, described-by hint/error ids, `role="alert"` on field errors, `aria-live="polite"` on the success `<output>`, and `aria-labelledby` on the contact details aside; hidden `h2` added to the Excursies grid so heading order never skips.
- **SEO:** added `src/app/sitemap.ts` (all 6 clean URLs with `nl/es/en/it` + `x-default` alternates, priorities, monthly frequency, fixed lastmod) and `src/app/robots.ts` replacing `public/robots.txt` with sitemap declaration; added `x-default` hreflang to page metadata; added per-page descriptive OG/Twitter image `alt` (translated) and `twitter:image:alt`; root metadata explicitly sets `robots: { index, follow }`; enriched TravelAgency JSON-LD with `@id`, logo, image, areaServed Cuba, knowsLanguage, contactPoint.
- Verified final: `/robots.txt` includes `Sitemap`, `/sitemap.xml` includes language alternates + x-default, rendered metadata includes `hreflang="x-default"` and image alt fields, all 6 routes pass heading/duplicate-id/alt/name audit, contact form ARIA alerts/describedby verified, `bun run lint` clean, `bunx tsc --noEmit` clean, `bun run build` passes with `/robots.txt` and `/sitemap.xml` static.

### Post-Phase 8 caching, icons & social/SEO pass

- **Caching:** all six route pages are cached with Cache Components (`"use cache"`, `cacheLife("max")`, `cacheTag("pages", "page:<key>")`); build output shows `Revalidate 30d` / `Expire 1y`. `next.config.ts` sets `images.minimumCacheTTL` to 1 year, AVIF + WebP, `qualities: [75]`, `poweredByHeader: false`, and immutable 1-year `Cache-Control` headers for `/images/*`, `/og/*`, `/icons/*`, `/favicon.svg`, `/favicon.ico`. Verified live: optimized `/_next/image` AVIF responses and raw images both return `public, max-age=31536000, immutable` (AVIF ~59 KB vs 168 KB original for the home hero).
- **Canonical host:** `SITE_URL` lives in `src/lib/site-url.ts` and resolves `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `https://cubantour.vercel.app`. The legacy canonical host `www.cubayerdystour.com` is not attached to the Vercel project and does not resolve; metadata, OG, JSON-LD, sitemap and robots all use the working production origin. When a custom domain is connected, set `NEXT_PUBLIC_SITE_URL` in Vercel and redeploy.
- **Icons/social sharing:** added multi-size `public/favicon.ico`, PNG favicons 16/32/48, `apple-touch-icon.png` 180×180, manifest icons 192/512, `src/app/manifest.ts` (`/manifest.webmanifest`), and per-page 1200×630 JPEG OG images at `public/og/og-*.jpg`. Root metadata includes ICO/SVG/PNG/apple icons; OG/Twitter tags include type, dimensions and translated alt. This fixes shared-link previews that relied on the dead canonical host and SVG-only favicon.
- **SEO:** added a `WebSite` + enriched `TravelAgency` JSON-LD `@graph` (PNG logo, 1200×630 image, languages), Googlebot `max-image-preview:large` / `max-snippet:-1` / `max-video-preview:-1`, `Host` in `robots.txt`, sitemap image entries, and updated lastmod. SEO page check on the live URL passes canonical/hreflang/OG/Twitter/robots/JSON-LD; remaining advisories are the preserved legacy meta description length (>160 chars in some languages) and `next/image` `fill` images lacking width/height attributes (space is already reserved by their sized containers).
- **Contact form:** reimplemented with `react-hook-form` + `zod` (`zodResolver` from `@hookform/resolvers/zod`). The translated Zod schema preserves the legacy validation rules/messages; `Controller` integrates the Base UI controls/`Select` while preserving the legacy DOM `name`/`id` attributes, `mode: "onTouched"` + `reValidateMode: "onChange"` match blur-first validation, and focus/error/prefill/mailto/success behavior is preserved. Code identifiers, schema keys and helpers live in `contact-form-model.ts` and use English names; legacy DOM names, IDs and dictionary keys remain unchanged for compatibility. Behavior verified in browser across 4 languages, prefill sync, error focus, and mailto composition.

### Phase 8 (Final verification/polish) complete

- Metadata checked on every static route via rendered HTML: Dutch `<title>`, meta description, clean canonical URLs, Open Graph (`og:title/description/url/image` with width/height/alt, `og:site_name`, `og:locale` + alternates), Twitter card, hreflang alternates for `nl/es/en/it` with `?lang=`, `/favicon.svg` icon + apple icon, `theme-color #064e3b`, and TravelAgency JSON-LD. Dynamic title/description/`og:locale` updates verified for `?lang=es` on all six routes.
- Redirects verified: `/index.html` → `/`, `/reis.html` → `/reis`, `/excursies.html`, `/duurzaam.html`, `/over-ons.html`, `/contact.html` return 308 and preserve query (`?lang=es`/`it`).
- `robots.txt` serves `User-agent: * / Allow: /`; favicon serves `image/svg+xml`; public folder contains only the 23 images + favicon + robots; no Geist/scaffold asset references remain.
- Print polish: added `data-print="hide"` to the home hero scroll indicator and Sheet overlay so print hides shell/overlays consistently (header, progress, floating actions, drawer content already hidden; hero/pagehero collapse in print).
- Cross-route audit: every route has exactly one `h1`, non-empty alt on every image, no broken images after scroll, no empty hrefs, no raw translation keys in all 4 languages, no horizontal overflow at 375 and 1440 widths, and no browser console errors.
- Final `bun run lint` clean, `bunx tsc --noEmit` clean, `bun run build` passes with all six routes static.

### Phase 7 (Contact page) implemented

- Server components under `src/components/pages/contact/`:
  - `ContactSection` — top-padded section (`header + 48px`), heading via `SectionHeading as h1`, two-column contact layout (`1.6fr 1fr` at 900px, align start), `Reveal` wrappers, no CTA band (matches legacy contact page).
  - `ContactDetails` — white card with 6 contact rows (icon chips, name/role, phone/WhatsApp, email, website, locations, KVK), emerald link styling.
- Client island `ContactForm`:
  - All 7 fields with exact `name`/`id`/`label`/placeholder/`autoComplete` values; shadcn `Input`, `Textarea`, `Select`, `Label`, `Button` restyled to legacy form controls (cream bg, 1.5px line border, 14px radius, focus ring, invalid coral state).
  - Validation: naam ≥ 2, email regex, bericht ≥ 10; blur validation + revalidate-on-input once invalid; submit validates all, sets `aria-invalid`/errors, focuses first invalid field.
  - Interest select stores index `"0"`–`"4"` with translated labels; prefill map `{1:'msg.trip',2:'msg.exc',3:'msg.custom'}` only when bericht is empty or still prefilled; user input clears prefill flag; changing language or interest retranslates prefilled message.
  - Submit composes exact `mailto:info@solutionsforcarbon.com` subject/body order (trimmed values, optional lines skipped, interest `-` for default or translated option label, `mailto.subject` `{topic}` replacement), shows `<output>` success block, scrolls it into view (respects reduced motion), disables submit (`form.submitDone`), renders coral `form.mailto` link.
  - Form note/success use trusted HTML via `RichText`.
- `/contact` page now renders `ContactSection` only (legacy contact has no CTA band).
- Verified: `bun run lint` clean, `bun run build` static passes; browser tests cover invalid submit/errors/first-focus, select options + prefill, language retranslation of prefilled message, valid submit mailto subject/body, success block, disabled submit label, all labels linked to controls; all 4 languages render content/metadata; no horizontal overflow 375–1440px; no browser console errors.

### Phase 6 (Over ons page) implemented

- Shared `VALUE_CARDS` data in `src/lib/values.ts` and server `ValuesGrid` component (`src/components/shared/values-grid.tsx`) extracted from Home and reused by Home `HowWeTravel` and Over ons values section.
- Server components under `src/components/pages/over-ons/`:
  - `ErwinBio` — tall `PhotoFigure` (`overons-boer.jpg`, `alt.fig.boer`, `over.fig.boer.c`), heading/lead (`over.erwin.title/lead`), body text (`over.erwin.text`), cream info card with emerald left border rendering HTML-valued `over.erwin.bio`, centered navy CTA to `/contact` (`over.erwin.btn`).
  - `OverOnsValues` — heading (`over.values.eyebrow/title/lead`) + shared `ValuesGrid`.
- `/over-ons` page composes `PageHero → ErwinBio → OverOnsValues → CtaBand`, all Server Components.
- Verified: `bun run lint` clean, `bun run build` static passes, all 4 languages render content/metadata, no horizontal overflow 375–1440px, all 13 reveals trigger on scroll, no browser console errors.

### Phase 5 (Duurzaam page) implemented

- Restyled shadcn/Base UI accordion (`src/components/ui/accordion.tsx`): single chevron rotating on open, white card styling with line-soft border, open emerald border + shadow, legacy trigger/content padding/typography; `"use client"` added (Base UI hooks). Exclusive open is the Base UI default (`multiple` false).
- Shared `AwarenessItems` server component (`src/components/shared/awareness-items.tsx`) extracted from Home and reused by Duurzaam (4 aware.* items, first heading no top margin, subsequent spaced).
- Server components under `src/components/pages/duurzaam/`:
  - `StepsSection` — 4 step cards with 01–04 numerals (1 → 2 → 4 columns at 640/1024), stagger reveal.
  - `CarbonCredits` — dark section, 3 carbon type cards (featured nature-based card with gold badge + tree/sun/chip icons), 1 → 3 columns at 900px, note line.
  - `DuurzaamAwareness` — heading + shared awareness items + tall `PhotoFigure` (`bewust-coraal.jpg`, `dur.fig.coral.c`).
  - `FaqSection` — heading + shadcn Accordion with 6 exclusive FAQ entries (`dur.faq.1q/1a` … `6q/6a`).
- `/duurzaam` page composes `PageHero → StepsSection → CarbonCredits → DuurzaamAwareness → FaqSection → CtaBand`, all Server Components except the accordion/client leaves.
- Verified: `bun run lint` clean, `bun run build` static passes, dev server has zero errors/warnings, FAQ opens/closes with exclusive behavior and answer visibility, all 4 languages render content/metadata, no horizontal overflow 375–1440px, all 21 reveals trigger on scroll.

### Phase 4 (Excursies page) implemented

- Shared `EXCURSIES` data in `src/lib/excursies.ts` (6 excursions: image, alt/badge/meta/title/text keys), reused by Home preview (`slice(0, 4)`) and Excursies page (all 6).
- Server components under `src/components/pages/excursies/`:
  - `ExcursionsGrid` — 6 `ExcursionCard`s, 1 → 2 columns at 900px, alternating reveal delays, all linking to `/contact`.
  - `CustomProgram` — section heading (`excp.custom.*`), centered navy CTA to `/contact` (`excp.custom.btn`), tall `PhotoFigure` (`opmaat-boer.jpg`, `alt.fig.opmaat`, `excp.fig.opmaat.c`).
- `/excursies` page composes `PageHero → ExcursionsGrid → CustomProgram → CtaBand`, all Server Components.
- Verified: `bun run lint` clean, `bun run build` static passes, dev server route checks have zero errors/warnings, all 4 languages render 6 translated cards + metadata, no horizontal overflow 375–1440px, all 12 reveals trigger on scroll, Home preview still renders 4 cards.

### Phase 3 (Reis page) implemented

- Shared `REIS_ETAPPES` data in `src/lib/reis.ts` (day number, chip, label/title/text keys), reused by Home `SignatureTrip` and Reis day cards.
- Server components under `src/components/pages/reis/`:
  - `AvailabilityCta` — centered coral CTA to `/contact` (`reis.ctaBtn`).
  - `DayProgram` — intro heading + 8 day cards (1 → 2 columns at 640px, staggered reveal) + 3-photo strip (`dest-trinidad`, `dest-santiago`, `dest-varadero`, square, 1 → 3 columns at 900px, captions).
  - `ReisIncluded` — two cards (Inbegrepen / Niet inbegrepen) with tick/cross checklists; `reis.inc.1` rendered via `LocalizedRichText`.
  - `ReisRoute` — heading + body text + `ArrowLink` to `/duurzaam` + shared `CubaMap`.
- `/reis` page composes `PageHero → AvailabilityCta → DayProgram → ReisIncluded → ReisRoute → CtaBand`, all Server Components.
- Verified: `bun run lint` clean, `bun run build` static passes, dev server route sweep has zero errors/warnings, all 4 languages render correct day/included/route content, no horizontal overflow from 375–1440px, map labels hide ≤700px and reveal on wider widths, all 21 reveal elements trigger on scroll.

### RSC-first refactor (before Phase 3)

- Converted all presentational code to Server Components: pages, Home sections (`StatsBand`, `HowWeTravel`, `SignatureTrip`, `ExcursionsPreview`, `AwarenessSection`, `IslandSection`), shared components (`Hero`, `PageHero`, `SectionHeading`, `CtaBand`, `PhotoFigure`, `ExcursionCard`, `ArrowLink`, `CubaMap`, `Icon`, `IconSprite`, `BrandMark`, `RichText`, `SkipLink`, `SiteFooter`).
- New tiny client leaves: `TranslatedText` (`<TranslatedText k="…" />` for translated text), `LocalizedImage` (translated `alt` for `next/image`), `LocalizedRichText` (trusted HTML dictionary values), `CurrentYear`. `BrandMark` no longer uses `useId`; it takes an explicit `id` suffix (`header`/`footer`) so it is server-safe.
- `CubaMap` is now a Server Component: geometry/paths are SSR, only text labels use `TranslatedText`; legend fieldset uses a visually hidden `<legend>`. The map's accessible name/description use visually hidden spans (`#mapTitle`, `#mapDesc`) referenced by `aria-labelledby`/`aria-describedby` because React does not allow client component elements inside SVG `<title>` (this caused dev hydration errors when `<TranslatedText>` was placed in `<title>`). `breadcrumb.tsx` has `"use client"` because it uses Base UI `useRender`.
- Remaining client components are only interactive/stateful islands: `LanguageProvider`, `RouteMetadata`, `usePageMetadata`, `SiteHeader`, `MobileDrawer`, `LanguageSwitcher`, `PageProgress`, `FloatingActions`, `Reveal`, `CurrentYear`, translation/image/rich-text leaves, and shadcn UI primitives.
- Footer nav uses `aria-labelledby` with its translated heading; footer brand link uses a hidden translated label id; Home hero scroll link uses `aria-labelledby` with a translated sr-only span.
- Verified: `bun run lint` clean, `bun run build` static passes, browser checks show home content/map/reveals/language switching/metadata still work with no console errors or hydration warnings.

### Phase 2 (Home page) implemented

- All Home sections ported from `Frontend/index.html` as client section components under `src/components/pages/home/`:
  - `StatsBand` (3 stats, 1 → 3 columns at 560px, gradient numbers)
  - `HowWeTravel` (4 value cards, 1 → 2 → 4 columns)
  - `SignatureTrip` (dark section, 8-item timeline, coral CTA to `/reis`, `trip-vinales` figure)
  - `ExcursionsPreview` (4 excursion cards, 1 → 2 columns at 900px)
  - `AwarenessSection` (`bewust-coraal` tall figure + 4 awareness items + link to `/duurzaam`)
  - `IslandSection` (8 destination tiles, 2 → 3 → 4 columns + shared `CubaMap`)
- Shared components added: `CubaMap` (SVG geometry/paths extracted verbatim from legacy, translated labels/desc/legend, map CSS + ≤700px label hiding in `globals.css`), `PhotoFigure`, `ExcursionCard`, `ArrowLink`.
- Home hero now scrolls to `#stats`; `CtaBand` closes the page as in legacy.
- Fixed initial-load metadata sync: Next can re-apply the static `<title>` while hydrating, so `usePageMetadata` now observes the title element and keeps the active language's title/description/`og:locale` applied (verified for direct `?lang=es` loads and later switches).
- Verified: `bun run lint` clean, `bun run build` passes static, no console errors/warnings, no horizontal overflow at 375/390/480/560/640/700/900/1024/1200/1440 widths, map labels hide ≤700px, all 4 languages render home content/map labels/title correctly.

## Legacy site summary (`Frontend/`)

Static, dependency-free, multipage site. No build step or backend. See `Frontend/README.md` for the legacy author's full notes.

### Pages (6)

| Legacy file | `data-page` key | Title (nl) |
| --- | --- | --- |
| `index.html` | `home` | Cuba Yerdys Tour — Duurzaam reizen door Cuba |
| `reis.html` | `reis` | De 21-daagse reis door Cuba — dagprogramma \| Cuba Yerdys Tour |
| `excursies.html` | `excursies` | Duurzame excursies door Cuba \| Cuba Yerdys Tour |
| `duurzaam.html` | `duurzaam` | Duurzaam reizen & CO₂-compensatie \| Cuba Yerdys Tour |
| `over-ons.html` | `overons` | Over ons — reisleider Erwin Alfonso Yerdys \| Cuba Yerdys Tour |
| `contact.html` | `contact` | Contact & reis plannen \| Cuba Yerdys Tour |

### Languages (4)

- Nederlands (`nl`, default/fallback), Español (`es`), English (`en`), Italiano (`it`).
- One flat dictionary per language: `Frontend/js/lang/{nl,es,en,it}.js`, each **317 keys** with identical key sets. Language engine: `Frontend/js/i18n.js`.
- Behavior: `?lang=` → `localStorage` (`cyt-lang`) → browser language → `nl`; language switcher in header (dropdown) and mobile drawer (chips). HTML source is Dutch and all translatable nodes carry `data-i18n`, `data-i18n-html`, or `data-i18n-attr`.
- Full details and target React design: `docs/I18N.md`.

### Assets

- 23 JPEG photos in `Frontend/images/` (3.6 MB total); see `docs/ASSETS.md` for dimensions and page usage.
- `Frontend/favicon.svg` (brand mark gradient), `Frontend/robots.txt` (`User-agent: * / Allow: /`).
- Fonts via Google Fonts: **Playfair Display** (headings; 400–800 + italic 400/500) and **Inter** (body; 400–800).
- Inline SVG sprite in every page: icons (`i-pin`, `i-clock`, `i-leaf`, `i-eye`, `i-users`, `i-sprout`, `i-arrow-right`, `i-arrow-up`, `i-chevron-down`, `i-chevron-right`, `i-check`, `i-x`, `i-phone`, `i-mail`, `i-globe`, `i-user`, `i-badge`, `i-sun`, `i-tree`, `i-chip`, `i-target`, `i-alert`, `i-layers`, `i-arrow-loop`, `i-whatsapp`, `i-facebook`, `i-instagram`), brand mark SVG, and a detailed inline SVG map of Cuba (coordinates, pins, route, legend) used on home and reis pages.

### Styling

- One stylesheet `Frontend/css/styles.css` (1535 lines, 28 sections): design tokens, base, buttons, header/nav/drawer, language switcher, heroes, stats, cards, itinerary, excursion cards, destination grid, figures, checklists, steps, carbon diagram, FAQ, form, contact card, CTA band, footer, floating buttons, reveal animations, Cuba map, responsive breakpoints, print.
- Extracted tokens and Tailwind/shadcn mapping plan: `docs/DESIGN_SYSTEM.md`.

### JavaScript behavior (`Frontend/js/main.js`, `Frontend/js/i18n.js`)

- Sticky header state on scroll (`> 24px`), page scroll progress bar.
- Mobile drawer: overlay/button/Esc/link close, focus trap, body scroll lock, close on resize ≥ 1200px.
- Language switcher dropdown (toggle, Esc/outside close, first item focus) + drawer chips.
- Reveal-on-scroll via `IntersectionObserver` (with reduced-motion/no-IO fallback).
- Exclusive FAQ accordion (`<details>` toggle closes siblings).
- Contact form validation (naam ≥ 2, email regex, bericht ≥ 10), translated errors, message prefill from interest select, `mailto:` composition, success block + submit disabled, retranslation on language change.
- Back-to-top button (appears after 700px, smooth unless reduced motion), floating WhatsApp link, dynamic footer year.
- Exact port spec: `docs/COMPONENT_MAP.md`.

### Brand / contact facts (do not change)

- **Cuba Yerdys Tour** — tagline “Duurzaam Reizen”.
- Reisleider & oprichter: Erwin Alfonso Yerdys.
- Phone/WhatsApp: `+31 6 85813815` (`wa.me/31685813815`), email `info@solutionsforcarbon.com`.
- Locations: Nederland · Spanje · Cuba (La Habana). KVK-42142697.
- Canonical host: `https://www.cubayerdystour.com`.

## Target project (`frontend/`)

### Stack (from `package.json`)

| Package / tool | Version |
| --- | --- |
| Next.js | 16.5.3 (App Router, Turbopack) |
| React / React DOM | 19.3.1 |
| TypeScript | 5.x |
| Tailwind CSS / `@tailwindcss/turbopack` | 4.3.3 |
| shadcn CLI | 4.24.1 |
| `@base-ui/react` | 1.10.0 |
| `lucide-react` | 1.96.0 |
| `class-variance-authority` | 0.7.1 |
| `cn` | 0.5.2 |
| `tw-animate-css` | 1.5.0 |
| `babel-plugin-react-compiler` | 1.0.0 |
| Biome | 2.4.2 |
| Package manager | Bun 1.4.5 (`bun.lock`) |

### Configuration facts

- `frontend/next.config.ts`: `cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`, Turbopack rule loading `@tailwindcss/turbopack` for `*.css`.
- `frontend/components.json`: style `base-nova`, RSC `true`, TSX `true`, `tailwind.css` → `src/app/globals.css`, baseColor `neutral`, CSS variables `true`, `iconLibrary: "lucide"`, aliases `@/components`, `@/lib/utils`, `@/components/ui`, `@/lib`, `@/hooks`.
- `frontend/src/lib/utils.ts`: `export { cn } from "cn"`.
- `frontend/src/components/ui/button.tsx`: Base UI `Button` + CVA variants.
- `frontend/biome.json`: 2-space indent, single Biome config (linter + formatter + organize imports), Tailwind directives parsing.
- `frontend/opencode.json`: local shadcn MCP server configured.
- Scaffold files that will be replaced/removed during implementation: `src/app/page.tsx`, `src/app/layout.tsx` fonts/metadata, default `src/app/globals.css` neutral tokens, `src/app/favicon.ico`, `public/{file,globe,next,vercel,window}.svg`, default README.

### Next.js 16 notes

- Before writing Next.js code, read the relevant guides under `frontend/node_modules/next/dist/docs/`. This version differs from older training data.
- With Cache Components enabled, dynamic APIs (`searchParams`, `cookies()`, etc.) must be handled with Suspense/caching rules. The `?lang=` language feature must not make routes dynamic or trigger blocking-prerender errors; see `docs/I18N.md` for the client-effect approach.
- Partial Prefetching is enabled; default `<Link>` prefetches the shared App Shell. All six routes can be fully static.

## Locked decisions

Confirmed with the user:

1. **i18n strategy:** keep `?lang=` query switching + `localStorage` + browser fallback, ported to a typed React context/provider. No locale path prefixes.
2. **Contact form:** keep client-side validation + `mailto:` composition. No backend/server action.
3. **Interactions:** port all legacy interactions 1:1 (see list above).
4. **Docs location:** repository root.

Derived implementation choices (documented for approval):

- Clean routes: `/`, `/reis`, `/excursies`, `/duurzaam`, `/over-ons`, `/contact`; permanent redirects from legacy `.html` paths.
- Dutch is the SSR/default rendered language; client detects and applies the selected language after mount (no hydration mismatch). Metadata is updated client-side on language change, matching legacy behavior.
- Default language on server + first paint is `nl`, matching the legacy source HTML fallback.
- `Frontend/images/*.jpg` copied to `frontend/public/images/` keeping filenames; `Frontend/favicon.svg` copied to `frontend/public/favicon.svg`; `robots.txt` allows all.
- Legacy SVG icon set and Cuba map are ported as React components (paths/coordinates unchanged); `lucide-react` covers generic UI icons where appropriate.

## Constraints and invariants

- `Frontend/` is immutable reference data.
- Visual parity is more important than “improving” the design. Do not change colors, spacing, type scale, copy, imagery, breakpoints, or motion without user approval.
- All 4 languages must work on all 6 routes, including metadata, `alt`/`aria-label` attributes, form messages, and the map legend.
- No dark mode. The dark sections (`.section--dark`, `.stats`, footer) are intentional section styles on a light cream site.
- No new copy or backend features. No analytics, auth, CMS, or email service unless requested later.
- Accessibility, reduced motion, print styles, and SEO metadata from the legacy site must be preserved.
- Routes should remain static/prerenderable under Cache Components.

## Risks / watch-outs

- **Base UI vs Radix:** shadcn `base-nova` components use `@base-ui/react` APIs. Verify each installed component's exports/props from the generated file and shadcn docs before using it.
- **Tailwind breakpoints:** legacy uses 480/560/640/700/900/1024/1200 px; defaults differ. Must map explicitly.
- **Hydration/language flash:** legacy applies language before paint via blocking end-of-body scripts; Next needs an explicit client strategy (default `nl`, effect-based detection, optional inline script only if flash becomes an issue — decide with user if needed).
- **Cache Components:** reading `useSearchParams` in a Client Component without Suspense / in the root layout can break static prerendering. Prefer `window.location` inside effects for `?lang=` detection.
- **Inline SVG IDs:** brand mark appears twice per page (header/footer); use `useId()` to avoid duplicate gradient IDs.
- **Form behavior:** subtle details (prefill rule, retranslation, submit disabled state, mailto line order/encoding) must match legacy exactly.
- **Images:** `next/image` needs dimensions or sized parents; use the dimensions in `docs/ASSETS.md` and keep object-fit/ken-burns behavior.
- **shadcn component styling:** reskin components to the legacy look (gradients, radii, shadows, focus rings) instead of using default shadcn visual defaults.

## Documentation map

| File | Contents |
| --- | --- |
| `AGENTS.md` | Rules and workflow for agents |
| `CONTEXT.md` | This file |
| `docs/DESIGN_SYSTEM.md` | Tokens, typography, components, responsive behavior, Tailwind/shadcn mapping |
| `docs/ROUTES.md` | Route map, metadata, page section outlines, redirects |
| `docs/I18N.md` | Legacy engine details + target React i18n design |
| `docs/COMPONENT_MAP.md` | Shared/page component breakdown, shadcn mapping, JS behaviors, form spec |
| `docs/ASSETS.md` | Image table, favicon, robots, fonts, asset migration steps |
| `docs/MIGRATION_PLAN.md` | Phased plan, acceptance criteria, verification matrix |

## Next step

Review and approve this documentation set. After approval, start `docs/MIGRATION_PLAN.md` **Phase 1 (Foundation)** and implement only in `frontend/`.
