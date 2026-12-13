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
| `P1` | `Architecture` | Run `test:season` and multi-season Lighthouse audits in CI | [`.github/workflows/gh-pages.yml`](.github/workflows/gh-pages.yml), [`tests/audit.test.mjs`](tests/audit.test.mjs) |
| `P1` | `Cohesion` | Extract shared catalog filter controller for Reading Club & AI Club | [`src/scripts/catalogFilter.ts`](src/scripts/catalogFilter.ts), [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro) |
| `P1` | `Design` | Add `Escape`, click-outside, and focus-restoration ergonomics to mobile nav | [`src/components/Header.astro`](src/components/Header.astro) |
| `P1` | `Features` | Add accessible copy-to-clipboard buttons to article code blocks | [`src/layouts/PostLayout.astro`](src/layouts/PostLayout.astro), [`src/i18n/translations.ts`](src/i18n/translations.ts), [`src/styles/global.css`](src/styles/global.css) |
| `P1` | `Security` | Extend hygiene suite with webmanifest, brand asset, and unsafe-DOM checks | [`tests/hygiene.test.mjs`](tests/hygiene.test.mjs) |
| `P2` | `Simplicity` | Eliminate empty `aiResources` collection warnings during check & build | [`src/content.config.ts`](src/content.config.ts), [`src/data/ai-resources.yaml`](src/data/ai-resources.yaml) |
| `P2` | `Architecture` | Standardize `CollectionPage` & `BreadcrumbList` JSON-LD across Club and Mentoring views | [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro), [`src/views/MentoringPage.astro`](src/views/MentoringPage.astro) |
| `P2` | `Cohesion` | Extract shared modal focus-trap and `inert` background helper | [`src/scripts/modalA11y.ts`](src/scripts/modalA11y.ts), [`src/components/SearchModal.astro`](src/components/SearchModal.astro), [`src/components/Lightbox.astro`](src/components/Lightbox.astro) |
| `P2` | `Design` | Switch `ReadingProgress` to GPU `scaleX`, add `aria-current` to ToC, and add Club links to 404 | [`src/components/ReadingProgress.astro`](src/components/ReadingProgress.astro), [`src/components/TableOfContents.astro`](src/components/TableOfContents.astro), [`src/pages/404.astro`](src/pages/404.astro) |
| `P2` | `Features` | Add URL-synced filter state and text search to Reading Club & AI Club | [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro), [`src/i18n/translations.ts`](src/i18n/translations.ts) |
| `P2` | `Security` | Add opt-in catalog link & duplicate-entry verification script | [`scripts/verify-catalog-links.mjs`](scripts/verify-catalog-links.mjs), [`package.json`](package.json) |
| `P2` | `Documentation` | Sync `README.md` and `AGENTS.md` with brand asset generator and seasonal architecture | [`README.md`](README.md), [`AGENTS.md`](AGENTS.md) |
| `P3` | `Simplicity` | Centralize `BrandMark` geometric SVG constants across favicons, header, and OG cards | [`src/config/brand.ts`](src/config/brand.ts), [`scripts/generate-brand-assets.mjs`](scripts/generate-brand-assets.mjs), [`src/components/BrandMark.astro`](src/components/BrandMark.astro), [`src/pages/og/[slug].png.ts`](src/pages/og/%5Bslug%5D.png.ts) |
| `P3` | `Documentation` | Add `--lang` option to `scripts/new-post.mjs` and document bilingual scaffolding | [`scripts/new-post.mjs`](scripts/new-post.mjs), [`README.md`](README.md) |

---

## 🚀 Features

### `[P1]` Add accessible copy-to-clipboard buttons to article code blocks
- **Goal:** Improve technical article ergonomics by letting readers copy fenced code blocks in one click/keypress with localized feedback (`Copiar` / `Copiado`, `Copy` / `Copied`).
- **Target:** [`src/layouts/PostLayout.astro`](src/layouts/PostLayout.astro), [`src/i18n/translations.ts`](src/i18n/translations.ts), [`src/styles/global.css`](src/styles/global.css).
- **Acceptance Criteria:** Every `.prose-editorial pre` receives a keyboard-focusable copy button (hidden in `@media print`) with an `aria-live="polite"` status announcement, crisp light/dark/high-contrast contrast, and 100/100 Lighthouse Performance & Accessibility.

