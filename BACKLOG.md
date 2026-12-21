# 📋 Project Improvement Backlog

This document tracks prioritized, actionable improvement tasks for **`mdlcs.dev` (`marcosdlcs.github.io`)**, formatted for autonomous AI agents to execute cleanly.

> [!IMPORTANT]
> **Strategic Goal & Engineering Invariants:** Evolve `mdlcs.dev` as a fast, accessible, zero-tracker bilingual (**ES / EN**) personal site and engineering portfolio built with **Astro + Tailwind CSS v4 + TypeScript** on **GitHub Pages**, focused on three pillars: **(1) Accessibility & Performance** (100/100 Lighthouse scores, lean assets, and solid keyboard/screen-reader ergonomics), **(2) Curated, Natural Presentation** (concise, authentic writing that highlights engineering depth and profile impact), and **(3) Structured Discoverability** (clean metadata and machine-readable outputs). Throughout all changes, core invariants remain non-negotiable: **100% URL & `CNAME` parity** (all published posts under `/posts/<slug>/`, mirrored `/en/...` routes, `/index.xml`, `/sitemap-index.xml`, and `mdlcs.dev` `CNAME`), **untranslated posts and book titles**, **English codebase/docs**, and **zero third-party trackers**.

## 📐 Backlog Rules & Conventions

1. **Agent-Ready Descriptions:** Every task must have a brief, concise, and self-contained specification detailing the goal, target components, and acceptance criteria so an independent agent can pick it up immediately.
2. **Categories:** Tasks are organized into seven single-word categories:
   - **`Features`** — Reader-facing capabilities and machine-readable site endpoints.
   - **`Architecture`** — Astro build configuration, asset budgets, structured data, and CI/CD.
   - **`Cohesion`** — Copy voice, cross-page consistency, and shared client utilities.
   - **`Security`** — Safe DOM handling, link/header hygiene, and automated HTML checks.
   - **`Documentation`** — Repository guides (`README.md`, `AGENTS.md`) and authoring conventions.
   - **`Simplicity`** — Dead-code removal, content pruning, and leaner configuration.
   - **`Design`** — Accessibility interactions, reduced motion, typography, and print ergonomics.
3. **Capacity Limit:** Maximum **2 tasks per category** at any time (fewer or zero is acceptable; never exceed 2).
4. **Prioritization:** Tasks are explicitly prioritized (`P1` High, `P2` Medium, `P3` Low) both in the summary table and within their category.
5. **Core Priority Rule:** Active `P1` tasks take precedence over `P2`/`P3` items.
6. **Zero Completed History:** When a task is completed, it must be **removed** from both the summary table and its category section in `BACKLOG.md`.

---

## 📊 Prioritized Task Overview

