# 🤖 AGENTS.md — Autonomous AI Agent Guide

Operational manual, architecture reference, and non-negotiable invariants for autonomous AI agents collaborating on **`mdlcs.dev` (`marcosdlcs.github.io`)**.

---

## 1. 🎯 Project Overview & Mission

`marcosdlcs.github.io` (`mdlcs.dev`) is Marcos de la Calle's personal software engineering blog, built as a fast, zero-tracker static site with **Astro 7**, **Tailwind CSS v4**, **TypeScript**, and **Pagefind**, deployed natively to **GitHub Pages** from the `master` branch.

### Core Capabilities
- **✍️ Editorial Blog (`src/content/posts/`):** Zod-validated Markdown articles with colocated WebP/AVIF optimized images, Shiki dual-theme syntax highlighting, reading time, sticky Table of Contents, lightbox, and multi-part series navigation.
- **📚 Interactive Reading Club (`src/data/books.yaml`, `/books/`):** Zod-validated YAML catalog rendered with client-side progressive filtering by reading status, category, and *Top 5 estrellas*.
- **🔎 Instant Static Search (`Pagefind`):** Post-build Spanish search index powering both the `⌘K` modal (`SearchModal.astro`) and `/search/`.
- **📣 Syndication & Social Cards:** Build-time 1200×630 PNG OG images (`/og/<slug>.png` via `satori` + `@resvg/resvg-js`), RSS (`/index.xml`), and Sitemap (`/sitemap-index.xml`).

---

## 2. 🧩 Architecture & Directory Boundaries

- **Content & Data (`src/content/`, `src/data/`, `src/content.config.ts`):** Posts live in `src/content/posts/YYYY_MM-slug/index.md` (+ `images/`); standalone pages (`mentoring.md`) live in `src/content/pages/`; reading club data lives in `src/data/books.yaml`.
- **Configuration & Utilities (`src/config/site.ts`, `src/utils/`):** Site/Giscus metadata (`site.ts`), post filtering/sorting/taxonomies (`posts.ts`), and Spanish reading-time estimator (`readingTime.ts`).
- **Layouts & Components (`src/layouts/`, `src/components/`):** `BaseLayout`, `PostLayout`, `PageLayout`, plus modular UI (`Header`, `Footer`, `ThemeToggle`, `SearchModal`, `SEOHead`, `TableOfContents`, `SeriesNav`, `PostFooter`, `Giscus`, `BookCard`, `Lightbox`).
- **Routes & Endpoints (`src/pages/`):** File-based static routes (`/`, `/cv/`, `/posts/[slug]/`, `/books/`, `/mentoring/`, `/search/`, `/tags/`, `/categories/`), `/index.xml`, and `/og/[slug].png`.
- **Static & Scripts (`public/`, `scripts/`):** Root static files (`public/CNAME`, favicons) and `scripts/new-post.mjs`.

---

## 3. 🛠️ Technology Stack & Standards

| Component | Technology | Standard / Role |
| :--- | :--- | :--- |
| **Framework** | Astro 7 + TypeScript (`strict`) | Static-first rendering, Content Collections, `astro:assets` |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) | Semantic CSS tokens in `src/styles/global.css`, `@tailwindcss/typography` |
| **Markdown** | `@astrojs/markdown-remark` (`unified`) | Shiki dual-theme (`github-light`/`github-dark`), `rehype-external-links` |
| **Search & OG** | Pagefind, Satori + `@resvg/resvg-js` | Post-build Spanish search index and PNG social preview generation |
| **Deploy** | GitHub Actions (`pages` artifact) | Native `configure-pages` / `upload-pages-artifact` / `deploy-pages` on Node 24 |

---

## 4. 📐 Non-Negotiable Invariants

1. **100% URL & `CNAME` Parity:** Preserve `/cv/`, `/posts/<slug>/` (routed by frontmatter `slug`, never folder name), `/books/`, `/mentoring/`, `/search/`, `/tags/`, `/categories/`, `/index.xml`, `/sitemap-index.xml`, and `public/CNAME` (`mdlcs.dev`).
2. **Draft Isolation:** Entries with `draft: true` must never appear in production routes, RSS feeds, taxonomies, OG images, or Pagefind search.
3. **Bilingual Boundary:** All user-facing blog prose, UI labels, and `<html lang="es">` metadata are in **Spanish (`es-ES`)**; all code, comments, config, documentation, and commit messages are in **English**.
4. **Zero Bloat & Zero Trackers:** Ship zero third-party analytics/tracking scripts, preserve zero-FOUC 4-mode theme booting (`light`, `dark`, `system`, `high-contrast`), and load `.woff` (never `.woff2`) fonts in Satori OG generation.
5. **External Link Hygiene:** Markdown external links automatically receive `target="_blank" rel="noopener noreferrer"`; hardcoded external links must include the same.
6. **Perfect 100/100 Accessibility & Web Performance:** Every public route must score **100/100** in both Lighthouse **Performance** and **Accessibility** (and stay in sync with `src/data/audit.json`), enforced locally by `tests/audit.test.mjs` (`npm run test:audit`) and gated in CI before deployment. Never ship changes that regress below 100/100.

---

## 5. 🤖 Directives for Autonomous AI Agents

- **✅ Pre-Commit Verification Gate:** Always run `npx astro check && npm run build && npm run test:audit` (`ASTRO_TELEMETRY_DISABLED=1` if sandboxed) and confirm zero errors/warnings and 100/100 Lighthouse scores before finalizing any change.
- **📚 Goodreads Link & Language Verification:** Whenever adding or updating entries in `src/data/books.yaml`, always verify that every Goodreads `url` is valid, resolves to the right book, and points specifically to the edition in the exact matching `language` (`es` → Spanish edition, `en` → English edition) rather than the default/English edition.
- **📝 Conventional Commits:** Use clear Conventional Commits (`feat:`, `fix:`, `chore:`, `ci:`, `docs:`).
- **📋 Backlog Synchronization:** Track future improvements in [`BACKLOG.md`](BACKLOG.md) under the 7 categories (`Features`, `Architecture`, `Cohesion`, `Security`, `Documentation`, `Simplicity`, `Design`; max **2 tasks per category**) and remove completed items from both the summary table and category section inside the same commit.
