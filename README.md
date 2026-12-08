# ✍️ `marcosdlcs.github.io` (`mdlcs.dev`)

> Personal software engineering blog built with **Astro 7**, **Tailwind CSS v4**, **TypeScript**, and **Pagefind**, deployed natively to **GitHub Pages** at [mdlcs.dev](https://mdlcs.dev/).

📚 **Documentation & Links:**
- [🌐 Live Site (`mdlcs.dev`)](https://mdlcs.dev/)
- [📋 Project Improvement Backlog](BACKLOG.md)
- [🤖 Autonomous AI Agent Guide](AGENTS.md)

---

## 👋 Personal Blog

Personal blog project hosted on GitHub Pages featuring technical articles, an interactive reading club (`/books/`), and mentoring info (`/mentoring/`).

> [!NOTE]
> The user-facing UI, CV, mentoring page, and Reading Club chrome are localized in **Spanish (`es-ES`, default at `/`)** and **English (`en-US`, `/en/`)**, while blog posts and book titles remain in their original language. All opinions reflected are my own and independent from those of my employers.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** [Astro](https://astro.build/) (`src/content.config.ts` with Zod-validated Content Collections)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` + `@tailwindcss/typography`) with dark/light theme support
- **Search:** [Pagefind](https://pagefind.app/) static index (`⌘K` modal + `/search/`)
- **Social Cards & Syndication:** Build-time PNG OG images (`satori` + `@resvg/resvg-js`), RSS (`/index.xml`), and Sitemap (`/sitemap-index.xml`)
- **CI/CD:** GitHub Actions native Pages artifact deployment ([`.github/workflows/gh-pages.yml`](.github/workflows/gh-pages.yml))

### Project Structure

```text
├── public/                 # Static files served at root (CNAME, favicons)
├── scripts/                # Authoring helpers (new-post.mjs)
├── src/
│   ├── components/         # Header, LanguageSwitcher, Footer, PostCard, BookCard, SearchModal, ToC, OG/SEO
│   ├── content/
│   │   ├── pages/          # Standalone Markdown pages (mentoring.md, mentoring-en.md)
│   │   └── posts/          # Colocated post bundles (YYYY_MM-slug/index.md + images/)
│   ├── data/               # Club de lectura catalog (books.yaml) & bilingual CV (cv.ts)
│   ├── i18n/               # Locale config, route/date helpers, and ES/EN UI translations
│   ├── layouts/            # BaseLayout, PostLayout, PageLayout
│   ├── pages/              # File-based ES & /en/ routes, RSS (/index.xml), OG (/og/[slug].png)
│   ├── styles/global.css   # Tailwind CSS v4 tokens & editorial prose rules
│   ├── utils/              # Post helpers & localized reading-time estimator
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
  topPick: true      # highlights in Top 5 estrellas
```

> [!IMPORTANT]
> Whenever adding or updating a book in `src/data/books.yaml`, always verify that the Goodreads `url` is valid, resolves to the exact book, and points specifically to the edition matching the entry's `language` field (`es` → Spanish edition, `en` → English edition) rather than the default or original-language edition.

---

## 📬 Contact

- **LinkedIn:** https://www.linkedin.com/in/marcosdlcs/
- **GitHub:** https://github.com/marcosDLCS
- **Telegram:** https://t.me/marcosDLCS
- **Bluesky:** https://bsky.app/profile/marcosdlcs.bsky.social