| Priority | Category | Task | Target |
| :---: | :--- | :--- | :--- |
| `P1` | `Design` | Add `Escape`, click-outside, and focus-restoration ergonomics to mobile nav | [`src/components/Header.astro`](src/components/Header.astro) |
| `P1` | `Security` | Extend hygiene suite with webmanifest, favicon binary, and unsafe-DOM checks | [`tests/hygiene.test.mjs`](tests/hygiene.test.mjs) |
| `P1` | `Architecture` | Standardize `CollectionPage` and `BreadcrumbList` JSON-LD on Reading Club and AI Club | [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro) |
| `P1` | `Cohesion` | Extract shared modal focus-trap and `inert` background helper | [`src/scripts/modalA11y.ts`](src/scripts/modalA11y.ts), [`src/components/SearchModal.astro`](src/components/SearchModal.astro), [`src/components/Lightbox.astro`](src/components/Lightbox.astro) |
| `P1` | `Features` | Add accessible copy-to-clipboard buttons to article code blocks | [`src/layouts/PostLayout.astro`](src/layouts/PostLayout.astro), [`src/i18n/translations.ts`](src/i18n/translations.ts), [`src/styles/global.css`](src/styles/global.css) |
| `P2` | `Architecture` | Audit multi-season states in Lighthouse and verify all EN routes after deploy | [`tests/audit.test.mjs`](tests/audit.test.mjs), [`.github/workflows/gh-pages.yml`](.github/workflows/gh-pages.yml) |
| `P2` | `Security` | Add offline YAML catalog integrity checks for duplicate URLs and link hygiene | [`tests/hygiene.test.mjs`](tests/hygiene.test.mjs) |
| `P2` | `Cohesion` | Centralize social profile links and icons in a single config module | [`src/config/site.ts`](src/config/site.ts), [`src/views/HomePage.astro`](src/views/HomePage.astro), [`src/components/Footer.astro`](src/components/Footer.astro), [`src/data/mentoring.ts`](src/data/mentoring.ts), [`src/data/cv.ts`](src/data/cv.ts) |
| `P2` | `Features` | Sync Reading Club and AI Club filters with URL query parameters | [`src/scripts/catalogFilter.ts`](src/scripts/catalogFilter.ts), [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro) |
| `P2` | `Design` | Add `aria-current="location"` to ToC and complete section links on 404 | [`src/components/TableOfContents.astro`](src/components/TableOfContents.astro), [`src/pages/404.astro`](src/pages/404.astro) |
| `P2` | `Simplicity` | Share `BrandMark` geometry and palette constants across favicons, header, and OG cards | [`src/config/brand.ts`](src/config/brand.ts), [`scripts/generate-brand-assets.mjs`](scripts/generate-brand-assets.mjs), [`src/components/BrandMark.astro`](src/components/BrandMark.astro), [`src/pages/og/[slug].png.ts`](src/pages/og/%5Bslug%5D.png.ts) |
| `P2` | `Documentation` | Sync `README.md` and `AGENTS.md` with current scripts, components, and tests | [`README.md`](README.md), [`AGENTS.md`](AGENTS.md) |
| `P3` | `Simplicity` | Deduplicate inline theme icon SVGs in `ThemeToggle.astro` | [`src/components/ThemeToggle.astro`](src/components/ThemeToggle.astro) |
| `P3` | `Documentation` | Add `--lang` flag to `scripts/new-post.mjs` and document bilingual scaffolding | [`scripts/new-post.mjs`](scripts/new-post.mjs), [`README.md`](README.md) |

---

## 🚀 Features

### `[P1]` Add accessible copy-to-clipboard buttons to article code blocks
- **Goal:** Let readers copy fenced code blocks in technical articles with one click or keypress and localized status feedback (`Copiar` / `Copiado`, `Copy` / `Copied`).
- **Target:** [`src/layouts/PostLayout.astro`](src/layouts/PostLayout.astro), [`src/i18n/translations.ts`](src/i18n/translations.ts), [`src/styles/global.css`](src/styles/global.css).
- **Acceptance Criteria:** Every `.prose-editorial pre` includes a keyboard-focusable copy button (hidden in `@media print`) with an `aria-live="polite"` announcement, accessible contrast in light/dark/high-contrast modes, and 100/100 Lighthouse Performance & Accessibility.

### `[P2]` Sync Reading Club and AI Club filters with URL query parameters
- **Goal:** Make filtered Reading Club and AI Club views reload-safe and shareable via query parameters (e.g., `?status=finished&lang=en`, `?category=...`, `?section=training`).
- **Target:** [`src/scripts/catalogFilter.ts`](src/scripts/catalogFilter.ts), [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro).
- **Acceptance Criteria:** `initCatalogFilter` hydrates valid initial filter values from `URLSearchParams`, updates the URL via `history.replaceState` without polluting history, clears params on reset, and preserves 100/100 Lighthouse scores.

---

## 🏗️ Architecture

