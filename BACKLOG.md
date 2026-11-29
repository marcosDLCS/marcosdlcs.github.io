# 📋 Project Improvement Backlog

This document tracks prioritized, actionable improvement tasks for **`mdlcs.dev` (`marcosdlcs.github.io`)**, formatted for autonomous AI agents to execute cleanly.

> [!IMPORTANT]
> **Strategic Goal & Engineering Invariants:** Migrate `mdlcs.dev` from Hugo (`PaperModX`) to a fast, modern, maintainable **Astro + Tailwind CSS v4 + TypeScript** static site deployed natively on **GitHub Pages**, focused on three pillars: **(1) Modern Architecture & Reliable CI/CD** (type-safe Content Collections, automatic WebP/AVIF image optimization, pinned lockfile builds, native GitHub Pages artifact deployment), **(2) Editorial Design & Reader UX** (bespoke dark/light design system, sticky ToC, reading time, lightbox, auto-generated OG social cards), and **(3) High-Value Interactive Goodies** (filterable *Club de lectura*, Pagefind `⌘K` static search, post series navigation, optional Giscus comments). Throughout this migration, all core invariants remain non-negotiable: **100% URL & content parity** (all 5 published posts under `/posts/<slug>/`, `/books/`, `/mentoring/`, `/more-content/`, `/search/`, `/tags/`, `/categories/`, `/index.xml` RSS, and `mdlcs.dev` `CNAME`), **Spanish (`es-ES`) user-facing content** with **English codebase/docs**, **zero-bloat static-first performance** (Lighthouse `>= 95`), and **zero third-party trackers**.

## 📐 Backlog Rules & Conventions

1. **Agent-Ready Descriptions:** Every task must have a brief, concise, and self-contained specification detailing the goal, target components, and acceptance criteria so an independent agent can pick it up immediately.
2. **Categories:** Tasks are organized into seven single-word categories:
   - **`Features`** — Reader-facing capabilities and interactive enhancements (reading club filters, static search, series navigation).
   - **`Architecture`** — Astro scaffolding, Content Collections schemas, asset pipelines, RSS/sitemap, and GitHub Pages CI/CD.
   - **`Cohesion`** — Cross-site metadata, OG social cards, comments integration, and layout/component consistency.
   - **`Security`** — Workflow least-privilege hardening, automated dependency updates, link safety, and zero-tracker privacy.
   - **`Documentation`** — Repository guides (`README.md`, `AGENTS.md`), frontmatter schemas, and authoring docs.
   - **`Simplicity`** — Hugo legacy removal, submodule cleanup, content hygiene, and streamlined post authoring.
   - **`Design`** — Typography, dark/light theming, responsive editorial layout, reading ergonomics, and visual polish.
3. **Capacity Limit:** Maximum **2 tasks per category** at any time (fewer or zero is acceptable; never exceed 2).
4. **Prioritization:** Tasks are explicitly prioritized (`P1` High, `P2` Medium, `P3` Low) both in the summary table and within their category.
5. **Core Priority Rule:** Core migration (`Architecture`), editorial foundation (`Design`), and Hugo cleanup (`Simplicity`) take strict precedence over enhancements. Active `P1` foundation tasks must be resolved before executing `P2`/`P3` items under `Features` or `Cohesion`.
6. **Zero Completed History:** When a task is completed, it must be **removed** from both the summary table and its category section in `BACKLOG.md`.

---

## 📊 Prioritized Task Overview

