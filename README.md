# Computer Coding Club — Website 2.0

Website of the Computer Coding Club, MNNIT Allahabad: a Next.js App Router migration and redesign of the original Zola site. The visual style takes cues from *Dune*: warm sand, oxidised copper, deep charcoal, cinematic typography and deliberate motion.

## Stack

- Next.js 16 (static export) · React 19 · TypeScript
- Tailwind CSS 4 + custom design system
- GSAP + ScrollTrigger + Lenis for motion
- Marked, TOML frontmatter, KaTeX and Mermaid for content
- oxlint, Cloudflare Workers, GitHub Actions

## Getting started

Requires Node.js 22 or later.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Lint with oxlint (warnings fail) |
| `npm run typecheck` | Generate route types and run TypeScript |
| `npm run build` | Build the static site into `out/` |
| `npm run check` | Lint, typecheck and build. Run before opening a PR |
| `npm run preview` | Build and serve locally with Wrangler |

## Project structure

| Path | Contents |
|---|---|
| `app/` | Routes and styles |
| `components/` | UI components |
| `lib/` | Content loading and Markdown rendering |
| `content/` | Markdown pages, blog posts, events and roadmaps |
| `data/` | `team.toml` and `projects.toml` |
| `images/` | Site images. Add new ones here |

`copy-images.mjs` copies `images/` to `public/images/` before `dev` and `build`. Don't edit `public/images/` by hand, and restart `npm run dev` after adding an image.

## Pages

- `/about`: club story and mission
- `/events`: searchable event archive
- `/roadmaps`: searchable learning paths
- `/blog`: articles
- `/projects`: community projects
- `/team`: faculty, CCRs, design and marketing teams
- `/contact`: email, social links and campus map

## Writing content

See [CONTRIBUTING.md](CONTRIBUTING.md), [CONTRIBUTING_BLOG.md](CONTRIBUTING_BLOG.md) and [BLOG_TEMPLATE.md](BLOG_TEMPLATE.md). Alert, badge, collapsible, Mermaid, math, pretty-link and image shortcodes are supported.

Diagrams go between the Mermaid shortcode tags:

```text
{% <mermaid> %}
graph TD
    A["Start"] --> B["Next"]
{% </mermaid> %}
```

## Deploy

The static site in `out/` is served by Cloudflare Workers (`wrangler.jsonc`).

| Workflow | What it does |
|---|---|
| `ci.yml` | Lint, typecheck and build on pull requests and `main` |
| `deploy.yml` | Deploys `main` to production; uploads a preview for pull requests from this repo |
| `blog-bot.yml` | Reviews blog pull requests |

Repository secrets:

- `CLOUDFLARE_API_TOKEN`: required by `deploy.yml`
- `GEMINI_API_KEY`: used by `blog-bot.yml`

Pull requests from forks don't get a preview deployment.
