# cc-website-2.0

The next website of the Computer Coding Club, MNNIT Allahabad. The site itself has not been built yet: how it is built and how content is
managed is still to be decided.

For now this repo holds the **content of the current site** (cc-club.in, repo `CC-MNNIT/cc-website`), copied as it is from commit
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
