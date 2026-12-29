# Computer Coding Club — Website 2.0

A complete Next.js App Router migration and visual redesign of the Computer Coding Club, MNNIT Allahabad website. The experience takes visual cues from the vast, atmospheric landscapes and restrained editorial language of *Dune*: warm sand, oxidised copper, deep charcoal, cinematic typography and deliberate motion.

## Stack

- Next.js 16 · React 19 · TypeScript
- Tailwind CSS 4 + custom design system
- GSAP + ScrollTrigger + Lenis for scroll-led motion
- Marked + TOML frontmatter parsing for the existing Zola content
- Lucide React icons

## Getting started

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
```

## Content migration

The original Markdown content and TOML frontmatter are retained in `content/` and parsed at build time. Existing alert, badge, collapsible, Mermaid, math, pretty-link and inline-image shortcodes are supported. Original image assets are retained in `images/`. Team and project data remain in TOML (`data/team.toml`, `data/projects.toml`).

- `/about` — club story and mission
- `/events` — searchable event archive; individual event pages retain year-based URLs
- `/roadmaps` — searchable learning paths and full roadmap pages
- `/blog` — journal archive and article pages
- `/projects` — community project showcase
- `/team` — faculty, CCRs, design and marketing teams
- `/contact` — email, social links and campus map

## Notes

The original Zola templates have been replaced by Next.js route components. Markdown content, frontmatter, team/project records and static image assets are migrated rather than rewritten. Some legacy Zola-only shortcodes or internal link conventions may need manual review where they occur in individual articles.

## Deploy

`npm run build` writes a static site to `out/`, served by Cloudflare Workers (`wrangler.jsonc`). Run `npm run check` before opening a PR.

- `.github/workflows/ci.yml`: lint, typecheck and build on pull requests and `main`.
- `.github/workflows/deploy.yml`: merge to `main` deploys production; pull requests from this repo get a preview.
- Needs the repo secret `CLOUDFLARE_API_TOKEN`.