### `[P1]` Standardize `CollectionPage` and `BreadcrumbList` JSON-LD on Reading Club and AI Club
- **Goal:** Align structured data across all hub pages so both Reading Club and AI Club emit consistent schema.org `CollectionPage` and `BreadcrumbList` nodes matching Blog, Mentoring, and taxonomy views.
- **Target:** [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro).
- **Acceptance Criteria:** `BooksPage.astro` passes `structuredDataType="collection"` and localized `breadcrumbs` to `BaseLayout`, `AiClubPage.astro` passes localized `breadcrumbs`, and `npm run test:hygiene` passes with zero duplicate JSON-LD `@type` nodes.

### `[P2]` Audit multi-season states in Lighthouse and verify all EN routes after deploy
- **Goal:** Catch seasonal contrast or animation regressions year-round and ensure post-deploy smoke checks cover every bilingual top-level route.
- **Target:** [`tests/audit.test.mjs`](tests/audit.test.mjs), [`.github/workflows/gh-pages.yml`](.github/workflows/gh-pages.yml).
- **Acceptance Criteria:** `tests/audit.test.mjs` verifies representative routes under `?season=christmas`, `?season=summer`, and `?season=off` at 100/100, and the `Verify live deployment` step in `gh-pages.yml` includes `/en/ai/`, `/en/mentoring/`, and `/en/search/`.

---

## 🔗 Cohesion

### `[P1]` Extract shared modal focus-trap and `inert` background helper
- **Goal:** Remove ~75 lines of duplicated `setBackgroundInert`, `getFocusableElements`, `Tab` focus-trapping, `Escape` closing, and focus-restoration code shared between `SearchModal.astro` and `Lightbox.astro`.
- **Target:** [`src/scripts/modalA11y.ts`](src/scripts/modalA11y.ts), [`src/components/SearchModal.astro`](src/components/SearchModal.astro), [`src/components/Lightbox.astro`](src/components/Lightbox.astro).
- **Acceptance Criteria:** Both dialogs delegate open/close/focus-trap lifecycle to a single typed helper in `src/scripts/modalA11y.ts` while preserving existing `aria-modal="true"` keyboard behavior and backdrop dismissal.

### `[P2]` Centralize social profile links and icons in a single config module
- **Goal:** Eliminate four-way duplication of LinkedIn, GitHub, Telegram, and Bluesky URLs (and identical SVG `<path>` icons) currently repeated across Home, Footer, Mentoring, and CV data.
- **Target:** [`src/config/site.ts`](src/config/site.ts), [`src/views/HomePage.astro`](src/views/HomePage.astro), [`src/components/Footer.astro`](src/components/Footer.astro), [`src/data/mentoring.ts`](src/data/mentoring.ts), [`src/data/cv.ts`](src/data/cv.ts).
- **Acceptance Criteria:** Social URLs and SVG icon paths are defined once in `src/config/site.ts` and consumed by all four modules with zero visual or link changes and passing `npx astro check` + `npm run test:hygiene`.

---

## 🛡️ Security

### `[P1]` Extend hygiene suite with webmanifest, favicon binary, and unsafe-DOM checks
- **Goal:** Automatically guard PWA metadata, binary favicon integrity, and client scripts against broken icons or accidental DOM XSS sinks.
- **Target:** [`tests/hygiene.test.mjs`](tests/hygiene.test.mjs).
- **Acceptance Criteria:** `npm run test:hygiene` validates `dist/site.webmanifest` JSON and icon file existence in `dist/`, verifies `dist/favicon.ico` starts with the ICO header (`00 00 01 00`), and fails if `src/scripts/` or `src/components/` introduce `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, or `eval`.

### `[P2]` Add offline YAML catalog integrity checks for duplicate URLs and link hygiene
- **Goal:** Catch duplicate entries or malformed links in `src/data/books.yaml` and `src/data/ai-resources.yaml` automatically during CI without requiring network access.
- **Target:** [`tests/hygiene.test.mjs`](tests/hygiene.test.mjs).
- **Acceptance Criteria:** `npm run test:hygiene` parses both YAML files (or generated catalog links) and asserts unique `id`s and unique `https://` `url`s across entries, plus valid `goodreads.com` hostnames on all `books.yaml` entries.