| ID | Priority | Category | Title | Target Components |
| :--- | :---: | :--- | :--- | :--- |
| `ARCH-1` | `P1` | Architecture | Scaffold Astro + Tailwind CSS v4 project & migrate Content Collections | `package.json`, `astro.config.mjs`, `src/content.config.ts`, `src/content/`, `public/` |
| `ARCH-2` | `P1` | Architecture | Modernize GitHub Pages CI/CD, RSS (`/index.xml`) & sitemap | `.github/workflows/gh-pages.yml`, `src/pages/index.xml.ts`, `astro.config.mjs` |
| `DES-1` | `P1` | Design | Bespoke editorial design system, dark/light theme & redesigned home hero | `src/styles/global.css`, `src/layouts/`, `src/components/`, `src/pages/index.astro` |
| `SIMP-1` | `P1` | Simplicity | Decommission Hugo legacy artifacts & unused Git submodules | `.gitmodules`, `themes/`, `config.yml`, `archetypes/`, `layouts/`, `.gitignore` |
| `DES-2` | `P2` | Design | Long-form reading polish (sticky ToC, reading time, progress bar & lightbox) | `src/layouts/PostLayout.astro`, `src/components/TableOfContents.astro`, `src/utils/readingTime.ts` |
| `FEAT-1` | `P2` | Features | Interactive *Club de lectura* (`/books`) filterable library | `src/data/books.yaml`, `src/content.config.ts`, `src/pages/books.astro`, `src/components/` |
| `FEAT-2` | `P2` | Features | Instant static search (`⌘K`) with Pagefind & post series navigation | `src/components/SearchModal.astro`, `src/pages/search.astro`, `src/components/SeriesNav.astro` |
| `COH-1` | `P2` | Cohesion | Automated build-time Open Graph (OG) cards & unified SEO metadata | `src/components/SEOHead.astro`, `src/pages/og/[slug].png.ts` |
| `SEC-1` | `P2` | Security | Supply-chain hardening, Dependabot & static security hygiene | `.github/workflows/gh-pages.yml`, `.github/dependabot.yml`, `astro.config.mjs` |
| `SIMP-2` | `P2` | Simplicity | Refresh `+ Contenido` page & streamline new-post authoring | `src/content/pages/more-content.md`, `scripts/new-post.*`, `package.json` |
| `DOC-1` | `P2` | Documentation | Update `README.md` for Astro + Tailwind CSS workflow | `README.md` |
| `COH-2` | `P3` | Cohesion | Optional GitHub Discussions comments (Giscus) & cohesive post footer | `src/components/Giscus.astro`, `src/components/PostFooter.astro`, `src/layouts/PostLayout.astro` |
| `DOC-2` | `P3` | Documentation | Add `AGENTS.md` operational guide for autonomous AI agents | `AGENTS.md`, `README.md` |

---

## 🚀 Features

### `FEAT-1` `[P2]` — Interactive *Club de lectura* (`/books`) Filterable Library
- **Goal:** Transform the static emoji Markdown tables in `content/books.md` (~45 books across 8 categories plus *Top 5 estrellas*) into a structured, filterable reading library at `/books/` while keeping book additions as simple as appending a short YAML entry.
- **Target Components:**
  - `src/data/books.yaml`, `src/content.config.ts`, `src/pages/books.astro`, `src/components/BookCard.astro`
- **Acceptance Criteria:**
  1. Migrate 100% of books, categories, status values (`Terminado`, `En progreso`, `Pendiente`), star ratings, and Goodreads/Leanpub links from `content/books.md` into a Zod-validated `src/data/books.yaml` collection.
  2. Render crisp status badges, star ratings, category groupings, and client-side zero-dependency filters (by status, category, and *Top 5 estrellas*) with live result counts in Spanish.
  3. Preserve `/books/` URL parity and clean progressive enhancement (all books remain visible if JS is disabled).

### `FEAT-2` `[P2]` — Instant Static Search (`⌘K`) with Pagefind & Post Series Navigation
- **Goal:** Replace Fuse.js + `index.json` with build-time **Pagefind** static search and add first-class multi-part series navigation for the *No te olvides de la documentación* trilogy.
- **Target Components:**
  - `package.json`, `src/pages/search.astro`, `src/components/SearchModal.astro`, `src/components/SeriesNav.astro`, `src/content.config.ts`
- **Acceptance Criteria:**
  1. Index built HTML via Pagefind post-build (`es` language stemming) and power both `/search/` and a header-triggered `⌘K` / `Ctrl+K` modal with keyboard navigation (`↑`/`↓`, `Enter`, `Esc`).
  2. Add optional `series` and `seriesOrder` fields to the posts schema and wire them to `2024_04-documentation`, `2025_05-documentation-ii`, and `2026_01-documentation-iii`.
  3. Render an automatic *"Parte X de Y"* series navigation card inside multi-part posts linking cleanly to sibling parts.

---

## 🏗️ Architecture

### `ARCH-1` `[P1]` — Scaffold Astro + Tailwind CSS v4 Project & Migrate Content Collections
- **Goal:** Bootstrap a clean Astro (latest stable, strict TypeScript) + Tailwind CSS v4 project and migrate all existing Hugo posts, pages, images, and custom domain configuration with full URL parity.
- **Target Components:**
  - `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts`, `src/content/posts/`, `src/content/pages/`, `public/`
- **Acceptance Criteria:**
  1. Define Zod-validated Content Collections for posts (`title`, `description`, `date`, `lastmod`, `slug`, `tags`, `categories`, `draft`, optional `series`/`seriesOrder`/`comments`) and migrate all 5 published posts, the draft template, `mentoring.md`, `more-content.md`, favicons, and `static/CNAME` → `public/CNAME`.
  2. Convert all 12 Hugo `{{< figure src="images/..." alt="..." >}}` shortcodes to standard Markdown images processed by `astro:assets` (WebP/AVIF, explicit dimensions, lazy loading).
  3. Preserve exact URL parity for `/posts/<slug>/`, `/books/`, `/mentoring/`, `/more-content/`, `/search/`, `/tags/<tag>/`, and `/categories/<category>/`, excluding `draft: true` posts from production builds; `npx astro check && npm run build` passes cleanly.

