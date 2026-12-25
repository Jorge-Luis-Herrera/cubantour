# Next.js frontend — Cuba Yerdys Tour

Target Next.js 16.5.3 App Router project for the Cuba Yerdys Tour site.

Project documentation lives at the repository root:

- [`../AGENTS.md`](../AGENTS.md) — working rules for agents
- [`../CONTEXT.md`](../CONTEXT.md) — project context, decisions, status
- [`../README.md`](../README.md) — documentation index
- [`../docs/`](../docs/) — design system, routes, i18n, component map, assets, migration plan

The legacy static site lives in [`../Frontend/`](../Frontend/) and is a read-only reference.

## Development

```bash
bun install
bun dev      # http://localhost:3000
bun build
bun start
bun lint     # biome check
bun format   # biome format --write
```

Stack: Next.js 16.5.3, React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/turbopack`), shadcn/ui (`base-nova`, Base UI), `lucide-react`, Biome, Bun.
