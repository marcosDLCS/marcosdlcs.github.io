# ✍️ `marcosdlcs.github.io` (`mdlcs.dev`)

> Personal software engineering blog built with **Astro 7**, **Tailwind CSS v4**, **TypeScript**, and **Pagefind**, deployed natively to **GitHub Pages** at [mdlcs.dev](https://mdlcs.dev/).

📚 **Documentation & Links:**
- [🌐 Live Site (`mdlcs.dev`)](https://mdlcs.dev/)
- [📋 Project Improvement Backlog](BACKLOG.md)
- [🤖 Autonomous AI Agent Guide](AGENTS.md)

---

## 👋 Personal Blog

Personal blog project hosted on GitHub Pages featuring technical articles, an AI Club (`/ai/`), an interactive reading club (`/books/`), and mentoring info (`/mentoring/`).

> [!NOTE]
> The user-facing UI, CV, mentoring page, AI Club, and Reading Club chrome are localized in **Spanish (`es-ES`, default at `/`)** and **English (`en-US`, `/en/`)**, while blog posts and book titles remain in their original language. All opinions reflected are my own and independent from those of my employers.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** [Astro](https://astro.build/) (`src/content.config.ts` with Zod-validated Content Collections)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` + `@tailwindcss/typography`) with dark/light/high-contrast themes and automatic seasonal modes (Christmas Dec 1–Jan 6, Summer Jul 1–Aug 31; previewable via `?season=christmas|summer|off|auto`, and automatically disabled in `high-contrast`, `prefers-reduced-motion`, and print)
- **Search:** [Pagefind](https://pagefind.app/) static index (`⌘K` modal + `/search/`) powered by a shared client module (`src/scripts/pagefindSearch.ts`)
- **Social Cards, Metadata & Syndication:** Build-time PNG OG images (`satori` + `@resvg/resvg-js`), schema.org JSON-LD (`Person`, `ProfilePage`, `BlogPosting`, `CollectionPage`, `BreadcrumbList`), RSS (`/index.xml`), Sitemap (`/sitemap-index.xml`), `/robots.txt`, `/llms.txt`, and JSON Resume (`/cv.json`)
- **CI/CD:** GitHub Actions native Pages artifact deployment ([`.github/workflows/gh-pages.yml`](.github/workflows/gh-pages.yml))

### Machine-Readable & Syndication Endpoints

| Endpoint | Format / Role | Source |
| :--- | :--- | :--- |
| `/robots.txt` | Crawler policy and sitemap reference | [`public/robots.txt`](public/robots.txt) |
| `/llms.txt` | Plain-text site, CV, and article summary for AI agents | [`src/pages/llms.txt.ts`](src/pages/llms.txt.ts) |
| `/cv.json` | JSON Resume (`v1.0.0`) generated from bilingual CV data | [`src/pages/cv.json.ts`](src/pages/cv.json.ts) |
| `/index.xml` | RSS 2.0 feed of published blog posts | [`src/pages/index.xml.ts`](src/pages/index.xml.ts) |
| `/sitemap-index.xml` | Localized ES/EN XML sitemap | `@astrojs/sitemap` |
| `/og/<slug>.png` | Build-time 1200×630 PNG social preview cards | [`src/pages/og/[slug].png.ts`](src/pages/og/%5Bslug%5D.png.ts) |

### Project Structure

```text
├── public/                 # Static files served at root (CNAME, robots.txt, favicons)
├── scripts/                # Authoring & build helpers (new-post.mjs, prune-pagefind.mjs)
├── src/
│   ├── components/         # Header, LanguageSwitcher, Footer, PostCard, BookCard, AiResourceCard, SearchModal, ToC, OG/SEO
│   ├── content/
│   │   ├── pages/          # Standalone Markdown pages (mentoring.md, mentoring-en.md)
│   │   └── posts/          # Colocated post bundles (YYYY_MM-slug/index.md + images/)
│   ├── data/               # Club de lectura (books.yaml), AI Club (ai-resources.yaml) & bilingual CV (cv.ts)
│   ├── i18n/               # Locale config, route/date helpers, and ES/EN UI translations
│   ├── layouts/            # BaseLayout, PostLayout, PageLayout
│   ├── pages/              # ES & /en/ routes, 404.astro, /index.xml, /llms.txt, /cv.json, /og/[slug].png
│   ├── scripts/            # Client-side runtime modules (pagefindSearch.ts)
│   ├── styles/global.css   # Tailwind CSS v4 tokens & editorial prose rules
│   ├── utils/              # Post helpers, reading-time estimator, and schema.org JSON-LD builders
│   └── views/              # Shared localized page view templates
└── astro.config.mjs        # Site URL, Sitemap, Shiki & rehype-external-links config
```

---

## ⚡ Local Development

Requires **Node.js >= 22.23.4** (CI runs Node 24 LTS).

```bash
npm install                    # Install dependencies
npm run dev                    # Start dev server at http://localhost:4321
npm run check                  # Run Astro + TypeScript diagnostics
npm run build                  # Build static site to dist/ and index with Pagefind
npm run preview                # Preview production build (required to test Pagefind locally)
npm run test:season              # Run seasonal date boundary & override unit tests
npm run test:audit               # Run Lighthouse 100/100 performance & accessibility audit
```

---

## 📝 Authoring Content

### New Blog Post
Scaffold a new draft bundle with today's date and valid Zod frontmatter:

```bash
npm run new-post -- mi-nuevo-post
```

Supported frontmatter fields in `src/content/posts/<folder>/index.md`:

| Field | Type | Required | Notes |
| :--- | :--- | :---: | :--- |
| `title` | `string` | Yes | Article title |
| `description` | `string` | Yes | Summary shown on cards, RSS, and OG/SEO meta tags |
| `date` | `YYYY-MM-DD` | Yes | Publication date |
| `lastmod` | `YYYY-MM-DD` | No | Last updated date |
| `slug` | `string` | Yes | URL slug served at `/posts/<slug>/` |
| `language` | `'es' \| 'en'` | No | Article language (defaults to `'es'`); shown as a flag on post cards |
| `tags` | `string[]` | No | Tag pills (`/tags/<tag>/`) |
| `categories` | `string[]` | No | Category pills (`/categories/<category>/`) |
| `draft` | `boolean` | No | Set `true` to exclude from production builds |
| `series` / `seriesOrder` | `string` / `number` | No | Renders automatic multi-part series navigation |
| `comments` | `boolean` | No | Defaults to `true` |

Place images inside the post's `images/` folder and reference them with standard Markdown (`![alt](./images/file.png)`) so Astro optimizes them automatically.

### Club de lectura
Add or update books directly in [`src/data/books.yaml`](src/data/books.yaml):

```yaml
- id: unique-slug
  title: Book Title
  author: Author Name
  url: https://www.goodreads.com/...
  category: Ingeniería del software
  language: es       # es | en
  status: finished   # finished | reading | pending
  rating: 5          # 1..5 or null
```

> [!IMPORTANT]
> Whenever adding or updating a book in `src/data/books.yaml`, always verify that the Goodreads `url` is valid, resolves to the exact book, and points specifically to the edition matching the entry's `language` field (`es` → Spanish edition, `en` → English edition) rather than the default or original-language edition.

### Club de IA / AI Club
The **AI Club** (`/ai/` and `/en/ai/`) displays three sections:
- **AI Books:** Automatically synced from `category: IA` entries in [`src/data/books.yaml`](src/data/books.yaml).
- **AI Training & Other AI Resources:** Managed in [`src/data/ai-resources.yaml`](src/data/ai-resources.yaml):

```yaml
- id: unique-slug
  title: Resource Title
  provider: Author or Organization
  url: https://example.com/...
  section: training        # training | resources
  format: course           # optional (e.g. course, newsletter, tool)
  description:             # optional: string or { es: "...", en: "..." }
    es: Breve descripción en español.
    en: Short description in English.
  language: en             # es | en
  status: pending          # finished | in_progress | pending
  rating: null             # 1..5 or null
```

---

## 📬 Contact

- **LinkedIn:** https://www.linkedin.com/in/marcosdlcs/
- **GitHub:** https://github.com/marcosDLCS
- **Telegram:** https://t.me/marcosDLCS
- **Bluesky:** https://bsky.app/profile/marcosdlcs.bsky.social
