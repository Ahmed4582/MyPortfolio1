# Ahmed Naser — Full-Stack Engineer · Frontend-focused

Source of my portfolio: **[my-portfolio1-jade.vercel.app](https://my-portfolio1-jade.vercel.app)**

The site is meant to show how I make frontend decisions, not just what I've shipped. Every claim it makes about engineering is checked by this repo's build or tests.

It is **bilingual**: English at `/` and Arabic at [`/ar`](https://my-portfolio1-jade.vercel.app/ar), fully right-to-left. Both share the same components.

## What's inside

| Area | Decision |
| --- | --- |
| **Bilingual, RTL-native** | Every string is a typed `{ en, ar }` pair, so a missing translation fails the type-check. The locale lives in the URL (`/ar/...`), and layouts use logical properties throughout. Arrow keys follow reading direction in tabs and dialogs. Arabic gets its own typography (IBM Plex Sans Arabic, Amiri). The language switch keeps the current page, query and hash. |
| **Generative identity** | The hero is a dependency-free Canvas 2D particle system. It drifts through a flow field, then assembles a figure: a robot whose eyes follow the pointer and blink, a neural network, and `</>`. The figures are drawn procedurally and sampled by role (outline, accents, details), so the colour carries meaning. Mirrored in RTL. It follows the design tokens live, pauses when off-screen, and falls back to a static frame under `prefers-reduced-motion`. It replaced a WebGL stack that cost about 230 KB gzip. |
| **The Shift** | A scroll-pinned essay on how software engineering changes once code is cheap. Chapters advance with scroll progress, and an illustrative readout re-balances where an engineer's effort goes. Screen readers get the whole essay. Reduced motion and small screens get a calm static sequence. |
| **Live design tokens** | ADR-007 is interactive. Changing the `--signal` token re-themes Tailwind utilities, plain CSS and the canvas, persists across visits, and is applied before first paint. |
| **Performance budget** | `build/site-plugin.ts` measures initial JavaScript (gzip) and **fails the build** if it goes over budget. Doubling the copy for Arabic did trip the gate. The fix was code-splitting interaction-only code (project dialog, its long-form copy, the contact form, the hero canvas), not raising the limit. The numbers are published to `build-stats.json` and rendered live in the *Measured* section. |
| **Prerendering** | Every page in every locale gets its own static HTML. Each file carries `lang`/`dir`, title, description, canonical, Open Graph and `hreflang` alternates, so search engines and link previews (LinkedIn, Slack) work without JavaScript. |
| **Platform first** | The project details, command palette and mobile menu are native `<dialog>` modals. Focus containment, Escape and inert backgrounds come from the browser. Decision records use exclusive `<details name>`. |
| **URL as state** | Archive filters and open projects live in the query string (`/?filter=multilingual`, `/?project=seensoal`), so every view is a link. |
| **Accessibility** | Keyboard-complete command palette (⌘K / Ctrl K / `/`) using the combobox pattern, WAI-ARIA tabs with roving tabindex, skip link, reduced-motion paths, and focus restoration. All of it is covered by Playwright. |
| **Type safety** | Strict TypeScript across content, components, the build plugin and the tests. |

## AI-augmented workflow

This repo was built spec-first with AI agents (Spec Kit + Claude Code). The workflow is spec → plan → tasks → agent implementation → review and verification gates. I own the architecture, the design system and the final review. The CI gates are typecheck, lint, the budgeted build, a production dependency audit and the end-to-end suite.

## Stack

React 18 · TypeScript · Vite 5 · Tailwind CSS 3 · Framer Motion (LazyMotion, strict) · React Router 7 · Playwright · GitHub Actions · Vercel

## Run it

```bash
npm ci
npm run dev          # local development
npm run check        # typecheck + lint + budgeted production build
npm run test:e2e     # Playwright against the production build
```

The contact form uses EmailJS. Copy `.env.example` to `.env` and fill it in to enable sending. Without it, the form degrades to a direct email link.

## Structure

```
src/content/     typed bilingual copy and data: projects, case studies, decisions, workflow, the essay
src/i18n/        locale model, context, URL helpers
src/components/  one folder per section + ui/ primitives
src/pages/       Home, CaseStudy, NotFound
build/           Vite plugin: budget, per-locale prerender + hreflang, sitemap, 404, build stats
tests/e2e/       Playwright specs (desktop + mobile)
```
