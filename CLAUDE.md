# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Single-page personal portfolio (piotrlabiak.pl) built with Astro 5 + Tailwind CSS v4. Site content is in **Polish** (`<html lang="pl">`); keep new copy in Polish.

## Commands

Package manager is **pnpm** (Node 20.x).

- `pnpm dev` — dev server
- `pnpm build` — static build to `dist/`
- `pnpm preview` — serve the built site
- No test suite, linter, or type-check script is configured (`astro check` would need `@astrojs/check`, which isn't installed). `pnpm build` is the main correctness check: it validates content-collection frontmatter against the schema.

## Architecture

- `src/pages/index.astro` is the only page; it composes section components from `src/components/` inside `src/layouts/Layout.astro`. Sections are linked by `id` anchors (e.g. `#projects`) used by the Menu.
- `Layout.astro` holds all SEO/OG meta, canonical URL, self-hosted fonts via `@fontsource` imports (Chakra Petch for headings via `.font-chakra`, Space Grotesk for body), Microsoft Clarity analytics, and AOS (animate-on-scroll, imported from npm and initialised in a bundled `<script>`). Elements animate via `data-aos` attributes; AOS is disabled for reduced-motion and Firefox on Android. Third-party inline scripts must use `is:inline`.
- **Projects** are an Astro content collection: one Markdown file per project in `src/content/projects/`, with the schema in `src/content/config.ts` (`title`, `description`, `tech[]`, optional `repository`/`live` URLs, `image` relative to the md file — images live in `src/content/projects/img/` — `imageAlt`, optional `order`). `Projects.astro` sorts by `order` (missing = last) and renders them in a Swiper carousel; the blurred section background swaps to the active slide's image. To add a project, add a `.md` file + image; no component changes needed.
- Styling: Tailwind v4 via `@tailwindcss/vite` (no `tailwind.config`); design tokens are CSS variables in `src/styles/global.css` (`--bg`, `--primary`, `--accent`, `--glow-*`, `--container`, etc.) and are referenced in Tailwind arbitrary values like `border-[var(--primary)]`. Shared utility classes (e.g. `.chip`) live there too.
- Icons: `astro-icon` with the Tabler set. Each icon used must be listed in the `include.tabler` array in `astro.config.mjs`, otherwise it won't be bundled.
- Tailwind v4 `translate-*`/`scale-*` utilities set the standalone `translate`/`scale` CSS properties, not `transform`, so custom transitions must name them (e.g. `transition-[translate,scale,box-shadow]`).
- Project-level skills by Emil Kowalski (animation/UI polish, mobile) are installed in `.claude/skills/` (managed by `npx skills`, locked in `skills-lock.json`); `emil-design-eng`, `review-animations` and `mobile-native` are the relevant ones for this site.
- `@astrojs/sitemap` generates the sitemap from `site` in `astro.config.mjs`.
