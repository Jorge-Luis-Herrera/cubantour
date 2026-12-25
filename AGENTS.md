# AGENTS.md — Cuba Yerdys Tour

Working agreement for AI coding agents in this repository. Read this file, `CONTEXT.md`, and the topic docs in `docs/` before touching code.

## Read first

1. `CONTEXT.md` — project overview, locked decisions, current status.
2. `docs/DESIGN_SYSTEM.md` — extracted legacy design tokens and Tailwind/shadcn mapping plan.
3. `docs/ROUTES.md` — legacy pages → Next.js route map, metadata, redirects.
4. `docs/I18N.md` — legacy 4-language engine and target React design.
5. `docs/COMPONENT_MAP.md` — legacy markup/JS → React + shadcn component map.
6. `docs/ASSETS.md` — images, favicon, robots, fonts inventory.
7. `docs/MIGRATION_PLAN.md` — phased implementation plan and acceptance criteria.
8. `frontend/AGENTS.md` — Next.js auto-generated instructions (preserve its blocks).

## Repository layout

- `Frontend/` — legacy static site (6 HTML pages, CSS, JS, images, language dictionaries). **Read-only reference.**
- `frontend/` — target Next.js App Router project (Tailwind CSS v4, shadcn/ui, Base UI). **Only place application code is written.**
- `docs/` — root-level setup documentation and implementation plans.

## Current status

**Phase 1 (Foundation) and Phase 2 (Home page) complete — awaiting review before Phase 3 (Reis).** Assets, fonts, Tailwind brand tokens, shadcn components, typed i18n + `LanguageProvider`, shared shell, and `usePageMetadata` (title/description/og:locale sync) are implemented in `frontend/`. Home (`/`) is fully ported: hero, stats band, values cards, dark signature-trip timeline + figure + CTA, 4-card excursions preview, awareness section, destinations grid, shared `CubaMap` (extracted verbatim from the legacy SVG) and CTA band. Shared components added: `PhotoFigure`, `ExcursionCard`, `ArrowLink`, `CubaMap`. `/reis`, `/excursies`, `/duurzaam`, `/over-ons`, `/contact` still render only their real hero/intro + CTA band; remaining sections follow `docs/MIGRATION_PLAN.md` phases 3–7.

## Locked decisions (unless the user changes them)

- **Routing:** clean App Router paths — `/`, `/reis`, `/excursies`, `/duurzaam`, `/over-ons`, `/contact`. Legacy `.html` paths should redirect permanently to the clean paths.
- **Languages:** keep the existing `?lang=nl|es|en|it` query switching, `localStorage` key `cyt-lang`, browser-language fallback, and Dutch (`nl`) default. Do **not** switch to locale-prefixed routes or middleware-based locale routing.
- **Contact form:** keep the client-side validation + generated `mailto:info@solutionsforcarbon.com` behavior. No backend, API route, or email provider.
- **Interactions:** port all legacy JS behaviors 1:1 (sticky header, scroll progress bar, mobile drawer with focus trap, reveal-on-scroll, exclusive FAQ, back-to-top, language switcher, form logic, Cuba SVG map, dynamic year).
- **UI stack:** Next.js 16.5.3 App Router + React 19 + TypeScript, Tailwind CSS v4, shadcn/ui configured as `base-nova` on Base UI (`@base-ui/react`), `lucide-react`, `cn` helper. Visual parity with the legacy page is the priority.
- **Docs location:** root-level `AGENTS.md`, `CONTEXT.md`, `README.md`, and `docs/*.md`.

## Hard rules

### Legacy reference
- Never edit, move, or delete files in `Frontend/`. It is the source of truth for copy, assets, layout, and behavior.
- Never import `Frontend/css/styles.css` or `Frontend/js/*.js` directly, and do not paste legacy HTML wholesale. Port to React components, Tailwind v4 utilities, and shadcn/ui components while preserving the visual result.
- Do not invent copy, contact details, prices, routes, or translations. Use only content from `Frontend/` and its dictionaries. If the legacy source is contradictory or missing something, note it and ask.

### Next.js 16.5.3 (not older Next.js)
- This project runs a newer Next.js with breaking changes. **Before writing any Next.js code, read the relevant guide in `frontend/node_modules/next/dist/docs/`**, as required by the auto-generated blocks below. Heed deprecation notices.
- `frontend/next.config.ts` has `cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`, and a Turbopack CSS rule (`@tailwindcss/turbopack`). Read the Cache Components / Partial Prefetching docs before using dynamic APIs.
- Routes must stay statically prerenderable. Do not read `searchParams`/`useSearchParams` in a way that forces dynamic rendering or triggers blocking-prerender errors; keep query-based language detection in client effects (see `docs/I18N.md`).
- Keep the auto-generated blocks in this file and in `frontend/AGENTS.md` intact; `next dev` re-adds them.

