# Project context

- Updated: 2026-12-09
- Repository or folder: DevArtsLab/devartslab-admin
- Visibility: public
- Context confidence: verified

## Purpose

DevArts Lab admin surface (staging): full-scale UI shell for operating the
lab's public presence and internal apps: dashboard, mail, calendar, users,
datatables, forms, auth pages, site-content management, roles/permissions,
and a theme customizer. UI-first; views render with demo data while
functionality wires in gradually.

## Current state

Public repository. Recently completed work (Linear): base-nova to radix
migration plus theme command center (DEV-213), TanStack Table v8 to v9
migration across 6 table implementations (DEV-220), Dependabot version
verification (DEV-219). Backlog: ports registry page for tracking local
service ports (DEV-226).

## Technology and architecture

- Vite + React single-page app (`index.html`, `components.json` for shadcn).
- Radix-based component preset per the lab's shadcn fleet standard.
- TanStack Table v9 for datatables.

## Key locations

- `REPO_INDEX.md`: repository map.
- `components.json`: shadcn registry configuration.
- `Makefile`: local targets.

## Sources

- https://github.com/DevArtsLab/devartslab-admin
- https://linear.app/devartslab/issue/DEV-213