---

## 📚 Documentation

### `[P2]` Sync `README.md` and `AGENTS.md` with current scripts, components, and tests
- **Goal:** Keep repository documentation aligned with the current codebase after recent brand, seasonal, AI Club, and test-suite additions.
- **Target:** [`README.md`](README.md), [`AGENTS.md`](AGENTS.md).
- **Acceptance Criteria:** Both files document [`scripts/generate-brand-assets.mjs`](scripts/generate-brand-assets.mjs), [`src/scripts/catalogFilter.ts`](src/scripts/catalogFilter.ts), `BrandMark`, `SeasonalEffects`, `SeasonalHeaderOrnament`, `public/site.webmanifest`, and all test scripts (`test:season`, `test:hygiene`, `test:audit`, `test`) with zero stale paths.

### `[P3]` Add `--lang` flag to `scripts/new-post.mjs` and document bilingual scaffolding
- **Goal:** Let authors scaffold Spanish or English draft posts via `npm run new-post -- <slug> --lang=en` instead of always generating Spanish template copy.
- **Target:** [`scripts/new-post.mjs`](scripts/new-post.mjs), [`README.md`](README.md).
- **Acceptance Criteria:** `--lang=es|en` sets template `language`, placeholder `description`, and intro heading while preserving default `es` behavior when omitted, and `README.md` documents the flag.

---

## 🧹 Simplicity

### `[P2]` Share `BrandMark` geometry and palette constants across favicons, header, and OG cards
- **Goal:** Keep the header emblem, generated favicon suite, and Satori OG card monogram sourced from one shared geometry and color definition.
- **Target:** [`src/config/brand.ts`](src/config/brand.ts), [`scripts/generate-brand-assets.mjs`](scripts/generate-brand-assets.mjs), [`src/components/BrandMark.astro`](src/components/BrandMark.astro), [`src/pages/og/[slug].png.ts`](src/pages/og/%5Bslug%5D.png.ts).
- **Acceptance Criteria:** Monogram paths, dimensions, and hex constants live in `src/config/brand.ts` imported by all three renderers without altering rendered SVG/PNG output.

### `[P3]` Deduplicate inline theme icon SVGs in `ThemeToggle.astro`
- **Goal:** Trim ~65 lines of repeated SVG markup where the same four theme icons (light, dark, system, high-contrast) are written twice inside `ThemeToggle.astro`.
- **Target:** [`src/components/ThemeToggle.astro`](src/components/ThemeToggle.astro).
- **Acceptance Criteria:** Each icon path definition is declared once and reused for both the trigger button and menu items, preserving `data-theme-icon` zero-FOUC CSS behavior and visual output.

---

## 🎨 Design

### `[P1]` Add `Escape`, click-outside, and focus-restoration ergonomics to mobile nav
- **Goal:** Bring the mobile navigation drawer up to the same keyboard and pointer accessibility bar as `ThemeToggle.astro` and `SearchModal.astro`.
- **Target:** [`src/components/Header.astro`](src/components/Header.astro).
- **Acceptance Criteria:** Pressing `Escape` or clicking outside `#mobile-nav` closes the drawer, sets `aria-expanded="false"`, and restores focus to `[data-mobile-menu-btn]` on `Escape`.

### `[P2]` Add `aria-current="location"` to ToC and complete section links on 404
- **Goal:** Expose active heading state to assistive technologies in the desktop Table of Contents and ensure the bilingual 404 page links to all main sections.
- **Target:** [`src/components/TableOfContents.astro`](src/components/TableOfContents.astro), [`src/pages/404.astro`](src/pages/404.astro).
- **Acceptance Criteria:** `TableOfContents.astro` sets `aria-current="location"` on the active heading link (removing it from inactive ones), and `404.astro` includes ES/EN links to AI Club, Reading Club, and Mentoring alongside Home, CV, Blog, and Search.
