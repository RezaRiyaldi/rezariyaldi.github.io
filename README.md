# Reza Riyaldi — Portfolio

Personal portfolio of Reza Riyaldi, Software Engineer. Bilingual (English / Bahasa Indonesia), built with **Jekyll 4** and deployed to GitHub Pages by GitHub Actions. No database, no backend server.

- Production URL: `https://rezariyaldi.github.io/`
- Stack: Jekyll (Liquid layouts, Collections, Markdown), custom CSS, vanilla JS, Web3Forms + hCaptcha for contact, GitHub API for activity stats.
- Node.js is **not** required anymore; the previous custom Node generator has been removed.

## Project content workflow (living portfolio)

All projects live in `_projects/` — one Markdown file per project. Project cards, detail pages, categories, filter buttons, and category pages are generated automatically by `_plugins/project_pages.rb`. There is no hardcoded project list in HTML or JavaScript.

1. Copy `_docs/PROJECT-TEMPLATE.md` to `_projects/<slug>.md`.
2. Fill the YAML front matter and the Markdown body (English before `<!-- lang:id -->`, Indonesian after it).
3. Add evidence if it exists (all optional, never invent URLs).
4. Preview locally — see `_docs/LOCAL-PREVIEW.md`.
5. To publish, set:
   ```yaml
   status: published
   visibility: public
   published: true
   ```
6. Commit and push to `master`.
7. GitHub Actions rebuilds and deploys the site; the project appears automatically.

Only projects with **`status: published` + `visibility: public` + `published: true`** are built into `_site/`. Everything else stays in the repository but is never written to the public site.

### Project lifecycle

| Status | Meaning | Public? |
| --- | --- | --- |
| `draft` | Early idea / notes | No |
| `documenting` | Being written / evidence collected | No |
| `published` | Ready (needs `visibility: public` and `published: true`) | Yes |
| `private` | Confidential / internal work | Never |
| `archived` | Inactive or old project | No |

### Project front matter

`title`, `title_id`, `slug`, `category`, `category_id`, `role`, `role_id`, `summary`, `summary_id`, `stack`, `status`, `visibility`, `published`, `featured`, `date`, `repository`, `demo`, `evidence`.

- `repository` / `demo`: public URLs only; leave empty when none exists. Detail pages show "No public demo available" / "No public repository available" instead of a fake link.
- `evidence`: optional list of `{type, label, label_id?, url?, note?}`. Types: `live_demo`, `repository`, `screenshot`, `video`, `architecture`, `documentation`, `testing`.
- `date`: `YYYY-MM-DD`; controls ordering (newest first) and the year shown on the detail page.
- `featured: true` projects are prioritised in the home page "Selected projects" section (up to three).
- The file name must match `slug`; pages are generated at `/projects/<slug>/` and `/id/projects/<slug>/`, categories at `/projects/category/<category-slug>/` and `/id/projects/category/<category-slug>/` (clean URLs, no `.html`).

### Guides and archive

- `_docs/PROJECT-TEMPLATE.md` — copy-ready project template.
- `_docs/ADDING-A-PROJECT.md` — short guide (workflow, lifecycle, evidence format).
- `_docs/EXAMPLE-PROJECT.md` — complete example with every evidence type.
- `_docs/LOCAL-PREVIEW.md` — local preview with Docker or Ruby, and deployment checklist.
- `_archive/MASTER-ARCHIVE.md` — internal master list of all projects (personal, professional, prototype, experiment, inactive). Never publish private company information or client names here: **this repository is public**, and `_docs/` and `_archive/` are excluded from the built site but still visible on GitHub.

## Repository layout

```text
_config.yml            Jekyll configuration (excludes _docs, _archive, build files)
Gemfile                Jekyll + webrick for local builds
_plugins/
  project_pages.rb     Generates project pages, category pages, blog URLs, sitemap.xml,
                       language alternates, and filters public projects
_layouts/              default, home, projects, project, category, experience, about,
                       blog, post, contact
_includes/             head, header, footer, project-card, post-card, contact-form,
                       github-section, section-head, icon, date
_data/
  en.yml, id.yml       UI strings and page content for both languages
  site.yml             Email, GitHub, LinkedIn, WhatsApp, CV path
  github.yml           Fallback GitHub stats and selected public repositories
_projects/             One Markdown file per project (EN + ID body)
_posts/                Blog posts (one file per language, front matter lang + post_slug)
_docs/                 Guides and templates (not published)
_archive/              Internal master project archive (not published)
index.html, projects.html, experience.html, about.html, blog.html, contact.html
id/                    Indonesian equivalents of the pages above
404.html               Custom not-found page (noindex)
asset/                 CSS, JS, fonts, images, CV (asset/file/cv_reza.pdf)
robots.txt             Points to the generated sitemap
.github/workflows/
  pages.yml            Build with Jekyll and deploy to GitHub Pages
```

Generated outputs (not committed): `_site/`, `sitemap.xml`, `/projects/`, `/id/projects/`, `/id/blog/`, `/blog/`.

## URLs

Language URLs mirror each other; every page has `hreflang` alternates (`en`, `id`, `x-default`):

| Page | English | Bahasa Indonesia |
| --- | --- | --- |
| Home | `/` | `/id/` |
| Projects | `/projects/` | `/id/projects/` |
| Project detail | `/projects/<slug>/` | `/id/projects/<slug>/` |
| Project category | `/projects/category/<category>/` | `/id/projects/category/<category>/` |
| Experience | `/experience/` | `/id/experience/` |
| About | `/about/` | `/id/about/` |
| Blog | `/blog/` | `/id/blog/` |
| Post | `/blog/<slug>/` | `/id/blog/<slug>/` |
| Contact | `/contact/` | `/id/contact/` |

## Local preview

See `_docs/LOCAL-PREVIEW.md`. Quick version with Docker (no Ruby needed):

```bash
docker run --rm -v "$PWD":/srv/jekyll -w /srv/jekyll jekyll/jekyll:4 \
  sh -c "bundle install && bundle exec jekyll build"

docker run --rm -it -p 4000:4000 -v "$PWD":/srv/jekyll -w /srv/jekyll jekyll/jekyll:4 \
  sh -c "bundle install && bundle exec jekyll serve --host 0.0.0.0 --port 4000"
```

Open `http://localhost:4000/`.

## Deploying to GitHub Pages (one-time setup)

The custom generator plugin in `_plugins/` requires a real Jekyll build, which GitHub Pages' legacy branch build does not run for custom plugins. This repository therefore builds with GitHub Actions:

1. Push the branch to `master` (or merge your working branch).
2. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Every push to `master` runs `.github/workflows/pages.yml`: `bundle exec jekyll build` → deploy `_site` to GitHub Pages.

No Pages branch, database, or server is needed.

## Notes

- The contact form posts to Web3Forms (`access_key` in `_includes/contact-form.html`) and uses hCaptcha (`sitekey` in the same include); nothing is sent from local preview unless you submit the form with a valid captcha.
- The `brand__role` text used to render `undefined` in the old Node generator. It now reads `role` from `_data/en.yml` / `_data/id.yml` (`"Software Engineer"`).
- `asset/file/cv_reza.pdf` is the CV served by the "Download CV" links. `asset/file/cv_reza3.pdf` is an older duplicate that is not linked anywhere and can be removed when convenient.
