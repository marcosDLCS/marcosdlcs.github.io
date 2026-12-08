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

| Priority | Category | Task |
| :---: | :--- | :--- |
| `P1` | `Features` | Machine-Readable Profile & Site Endpoints (`/llms.txt`, `/cv.json`, `robots.txt`) |
| `P1` | `Architecture` | External Cacheable CSS & Pagefind Asset Pruning |
| `P1` | `Cohesion` | Curated, Natural Copy Audit Across Home, CV, Mentoring & Reading Club |
| `P1` | `Security` | Safe DOM Rendering in Search Results & Referrer Policy |
| `P1` | `Design` | Modal Focus Traps, `prefers-reduced-motion` & Screen-Reader Ergonomics |
| `P2` | `Features` | Reading Club "Top 5" Filter & Bilingual Custom 404 Page |
| `P2` | `Architecture` | Rich Structured Data (`Person`, `ProfilePage`, `BreadcrumbList`) |
| `P2` | `Cohesion` | Unified Pagefind Client Search Helper |
| `P2` | `Documentation` | Editorial Voice & Machine-Readable Endpoints Guide |
| `P2` | `Simplicity` | Remove Legacy Single-Locale Wrappers & Declutter CV Skills Matrix |
| `P2` | `Design` | Recruiter-Ready ATS Print/PDF Stylesheet for CV |
| `P3` | `Security` | Automated Static Link, `hreflang` & Metadata Hygiene Test |

---

## 🚀 Features

### `P1` — Machine-Readable Profile & Site Endpoints (`/llms.txt`, `/cv.json`, `robots.txt`)
- **Goal:** Improve discoverability and structured parsing for AI crawlers, LLM assistants, and ATS tooling.
- **Target Components:** `public/robots.txt`, `src/pages/llms.txt.ts`, `src/pages/cv.json.ts`, `src/data/cv.ts`, `src/components/SEOHead.astro`, `src/views/CvPage.astro`.
- **Acceptance Criteria:**
  - `public/robots.txt` allows indexing and declares `Sitemap: https://mdlcs.dev/sitemap-index.xml`.
  - `src/pages/llms.txt.ts` generates `/llms.txt` at build time with a concise Markdown summary of profile, CV highlights, projects, mentoring, and published posts (excluding drafts).
  - `src/pages/cv.json.ts` emits a clean JSON Resume–compatible `/cv.json` derived directly from `src/data/cv.ts`.
  - All endpoints build cleanly into `dist/` and are linked naturally from `SEOHead.astro` or `CvPage.astro`.

### `P2` — Reading Club "Top 5" Filter & Bilingual Custom 404 Page
- **Goal:** Let visitors filter top-rated book picks directly and provide an on-brand recovery path for invalid URLs.
- **Target Components:** `src/views/BooksPage.astro`, `src/components/BookCard.astro`, `src/i18n/translations.ts`, `src/pages/404.astro`.
- **Acceptance Criteria:**
  - Add a `Top 5` filter toggle in `src/views/BooksPage.astro` using existing `topPick` metadata so it composes cleanly with status, language, and category filters as well as reset controls.
  - Create `src/pages/404.astro` styled with `BaseLayout` offering clear ES/EN navigation back to `/`, `/en/`, `/cv/`, `/posts/`, and search.
  - `dist/404.html` renders cleanly with 100/100 accessibility and zero broken links.

---

## 🏗️ Architecture

### `P1` — External Cacheable CSS & Pagefind Asset Pruning
- **Goal:** Reduce per-page HTML payload and transfer overhead across all 44 static routes without regressing First Contentful Paint.
- **Target Components:** `astro.config.mjs`, `package.json`, build pipeline.
- **Acceptance Criteria:**
  - Switch `build.inlineStylesheets` from `'always'` to `'auto'` in `astro.config.mjs` to stop duplicating ~53 KB of CSS inside every HTML document (`dist/index.html` is currently 95 KB and `dist/books/index.html` is 236 KB).
  - Prune unused Pagefind prebuilt UI bundles (`pagefind-ui.*`, `pagefind-component-ui.*`, `pagefind-highlight.js`) after indexing since the site uses custom search UIs importing `pagefind.js`.
  - Search modal and `/search/` (`/en/search/`) continue working in both ES and EN, and `npm run test:audit` passes 100/100 Performance and Accessibility on all 14 routes.

### `P2` — Rich Structured Data (`Person`, `ProfilePage`, `BreadcrumbList`)
- **Goal:** Strengthen entity resolution and rich metadata for search engines, recruiters, and AI agents.
- **Target Components:** `src/components/SEOHead.astro`, `src/views/HomePage.astro`, `src/views/CvPage.astro`, `src/layouts/PostLayout.astro`.
- **Acceptance Criteria:**
  - Emit `ProfilePage` + `Person` JSON-LD (`jobTitle`, `worksFor`, `knowsAbout`, `alumniOf`, `hasCredential`, `knowsLanguage`, `sameAs`) on Home and CV routes.
  - Emit `BreadcrumbList` JSON-LD on post and taxonomy pages.
  - Valid schema.org JSON-LD renders on both `/` and `/en/` routes with accurate `inLanguage` and no duplicate/conflicting `@type` blocks.

---

## 🔗 Cohesion

### `P1` — Curated, Natural Copy Audit Across Home, CV, Mentoring & Reading Club
- **Goal:** Make the profile sharper, more concise, and unmistakably human in both Spanish and English, while leaving blog posts and book titles untouched.
- **Target Components:** `src/data/cv.ts`, `src/i18n/translations.ts`, `src/content/pages/mentoring-en.md`, `src/views/HomePage.astro`.
- **Acceptance Criteria:**
  - Tighten `src/data/cv.ts` by trimming the dense summary, turning passive/nominalized bullets into crisp impact-first phrasing, and dropping repetitive skill-group subtitles.
  - Refine stiff English phrasing in `src/i18n/translations.ts` and `src/content/pages/mentoring-en.md` (for example, `"professional practitioner of sarcasm"`).
  - Surface a clear, understated CV link in `src/views/HomePage.astro` hero actions.
  - Zero modifications to `src/content/posts/` or book titles in `src/data/books.yaml`, and 100/100 Lighthouse scores preserved.

