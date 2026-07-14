# CampusNav

Google Maps for College Campuses — a Digital Twin based Indoor + Outdoor Campus Navigation Platform.

## Stack
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind v4 · Prisma · Neon Postgres · Better Auth · Zod · Zustand.

## Getting Started
```bash
pnpm install
cp .env.example .env
pnpm db:migrate
pnpm db:seed
pnpm dev
```

## Structure
- `app/` — Next.js App Router pages
- `features/` — feature-first modules
- `shared/` — cross-feature primitives (lib, ui, hooks)
- `prisma/` — schema, migrations, seed

## Pages
- `/` — Landing (hero, feature grid, CTA)
- `/navigate` — Search, SVG campus map with outdoor + floor plans, real-time SSE route
- `/search` — Explore all destinations with filters
- `/admin` — Dashboard + live activity + quick actions
- `/admin/{campuses,buildings,floors,rooms,nodes,edges}` — Data tables
- `/admin/simulator` — Route simulator with side-by-side map
- `/admin/search` — Aliases & popularity
- `/admin/analytics` — Charts + top destinations
- `/admin/audit` — Immutable log view
- `/admin/permissions` — Role/permission matrix
- `/admin/settings` — Global config
- `/sign-in`, `/sign-up` — Auth cards (Better Auth ready)

## Real-time
`/api/live` streams the walking route via Server-Sent Events (position, arrived).

## Roadmap
See `BUILD_ORDER.md`. Complete: Phases 1–8 (foundation, DB, shared UI, auth screens, campus mgmt, digital twin views, navigation engine, search, public UX).
