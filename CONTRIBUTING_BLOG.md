# Writing for the CC Club Journal

Add a Markdown file under `lib/content-source/blog/<year>/`. Keep the TOML frontmatter format used by existing articles:

```toml
+++
title = "Your article title"
description = "A concise summary for the archive and search engines."
date = 2026-12-28
+++

Your article begins here.
```

The folder hierarchy is part of the article URL. Use descriptive filenames, add image assets to `public/images/`, and link to internal routes with normal site paths (for example `/roadmaps/web-development`).