### `[P2]` Add URL-synced filter state and text search to Reading Club & AI Club
- **Goal:** Allow readers to share filtered Reading Club and AI Club views via URL query params (e.g., `?status=finished&lang=en`) and filter items by title/author/provider text.
- **Target:** [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro), [`src/i18n/translations.ts`](src/i18n/translations.ts).
- **Acceptance Criteria:** Filter state syncs via `history.replaceState`, restores on initial load, includes a bilingual search input alongside existing segmented controls, and preserves 100/100 Lighthouse scores.

---

## 🏗️ Architecture

### `[P1]` Run `test:season` and multi-season Lighthouse audits in CI
- **Goal:** Ensure GitHub Actions exercises [`tests/season.test.mjs`](tests/season.test.mjs) and validates 100/100 Performance & Accessibility across `christmas`, `summer`, and `off` seasonal states rather than only the runner's calendar date.
- **Target:** [`.github/workflows/gh-pages.yml`](.github/workflows/gh-pages.yml), [`tests/audit.test.mjs`](tests/audit.test.mjs).
- **Acceptance Criteria:** CI runs `npm run test:season` before deployment, and `tests/audit.test.mjs` covers representative routes under `?season=christmas`, `?season=summer`, and `?season=off` at 100/100.

### `[P2]` Standardize `CollectionPage` & `BreadcrumbList` JSON-LD across Club and Mentoring views
- **Goal:** Align structured data richness across all hub pages so Reading Club, AI Club, and Mentoring emit consistent schema.org `BreadcrumbList` and `CollectionPage` / `WebPage` nodes.
- **Target:** [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro), [`src/views/MentoringPage.astro`](src/views/MentoringPage.astro).
- **Acceptance Criteria:** Each view passes localized `breadcrumbs` (and `structuredDataType="collection"` on `BooksPage.astro`) to `BaseLayout`, and `npm run test:hygiene` passes with zero duplicate JSON-LD `@type` nodes.

---

## 🔗 Cohesion

### `[P1]` Extract shared catalog filter controller for Reading Club & AI Club
- **Goal:** Remove the duplicated inline `<script is:inline>` filtering logic shared by `BooksPage.astro` and `AiClubPage.astro`.
- **Target:** [`src/scripts/catalogFilter.ts`](src/scripts/catalogFilter.ts), [`src/views/BooksPage.astro`](src/views/BooksPage.astro), [`src/views/AiClubPage.astro`](src/views/AiClubPage.astro).
- **Acceptance Criteria:** Both pages use a single typed controller accepting status, language, and section/category selectors without changing DOM behavior, accessibility attributes, or Lighthouse scores.

### `[P2]` Extract shared modal focus-trap and `inert` background helper
- **Goal:** Deduplicate background `inert` toggling, `Escape` closing, `Tab` focus trapping, and focus-restoration logic duplicated between `SearchModal.astro` and `Lightbox.astro`.
- **Target:** [`src/scripts/modalA11y.ts`](src/scripts/modalA11y.ts), [`src/components/SearchModal.astro`](src/components/SearchModal.astro), [`src/components/Lightbox.astro`](src/components/Lightbox.astro).
- **Acceptance Criteria:** Both dialogs share the same tested TypeScript helper, preserve `aria-modal="true"` keyboard behavior, and avoid bundling inline duplication.

---

## 🛡️ Security

### `[P1]` Extend hygiene suite with webmanifest, brand asset, and unsafe-DOM checks
- **Goal:** Guard new brand/seasonal assets and future scripts against broken manifest icons, malformed `.ico` headers, or accidental `innerHTML`/`eval` regressions.
- **Target:** [`tests/hygiene.test.mjs`](tests/hygiene.test.mjs).
- **Acceptance Criteria:** `npm run test:hygiene` verifies `dist/site.webmanifest` parses cleanly and all referenced icon paths exist in `dist/`, validates `dist/favicon.ico` binary signature, and asserts no `innerHTML` or `document.write` usage in `src/scripts/` or `src/components/`.

### `[P2]` Add opt-in catalog link & duplicate-entry verification script
- **Goal:** Provide a fast local check for `src/data/books.yaml` and `src/data/ai-resources.yaml` that detects duplicate IDs/URLs offline and optionally verifies HTTP status + Goodreads language alignment when run explicitly.
- **Target:** [`scripts/verify-catalog-links.mjs`](scripts/verify-catalog-links.mjs), [`package.json`](package.json).
- **Acceptance Criteria:** Offline validation runs cleanly inside the sandbox (checking uniqueness and Goodreads URL format), and `--online` checks live HTTP status codes without breaking sandboxed CI/agent workflows.

