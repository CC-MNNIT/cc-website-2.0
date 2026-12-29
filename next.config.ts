import type { NextConfig } from "next";

// A static site: `next build` writes plain files to out/, which Cloudflare serves (wrangler.jsonc). No server runs.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /blog/ is out/blog/index.html, matching the old site's URLs
  images: { unoptimized: true }, // image optimisation needs a server
  // Not supported with output: "export" yet (node_modules/next/dist/docs/app/guides/static-exports.md)
  cacheComponents: false,
  partialPrefetching: false,
  // Tailwind CSS v4 (node_modules/next/dist/docs/app/getting-started/css.md)
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
};

export default nextConfig;
