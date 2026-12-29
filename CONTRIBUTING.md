# Contributing to the CC Club Website

Thanks for helping improve the Computer Coding Club website. The site uses Next.js App Router, TypeScript, Tailwind CSS and a small custom design system.

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project structure

- `app/` — routes, layouts, metadata and global styles
- `components/` — navigation, footer, motion, markdown and archive UI
- `lib/content-source/` — original Markdown content and TOML frontmatter migrated from Zola
- `lib/` — content parsing and original TOML data files
- `public/images/` — original site image assets

## Updating content

Existing Markdown files are retained in `lib/content-source/`. Preserve the TOML frontmatter between `+++` delimiters. Events, roadmaps and journal entries are generated from these files automatically. Keep the existing folder hierarchy; it determines the URL for nested event and blog entries.

Team and project records are maintained in `lib/team.toml` and `lib/projects.toml` respectively. Images should be added under `public/images/` and referenced by their path relative to that directory (for example `teams/member-name.webp`).

## Before opening a pull request

```bash
npm run build
```

Please keep the interface responsive, accessible, keyboard-friendly and respectful of reduced-motion preferences. Avoid adding heavy client-side dependencies without a clear need.