### `ARCH-2` `[P1]` — Modernize GitHub Pages CI/CD, RSS (`/index.xml`) & Sitemap
- **Goal:** Replace the unpinned Hugo + `peaceiris/actions-gh-pages` workflow with GitHub's native Pages artifact deployment and generate standard syndication feeds at existing URLs.
- **Target Components:**
  - `.github/workflows/gh-pages.yml`, `astro.config.mjs`, `src/pages/index.xml.ts`
- **Acceptance Criteria:**
  1. Configure `.github/workflows/gh-pages.yml` using `actions/checkout@v4`, pinned Node.js LTS with `npm` lockfile caching, `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages` (plus `astro check && npm run build` verification on pull requests).
  2. Generate the RSS feed at `/index.xml` via `@astrojs/rss` (preserving existing subscriber URLs) with full Spanish metadata (`es-ES`).
  3. Generate `sitemap-index.xml` via `@astrojs/sitemap` configured with `site: 'https://mdlcs.dev'`.

---

## 🔗 Cohesion

### `COH-1` `[P2]` — Automated Build-Time Open Graph (OG) Cards & Unified SEO Metadata
- **Goal:** Centralize page `<head>` metadata and generate branded PNG social preview cards at build time so shared links on LinkedIn, Telegram, and X stand out.
- **Target Components:**
  - `src/components/SEOHead.astro`, `src/pages/og/[slug].png.ts`, `src/layouts/BaseLayout.astro`
- **Acceptance Criteria:**
  1. Consolidate canonical URLs, `<meta name="description">`, Open Graph, Twitter/X cards, `lang="es"`, and JSON-LD `BlogPosting` structured data into `src/components/SEOHead.astro`.
  2. Generate 1200×630 PNG cards at `/og/<slug>.png` using `satori` + `@resvg/resvg-js` showing post title, tags, reading time, and `mdlcs.dev` branding (plus a default site card for static pages).
  3. Every built HTML page includes valid non-empty `og:title`, `og:description`, `og:image`, and `canonical` tags.

### `COH-2` `[P3]` — Optional GitHub Discussions Comments (Giscus) & Cohesive Post Footer
- **Goal:** Enable lightweight, ad-free reader discussion via GitHub Discussions and standardize the end-of-post navigation and discovery footer.
- **Target Components:**
  - `src/components/Giscus.astro`, `src/components/PostFooter.astro`, `src/layouts/PostLayout.astro`
- **Acceptance Criteria:**
  1. Integrate lazy-loaded Spanish **Giscus** comments (`data-lang="es"`) synced live with the site's light/dark theme toggle via `postMessage` and configurable per post via `comments: false`.
  2. Group clickable tag/category pills, previous/next post navigation cards, and a direct RSS (`/index.xml`) link into `PostFooter.astro`.
  3. Zero third-party scripts load when `comments: false` or before the comments container approaches the viewport.

---

## 🛡️ Security

### `SEC-1` `[P2]` — Supply-Chain Hardening, Dependabot & Static Security Hygiene
- **Goal:** Harden GitHub Actions permissions, automate dependency updates, and enforce static output security best practices.
- **Target Components:**
  - `.github/workflows/gh-pages.yml`, `.github/dependabot.yml`, `astro.config.mjs`
- **Acceptance Criteria:**
  1. Scope `GITHUB_TOKEN` permissions in `.github/workflows/gh-pages.yml` to least-privilege (`contents: read`, `pages: write`, `id-token: write`) and pin third-party actions to major versions or commit SHAs.
  2. Add `.github/dependabot.yml` for weekly `npm` and `github-actions` updates.
  3. Ensure external links generated from Markdown include `rel="noopener noreferrer"`, ship zero third-party analytics/trackers, and verify `npm audit --omit=dev` passes with zero high/critical vulnerabilities.

---

## 📚 Documentation

### `DOC-1` `[P2]` — Update `README.md` for Astro + Tailwind CSS Workflow
- **Goal:** Synchronize `README.md` with the completed Astro + Tailwind CSS v4 architecture, replacing legacy Hugo commands and links.
- **Target Components:**
  - `README.md`
- **Acceptance Criteria:**
  1. Document the Astro + Tailwind CSS v4 stack, project structure, local commands (`npm run dev`, `npm run build`, `npx astro check`), and GitHub Pages deployment flow.
  2. Include a concise reference for post frontmatter fields and adding entries to `src/data/books.yaml`.
  3. Preserve Marcos's Spanish-content disclaimer and contact links with zero stale Hugo references.

