# Migration Plan

Status: **All phases 0–8 complete and verified — migration finished.** Phase 1 details: assets, fonts, tokens, typed i18n + `LanguageProvider`, shared shell, shadcn components, route placeholders with real hero/intro + CTA band, metadata/redirects. Phase 2 details: full Home page sections (`StatsBand`, `HowWeTravel`, `SignatureTrip`, `ExcursionsPreview`, `AwarenessSection`, `IslandSection`), shared `CubaMap` extracted verbatim from legacy SVG + map CSS, `PhotoFigure`, `ExcursionCard`, `ArrowLink`, and hydration-safe metadata sync (title observer). Phase 3 details: full Reis page (`AvailabilityCta`, `DayProgram` with 8 day cards + 3-photo strip, `ReisIncluded` checklists, `ReisRoute` + shared `CubaMap`, `CtaBand`), shared `REIS_ETAPPES` in `src/lib/reis.ts`. Phase 4 details: full Excursies page (`ExcursionsGrid` with 6 shared `ExcursionCard`s, `CustomProgram` with navy CTA + tall figure, `CtaBand`), shared `EXCURSIES` in `src/lib/excursies.ts` reused by Home preview. Phase 5 details: full Duurzaam page (`StepsSection`, `CarbonCredits`, `DuurzaamAwareness` using shared `AwarenessItems`, `FaqSection` using restyled shadcn/Base UI Accordion with exclusive open, `CtaBand`). Phase 6 details: full Over ons page (`ErwinBio` with tall figure, HTML bio card + navy CTA, `OverOnsValues` using shared `ValuesGrid`, `CtaBand`), shared `VALUE_CARDS` in `src/lib/values.ts`. Phase 7 details: full Contact page (`ContactSection`, server `ContactDetails`, client `ContactForm` with validation, interest prefill/retranslation, exact mailto composition, success state, disabled submit; shadcn Input/Textarea/Select/Label/Button restyled to legacy controls; no CtaBand as in legacy). Phase 8 details: metadata/OG/Twitter/hreflang/icons/theme-color/JSON-LD verified on all routes; `.html` 308 redirects preserve query; robots/favicon/public assets clean; print hiding completed for hero scroll + sheet overlay; cross-route audit (one h1, alt/broken images/empty hrefs/raw keys/overflow/console) passed; final lint/tsc/build clean. RSC refactor: pages/sections/presentational shared components are Server Components; client islands are limited to shell interactivity, the contact form, the accordion/UI primitives, and translation/image/rich-text leaves (`TranslatedText`, `LocalizedImage`, `LocalizedRichText`, `CurrentYear`). Implemented decisions: link-styled buttons use `buttonVariants` on `next/link` (keeps anchor semantics); `data-scroll-behavior="smooth"` on `<html>`; language menu closes after selection; drawer focus returns to menu toggle; CubaMap accessible name/desc via external `#mapTitle`/`#mapDesc` spans.

## Ground rules

- Work only in `frontend/`. `Frontend/` is read-only reference.
- Follow `AGENTS.md`, `CONTEXT.md`, and topic docs `docs/*.md`.
- Read the relevant Next.js 16.5.3 guides in `frontend/node_modules/next/dist/docs/` before each phase that touches Next.js APIs (`cacheComponents`, `partialPrefetching`, `metadata`, `next/image`, `next/font`, `redirects`, etc.).
- Use Bun + Biome. Verify each phase with `bun run lint` and `bun run build` where applicable.
- Never skip visual/content parity checks against the legacy page.

## Phase 0 — Documentation & working environment (done)

- [x] Inspect legacy `Frontend/` and target `frontend/`.
- [x] Clarify decisions with user (i18n, contact form, interactions, docs location).
- [x] Write root `AGENTS.md` (preserving Next auto blocks), `CONTEXT.md`, `README.md`.
- [x] Write `docs/DESIGN_SYSTEM.md`, `docs/ROUTES.md`, `docs/I18N.md`, `docs/COMPONENT_MAP.md`, `docs/ASSETS.md`, `docs/MIGRATION_PLAN.md`.
- [x] No Next.js code changed.

## Phase 1 — Foundation (shared shell, assets, tokens, i18n)

### 1.1 Assets & project cleanup
- Copy `Frontend/images/*` → `frontend/public/images/` (23 files, same names).
- Copy `Frontend/favicon.svg` → `frontend/public/favicon.svg`; copy robots behavior.
- Remove default scaffold assets (`src/app/favicon.ico`, default public SVGs) once replaced.
- Keep `frontend/package.json` deps; add shadcn components as needed (`input`, `textarea`, `label`, `select`, `sheet`, `dropdown-menu`, `accordion`, `breadcrumb`, etc.).

