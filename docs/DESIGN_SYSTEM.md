# Design System — Legacy Extraction & Tailwind/shadcn Port Plan

Source of truth: `Frontend/css/styles.css` (1535 lines, 28 sections) and the markup/classes in `Frontend/*.html`.
The port must reproduce this look with **Tailwind CSS v4 utilities + shadcn/ui components**, not by importing the legacy stylesheet.

## 1. Design tokens

Declared in `:root` (`Frontend/css/styles.css` lines 15–66). Port all of them into `frontend/src/app/globals.css` as CSS variables and expose them through Tailwind v4 `@theme` / `@theme inline`.

### Brand colors

| Token | Value | Typical use |
| --- | --- | --- |
| `--emerald-500` | `#10b981` | gradients, accents |
| `--emerald-600` | `#059669` | primary brand / primary button start / focus ring |
| `--emerald-700` | `#047857` | links, hover text, eyebrow text |
| `--emerald-800` | `#065f46` | primary button end, active states |
| `--emerald-900` | `#064e3b` | dark section base, skip link |
| `--emerald-950` | `#022c22` | dark section gradient start |
| `--gold-400` | `#fbbf24` | hero/eyebrow accent on dark, stats gradient end |
| `--gold-500` | `#f59e0b` | progress bar gradient end |
| `--gold-600` | `#d97706` | gold badge gradient end |
| `--coral-500` | `#ea580c` | coral CTA gradient, required marker, invalid border |
| `--coral-600` | `#c2410c` | coral CTA gradient end, error text |
| `--navy-900` | `#0f172a` | hero base, CTA band start |
| `--navy-800` | `#1e293b` | navy button gradient end |

### Surfaces & text

| Token | Value |
| --- | --- |
| `--cream` | `#fdf8f0` (page background) |
| `--cream-100` | `#faf3e8` |
| `--cream-200` | `#f5ebe0` |
| `--sand` | `#e8dcc8` |
| `--ink-900` | `#1c1917` (headings / body) |
| `--ink-700` | `#44403c` (secondary text, AA on cream) |
| `--ink-500` | `#57534e` (captions, limited use) |
| `--line` | `#e7e0d4` (borders) |
| `--line-soft` | `#f0ebe3` (soft dividers / card borders) |

### Shadows, radii, layout, motion

| Token | Value |
| --- | --- |
| `--shadow-sm` | `0 1px 2px rgba(15, 23, 42, .05)` |
| `--shadow-md` | `0 4px 16px rgba(15, 23, 42, .07)` |
| `--shadow-lg` | `0 12px 32px rgba(15, 23, 42, .12)` |
| `--shadow-xl` | `0 24px 60px rgba(15, 23, 42, .16)` |
| `--r-sm` / `--r-md` / `--r-lg` / `--r-xl` | `8px` / `14px` / `20px` / `28px` |
| `--header-h` / `--header-h-scrolled` | `76px` / `64px` |
| `--container` | `1200px` (`.container--narrow` = `900px`) |
| `--content` | `78ch` |
| `--ease` | `cubic-bezier(.4, 0, .2, 1)` |

Additional colors used directly in CSS: `#ecfdf5` / `#d1fae5` (emerald tints for chips/icons/success), `#fff7f2` (invalid input background), `#03372a` / `#0b3d2c` / `#131f36` / `#1a1a1a` (gradient stops), `#25D366` → `#128C7E` (WhatsApp button gradient).

## 2. Typography

- **Headings (`h1`–`h4`):** `'Playfair Display', Georgia, serif`, weight 700 default (hero title 800, hero `em` weight 500 in gold), line-height 1.12, letter-spacing `-.015em`, `text-wrap: balance`.
- **Body:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`, 16px, line-height 1.65, color `--ink-900`, background `--cream`, `overflow-x: hidden`, antialiased.
- **Hero title:** `clamp(2.35rem, 5.4vw + 1rem, 4.4rem)`, weight 800, line-height 1.06, white, `max-width: 18ch`, text-shadow `0 4px 30px rgba(0,0,0,.35)`.
- **Page hero title:** `clamp(2rem, 4.6vw + .8rem, 3.6rem)`, `max-width: 20ch`.
- **Section title:** `clamp(1.85rem, 3.4vw + .6rem, 2.85rem)`, margin-bottom 18px.
- **Section lead:** `clamp(1.05rem, 1.6vw + .8rem, 1.22rem)`, line-height 1.7, `--ink-700`, max-width 62ch.
- **Eyebrow:** 12.5px, weight 600, letter-spacing `.22em`, uppercase, `--emerald-700`, with 26×2px line before; on dark `--gold-400`.
- Footer/body paragraph text-wrapping: `text-wrap: pretty`; `strong` weight 600; `em` italic.
- Selection: emerald-600 bg, white text; on `.section--dark`: gold-400 bg, emerald-950 text.
- Scrollbar (WebKit): 10px, track `--cream-200`, thumb `#a8b5a5`, hover `--emerald-700`.
- Focus visible: `2px solid var(--emerald-600)`, offset 3px, radius 4px.