### `DOC-2` `[P3]` — Add `AGENTS.md` Operational Guide for Autonomous AI Agents
- **Goal:** Provide a concise (~70–90 lines) `AGENTS.md` manual enabling autonomous AI agents to contribute safely and consistently to `mdlcs.dev`.
- **Target Components:**
  - `AGENTS.md`, `README.md`
- **Acceptance Criteria:**
  1. Document repository layout, Astro Content Collections & Tailwind CSS v4 conventions, Spanish content / English codebase standards, URL/`CNAME` invariants, verification gates (`npx astro check && npm run build`), and `BACKLOG.md` sync rules.
  2. Link `AGENTS.md` from the Documentation & Roadmap section of `README.md`.

---

## 🧹 Simplicity

### `SIMP-1` `[P1]` — Decommission Hugo Legacy Artifacts & Unused Git Submodules
- **Goal:** Eliminate all Hugo configuration, templates, and the 3 Git submodules (`PaperMod`, `PaperModX`, `paper`) once the Astro site achieves full URL and content parity.
- **Target Components:**
  - `.gitmodules`, `themes/`, `config.yml`, `archetypes/`, `layouts/`, `.gitignore`
- **Acceptance Criteria:**
  1. Remove `themes/PaperMod`, `themes/PaperModX`, `themes/paper`, `.gitmodules`, `config.yml`, `archetypes/`, and `layouts/shortcodes/toc.html` cleanly from Git index and working tree.
  2. Update `.gitignore` for Astro (`dist/`, `.astro/`, `node_modules/`), removing Hugo-only rules (`hugo_stats.json`, `resources/_gen/`, `.hugo_build.lock`).
  3. `git submodule status` outputs nothing and a fresh clone without `--recursive` builds cleanly.

### `SIMP-2` `[P2]` — Refresh `+ Contenido` Page & Streamline New-Post Authoring
- **Goal:** Clean up outdated event banners in `more-content.md` and replace the legacy `2022_11-base-post` / Hugo archetype with a fast new-post scaffold.
- **Target Components:**
  - `src/content/pages/more-content.md`, `scripts/new-post.mjs` (or `.ts`), `package.json`, `src/content/posts/2022_11-base-post/`
- **Acceptance Criteria:**
  1. Refresh `more-content.md` by removing obsolete 2024 time-sensitive announcement banners while preserving all LechazoConf and TeachTech descriptions, playlists, posts, and repositories.
  2. Replace `2022_11-base-post` with a lightweight `npm run new-post -- <slug>` script (or template) generating a valid Content Collection folder (`YYYY_MM-<slug>/index.md` + `images/`) with today's ISO date and `draft: true`.

---

## 🎨 Design

### `DES-1` `[P1]` — Bespoke Editorial Design System, Dark/Light Theme & Redesigned Home Hero
- **Goal:** Craft a clean, distinctive editorial aesthetic for `mdlcs.dev` using Tailwind CSS v4 semantic tokens, zero-FOUC dark/light switching, and a modern Home hero replacing the current indented emoji bio block.
- **Target Components:**
  - `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/ThemeToggle.astro`, `src/pages/index.astro`
- **Acceptance Criteria:**
  1. Define semantic Tailwind CSS v4 tokens (warm light surface + crisp slate dark surface), clean typography (`Inter` / `Plus Jakarta Sans` + `JetBrains Mono` for Shiki code blocks, `65ch` prose measure), and a zero-FOUC inline theme boot script honoring `prefers-color-scheme` and persisting user choice.
  2. Redesign the Home page with a crisp author hero preserving Marcos's exact Spanish bio and social icons (LinkedIn, GitHub, Telegram, X/Twitter), followed by a clean post list showing date, reading time, tags, and description.
  3. Achieve Lighthouse scores `>= 95` across Performance, Accessibility, and Best Practices on both mobile (`375px`) and desktop (`1280px`) viewports.

### `DES-2` `[P2]` — Long-Form Reading Polish (Sticky ToC, Reading Time, Progress Bar & Lightbox)
- **Goal:** Elevate the reading experience for long-form Spanish technical essays and diagrams without cluttering the interface.
- **Target Components:**
  - `src/layouts/PostLayout.astro`, `src/components/TableOfContents.astro`, `src/components/Lightbox.astro`, `src/utils/readingTime.ts`
- **Acceptance Criteria:**
  1. Display computed Spanish reading time (`X min de lectura`), publication/update dates, a subtle top scroll progress bar, and a sticky desktop Table of Contents (collapsible on mobile) highlighting the active section.
  2. Style `<figure>` images and captions consistently and attach a lightweight, keyboard-accessible (`Esc` to close) lightbox for inspecting diagrams and memes at full resolution.