### 1.2 Fonts & design tokens
- Replace Geist fonts in `layout.tsx` with `next/font/google` Playfair Display + Inter.
- Rework `src/app/globals.css`:
  - Keep Tailwind v4 + shadcn imports and token contract.
  - Recolor shadcn semantic tokens to brand values (cream bg, ink text, emerald primary, coral destructive, line borders, emerald ring, legacy radius scale).
  - Add brand tokens (`emerald-*`, `gold-*`, `coral-*`, `navy-*`, `cream-*`, `ink-*`, `line*`, shadows, radii, fonts).
  - Add legacy breakpoints (480/560/640/700/900/1024/1200) via `@theme` or arbitrary variants.
  - Add keyframes (`kenburns`, `floaty`, `pulse-ring`) and utilities for reveal/hero/dark-section backgrounds/map/print/reduced-motion as needed.
  - Ensure body base styles match legacy (cream bg, ink text, font, line-height, smooth scroll, scroll-padding-top, overflow-x hidden, selection, scrollbar, focus-visible outline, body::before glows, `.sr-only`, skip-link).
- Extend shadcn `button.tsx` with legacy brand variants/sizes.

### 1.3 i18n foundation
- Convert all 4 dictionaries to typed TS modules (317 keys each, verbatim values including HTML-valued keys).
- Implement `LanguageProvider` + `useLanguage` per `docs/I18N.md` (detect on mount, persist, URL sync, html lang, client metadata sync, no hydration mismatch).
- Implement `usePageMetadata(pageKey)` (or equivalent) updating title/description/og:locale on language change.
- Implement `RichText` for trusted HTML dictionary strings.
- Implement `LanguageSwitcher` (header dropdown + drawer chips) with full keyboard behavior.

### 1.4 Shared shell
- Root layout: `lang="nl"`, fonts, `metadataBase` + shared metadata (title template if appropriate, icons, OG defaults, JSON-LD), `LanguageProvider`, `IconSprite`, `SkipLink`, `SiteHeader`, `PageProgress`, children in `<main id="main">` (or per-page main), `SiteFooter`, `MobileDrawer`, `FloatingActions`.
- Implement all shared interactions (scroll header, progress, drawer focus trap/Esc/overlay/resize close, active nav via `usePathname`, reveal wrapper, footer year, to-top threshold 700, WhatsApp float, page metadata sync).
- Implement `BrandMark`, `Icon` sprite, `Reveal`, `Hero`, `PageHero`/`Breadcrumb`, section heading patterns, `CtaBand`.
- Add redirects for `.html` paths in `next.config.ts` (confirm syntax/docs first).

### Phase 1 acceptance criteria
- `bun run lint` and `bun run build` pass; routes prerender statically (check build output / no Cache Components blocking errors).
- Shared shell visually matches legacy header/footer/drawer/floating buttons/progress at 375/768/1220/1440px.
- Language switcher switches all shared strings and metadata; URL `?lang=` + `localStorage` behavior matches legacy; no hydration warnings in console.
- All 6 route shell pages resolve (can be placeholders before Phase 2–7, but no broken assets).

## Phase 2 — Home page (`/`)

- Port all sections from `Frontend/index.html` using dictionary keys (`index.*`, `cta.*`, shared keys).
- Images: `hero-vinales`, `bewust-coraal`, 9 `dest-*`, `exc-{coral,habana,mangrove,vinales}`, `trip-vinales`.
- Extract `CubaMap` from inline SVG (home + shared with Phase 3).
- Port Hero (Ken Burns, scrim, scroll indicator), stats/feature cards, dark signature/timeline, excursions preview, dark awareness, destinations grid, CTA band.
- Verify links (`/reis`, `/excursies`, `/duurzaam`, `/contact`), all translations/attributes, reveal animations, reduced motion, map labels hidden ≤700px.
- Acceptance: pixel/behavior parity with `Frontend/index.html` across 4 languages and 375/768/1220/1440px; `bun run build` passes.

## Phase 3 — Reis page (`/reis`)

- Port `pagehero` breadcrumb + all day-by-day content (21 days, `days.*` / `reis.*`), checklists (`reis.inc.*` etc.), route section with photo strip + reused `CubaMap`, CTA band.
- Images: `hero-reis`, `dest-santiago`, `dest-trinidad`, `dest-varadero`.
- Verify all day content keys, included/excluded icons/checklists, route legend translations.
- Acceptance: full content parity with `Frontend/reis.html`.

## Phase 4 — Excursies page (`/excursies`)

- Port pagehero, 6 excursion cards (badges, meta, descriptions, links to `/contact`), custom program section (`opmaat-boer`), CTA band.
- Images: `hero-excursies`, `exc-{vinales,mangrove,coral,habana,sierra,koffie}`, `opmaat-boer`.
- Acceptance: full parity with `Frontend/excursies.html`.

## Phase 5 — Duurzaam page (`/duurzaam`)

- Port pagehero, steps section, dark carbon credits section (3 cards + featured + figure `bewust-coraal`), awareness/values section, FAQ accordion (6 exclusive items, Base UI accordion keyboard/ARIA), CTA band.
- Images: `hero-duurzaam`, `bewust-coraal`.
- Acceptance: full parity with `Frontend/duurzaam.html`; FAQ exclusive open works; styles match on dark sections.

## Phase 6 — Over ons page (`/over-ons`)

