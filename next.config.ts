import type { NextConfig } from "next";

/**
 * Built as a fully static site (`out/`) for GitHub Pages.
 * NEXT_PUBLIC_BASE_PATH is set by .github/workflows/deploy.yml to the repo
 * sub-path (e.g. "/Portfolio"); it is empty for local dev or a custom domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // GitHub Pages has no image optimisation server.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
