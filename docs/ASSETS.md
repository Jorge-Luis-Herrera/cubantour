# Assets — Images, Favicon, Robots, Fonts

All legacy assets live in `Frontend/`. Target locations are under `frontend/public/` (and `frontend/src/app/` for Next.js metadata files where appropriate). No assets have been copied yet.

## Image inventory (`Frontend/images/` → `frontend/public/images/`)

23 JPEG files, 3.6 MB total. Copy byte-for-byte with the **same filenames** (referenced in legacy HTML, metadata, and dictionaries).

| File | Dimensions | Used on (HTML pages) |
| --- | --- | --- |
| `bewust-coraal.jpg` | 1200×900 | home, duurzaam |
| `dest-giron.jpg` | 640×640 | home |
| `dest-habana.jpg` | 640×640 | home |
| `dest-santiago.jpg` | 640×640 | home, reis |
| `dest-sierra.jpg` | 640×640 | home |
| `dest-trinidad.jpg` | 640×640 | home, reis |
| `dest-varadero.jpg` | 640×640 | home, reis |
| `dest-vinales.jpg` | 640×640 | home |
| `dest-zapata.jpg` | 640×640 | home |
| `exc-coral.jpg` | 900×600 | home, excursies |
| `exc-habana.jpg` | 900×599 | home, excursies |
| `exc-koffie.jpg` | 900×600 | excursies |
| `exc-mangrove.jpg` | 900×599 | home, excursies |
| `exc-sierra.jpg` | 900×599 | excursies |
| `exc-vinales.jpg` | 900×599 | home, excursies |
| `hero-duurzaam.jpg` | 1600×1000 | duurzaam (hero + og:image) |
| `hero-excursies.jpg` | 1209×756 | excursies (hero + og:image) |
| `hero-overons.jpg` | 1600×1000 | over-ons (hero + og:image), contact og:image |
| `hero-reis.jpg` | 1600×1000 | reis (hero + og:image) |
| `hero-vinales.jpg` | 1100×687 | home (hero + og:image) |
| `opmaat-boer.jpg` | 960×720 | excursies |
| `overons-boer.jpg` | 1000×750 | over-ons |
| `trip-vinales.jpg` | 1038×584 | home |

Notes:
- All 23 images are referenced somewhere; do not drop any.
- Use `next/image` with these intrinsic dimensions (or `fill` inside aspect-ratio containers). Keep legacy `object-fit: cover`, Ken Burns zoom on heroes, hover zoom on cards/tiles, and lazy/async loading defaults (hero images should get priority/high fetch priority, matching legacy `fetchpriority="high"` on heroes).
- Hero images (`hero-*.jpg`) are also Open Graph/Twitter images referenced via absolute URLs in metadata (`https://www.cubayerdystour.com/images/...` or site URL + path via `metadataBase`).
- Verify image dimensions in code match the table (no CLS). Re-check usage per page against legacy HTML during page porting (some images also appear in `<img>` tags with specific sizes/crops).

## Favicon

- Source: `Frontend/favicon.svg` (64×64 rounded gradient square `#059669 → #064e3b`, cream leaf paths, gold dot).
- Target: copy to `frontend/public/favicon.svg`.
- Legacy `<head>` links: `<link rel="icon" type="image/svg+xml" href="favicon.svg">` and `<link rel="apple-touch-icon" href="favicon.svg">`.
- In Next.js: configure via root metadata `icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }], apple: "/favicon.svg" }` (or place `src/app/icon.svg` and `apple-icon.svg`; keep a `public/favicon.svg` if referenced directly). **Remove** the default `frontend/src/app/favicon.ico` and default public SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) when implementing.
- Do not recreate the mark with text; use the SVG asset.

## Robots

- Source: `Frontend/robots.txt`:
  ```
  User-agent: *
  Allow: /
  ```
- Target: `frontend/public/robots.txt` with the same content, or `frontend/src/app/robots.ts` returning the equivalent rule. Note canonical host is `https://www.cubayerdystour.com` (legacy robots has no sitemap).

## Fonts

Legacy loads Google Fonts in `<head>`:

```
Playfair Display: ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500
Inter: wght@400;500;600;700;800
```

Next.js port:
- Use `next/font/google` in the root layout (no external `<link>`/`@import`).
- `Playfair_Display` variable `--font-playfair`, `Inter` variable `--font-inter`; add subsets needed for Dutch, Spanish, Italian (latin; check if `latin-ext` needed for characters like `ñ`, `á`, `è` — all covered by latin/subset configuration; test).
- Wire into Tailwind v4 `@theme`: `--font-sans: var(--font-inter), ...; --font-heading: var(--font-playfair), Georgia, serif;` and remove the default Geist fonts from the scaffold layout.
- Legacy fallbacks: heading `Georgia, serif`; body `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`.

## Inline SVG assets (not files — live in HTML/JS)

- **Icon sprite:** 27 `<symbol>` icons defined at top of each legacy page body (`i-pin`, `i-clock`, `i-leaf`, `i-eye`, `i-users`, `i-sprout`, `i-arrow-right`, `i-arrow-up`, `i-chevron-down`, `i-chevron-right`, `i-check`, `i-x`, `i-phone`, `i-mail`, `i-globe`, `i-user`, `i-badge`, `i-sun`, `i-tree`, `i-chip`, `i-target`, `i-alert`, `i-layers`, `i-arrow-loop`, `i-whatsapp`, `i-facebook`, `i-instagram`). Extract into a React sprite/icon module; copy paths exactly from `Frontend/index.html` lines ~60–90 (same in every page).
- **Brand mark:** inline SVG in header and footer of every page (gradient rectangle + leaf paths + gold circle); extract to `BrandMark` component with unique gradient IDs.
- **Cuba map:** large inline SVG in `index.html` and `reis.html` (coastline, pins, route, compass, labels, legend); extract to `CubaMap` component; copy geometry/classes/coordinates exactly. Also copy map legend text keys (`map.*`).
- **Decorative inline SVGs:** social icons hidden block, select chevron data-URI in CSS, etc.

## Migration checklist for Phase 1

- [ ] `mkdir -p frontend/public/images` and copy all 23 JPEGs from `Frontend/images/`.
- [ ] Copy `Frontend/favicon.svg` → `frontend/public/favicon.svg`.
- [ ] Copy `Frontend/robots.txt` → `frontend/public/robots.txt` (or add `app/robots.ts`).
- [ ] Remove default Next scaffold assets/icons that are no longer referenced (`src/app/favicon.ico`, `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).
- [ ] Replace scaffold Geist fonts with Playfair Display + Inter via `next/font/google` and update `@theme` font variables.
- [ ] Verify every `images/...` reference in ported components maps to an existing file in `frontend/public/images/` (grep for `/images/`).
- [ ] Verify metadata OG images resolve to absolute URLs with the canonical host.
