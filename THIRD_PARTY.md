# Third-Party Sources

Per `foundation/reference/component-sources.md`, every upstream source that contributed
code to this repo is recorded here with its license. Components are lab-owned copies;
upstream is never a runtime dependency.

| Source | Upstream | License | What was imported | Where it lives |
|---|---|---|---|---|
| AdminCN (free tier) | https://github.com/shadcnstudio/shadcn-nextjs-admincn-admin-template-free | MIT | App shell (sidebar, header, breadcrumbs, dropdowns), orders dashboard, datatables, form layouts + validation, auth page set, user profile/settings, calendar app, mail app, users app, fake-db demo data, calendar hooks/utils | `src/components/layout/`, `src/views/`, `src/fake-db/`, `src/hooks/`, `src/utils/` |
| Track landing (free tier) | https://github.com/shadcnstudio/shadcn-nextjs-track-landing-page-free | MIT | Hero, CTA, FAQ, changelog/timeline blocks, landing header/footer, badge-accordion, copy-code block, changelog/faq data, social SVG icons, image assets | `src/views/site/landing/preview/`, `src/views/site/landing/data/`, `src/components/badge-accordion/`, `src/components/copy-code.tsx`, `src/assets/svg/`, `public/images/` |
| shadcn/ui registry (base-nova style) | https://ui.shadcn.com | MIT | UI primitives on @base-ui/react | `src/components/ui/` |

## Modifications applied on import

- Next.js APIs replaced by compat shims (`src/lib/next.tsx`, `src/lib/nuqs.ts`) pending
  conversion to TanStack Router natives.
- `next-themes` replaced by lab-owned provider (`src/lib/theme.tsx`).
- Remote nav-apps fetch removed; navigation is local config (`src/configs/navConfig.tsx`).
- Vendor branding, star buttons, external links and remote asset URLs stripped.
- `asChild` props converted to Base UI `render`; Radix accordion `type` converted to
  Base UI `multiple`.
- Demo personas/data kept as clearly fake staging content; vendor-owned strings
  replaced (`@example.dev`, Acme Corp).

## Known gaps pending real implementation

- Auth pages render donor UI only; Clerk wiring pending.
- fake-db is in-memory demo data; no persistence.
- Site-content toggles are local state only; no publish flow.