### Tooling
- Package manager: **Bun 1.4.5** (see `frontend/package.json` `packageManager` and `frontend/bun.lock`). Use Bun only, never npm/yarn/pnpm.
- From `frontend/`: `bun install`, `bun dev`, `bun build`, `bun start`, `bun lint` (`biome check`), `bun format` (`biome format --write`).
- Linting/formatting is **Biome 2.4.2** (`frontend/biome.json`), not ESLint/Prettier. Respect its organize-imports action.
- TypeScript path alias `@/*` → `frontend/src/*`.

### Styling and components
- Use **Tailwind CSS v4** utilities and CSS variables in `frontend/src/app/globals.css` (`@theme inline`, `shadcn/tailwind.css`, `tw-animate-css`). No separate legacy stylesheet, CSS Modules, or inline `<style>` blocks for ported styles.
- **Server Components by default; client islands only where needed.** Pages, layouts, sections, and presentational components stay Server Components. Isolate state/browser interactivity in small `"use client"` leaves (currently `LanguageProvider`, `RouteMetadata`, `SiteHeader`, `MobileDrawer`, `LanguageSwitcher`, `PageProgress`, `FloatingActions`, `Reveal`, `CurrentYear`, and the translation leaves `TranslatedText`, `LocalizedImage`, `LocalizedRichText`). Server sections may pass server-rendered children into client wrappers like `Reveal`; avoid marking whole sections `"use client"` just to call `useLanguage`. Use `<TranslatedText k="..." />` for translated text nodes, `<LocalizedImage altKey="..." />` for translated `alt`, `<LocalizedRichText k="..." />` for the trusted HTML dictionary keys, and `aria-labelledby`/`aria-label`-free patterns (visible/sr-only text or labels) when the attribute itself needs translation. If a component needs hooks (`useState`, `useEffect`, `usePathname`, `useLanguage`), mark only that component `"use client"`.
- shadcn/ui is configured with `"style": "base-nova"` and `"iconLibrary": "lucide"` in `frontend/components.json`. Its primitives come from **Base UI (`@base-ui/react`)**, not Radix. Check the installed component APIs before use. Add components from `frontend/` with `bunx shadcn@latest add <component>`; use the `cn` export from `@/lib/utils` / `cn` package.
- Keep the legacy brand palette, typography (Playfair Display + Inter), radii, shadows, gradients, breakpoints, and animations. The site is light-only (cream background); do not enable dark mode.
- Preserve legacy breakpoints exactly (480, 560, 640, 700, 900, 1024, 1200 px). Tailwind defaults do not match all of them; use custom `@theme` breakpoints or arbitrary variants (see `docs/DESIGN_SYSTEM.md`).
- Icons: preserve the legacy inline SVG symbol set for visual fidelity (extract into a React `Icon` component); use `lucide-react` where a legacy symbol has no custom path or for new shadcn internals. Make SVG gradient IDs unique with React `useId()`.

### Assets
- Copy `Frontend/images/*` → `frontend/public/images/*` keeping filenames. Use `next/image` with known dimensions (or `fill` in sized containers). Do not commit re-encoded or renamed images unless asked.
- Copy `Frontend/favicon.svg` → `frontend/public/favicon.svg` and wire it through metadata icons; remove default Next.js scaffold assets/icons.
- Copy `Frontend/robots.txt` behavior (allow all) to `frontend/public/robots.txt` or `app/robots.ts`.
- Fonts: load Playfair Display and Inter through `next/font/google` (no external `<link>` tags). See `docs/ASSETS.md`.

### Internationalization
- Port all 317 keys × 4 languages (`nl`, `es`, `en`, `it`) into typed TypeScript dictionaries. Every visible string must come from a dictionary; no hardcoded translated copy in components.
- Keep legacy detection order (`?lang=` → `localStorage` → `navigator.language` → `nl`), URL sync, `<html lang>`, metadata translation, and shared component behavior. Details in `docs/I18N.md`.
- Do not use domain/sub-path locale routing. Do not mutate the DOM manually with `data-i18n` attributes; translate through React state/context.

### Contact form
- Keep field names (`naam`, `email`, `telefoon`, `gezelschap`, `land`, `interesse`, `bericht`), validation thresholds, translated validation messages, message prefill behavior, `mailto:` composition, success state, and submit-button behavior exactly as specified in `docs/COMPONENT_MAP.md`.

### Quality gates
- Accessibility: skip link, landmarks, one `<h1>` per page, translated `alt` text and `aria-label`s, visible focus states, keyboard-operable drawer/switcher with focus handling, `prefers-reduced-motion` support, print styles.
- SEO: per-page metadata (title, description, canonical, Open Graph, Twitter card, JSON-LD, `hreflang` alternates for `?lang=`) matching legacy content, updated to clean URLs. See `docs/ROUTES.md`.
- Before declaring work done: `bun run lint`, `bun run build`, and the manual verification matrix in `docs/MIGRATION_PLAN.md` (responsive widths, 4 languages, keyboard, reduced motion).

## Workflow

1. Read the relevant docs and Next.js guides first.
2. Implement one route or shared component at a time; keep shared shell components aligned across pages.
3. Run `bun run lint` and `bun run build` after meaningful chunks.
4. Update docs if a decision changes; record new decisions in `CONTEXT.md`.
5. Do not commit generated build output, secrets, or changes to `Frontend/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
