# cc-website-2.0

The next website of the Computer Coding Club, MNNIT Allahabad. The project is set up (Next.js, Tailwind, oxlint, CI, Cloudflare);
the design and pages are still to be built. Rules for contributors and AI agents: `AGENTS.md`.

## Setup

Needs Node.js 22 or later.

```sh
npm ci
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Builds the static site into `out/` |
| `npm run preview` | Builds, then serves `out/` the way Cloudflare will (`wrangler dev`) |
| `npm run lint` | oxlint; warnings count as errors |
| `npm run typecheck` | TypeScript, including Next.js route types |
| `npm run check` | lint + typecheck + build: run before opening a PR |

## Stack

- **Next.js 16** (App Router) with `output: "export"`: `next build` writes plain HTML, CSS and JS to `out/`. There is no server.
- **Tailwind CSS v4**, imported in `app/globals.css`.
- **oxlint** instead of ESLint (`.oxlintrc.json`).
- **Cloudflare Workers static assets** hosts `out/` (`wrangler.jsonc`). Free, no Worker script.

## CI/CD

- **CI** (`.github/workflows/ci.yml`): every pull request and every push to `main` runs lint, typecheck and build.
- **Deploys** (`.github/workflows/deploy.yml`): a merge to `main` deploys to production
  (`cc-website.<account>.workers.dev` until cc-club.in moves). Every pull request from a branch in this repo gets a preview at
  `pr-<number>-cc-website.<account>.workers.dev`, linked in a comment. Pull requests from forks get no preview (GitHub gives
  them no secrets).
- Deploys use the repo secret `CLOUDFLARE_API_TOKEN`: a Cloudflare API token from the "Edit Cloudflare Workers" template,
  limited to the club's account. If deploys fail with an auth error, the token has expired or was revoked: make a new one and
  run `gh secret set CLOUDFLARE_API_TOKEN -R CC-MNNIT/cc-website-2.0`.

Recommended on GitHub (Settings → Rules): protect `main` so changes go through a pull request and the `check` job must pass.

### Moving cc-club.in

DNS for cc-club.in is at BigRock and points at GitHub Pages. When this site is ready to replace the old one:

1. Add cc-club.in to Cloudflare and copy **every** DNS record first, including `woc.cc-club.in` (Winter of Code on Azure)
   and any mail records.
2. Change the nameservers at BigRock to the ones Cloudflare gives.
3. In the Worker's settings, add the custom domains `cc-club.in` and `www.cc-club.in`.

## Content

This repo holds the **content of the current site** (cc-club.in, repo `CC-MNNIT/cc-website`), copied as it is from commit
`9ed9ee7` (28 Dec 2026). Nothing else was taken from the old site: no templates, styles, scripts or settings.

## What is here

| Folder | What | Count |
|---|---|---|
| `content/blog/` | Blog posts | 14 posts |
| `content/events/` | Events of 2025 and 2026, and the ongoing programs | 16 pages |
| `content/roadmaps/` | Learning roadmaps | 18 |
| `content/about/`, `content/contact/`, `content/team/`, `content/projects/` | Single pages | |
| `content/_index.md` | Home page text: hero, events carousel and more (see below) | |
| `data/team.toml`, `data/projects.toml` | The team and the projects | |
| `images/` | Every picture the content uses, already resized to at most 1920 px (WebP) | 203 files, 21 MB |

`_index.md` files hold the text and settings of a section (for example the intro of the blog list).

## Things to know before using it

The files are still written for Zola, the old site's generator. Whoever builds the new site will need to handle these:

- **Front matter is TOML** between `+++` lines, with extra fields under `[extra]` and tags and categories under `[taxonomies]`.
  Most tools expect YAML between `---` lines, so it may be converted.
- **Zola shortcodes** appear inside the Markdown, for example `{{<pretty_link ... />}}` and `{% <alert_info> %} ... {% </alert_info> %}`.
  Used most: `pretty_link` (279 times), `mermaid` diagrams (127), alerts (`alert_info`, `alert_warning`, `alert_success`,
  `alert_error`), `collapse` (43), badges (`badge_*`), `math` (2) and `image` (1). Most of them are in the roadmaps.
- **Image paths** in the content start with `/images/...`, so they expect `images/` to be served from the site's root.
- **Blog URLs drop the date** from the file name: `content/blog/2026/2026-02-05-openprinting.md` is `cc-club.in/blog/2026/openprinting/`.
  Pages, events and roadmaps are linked from many places, so keeping the same URLs on the new site keeps those links and search results working.
- **The home page file has unused sections.** `content/_index.md` also holds features, "By the Numbers" stats, a showcase and
  testimonials that the live site never shows. Their pictures don't exist, and the testimonials are placeholders, not real people.
- **Phone numbers** on the contact page are the club's public contact numbers, already on cc-club.in.

## Keeping it up to date

The old repo is still active. Anything added there after commit `9ed9ee7` (new posts, events, roadmaps) must be copied here too,
until the new site replaces the old one.