### `P2` — Unified Pagefind Client Search Helper
- **Goal:** Eliminate duplicated search runtime logic and keep modal and full-page search behavior consistent.
- **Target Components:** `src/components/SearchModal.astro`, `src/views/SearchPage.astro`, new client helper module.
- **Acceptance Criteria:**
  - Consolidate the duplicated `pagefind.js` lazy loader, debouncing, keyboard handling, and state messaging into a single lightweight client module.
  - Both the `⌘K` modal and `/search/` (`/en/search/`) share one implementation with zero visual or behavioral regressions.

---

## 🛡️ Security

### `P1` — Safe DOM Rendering in Search Results & Referrer Policy
- **Goal:** Remove raw `innerHTML` interpolation in client-side search UIs and harden outbound navigation privacy.
- **Target Components:** `src/components/SearchModal.astro`, `src/views/SearchPage.astro`, `src/components/SEOHead.astro`.
- **Acceptance Criteria:**
  - Render query messages, titles, and links using safe DOM APIs (`createElement`, `textContent`, URL protocol validation) instead of `innerHTML` template strings with partial `<` escaping.
  - Preserve clean rendering of Pagefind highlight `<mark>` excerpts.
  - Add `<meta name="referrer" content="strict-origin-when-cross-origin" />` to `src/components/SEOHead.astro`.
  - `astro check && npm run build` passes cleanly.

### `P3` — Automated Static Link, `hreflang` & Metadata Hygiene Test
- **Goal:** Catch broken internal links, missing `rel="noopener noreferrer"` attributes, malformed JSON-LD, or broken `hreflang` pairs automatically in CI.
- **Target Components:** `tests/`, `package.json`, `.github/workflows/gh-pages.yml`.
- **Acceptance Criteria:**
  - Add a fast Node test script under `tests/` (wired into `npm test` / CI) scanning built HTML in `dist/` to verify internal routes, external link attributes, `hreflang` reciprocity, `robots.txt`/`llms.txt`, and JSON-LD parseability.
  - Suite executes in under 2 seconds against `dist/` and fails on any regression.

---

## 📚 Documentation

### `P2` — Editorial Voice & Machine-Readable Endpoints Guide
- **Goal:** Keep repository guidance aligned with the site's curated writing style and discoverability architecture.
- **Target Components:** `AGENTS.md`, `README.md`.
- **Acceptance Criteria:**
  - Add a concise editorial-tone guideline to `AGENTS.md` covering natural, direct ES/EN phrasing, concise ATS-friendly CV bullets, and avoiding buzzword filler.
  - Document `/robots.txt`, `/llms.txt`, and `/cv.json` in `README.md` once shipped.

---

## 🧹 Simplicity

### `P2` — Remove Legacy Single-Locale Wrappers & Declutter CV Skills Matrix
- **Goal:** Trim dead or redundant code and keep Marcos's current senior stack front and center.
- **Target Components:** `src/utils/posts.ts`, `src/utils/readingTime.ts`, `src/config/site.ts`, `src/data/cv.ts`.
- **Acceptance Criteria:**
  - Remove obsolete single-locale wrappers (`formatDateEs` in `src/utils/posts.ts`, `formatReadingTimeEs` in `src/utils/readingTime.ts`, unused `site.giscus.lang` in `src/config/site.ts`).
  - Prune low-signal legacy items (`SVN`, `PowerMock`, `Drupal / PrestaShop / Joomla!`, `JSF / PrimeFaces`, `CouchDB`) from top-level `skillGroups` in `src/data/cv.ts` while retaining them under early experience roles for historical accuracy.
  - Zero unused exports reported by `astro check`, cleaner skills section on `/cv/` and `/en/cv/`, and 100/100 Lighthouse audit passing.

---

## 🎨 Design

### `P1` — Modal Focus Traps, `prefers-reduced-motion` & Screen-Reader Ergonomics
- **Goal:** Elevate keyboard and assistive-technology accessibility beyond automated Lighthouse checks.
- **Target Components:** `src/components/SearchModal.astro`, `src/components/Lightbox.astro`, `src/views/SearchPage.astro`, `src/styles/global.css`.
- **Acceptance Criteria:**
  - Add `Tab` / `Shift+Tab` focus trapping and background `inert` toggling when `SearchModal.astro` or `Lightbox.astro` is open, restoring focus on close.
  - Add `aria-live="polite"` result-count announcements in search and remove `autofocus` from `src/views/SearchPage.astro`.
  - Add `@media (prefers-reduced-motion: reduce)` in `src/styles/global.css` to disable smooth scrolling and non-essential transitions.
  - `npm run test:audit` stays at 100/100 across all routes.

### `P2` — Recruiter-Ready ATS Print/PDF Stylesheet for CV
- **Goal:** Make the CV's "Print / PDF" action produce a crisp, clean, ATS-parseable PDF regardless of the active UI theme.
- **Target Components:** `src/views/CvPage.astro`.
- **Acceptance Criteria:**
  - Force light-background/dark-ink tokens inside `@media print` even when printing from dark or high-contrast mode.
  - Define clean `@page` margins and heading break rules (`break-after: avoid`), stripping decorative pills/borders that clutter printed pages.
  - Printing `/cv/` and `/en/cv/` yields high-contrast black-on-white typography with clean pagination and selectable text.
