# Ahmed Naser — Frontend Engineer

Source of my portfolio: **[my-portfolio1-jade.vercel.app](https://my-portfolio1-jade.vercel.app)**

The site is meant to show how I make frontend decisions, not just what I've shipped. Every claim it makes about engineering is checked by this repo's build or tests.

## What's inside

| Area | Decision |
| --- | --- |
| **Generative identity** | The hero is a dependency-free Canvas 2D particle system. It drifts through a flow field, then assembles into the `AN` monogram. It reads its colours from the design tokens, pauses when off-screen, and falls back to a static frame under `prefers-reduced-motion`. It replaced a WebGL stack that cost about 230 KB gzip. |
| **Performance budget** | `build/site-plugin.ts` measures initial JavaScript (gzip) and **fails the build** if it goes over budget. The numbers are published to `build-stats.json` and rendered live in the *Measured* section. |
| **Prerendering** | Each case study gets its own static HTML with correct title, description, canonical and Open Graph tags, so link previews on LinkedIn and Slack work without running JavaScript. |
| **Platform first** | The project details, command palette and mobile menu are native `<dialog>` modals. Focus containment, Escape and inert backgrounds come from the browser. Decision records use exclusive `<details name>`. |
| **URL as state** | Archive filters and open projects live in the query string (`/?filter=multilingual`, `/?project=caarbon`), so every view is a link. |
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
src/content/     typed copy and data: projects, case studies, decisions, workflow
src/components/  one folder per section + ui/ primitives
src/pages/       Home, CaseStudy, NotFound
build/           Vite plugin: budget, prerender, sitemap, 404, build stats
tests/e2e/       Playwright specs (desktop + mobile)
```
