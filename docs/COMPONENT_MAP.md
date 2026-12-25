# Component Map, Interactions & Form Spec

This file translates the legacy markup/JS into a React + Tailwind + shadcn/ui structure. It is a contract for the implementation phase; nothing here is implemented yet.

## 1. Proposed source structure (`frontend/src/`)

```
src/
├── app/
│   ├── layout.tsx              # fonts, metadata base, LanguageProvider, shell
│   ├── globals.css             # Tailwind v4 + shadcn imports, brand tokens, utilities
│   ├── page.tsx                # Home (/)
│   ├── reis/page.tsx
│   ├── excursies/page.tsx
│   ├── duurzaam/page.tsx
│   ├── over-ons/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── providers/
│   │   └── language-provider.tsx        # "use client"
│   ├── layout/
│   │   ├── site-header.tsx              # sticky header state, desktop nav, switcher, toggle
│   │   ├── mobile-drawer.tsx            # "use client" drawer + overlay + focus trap
│   │   ├── language-switcher.tsx        # header dropdown + drawer chips
│   │   ├── site-footer.tsx
│   │   ├── page-progress.tsx            # "use client"
│   │   ├── floating-actions.tsx         # "use client" WhatsApp + to-top
│   │   └── skip-link.tsx
│   ├── shared/
│   │   ├── brand-mark.tsx               # SVG mark, unique gradient ids via useId()
│   │   ├── icon.tsx / icon-sprite.tsx   # legacy SVG symbols
│   │   ├── hero.tsx                     # home hero
│   │   ├── page-hero.tsx                # subpage hero + breadcrumb
│   │   ├── section-heading.tsx          # eyebrow + title + lead
│   │   ├── reveal.tsx                   # "use client" IntersectionObserver wrapper
│   │   ├── cuba-map.tsx                 # inline Cuba SVG + legend
│   │   ├── rich-text.tsx                # for the 6 trusted HTML-valued dictionary strings
│   │   └── ... (cards, grids as needed)
│   ├── pages/<route>/...                # page-specific sections (home, reis, ...)
│   ├── contact/contact-form.tsx         # "use client"
│   └── ui/                              # shadcn components (generated + restyled)
├── i18n/                                # dictionaries, config, types (see docs/I18N.md)
├── hooks/                               # scroll/reveal/meta hooks if extracted
└── lib/utils.ts                         # cn (existing)
```

Use Server Components by default. Add `"use client"` only where needed: LanguageProvider, section components that call `useLanguage()`, header/drawer/switcher, reveal wrapper, progress bar, floating actions, contact form, metadata sync. Page files can remain Server Components exporting `metadata` and composing client section components.

## 2. shadcn/ui components to add/use