---

## 📚 Documentation

### `[P2]` Sync `README.md` and `AGENTS.md` with brand asset generator and seasonal architecture
- **Goal:** Document [`scripts/generate-brand-assets.mjs`](scripts/generate-brand-assets.mjs), [`src/components/BrandMark.astro`](src/components/BrandMark.astro), [`src/components/SeasonalEffects.astro`](src/components/SeasonalEffects.astro), [`src/utils/season.ts`](src/utils/season.ts), and `public/site.webmanifest` in the project structure and guides.
- **Target:** [`README.md`](README.md), [`AGENTS.md`](AGENTS.md).
- **Acceptance Criteria:** Both files accurately reflect the current directory structure, scripts, and brand regeneration workflow with zero stale paths.

### `[P3]` Add `--lang` option to `scripts/new-post.mjs` and document bilingual scaffolding
- **Goal:** Let authors scaffold either Spanish or English draft posts via `npm run new-post -- <slug> --lang=en` instead of always hardcoding Spanish template frontmatter.
- **Target:** [`scripts/new-post.mjs`](scripts/new-post.mjs), [`README.md`](README.md).
- **Acceptance Criteria:** `--lang=es|en` switches template `language`, placeholder `description`, and intro heading, while preserving default `es` behavior when omitted.

---

## 🧹 Simplicity

### `[P2]` Eliminate empty `aiResources` collection warnings during check & build
- **Goal:** Remove the noisy `[WARN] [file-loader] No items found in src/data/ai-resources.yaml` and `The collection "aiResources" does not exist or is empty` warnings while `ai-resources.yaml` is intentionally `[]`.
- **Target:** [`src/content.config.ts`](src/content.config.ts), [`src/data/ai-resources.yaml`](src/data/ai-resources.yaml).
- **Acceptance Criteria:** Replace or wrap the `file()` loader with a concise Zod-validated inline loader reading `src/data/ai-resources.yaml` so `npx astro check` and `npm run build` emit zero warnings when the YAML array is empty.

### `[P3]` Centralize `BrandMark` geometric SVG constants across favicons, header, and OG cards
- **Goal:** Prevent visual drift between the header emblem, generated favicon assets, and Satori OG card icon by sharing a single geometry/palette definition.
- **Target:** [`src/config/brand.ts`](src/config/brand.ts), [`scripts/generate-brand-assets.mjs`](scripts/generate-brand-assets.mjs), [`src/components/BrandMark.astro`](src/components/BrandMark.astro), [`src/pages/og/[slug].png.ts`](src/pages/og/%5Bslug%5D.png.ts).
- **Acceptance Criteria:** Monogram paths and brand hex constants live in one typed module consumed by all three renderers without altering the generated SVG/PNG pixels.

---

## 🎨 Design

### `[P1]` Add `Escape`, click-outside, and focus-restoration ergonomics to mobile nav
- **Goal:** Bring the mobile navigation drawer up to the same keyboard and pointer accessibility bar as `ThemeToggle.astro` and `SearchModal.astro`.
- **Target:** [`src/components/Header.astro`](src/components/Header.astro).
- **Acceptance Criteria:** Pressing `Escape` or clicking outside `#mobile-nav` closes the drawer, resets `aria-expanded="false"`, and restores focus to `[data-mobile-menu-btn]` on `Escape`.

### `[P2]` Switch `ReadingProgress` to GPU `scaleX`, add `aria-current` to ToC, and add Club links to 404
- **Goal:** Eliminate layout-paint jitter on the scroll progress bar, expose active ToC state to screen readers, and keep [`src/pages/404.astro`](src/pages/404.astro) navigation aligned with `/ai/` and `/books/`.
- **Target:** [`src/components/ReadingProgress.astro`](src/components/ReadingProgress.astro), [`src/components/TableOfContents.astro`](src/components/TableOfContents.astro), [`src/pages/404.astro`](src/pages/404.astro).
- **Acceptance Criteria:** `ReadingProgress.astro` animates `transform: scaleX(...)` with `origin-left`, `TableOfContents.astro` toggles `aria-current="location"` on the active heading link, and `404.astro` includes bilingual links to AI Club and Reading Club.
