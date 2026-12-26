# Cuba Yerdys Tour

Website for **Cuba Yerdys Tour** — sustainable trips and excursions through Cuba with Erwin Alfonso Yerdys.

This repository contains the legacy static site and its Next.js port:

| Path | Purpose |
| --- | --- |
| `Frontend/` | Legacy static site (HTML/CSS/vanilla JS, 6 pages, 4 languages) — **read-only reference** |
| `frontend/` | Target Next.js 16 App Router project (TypeScript, Tailwind CSS v4, shadcn/ui, Biome, Bun) |
| `docs/` | Migration documentation, design tokens, route/i18n/component specs and implementation plan |

## Documentation

- [`AGENTS.md`](./AGENTS.md) — instructions and guardrails for coding agents
- [`CONTEXT.md`](./CONTEXT.md) — project context, stack, locked decisions, current status
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — design tokens and Tailwind/shadcn mapping
- [`docs/ROUTES.md`](./docs/ROUTES.md) — route map, metadata, redirects
- [`docs/I18N.md`](./docs/I18N.md) — 4-language behavior and target implementation
- [`docs/COMPONENT_MAP.md`](./docs/COMPONENT_MAP.md) — component and interaction mapping
- [`docs/ASSETS.md`](./docs/ASSETS.md) — image/favicon/font inventory
- [`docs/MIGRATION_PLAN.md`](./docs/MIGRATION_PLAN.md) — phased implementation plan

## Status

All phases (1–8) are complete: all six pages (`/`, `/reis`, `/excursies`, `/duurzaam`, `/over-ons`, `/contact`) are fully ported with the RSC-first architecture, 4-language support, shared shell, SEO metadata, redirects, and contact form. Final verification passed (`bun run lint`, `bun run build` static routes, metadata/redirects/cross-route browser audit). See [`docs/MIGRATION_PLAN.md`](./docs/MIGRATION_PLAN.md).

## Working in `frontend/`

```bash
cd frontend
bun install
bun dev      # http://localhost:3000
bun build
bun lint     # biome check
bun format   # biome format --write
```