`frontend/src/components/ui/button.tsx` already exists (Base UI `Button` + CVA variants). Add via shadcn CLI from `frontend/` (`bunx shadcn@latest add <name>`) and restyle to match legacy. Confirm availability/API with the installed shadcn version and Base UI docs — **Base UI, not Radix**. Implemented in Phase 1: navigation CTAs styled as buttons use `buttonVariants({ variant, size })` on `next/link` (not Base UI's `render` prop) so they remain real links for navigation and accessibility; legacy brand/coral/navy/ghost/outline variants and `cta`/`cta-sm` sizes are added.

| UI need | shadcn component | Legacy look/behavior to preserve |
| --- | --- | --- |
| CTA buttons | `button` (extend) | gradient emerald/coral/navy skins, ghost/outline variants, 14px radius, 15px/30px padding, lift hover, ring focus, arrow icon nudge (see DESIGN_SYSTEM §4) |
| Text fields | `input` | form-control styling: cream bg, 1.5px line border, 14px radius, focus emerald ring, invalid coral styling |
| Message field | `textarea` | min-height 120px, resize vertical |
| Select (`interesse`) | `select` | must preserve native-like option index behavior for prefill; style trigger/content to match custom chevron; ensure `onValueChange` maps index/values correctly |
| Field labels | `label` | 14px weight 600, required coral star, optional ink-500 note |
| Mobile drawer | `sheet` | right-side panel `min(400px, 88vw)`, cream bg, slide-in .4s, backdrop navy 45% blur 3px, close button, focus trap/Esc/outside close, restores focus |
| Header language menu | `dropdown-menu` (or `popover`) | trigger pill (globe + `NL` + chevron), menu min-width 200px right aligned, 14px radius, radio-dot items, active emerald tint, Esc/outside close, first item focus |
| FAQ | `accordion` | single collapsible/exclusive; white card, line-soft border, open emerald border + shadow-md, summary 15.5px/600, rotating emerald chevron, body 15px ink-700 |
| Page hero breadcrumb | `breadcrumb` | 13px, white 66%, links white 85%, current gold-400, 12px chevrons |
| Optional containers | `card` | 20px radius, line-soft border, shadow-sm, hover lift — only if it helps; legacy card markup is simple enough for utility classes |

If a shadcn component’s Base UI markup makes exact legacy behavior harder (e.g. native select index logic), prefer a small styled native control using the same tokens, but use shadcn components wherever it does not compromise parity.

### Server/client boundaries

Pages, layouts, sections and presentational components are **Server Components by default**. Client components are limited to interactive islands and translation-aware leaves:

- Shell interactivity: `LanguageProvider`, `RouteMetadata`, `usePageMetadata`, `SiteHeader`, `MobileDrawer`, `LanguageSwitcher`, `PageProgress`, `FloatingActions`, `Reveal`, `CurrentYear`.
- Translation leaves for Server Components: `TranslatedText` (text node), `LocalizedImage` (translated `alt` on `next/image`), `LocalizedRichText` (trusted HTML values).
- `CubaMap`, `PhotoFigure`, `ExcursionCard`, `ArrowLink`, `SectionHeading`, `CtaBand`, `Hero`, `PageHero`, `BrandMark`, `Icon`, `IconSprite`, `SkipLink`, `SiteFooter` are Server Components (or shared modules usable from both trees without hooks).
- For translated attributes, prefer accessible semantic patterns (`aria-labelledby` with hidden translated text or `<legend>`/heading ids) instead of making the whole component client. Only mark a component `"use client"` if it itself needs hooks/DOM state.

## 3. Shared shell components

| Legacy piece | React component | Notes |
| --- | --- | --- |
| Hidden SVG sprite (`<svg style="display:none">` with `<symbol id="i-...">`) | `IconSprite` in root layout + `Icon` component | Keep these symbol IDs/paths verbatim: `i-pin`, `i-clock`, `i-leaf`, `i-eye`, `i-users`, `i-sprout`, `i-arrow-right`, `i-arrow-up`, `i-chevron-down`, `i-chevron-right`, `i-check`, `i-x`, `i-phone`, `i-mail`, `i-globe`, `i-user`, `i-badge`, `i-sun`, `i-tree`, `i-chip`, `i-target`, `i-alert`, `i-layers`, `i-arrow-loop`, `i-whatsapp`, `i-facebook`, `i-instagram`. Render `<svg className="icon ..."><use href="#i-..." /></svg>`. Icon class: 1em square, stroke currentColor, stroke-width 2, round caps/joins; `icon--fill` fills currentColor and no stroke. |
| Brand mark SVG (64×64 gradient rounded square + leaf paths + gold dot) | `BrandMark` | Appears in header and footer. Use React `useId()` for the `<linearGradient>` id (legacy had duplicate `lg-bg` fixed as `lg-bg2`). 42px in header, drop-shadow. |
| Header `.site-header` | `SiteHeader` | Client (scroll state) + nav. Fixed top, height transition 76→64px, backdrop blur, border, shadow when `window.scrollY > 24`. Desktop nav only ≥1200px. Nav active state from `usePathname()` → `aria-current="page"`. Includes `LanguageSwitcher` and menu toggle. |
| Mobile drawer `.drawer` + overlay | `MobileDrawer` | See behavior table below. Drawer contains nav links, coral CTA, lang chips, meta block. |
| Footer `.site-footer` | `SiteFooter` | Brand, hidden social block (keep hidden), nav links, contact details, year + rights/tagline. Dynamic year: render `new Date().getFullYear()` in a client component/effect (Cache Components rejects uncached `new Date()` during prerender); avoid hydration mismatch. |
| Scroll progress bar `.page-progress` | `PageProgress` | Fixed top 3px; width = `scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100%` (0 if denominator ≤ 0); updates on passive scroll; re-evaluates on mount/resize ideally. |
| Floating buttons | `FloatingActions` | WhatsApp link (always) + to-top button (visible after `scrollY > 700`). |
| Skip link | `SkipLink` | `<a href="#main">` first child of body, translated `skip.link`; main has `id="main"`. |
| `body::before` background glows | Layout wrapper or `body` CSS in globals | Fixed radial emerald/gold glows, pointer-events none, z-index 0. |
| Page-level metadata sync | `usePageMetadata(pageKey)` | Client hook called per page or by a pathname-aware component; updates title/description/og:locale/html lang on language change. See `docs/I18N.md`. |

## 4. Interaction / JS behavior port spec (`Frontend/js/main.js` + `i18n.js`)

All must be ported 1:1.

### Scroll header + progress + to-top
- Passive scroll listener; on scroll:
  - `header` gets scrolled state when `scrollY > 24`.
  - progress bar width as above.
  - to-top visible state when `scrollY > 700`.
- Call once on mount. Clean up listeners/observers.
- To-top click: `window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })`.

### Mobile drawer
- Open triggers: menu toggle button (`aria-expanded`, `aria-controls="drawer"`), body scroll locked (`overflow: hidden`), first focusable element inside drawer focused, focus trap on Tab/Shift+Tab, Escape closes, overlay click closes, close button closes, any drawer nav link click closes, `aria-expanded` toggles on toggle.
- Close: restores body overflow, removes keydown listener, returns focus to previously focused element (toggle).
- On `window.resize`: if `innerWidth >= 1200` and drawer open → close.
- Drawer close button label `a11y.menuClose`; toggle label `a11y.menuOpen`; drawer `aria-label` `a11y.drawerAria`.

### Language switcher
- Header dropdown behavior in `i18n.js` (see `docs/I18N.md`): toggle on click (stopPropagation), menu `hidden` ↔ shown, `aria-expanded`, first `[data-set-lang]` focused on open, outside click (capture) closes, Escape closes and focuses button.
- Drawer chips: buttons for `nl/es/en/it` (labels NL/ES/EN/IT, `aria-label` full language names); active chip styled.
- Switching updates state, storage, URL `?lang=`, metadata, HTML lang, all translations; no reload.

### Reveal on scroll
- Elements marked with reveal animation: initial opacity 0 + translateY(26px), transition .7s, optional delay custom property.
- If `prefers-reduced-motion: reduce` or no `IntersectionObserver`: mark visible immediately.
- Else `IntersectionObserver` with `threshold: 0.12`, `rootMargin: '0px 0px -36px 0px'`; on intersection add visible class and unobserve.
- Timing delays used in legacy: `--reveal-delay:.05s` on hero title, `.1s` on contact card, etc. Preserve per-element stagger where present.
- In React, a `<Reveal delay={...}>` client wrapper or a single observer hook; ensure SSR content is still present (opacity via class applied after hydration can hide content briefly; avoids permanent hiding if JS fails, but reduced-motion shows immediately).

### FAQ exclusive accordion
- Legacy `<details class="faq__item">` items; opening one closes all other open items.
- React/shadcn Accordion: `type="single"`, `collapsible` (allows closing the open item), first item closed by default (legacy `<details>` without `open`). Style open state as specified. Keyboard accessibility from Base UI Accordion.

### Contact form (exact spec)

Fields (name attributes are part of the contract):

| Name | Element | Required | Validation / notes |
| --- | --- | --- | --- |
| `naam` | text input (`autocomplete="name"`, placeholder `form.naam.ph`) | yes | trimmed length ≥ 2; error `form.err.naam` |
| `email` | email input (`autocomplete="email"`, placeholder `form.email.ph`) | yes | regex `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` on trimmed value; error `form.err.email` |
| `telefoon` | tel input (`autocomplete="tel"`, placeholder `form.tel.ph`) | no | included in mailto body only if non-empty |
| `gezelschap` | text input (placeholder `form.gez.ph`) | no | included if non-empty |
| `land` | text input (placeholder `form.land.ph`) | no | included if non-empty |
| `interesse` | select | no | options: empty (`form.sel.default`), `form.sel.1`, `form.sel.2`, `form.sel.3`, `form.sel.4`; legacy options have no explicit `value` attributes, so the native select value is the translated option text and `selectedIndex` (0–4) drives prefill/topic; when using shadcn `Select`, preserve both the translated value sent in the mailto body and the index mapping |
| `bericht` | textarea (placeholder `form.bericht.ph`) | yes | trimmed length ≥ 10; error `form.err.bericht` |

Form UI labels/keys: `form.naam.label`, `form.email.label`, `form.tel.label`, `form.gez.label`, `form.land.label`, `form.int.label`, `form.bericht.label`, optional tag `form.opt`; hint `form.hint`; note `form.note` (HTML, contains info@solutionsforcarbon.com); submit `form.submit` + arrow icon; success message `form.success` (HTML) + link/button `form.mailto` (label “Aanvraag versturen”) as the mailto link; submit-done label `form.submitDone`.

Validation/interaction behavior:
- Validate fields on `blur`; once a field has `aria-invalid="true"`, re-validate on `input`.
- On submit: `preventDefault`, validate all validated fields, focus the first invalid field, stop if any invalid.
- Error display per `.form-group`: error `<p>` hidden unless invalid; input `aria-invalid="true"`; error `<span>` receives translated message from validator; icon alert. Invalid styles: coral-500 border, `#fff7f2` bg, coral-600 text 13px.
- On valid submit:
  1. Collect trimmed values of all named inputs/select/textarea.
  2. Determine topic: `selectedIndex` 0 → `mailto.topicOther`, 1 → `mailto.topicTrip`, 2 → `mailto.topicExc`, 3 → `mailto.topicCustom`, 4 → `mailto.topicOther`.
  3. Subject = `t('mailto.subject')` with `{topic}` placeholder replaced by translated topic.
  4. Body lines in this exact order (skip optional lines if empty):
     - `${t('mailto.name')}: ${naam}`
     - `${t('mailto.email')}: ${email}`
     - `${t('mailto.phone')}: ${telefoon}` (only if non-empty)
     - `${t('mailto.party')}: ${gezelschap}` (only if non-empty)
     - `${t('mailto.country')}: ${land}` (only if non-empty)
     - `${t('mailto.interest')}: ${interesse || '-'}`
     - empty line
     - `${t('mailto.message')}`
     - `${bericht}`
     join with `\n`.
  5. `mailto:` href = `mailto:info@solutionsforcarbon.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`; set on the success-block mailto link/button.
  6. Show success block (initially hidden; legacy also scrolls it into view with smooth behavior unless reduced motion, block center).
  7. Disable submit button and change its text to `t('form.submitDone')` (preserving the arrow icon).
- Prefill behavior:
  - On `interesse` change: if `bericht` is empty OR its prefilled flag is active, and selected index maps to `MSG_KEYS = { 1: 'msg.trip', 2: 'msg.exc', 3: 'msg.custom' }`, set `bericht` value to `t(key)` and mark prefilled.
  - On `bericht` user input: clear prefilled flag.
  - On language change: if prefilled flag is active and index maps to a key, replace `bericht` value with newly translated message. If submit button is not disabled, restore its label to `t('form.submit')`.
- No actual network request or email send; `mailto:` only.

> Note: check the exact gezelschap placeholder key in dictionaries (`form.gez.ph` vs similar) when converting; don't guess — read `Frontend/js/lang/nl.js`.

### Active navigation
- Current route determines active nav link (desktop + drawer), `aria-current="page"` on both. Legacy used `data-nav` matching `data-page`; map route → page key (`/`→home, `/reis`→reis, `/excursies`→excursies, `/duurzaam`→duurzaam, `/over-ons`→overons, `/contact`→contact).

### Footer year
- `[data-year]` set to current year on load. In React: client effect/component to avoid prerender `new Date()` issues under Cache Components and hydration mismatch.

### Cuba map
- Appears twice: home (`index.html` in “La isla” section) and reis (`reis.html` in “La ruta” section). Both use the same inline SVG structure: `map-card`, `map__svg`, coastline paths, sea waves, pins (`map__point`, `map__halo`, `map__dot`, `map__hit`, labels), route lines (`map__route--main` dashed coral, return dotted navy), compass, title “C U B A”, legend.
- Extract into a shared `CubaMap` component with the exact coordinates/paths from legacy. Keep labels hidden ≤700px (CSS/Tailwind `max-[700px]:hidden` or equivalent), map card padding/radius adjustments at ≤700px. Translate labels/legend/accessible titles through dictionary keys (`map.*`).
- Use React-friendly ids/attributes; avoid duplicating IDs if rendered once per page (only one per page currently).

### Print
- Hide header/progress/drawer/overlay/floating buttons/scroll indicator; remove body background; hero/pagehero auto height. Implement via `print:` utilities or a `@media print` block in globals.

## 5. Page composition checklist

- **Home:** `Hero`, “how” 3 cards, dark signature section (timeline/day highlights + CTA), excursion preview (4 cards from `exc-*` images), dark awareness section (`bewust-coraal`), destinations grid (9 tiles) + `CubaMap`, `CtaBand`.
- **Reis:** `PageHero` (breadcrumb), day-by-day (21 days from `days.*` + `reis.*` keys), included/excluded checklists, route section with photo strip + `CubaMap`, `CtaBand`.
- **Excursies:** `PageHero`, 6 excursion cards, custom-program section (`opmaat-boer`), `CtaBand`.
- **Duurzaam:** `PageHero`, 4 steps, dark carbon credits section (3 types + featured + figure), awareness/values, FAQ accordion (6 items), `CtaBand`.
- **Over ons:** `PageHero`, Erwin bio section with image, 4 values cards, `CtaBand`.
- **Contact:** top-padded section with eyebrow/H1/lead, contact layout (form card + contact details card).

Copy for every section comes from the legacy HTML (Dutch base) + dictionary keys (`data-i18n`, `data-i18n-html`, `data-i18n-attr`) — do not paraphrase. Check every HTML page against the ported route for missing nodes, `aria` attributes, `alt` text, and links before marking a page done.
