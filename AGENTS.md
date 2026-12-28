# Agent and contributor rules

Read `README.md` first: setup, scripts and deploys are there.

## Git

- Never commit or push to `main`. Every merge to `main` deploys to production. Work on a branch: `git switch -c <type>/<short-name>` (`feat/`, `fix/`, `chore/`, `content/`).
- Open a pull request. CI (lint, typecheck, build) must pass before it is merged.
- One logical change per commit. Message: a short imperative summary, e.g. `Add the events page`.
- Never force-push to `main` or rewrite its history.
- Never commit `.env` files, API keys, tokens or passwords.

## Code

- Next.js App Router with `output: "export"`: the site is static files only. No API routes, Server Actions, middleware or anything that needs a server at request time.
- Style with Tailwind CSS classes. Add custom CSS to `app/globals.css` only when Tailwind can't do it.
- Lint is oxlint (`.oxlintrc.json`), not ESLint. Warnings fail CI. Don't add ESLint or Prettier configs.
- TypeScript only, strict mode. No `any` unless there is no other way, with a comment saying why.
- Don't add a dependency for something a few lines can do.

## Content

- Site text and posts live in `content/` and `data/`; pictures in `images/`, at most 1920 px wide, WebP.
- Never commit student details (phone numbers, roll numbers, personal emails) beyond what the club already publishes.

## Before finishing

Run `npm run check` (lint, typecheck and build). It must pass.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
