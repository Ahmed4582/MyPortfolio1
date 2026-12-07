# Ahmed Naser — portfolio (v6)

React 18 + TypeScript (strict) + Vite 5 + Tailwind 3 + Framer Motion (LazyMotion strict). Static site deployed on Vercel.

## Commands
- `npm run dev` — dev server
- `npm run check` — typecheck + lint + production build (build fails if initial JS exceeds the budget in `vite.config.ts`)
- `npm run test:e2e` — Playwright (builds and serves `dist/` on :4173)

## Structure
- `src/content/` — all copy and data (typed, bilingual). Projects, project details (dialog-only, lazy), case studies, decisions, workflow, about, the Shift essay, and `ui.ts` for interface strings. Edit content here, not in components.
- `src/i18n/` — `Locale`/`L` types, `l(en, ar)`, `localizePath`/`stripLocale`, `useLocale()` (`t`, `to`, `rtl`, `intl`), `useSectionNav`, `useAlternateHref`.
- `src/components/<section>/` — one folder per home-page section; `ui/` holds primitives (native `<dialog>` wrapper, section header, kbd).
- `src/pages/` — Home, CaseStudy (`/work/:slug`), NotFound.
- `build/site-plugin.ts` — budget check, prerendered HTML for every route in every locale (lang/dir, meta/OG, hreflang), `404.html`, `sitemap.xml`, `build-stats.json`; also gives `vite preview` the same routing as Vercel.
- `src/lib/tokens.ts` — runtime signal token (playground); fires `tokens:change`, which the canvas listens to.
- `src/styles.css` — design tokens (CSS variables). Tailwind colours read the `--*-rgb` channels.

## Conventions
- English at `/`, Arabic at `/ar` (RTL). Every user-facing string is an `L` (`l("…", "…")`) rendered with `t()`; links go through `to()`. Never hard-code copy in components.
- Use logical utilities (`ms-`/`me-`/`ps-`/`start-`/`end-`/`text-start`); mirror directional icons with `rtl:-scale-x-100`; horizontal arrow keys follow reading direction. Arabic text gets no letter-spacing (`rtl:tracking-normal`).
- Latin-only fragments inside Arabic (emails, stack names, code) get `dir="ltr"`.
- Use `m.*` from framer-motion, never `motion.*` (LazyMotion is strict).
- Modals use `components/ui/Dialog` (native `showModal`); put `data-autofocus` on the initial focus target.
- Shareable UI state goes in the URL (`?filter=`, `?project=`).
- Every motion path needs a reduced-motion fallback.
- Section ids live in `src/content/site.ts`; old anchors are mapped in `legacyAnchors`.

`specs/001-portfolio-frontend/` documents the v5 rebuild and is historical.
