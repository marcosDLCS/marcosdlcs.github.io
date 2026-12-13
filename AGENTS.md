# 🤖 AGENTS.md — Autonomous AI Agent Guide

Operational manual, architecture reference, and non-negotiable invariants for autonomous AI agents collaborating on **`mdlcs.dev` (`marcosdlcs.github.io`)**.

---

## 1. 🎯 Project Overview & Mission

`marcosdlcs.github.io` (`mdlcs.dev`) is Marcos de la Calle's personal software engineering blog, built as a fast, zero-tracker static site with **Astro 7**, **Tailwind CSS v4**, **TypeScript**, and **Pagefind**, deployed natively to **GitHub Pages** from the `master` branch.

### Core Capabilities
- **✍️ Editorial Blog (`src/content/posts/`):** Zod-validated Markdown articles with colocated WebP/AVIF optimized images, Shiki dual-theme syntax highlighting, reading time, sticky Table of Contents, lightbox, and multi-part series navigation.
- **📚 Interactive Reading Club (`src/data/books.yaml`, `/books/`):** Zod-validated YAML catalog rendered with client-side progressive filtering by reading status, language, and category.
- **🤖 Interactive AI Club (`src/data/ai-resources.yaml`, `/ai/`):** Zod-validated YAML catalog of AI training and resources combined with `category: IA` books synced from `src/data/books.yaml`, with progressive filtering by status, language, and section.
- **🔎 Instant Static Search (`Pagefind`):** Post-build Spanish/English search index powering both the `⌘K` modal (`SearchModal.astro`) and `/search/` via the shared client module (`src/scripts/pagefindSearch.ts`).
- **📣 Syndication, Social Cards & Discoverability:** Build-time 1200×630 PNG OG images (`/og/<slug>.png` via `satori` + `@resvg/resvg-js`), schema.org JSON-LD (`WebSite`, `ProfilePage`, `Person`, `BlogPosting`, `CollectionPage`, `BreadcrumbList`), RSS (`/index.xml`), Sitemap (`/sitemap-index.xml`), `/robots.txt`, `/llms.txt`, and JSON Resume (`/cv.json`).

---

## 2. 🧩 Architecture & Directory Boundaries

- **Content & Data (`src/content/`, `src/data/`, `src/content.config.ts`):** Posts live in `src/content/posts/YYYY_MM-slug/index.md` (+ `images/`); standalone pages (`mentoring.md`, `mentoring-en.md`) live in `src/content/pages/`; reading club data lives in `src/data/books.yaml`; AI training & other AI resources live in `src/data/ai-resources.yaml` (AI books sync automatically from `category: IA` in `books.yaml`); bilingual CV data lives in `src/data/cv.ts`.
- **i18n, Scripts & Utilities (`src/i18n/`, `src/config/site.ts`, `src/utils/`, `src/scripts/`):** Bilingual UI strings, locale routing helpers (`/` default Spanish, `/en/` English) in `src/i18n/`, site/Giscus metadata (`site.ts`), post filtering/sorting/taxonomies (`posts.ts`), localized reading-time estimator (`readingTime.ts`), schema.org JSON-LD builders (`structuredData.ts`), and the shared Pagefind client (`pagefindSearch.ts`).
- **Layouts, Views & Components (`src/layouts/`, `src/views/`, `src/components/`):** `BaseLayout`, `PostLayout`, `PageLayout`, shared localized page views (`src/views/`), plus modular UI (`Header`, `LanguageSwitcher`, `Footer`, `ThemeToggle`, `SearchModal`, `SEOHead`, `TableOfContents`, `SeriesNav`, `PostFooter`, `Giscus`, `BookCard`, `AiResourceCard`, `Lightbox`).
- **Routes & Endpoints (`src/pages/`):** File-based static routes mirrored for ES (`/`, `/cv/`, `/posts/[slug]/`, `/ai/`, `/books/`, `/mentoring/`, `/search/`, `/tags/`, `/categories/`) and EN (`/en/...`), bilingual `404.astro`, `/index.xml`, `/llms.txt`, `/cv.json`, and `/og/[slug].png`.
- **Static & Scripts (`public/`, `scripts/`):** Root static files (`public/CNAME`, `public/robots.txt`, favicons) and build/authoring scripts (`scripts/new-post.mjs`, `scripts/prune-pagefind.mjs`).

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

