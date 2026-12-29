# Roadmap Images (Home Page Carousel)

This folder holds the images used by the roadmap cards on the Roadmaps archive page.

## How it works

The Roadmaps archive automatically shows every roadmap in `lib/content-source/roadmaps/` that sets a `carousel_image` in its frontmatter — nothing else needs to be updated when adding a new roadmap.

## Current roadmaps and their images

| Roadmap file | Carousel image |
|---|---|
| `lib/content-source/roadmaps/web-development.md` | `roadmaps/web-development-cyber.webp` |
| `lib/content-source/roadmaps/competitive-programming.md` | `roadmaps/dsa-cyber.webp` |
| `lib/content-source/roadmaps/machine-learning.md` | `roadmaps/machine-learning-cyber.webp` |
| `lib/content-source/roadmaps/devops.md` | `roadmaps/devops-cyber.webp` |
| `lib/content-source/roadmaps/open-source.md` | `roadmaps/open-source-cyber.webp` |

## Adding a new roadmap image

1. Create the roadmap page in `lib/content-source/roadmaps/` (e.g. `lib/content-source/roadmaps/rust.md`)
2. Add the carousel fields to its frontmatter:

```toml
[extra]
carousel_image = "roadmaps/rust-cyber.webp"
carousel_title = "Rust"
carousel_description = "One-line pitch for the carousel card"
```

3. Place the image in this folder (`public/images/roadmaps/`)

## Image guidelines

- **Format:** WebP preferred (JPG/PNG accepted — optimize images before committing)
- **Size:** ~600x400px (3:2), displayed at 240px height
- **Quality:** web-optimized, aim for under 150KB
- **Style:** should match the existing "cyber" cards used by the current roadmaps
