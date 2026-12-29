# Computer Coding Club — Website 2.0

A complete Next.js App Router migration and visual redesign of the Computer Coding Club, MNNIT Allahabad website. The experience takes visual cues from the vast, atmospheric landscapes and restrained editorial language of *Dune*: warm sand, oxidised copper, deep charcoal, cinematic typography and deliberate motion.

## Stack

- Next.js 15 · React 19 · TypeScript
- Tailwind CSS 4 + custom design system
- GSAP + ScrollTrigger + Lenis for scroll-led motion
- Marked + TOML frontmatter parsing for the existing Zola content
- Lucide React icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Content migration

The original Markdown content and TOML frontmatter are retained in `lib/content-source/` and parsed at build time. Existing alert, badge, collapsible, Mermaid, math, pretty-link and inline-image shortcodes are supported. Original image assets are retained in `public/images/`. Team and project data remain in TOML (`lib/team.toml`, `lib/projects.toml`).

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

Import the repository into Vercel. The framework is detected as Next.js; use the default build command (`next build`) and output settings. Reconnect `cc-club.in` as a custom domain in the Vercel project and update its DNS records as Vercel instructs; the old GitHub Pages deployment workflow has been replaced with a Next.js CI build check.