1. **100% URL & `CNAME` Parity:** Preserve `/cv/`, `/posts/<slug>/` (routed by frontmatter `slug`, never folder name), `/ai/`, `/books/`, `/mentoring/`, `/search/`, `/tags/`, `/categories/` (and their `/en/...` English counterparts), `/index.xml`, `/sitemap-index.xml`, and `public/CNAME` (`mdlcs.dev`).
2. **Draft Isolation:** Entries with `draft: true` must never appear in production routes, RSS feeds, taxonomies, OG images, or Pagefind search.
3. **Bilingual Boundary:** User-facing UI, navigation, CV, mentoring, AI Club, and Reading Club chrome support **Spanish (`es-ES`, default at `/`)** and **English (`en-US`, `/en/`)** via the top bar `ES / EN` selector; blog posts and book titles stay untranslated in their original language; all code, comments, config, documentation, and commit messages are in **English**.
4. **Zero Bloat & Zero Trackers:** Ship zero third-party analytics/tracking scripts, preserve zero-FOUC 4-mode theme booting (`light`, `dark`, `system`, `high-contrast`) and automatic zero-FOUC seasonal modes (Christmas Dec 1–Jan 6, Summer Jul 1–Aug 31; `?season=christmas|summer|off|auto` override, subtle density on posts/CV, disabled in `high-contrast`/`prefers-reduced-motion`/print), and load `.woff` (never `.woff2`) fonts in Satori OG generation.
5. **External Link Hygiene:** Markdown external links automatically receive `target="_blank" rel="noopener noreferrer"`; hardcoded external links must include the same.
6. **Perfect 100/100 Accessibility & Web Performance:** Every public route must score **100/100** in both Lighthouse **Performance** and **Accessibility** (and stay in sync with `src/data/audit.json`), enforced locally by `tests/audit.test.mjs` (`npm run test:audit`) and gated in CI before deployment. Never ship changes that regress below 100/100.

---

## 5. 🤖 Directives for Autonomous AI Agents

- **✅ Pre-Commit Verification Gate:** Always run `npx astro check && npm run build && npm run test:audit` (`ASTRO_TELEMETRY_DISABLED=1` if sandboxed) and confirm zero errors/warnings and 100/100 Lighthouse scores before finalizing any change.
- **✍️ Editorial Voice & Copy Standards:** Write ES/EN UI, profile, mentoring, and Reading Club copy in a natural, direct, human voice—avoid literal translations and buzzword filler. Keep CV bullets concise, impact-first, active-voice, and ATS-friendly. Never translate or rewrite blog posts (`src/content/posts/`) or book titles (`src/data/books.yaml`) unless explicitly asked.
- **📚 Goodreads Link & Language Verification:** Whenever adding or updating entries in `src/data/books.yaml`, always verify that every Goodreads `url` is valid, resolves to the right book, and points specifically to the edition in the exact matching `language` (`es` → Spanish edition, `en` → English edition) rather than the default/English edition.
- **📝 Conventional Commits:** Use clear Conventional Commits (`feat:`, `fix:`, `chore:`, `ci:`, `docs:`).
- **📋 Backlog Synchronization:** Track future improvements in [`BACKLOG.md`](BACKLOG.md) under the 7 categories (`Features`, `Architecture`, `Cohesion`, `Security`, `Documentation`, `Simplicity`, `Design`; max **2 tasks per category**) and remove completed items from both the summary table and category section inside the same commit.
