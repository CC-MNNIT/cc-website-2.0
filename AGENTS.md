# AGENTS.md — CC Club Website 2.0

## Project

Next.js App Router application for the Computer Coding Club, MNNIT Allahabad. Built with TypeScript, Tailwind CSS 4, GSAP/ScrollTrigger, Lenis, Marked, TOML frontmatter, Mermaid and KaTeX.

## Commands

```bash
npm install
npm run dev
npm run build
npm start
```

## Structure

- `app/` — App Router pages, metadata, sitemap, robots and global design system
- `components/` — shared navigation, content rendering, filters, event gallery, motion and homepage sections
- `lib/content-source/` — migrated Markdown pages with TOML frontmatter
- `lib/content.ts` — server-side content and TOML data loader
- `lib/markdown.ts` — Markdown and legacy shortcode conversion
- `lib/team.toml`, `lib/projects.toml` — structured club data
- `public/images/` — migrated image and visual assets

## Content conventions

Keep the existing Markdown folder hierarchy. It defines event and blog URLs. Keep TOML frontmatter between `+++` delimiters. The renderer supports the existing alert, badge, collapse, Mermaid and math shortcode conventions. Use absolute internal links such as `/events/2026/codesangam` for new content.

## UI conventions

The design is an original desert-cinematic interpretation: warm sand, copper, charcoal, restrained editorial typography and motion. Keep layouts responsive, accessible and keyboard-friendly. Respect `prefers-reduced-motion`; avoid unnecessary client components and dependencies.
