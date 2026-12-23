/**
 * Sub-path the site is served from, e.g. "/Portfolio" on GitHub Pages
 * (https://diyafathima313.github.io/Portfolio/). Empty for a custom domain or local dev.
 * Set at build time by the deploy workflow; see next.config.ts.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefixes a /public file path with the base path (next/image and plain links don't do this). */
export const withBase = (path: string) => `${basePath}${path}`;