- Port pagehero, Erwin bio section with `overons-boer` and HTML-valued bio, 4 values cards, CTA band.
- Images: `hero-overons`, `overons-boer`.
- Acceptance: full parity with `Frontend/over-ons.html`.

## Phase 7 — Contact page (`/contact`)

- Port top-padded section, H1/lead, form card + contact details card.
- Implement `ContactForm` per exact spec in `docs/COMPONENT_MAP.md` (field names, validation, errors, prefill map, language-change retranslation, mailto composition/order/encoding, success block + scroll + disabled submit label, notes/hints).
- Use shadcn `Input`, `Textarea`, `Select`, `Label`, `Button` restyled to legacy form styles. Preserve `aria-invalid`, error text, focus behavior.
- Images: `hero-overons` only as og:image (contact page body has no hero image).
- Acceptance: behavior parity with `Frontend/contact.html` + `main.js`; test all validations, prefill, submit in 4 languages.

## Phase 8 — SEO, metadata, final polish

- Per-page `metadata`: Dutch default title/description/canonical/OG/Twitter from `docs/ROUTES.md`, clean canonical URLs, `hreflang` alternates for 4 languages, favicon/apple icon, theme color, JSON-LD TravelAgency.
- Client-side metadata sync on language change (title, description, og:locale, html lang).
- Legacy `.html` redirects in `next.config.ts`; verify redirects preserve query if applicable.
- Verify `robots.txt`, sitemap not present in legacy (do not add unless asked).
- Remove unused scaffold files/content; ensure no leftover Geist/Next demo assets.
- Check print styles, reduced motion, focus rings, skip link, aria labels, alt text across all pages.
- Final `bun run lint`, `bun run format` (if needed), `bun run build`.

- **Cross-cutting follow-up:** accessibility + SEO pass completed (main focus targets, heading order including Excursies hidden `h2`, footer headings h2, contrast bumps, drawer `id`/`aria-controls`, `lang` attributes, form ARIA alerts/described-by/live output/aside label; paged `x-default` hreflang, OG/Twitter image alt, enriched TravelAgency JSON-LD, `robots.ts` + `sitemap.ts` with localized/x-default alternates). Final spot checks pass.

## Phase 9 — Verification matrix (final)

| Area | Checks |
| --- | --- |
| Routes | `/`, `/reis`, `/excursies`, `/duurzaam`, `/over-ons`, `/contact` load; `.html` legacy paths redirect; 404 behavior sane |
| Static rendering | Build output shows static/prerendered routes; no Cache Components blocking-prerender errors/warnings about dynamic search params |
| Content | All sections/cards/lists/FAQ/day content match legacy HTML in `nl`; no missing images/links |
| i18n | `?lang=nl/es/en/it`, storage persistence, browser fallback, invalid param ignored, metadata/title updates, html lang, translated alt/aria/placeholder, form retranslation/prefill |
| Responsive | 375px, 480px, 560px, 640px, 700px, 768px, 900px, 1024px, 1200px, 1220px, 1440px — no horizontal overflow; nav switches at 1200; map labels hide ≤700; drawers/sheets behave |
| Interactions | Sticky header >24px, progress bar, drawer open/close/focus trap/Esc/overlay/resize, language menu keyboard/outside/Esc, reveal observer + reduced motion, FAQ exclusive, back-to-top >700px, WhatsApp link, footer year |
| Form | Required validation thresholds/messages, blur/input behavior, first invalid focus, prefill map, language-change retranslation, mailto href/encoding/line order, success state/scroll, disabled submit label |
| Accessibility | Skip link, landmarks, single h1, focus visible, keyboard navigation, aria attributes, alt text, color contrast matching legacy AA intent |
| Motion | `prefers-reduced-motion` disables Ken Burns/reveal/float/pulse/smooth scroll |
| Print | Header/progress/drawer/floating/hero scroll hidden; hero height auto |
| Tooling | `bun run lint` clean, `bun run build` clean, no console hydration errors, no `Frontend/` modifications |

## Risks / notes to revisit

- **Base UI component APIs** differ from Radix; verify generated shadcn component source before writing wrappers.
- **Cache Components + `useSearchParams` / `new Date()`** can block prerender; keep language detection and year computation in client effects; read Next docs and inspect build warnings.
- **Language flash** on first load when stored/query language differs from Dutch: acceptable initially; consider pre-hydration strategy only with user approval.
- **Tailwind arbitrary breakpoints** needed for exact legacy (560/700/900/1200); avoid accidental default `lg:`/`xl:` behavior.
- **SVG `<use>` href** and gradient ids: use unique `useId()` ids for BrandMark; keep sprite rendered once in layout.
- **`next/image` sizes** and `fill` containers: ensure aspect ratios match legacy so hover zoom/Ken Burns and object-fit behave identically.
- **Dictionary key typo check**: verify exact placeholder keys (e.g. `form.gez.ph`) when converting dictionaries; keep values verbatim.
- If any visual divergence requires a judgment call (e.g. shadcn Select vs native select visual), ask the user before changing design.