**Next.js fonts:** replace Google Fonts `<link>` tags with `next/font/google` in the root layout:

- `Playfair_Display` — subsets latin (extend if needed for Spanish/Italian), weights `400, 500, 600, 700, 800`, styles normal + italic weights 400/500, variable `--font-playfair`.
- `Inter` — subsets latin, weights `400, 500, 600, 700, 800`, variable `--font-inter`.
- Map `--font-sans` to Inter and `--font-heading` to Playfair in `@theme` (the current scaffold sets `--font-heading: var(--font-sans)` — change it).

## 3. Layout & responsive breakpoints

- `.container`: max-width 1200px, centered, `padding-inline: clamp(20px, 4vw, 32px)`.
- `.section`: `padding-block: clamp(64px, 9vw, 112px)`; `.section--tight`: `clamp(40px, 6vw, 72px)`.
- `.section--dark`: `padding-block: clamp(72px, 10vw, 128px)` with layered radial gold/emerald glows over a 150° `emerald-950 → emerald-900 → #03372a` gradient; white text.
- Body has a fixed subtle radial background overlay (`body::before`) with two soft emerald/gold glows at top-left and right.
- CSS grid gaps: 20px default; excursions 24px ≥900px; destinations 14px base / 16px ≥900px.

### Exact breakpoints used in legacy CSS

| Breakpoint | Changes at that width |
| --- | --- |
| `max-width: 480px` | language button compact padding/icon; `.brand__tag` hidden |
| `min-width: 560px` | stats 3 columns (stacked, vertical dividers); contact form 2-column rows; destinations 3 columns |
| `min-width: 640px` | values/steps/two-column grids 2 cols; days grid 2 cols |
| `max-width: 700px` | Cuba map labels hidden; map border radius 10px; map card padding 12px |
| `min-width: 900px` | excursions 2 cols; destinations 4 cols; photo strip 3 cols; contact layout 2 cols (`1.6fr 1fr`); footer grid `1.5fr 1fr 1.2fr`; carbon types 3 cols |
| `min-width: 1024px` | values grid 4 cols; steps grid 4 cols |
| `min-width: 1200px` | desktop nav visible; mobile menu toggle hidden (drawer JS also closes at ≥1200) |

**Tailwind note:** Tailwind v4 defaults are `sm:40rem`, `md:48rem`, `lg:64rem`, `xl:80rem` — these do **not** match 560/700/900/1200. Define explicit breakpoint tokens in `@theme` (e.g. `--breakpoint-xs: 30rem` for 480, `--breakpoint-560: 35rem`, `--breakpoint-nav: 75rem`) or use arbitrary variants (`min-[900px]:`, `max-[700px]:`, `min-[1200px]:`) so every legacy breakpoint is exact.

### Print styles (`@media print`)

Hide: `.site-header`, `.page-progress`, `.drawer`, `.drawer__overlay`, `.whatsapp-float`, `.to-top`, `.hero__scroll`, `body::before`. Hero/pagehero become `min-height: auto; padding-top: 0`. Keep this behavior.

### Reduced motion (`prefers-reduced-motion: reduce`)

- `scroll-behavior: auto`; all animations/transitions effectively disabled (`.01ms`, 1 iteration).
- `.reveal` visible immediately; hero/pagehero Ken Burns animation off; WhatsApp pulse ring off.
- JS also checks `matchMedia('(prefers-reduced-motion: reduce)')` for scroll behaviors (back-to-top, form scrollIntoView).

## 4. Component style specs (legacy → port)

