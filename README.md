# devartslab-admin

DevArts Lab admin surface — staging.

Full-scale UI shell for operating the lab's public presence and internal apps:
dashboard, mail, calendar, users, datatables, forms, auth pages, site-content
management (landing, changelog, docs, FAQ), roles/permissions, and a theme
customizer. UI-first: views render with demo data; functionality wires in gradually.

## Stack

Vite + React 19 + TypeScript, TanStack Router, Tailwind CSS 4, shadcn/ui on
@base-ui/react primitives. pnpm.

## Run

    pnpm install
    pnpm dev        # http://localhost:5173
    pnpm build

## Layout

- `src/components/` — app shell (sidebar, header, footer), ui/ primitives, shared
- `src/views/` — dashboards, apps (mail, calendar, users, roles, permissions),
  datatables, forms, pages (profile, settings, auth, misc), site (landing,
  changelog, docs, faq), theme
- `src/configs/` — navConfig (navigation model), themeConfig
- `src/lib/` — auth (role stub), theme provider, next/nuqs compat shims
- `src/fake-db/` — demo data (no persistence)
- `src/router.tsx` — route table

Component provenance and licenses: THIRD_PARTY.md.
Foundation decisions: ../foundation/.
