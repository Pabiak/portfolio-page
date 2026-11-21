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

- `src/pages/index.astro` is the only page: `Nav` (sticky, highlights the section in view via IntersectionObserver on `[data-nav-link]`), then `Hero`, `Experience` (`#doswiadczenie`), `Projects` (`#projekty`), `About` (`#o-mnie`), `Stack` (`#stack`), `Contact` (`#kontakt`), `Footer`. Section `// 0N` indices are hard-coded in each component — renumber them when reordering. Section headings use the shared `SectionHeading` component (`// 01` index + title + lead).
- `Layout.astro` holds SEO/OG meta, JSON-LD `Person` data, self-hosted `@fontsource` fonts, and mounts `CookieBanner`.
- **Analytics / consent:** Microsoft Clarity is loaded only from `CookieBanner.astro` after the visitor clicks accept (stored in `localStorage['cookie-consent']`). Never add the Clarity tag directly to `<head>`. The footer's `[data-cookie-revoke]` button withdraws consent.
- **Experience** (CV timeline) data lives in `src/data/experience.ts` (companies → roles, `to: null` = current, marked in neon); source is the owner's LinkedIn. The owner doesn't want the current employer named anywhere on the site (only a subtle "sektor bankowy" mention).
- **Projects** are an Astro content collection: one Markdown file per project in `src/content/projects/`, schema in `src/content/config.ts` (`title`, `description`, `tech[]`, optional `repository`/`live` URLs, `image` relative to the md file in `src/content/projects/img/`, `imageAlt`, optional `order`). `Projects.astro` sorts by `order`; projects **with a `live` URL** render as large screenshot cards ("Realizacje"), the rest as a compact list linking to `repository` ("Projekty własne"). Adding a project needs only a `.md` file + image.
- **Design system** (cyberpunk/HUD, restrained): tokens live in `@theme` in `src/styles/global.css`, so they're plain Tailwind classes — `bg-bg`, `bg-surface`, `border-line`, `text-muted`, `text-neon`, `text-violet`, `font-display` (Chakra Petch), `font-sans` (Space Grotesk), `font-mono` (JetBrains Mono), `ease-out`. Helpers there: `.container-page` (max width + gutter), `.label` (mono uppercase caption), `.chamfer` (cut-corner clip-path). Keep neon as an accent (primary button, indices, active states), not on every element.
- Motion: only the hero has an entrance animation (`.hero-in` with `--i` stagger); no scroll-triggered animations. `prefers-reduced-motion` is handled globally in `global.css`.
- Polish typography: run user-facing strings through `noOrphans()` from `src/utils/typography.ts` so one-letter words don't end a line.
- Icons: `astro-icon` with the Tabler set. Each icon used must be listed in the `include.tabler` array in `astro.config.mjs`, otherwise it won't be bundled.
- Tailwind v4 `translate-*`/`scale-*` utilities set the standalone `translate`/`scale` CSS properties, not `transform`, so custom transitions must name them (e.g. `transition-[translate,scale,box-shadow]`).
- Project-level skills by Emil Kowalski (animation/UI polish, mobile) are installed in `.claude/skills/` (managed by `npx skills`, locked in `skills-lock.json`); `emil-design-eng`, `review-animations` and `mobile-native` are the relevant ones for this site.
- `@astrojs/sitemap` generates the sitemap from `site` in `astro.config.mjs`.