Legacy CSS sections for reference: 5 layout, 6 buttons, 7 header/nav, 7b language switcher, 8 heroes, 9 stats, 10 cards/values, 11 timeline, 12 excursion cards, 13 destinations, 14 figures, 15 checklists, 16 steps, 17 carbon diagram, 18 FAQ, 19 form, 20 contact card, 21 CTA band, 22 footer, 23 floating buttons, 24 reveal, 27 Cuba map, 28 responsive, 26 print.

- **Buttons (`.btn`):** inline-flex, gap 10px, padding 15px 30px, radius 14px, 15px weight 600, white text, emerald gradient `135deg #059669 → #065f46`, shadow `0 8px 20px rgba(5,150,105,.28)`, hover `translateY(-2px)` + larger shadow, active reset, arrow icon shifts +3px on hover. Variants: `.btn--coral` (coral gradient, coral shadow), `.btn--navy` (navy gradient), `.btn--ghost` (white 8% bg, 35% border, blur 8px, hover 16% bg/60% border), `.btn--outline` (transparent, emerald-700 border, emerald-800 text, hover emerald 8% bg). shadcn `Button` should be extended via CVA variants/sizes to reproduce these (including icon arrow behavior and gradient shadows), not used with default styling.
- **Page progress:** fixed top 3px bar, gradient `emerald-600 → gold-500`, rounded right edge.
- **Header (`.site-header`):** fixed top, height 76px → 64px when `.site-header--scrolled`; translucent cream (84% → 95%), `backdrop-filter: blur(18px) saturate(1.6)`, bottom border `rgba(231,224,212,.65)`, shadow-md when scrolled. `.site-header__inner` flex space-between centered with fluid gap.
- **Brand:** 42px SVG mark with gradient and drop shadow; name Playfair 700, `clamp(16px, 2.2vw, 19px)`; tag 9.5px uppercase, letter-spacing `.24em`, weight 600, ink-500; tag hidden <480px.
- **Desktop nav:** hidden <1200px; links 14px weight 500 ink-700, padding 10px 8px; underline pseudo-element 2px emerald-600 grows from left on hover / full on `aria-current="page"`; active color emerald-800 weight 600; nav CTA button smaller (11px 16px, 14px).
- **Menu toggle:** 46px square white button, 12px radius, line border; 3 bars animate to X when `aria-expanded="true"`; hidden ≥1200px.
- **Mobile drawer:** fixed right panel `min(400px, 88vw)`, full height, cream bg, translates in from right (.4s), z-index above overlay, padding-top `header + 8px`, scrollable, shadow-xl. Overlay fixed navy 45% with 3px blur. Links Playfair 22px weight 600, divider line-soft, hover emerald-700 + padding-left 12px, active emerald-800 with a small dot. Close button 44px. Drawer CTA full-width coral. Drawer language chips 4-column grid; active emerald-800 filled. Drawer meta block 13.5px ink-500.
- **Language switcher (header):** pill button height 40px, white, line border, 13px weight 700 letter-spacing .08em, globe icon + code + chevron rotating when open. Menu absolute right, min-width 200px, white, radius 14px, shadow-lg, padding 6px; items 14.5px with radio-style emerald dot, hover cream-100, active `#ecfdf5` bg emerald-800 bold with filled dot.
- **Hero (`.hero`):** min-height `min(92svh, 860px)`, dark navy base, full-bleed image with Ken Burns (`24s ease-in-out infinite alternate`, scale 1.02→1.10, translateX -1%→1%), layered dark scrim gradients, content bottom aligned, kicker gold uppercase `.28em`, title/accent, lead white 92% max 56ch, actions row, floating scroll indicator (floaty animation 2.4s). Padding top = header height.
- **Page hero (`.pagehero`):** same media/scrim language, min-height `min(58svh, 560px)`, breadcrumb row above title (13px white 66%, links white 85%, current gold-400, 12px chevrons), lead white 90%.
- **Stats (`.stats`):** dark emerald gradient band with radial glows, 3 stats (grid 1 col → 3 cols at 560px), number Playfair clamp(1.9rem, 3vw, 2.6rem) weight 800 with white→gold gradient text clip, label 13px white 72%.
- **Cards (`.card`, values grid):** white, line-soft border, radius 20px, padding clamp(24px, 3vw, 34px), shadow-sm, hover lift/stronger shadow; icon chips used throughout are 38px radius-11px with emerald tint gradient (#ecfdf5 → #d1fae5) and emerald-700 icon.
- **Timeline / day cards:** dark section; vertical gold gradient line; items with gold-tinted numbered chip/icon; title white 1.18rem, text white 74% 14.5px; grid `grid--days` 1 col → 2 cols at 640px; oversized faded day numeral accents (`opacity .14`, Playfair 2.2rem) where used.
- **Excursion cards (`.exc-card`):** white, radius 20px, soft border/shadow, hover lift; media aspect ratio with image zoom on hover (`scale(1.05)`); badge pill top-left dark emerald translucent white uppercase 11px; body padding clamp(20px, 2.6vw, 28px); meta row small emerald-700 items with icons; title 1.4rem; text ink-700 15px; link emerald-800 with arrow gap animation. Grid 1 col → 2 cols at 900px.
- **Destination tiles (`.dest-tile`):** image tile with rounded corners, bottom dark gradient overlay, label bottom-left with gold pin icon and white text, image zoom on hover. Grid 2 cols base, 3 cols at 560px, 4 cols at 900px.
- **Figures & photo strips:** rounded-xl media (aspect 4/3 for `--tall`), caption ink-500 / white 60% on dark; photo strip 1 col → 3 cols at 900px with square aspect.
- **Checklists:** rows with divider; `.tick` 28px circle emerald tint / `.cross` cream-200 with ink-500.
- **Steps (`.step-card`):** white cards with counter-generated oversized `01`–`04` Playfair num in emerald-600 opacity .14, radius 20px, hover lift; grid 1→2 (640px)→4 (1024px).
- **Carbon credits diagram:** `.carbon-types` grid 1→3 cols at 900px; cards translucent white 4% border white 14% radius 20px, hover lift + 7% bg; featured gradient with very low opacity gold/emerald and a gold badge; tags/icons 17px.
- **FAQ:** `details`-based, white cards radius 14px, border line-soft, shadow-sm, open state emerald-tinted border + shadow-md; summary 15.5px weight 600 with emerald chevron rotating 180° when open; body 15px ink-700 max 72ch. Port to shadcn Accordion (`type="single"`, `collapsible`) styled identically (exclusive open behavior is required).
- **Contact form:** `.form-card` white radius 28px padding clamp(24px, 3.4vw, 40px) shadow-md. Labels 14px weight 600, required `*` coral-500, optional note ink-500 12.5px. Controls full-width padding 13px 16px, 1.5px line border, radius 14px, cream bg, 15px; select custom emerald chevron background image, right padding 44px; textarea min-height 120px. Focus: emerald-600 border, white bg, 4px emerald 12% ring. Invalid: coral-500 border, `#fff7f2` bg, coral 12% ring on focus. Errors hidden by default, shown when group has `.has-error`: inline-flex coral-600 13px weight 500 with alert icon. Hint ink-500 12.5px; note centered 13px ink-500; success box `#ecfdf5`, emerald 35% border, emerald-800 text, radius 14px, padding 18px (initially hidden). Submit button full width on mobile, actions grid gap 10px.
- **Contact card:** `.contact-card` white form-card shell with h2 1.45rem; list rows 15px ink-700 with 38px icon chip, dividers, last row no border; links emerald-800 weight 600.
- **CTA band (`.cta-band`):** navy gradient + radial gold/emerald glows, centered, padding clamp(72px, 10vw, 120px), title clamp(1.8rem, 3.4vw, 2.7rem), `em` gold-400 weight 500, paragraph white 78% 1.08rem, actions flex wrap center gap 14px.
- **Footer (`.site-footer`):** dark navy/emerald treatment (see CSS lines 1229–1297), grid 1 col → 3 cols at 900px (`1.5fr 1fr 1.2fr`, gap 56px), brand mark, social block hidden in legacy, nav column links, contact column, bottom bar with dynamic year and translated tagline.
- **Floating buttons:** WhatsApp 56px circle fixed right 24 / bottom 82 (below to-top), gradient `#25D366 → #128C7E`, white icon 27px, pulse-ring pseudo-element 2.6s, hover lift/scale; honors `env(safe-area-inset-bottom)`. To-top 46px circle fixed right 24 / bottom 24, white 92% blur, emerald-800 icon, hidden until scroll > 700px (`.to-top--visible`), transition opacity/visibility/transform.
- **Reveal animation (`.reveal`):** opacity 0 + translateY(26px) → visible; transition .7s ease with optional `--reveal-delay` custom property (e.g. `.1s`, `.05s`); visible class removes transform/opacity; grid/stacking must not leave hidden elements for no-JS/reduced-motion (reduced-motion forces visible).
- **Cuba map:** inline SVG, paper/cream card, real geography (~1100 coastline points), gold/emerald route lines (`map__route--main`, dotted return line), pins with halo/hit areas, compass rose, title “C U B A”, waves, legend items (pin, main route, return line), labels hidden ≤700px, card radius/padding adjustments at ≤700px. Used in home “La isla” and reis “La ruta” sections with translated legend/labels. Preserve SVG data and classes → restyle as Tailwind classes or a scoped component; keep exact coordinates/geometry. Note map CSS colors: inspect lines 1375–1479 of legacy CSS during implementation.
- **Skip link & `.sr-only`:** skip link absolute top -100px, focus reveals at top 0, emerald-900 bg white bold 14px, bottom-rounded; `.sr-only` standard visually-hidden utility. Preserve both.

## 5. shadcn/ui + Tailwind v4 mapping plan

`frontend/src/app/globals.css` currently contains the default shadcn neutral theme in oklch plus `@theme inline` mappings. During Phase 1:

1. **Keep the shadcn token contract** (`--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, chart/sidebar tokens, radius tokens) so generated shadcn components work, but override the values to the legacy brand:
   - `--background: #fdf8f0` (cream), `--foreground: #1c1917` (ink-900)
   - `--card` / `--popover`: `#ffffff` with ink-900 foreground
   - `--primary: #059669` (emerald-600), `--primary-foreground: #ffffff`
   - `--secondary: #faf3e8` (cream-100), `--secondary-foreground: #1c1917`
   - `--muted: #f5ebe0` / `--muted-foreground: #57534e`
   - `--accent: #ecfdf5` / `--accent-foreground: #065f46`
   - `--destructive: #c2410c` (coral-600) or a red matching legacy errors; verify usage
   - `--border: #e7e0d4`, `--input: #e7e0d4`, `--ring: #059669`
   - `--radius`: choose a base consistent with legacy (e.g. `14px` = `--r-md`) and map any shadcn-derived radii to legacy `8/14/20/28px` where visible.
   - Keep the `.dark` block untouched/disabled; the site is light-only.
   - Consider lightening/omitting unused chart/sidebar tokens only if shadcn components don't need them; safest is to keep the contract and recolor.
2. **Add brand tokens** alongside the shadcn tokens and expose Tailwind utilities, e.g. `--color-emerald-*`, `--color-gold-*`, `--color-coral-*`, `--color-navy-*`, `--color-cream-*`, `--color-ink-*`, `--color-line*`, `--shadow-brand-*`, `--radius-brand-*`, `--font-heading`, `--font-sans`. Use names that do not collide with Tailwind's default emerald palette if you want exact legacy shades (Tailwind default `emerald-600` is oklch `#009966`-ish, not legacy `#059669`; override or use distinct `brand`/`gold`/`coral`/`ink` names).
3. **Custom utilities / component classes for complex repeated patterns** that are awkward as long utility strings may live in `globals.css` under `@layer components` / `@utility` — e.g. gradient button skins, layered dark-section backgrounds, Ken Burns keyframes, reveal transitions, map styling, print rules. Prefer Tailwind utilities in JSX for normal layout/spacing/typography; use semantic component variants for buttons/badges/cards.
4. **shadcn components expected** (confirm availability with `bunx shadcn@latest add <name>` from `frontend/`): `button` (exists — extend variants), `input`, `textarea`, `label`, `select`, `sheet` (mobile drawer), `dropdown-menu` or `popover` (language switcher), `accordion` (FAQ), `breadcrumb` (page heroes), `card` (optional wrapper), `separator` if useful. Restyle each to match the specs above; Base UI APIs differ from Radix.
5. **Do not** import `Frontend/css/styles.css`, copy the full stylesheet, or replicate global resets that Tailwind Preflight already provides. Avoid raw CSS Modules.

## 6. Fidelity rules

- Same colors, fonts, spacing, radii, shadows, gradients, and z-index behavior.
- Same desktop/mobile navigation switch at **1200px** (not 1024px).
- Same hero min-heights, scrims, Ken Burns motion, and reduced-motion fallbacks.
- Same hover/focus/active states and same visible focus ring.
- Same reveal animation feel; no layout shift, no permanently hidden content without JS.
- Same print behavior.
- When a Tailwind/shadcn default conflicts with legacy (button height, shadows, focus ring default 3px ring/outline, accordion padding, sheet animation), override to match legacy.
