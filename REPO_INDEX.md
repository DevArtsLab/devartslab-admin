# REPO_INDEX.md - devartslab-admin

> Single source of truth for what lives in this repository.
> Regenerate when files or folders are added, removed, or substantially rewritten.
>
> **Last updated:** 2026-12-06

## Top-level

| Path                    | What it is                                                                 |
| ----------------------- | -------------------------------------------------------------------------- |
| `README.md`             | Entry point                                                                |
| `REPO_INDEX.md`         | This index                                                                 |
| `AGENTS.md`             | Agent-facing conventions                                                   |
| `LICENSE`               | MIT, DevArts Lab                                                           |
| `SECURITY.md`           | Disclosure contact, supported versions                                     |
| `THIRD_PARTY.md`        | Upstream template attribution                                              |
| `Makefile`              | Dev/build shortcuts                                                        |
| `project.json`          | Slug + secrets manifest (config-store convention)                          |
| `components.json`       | shadcn config: radix-nova style, `@devartslab` registry                    |
| `pnpm-workspace.yaml`   | pnpm 12 settings: dependency overrides                                     |
| `index.html` + `vite.config.ts` | Vite SPA entry; `@` -> `./src` alias                               |
| `.devin/`               | Agent hooks: git-guard destructive-command block                           |
| `.github/`              | Dependabot config (npm + actions, weekly, grouped)                         |

## src/

| Path                  | What it is                                                              |
| --------------------- | ----------------------------------------------------------------------- |
| `main.tsx`, `App.tsx` | App bootstrap; ThemeProvider mount                                       |
| `router.tsx`          | TanStack Router route table                                              |
| `index.css`           | Lab token blocks (`:root` + `.dark`) — design-system source of truth     |
| `configs/`            | `themeConfig.ts`, `navConfig.tsx` — centralized app config               |
| `lib/`                | `theme.tsx` ThemeProvider (`dal-theme-mode`), `utils.ts`, helpers        |
| `components/ui/`      | shadcn radix-nova corpus — canonical component recipes for the fleet     |
| `components/layout/`  | Sidebar, ModeToggle, header/footer shell                                 |
| `components/shared/`  | Cross-view shared widgets                                                |
| `views/`              | `dashboards`, `apps`, `datatables`, `forms`, `pages`, `site`, `theme`    |
| `views/theme/`        | Theme command center: presets, token overrides, registry-item export     |
| `fake-db/`            | Demo data layer                                                          |
| `hooks/`, `types/`, `utils/`, `assets/` | Supporting modules                                          |

## public/

| Path       | What it is                                                              |
| ---------- | ----------------------------------------------------------------------- |
| `r/`       | `@devartslab` shadcn registry: `index.json`, theme + provider items — the lab's design-system distribution endpoint |
| `images/`, `icons.svg`, `favicon.svg` | Static assets                                        |
