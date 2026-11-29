# Diya Fathima M — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, GSAP + ScrollTrigger and Lucide icons.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site in out/
npm run start    # serve out/ locally
```

## Deploy (GitHub Pages)

The site is a static export (`output: "export"` in `next.config.ts`). Every push to `main` runs
`.github/workflows/deploy.yml`, which builds the site and publishes `out/` to GitHub Pages.

One-time setup: in the GitHub repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

The workflow sets `NEXT_PUBLIC_BASE_PATH` (e.g. `/df` for `https://<user>.github.io/df/`) and
`NEXT_PUBLIC_SITE_URL` automatically. Files in `public/` must be referenced through `withBase()`
from `src/lib/basePath.ts` so they keep working under that sub-path. With a custom domain the base
path is empty and nothing needs changing.

Edit the GitHub profile link in `src/data/portfolio.ts`.

## Where things live

- `src/data/portfolio.ts` — every piece of content (taken from the CV). Edit here to update the site.
- `src/components/sections/` — Hero, ExpertiseStrip, About, Projects, Experience, Skills, Workflow, Education, Contact.
- `src/components/layout/` — Navbar, Preloader and Footer.
- `src/components/ui/` — shared building blocks (Reveal, AnimatedHeading, Button, DarkPanel, …).
- `src/lib/gsap.ts` — GSAP (ScrollTrigger, ScrollSmoother) registration, smooth anchor scrolling and the reduced-motion media query.
- `public/images/banner-df.png` — hero banner portrait.
- `public/images/aboutimg.png` — About section portrait.
- `public/images/og.jpg` — social preview image. `public/Diya-Fathima-M-CV.pdf` — downloadable CV.

## Animation

- **Framer Motion:** loading progress and fade, navigation active indicator, mobile menu, staggered scroll headings, project card reveals and parallax, button interactions.
- **GSAP:** hero waves and ambient lights, scroll-driven hero and footer parallax, shared scroll reveals, scroll-scrubbed About statement, count-up numbers, scroll reveals in the "How I work" section, 3D card tilt, timeline progress, dark-panel transitions, footer wordmark.
- Scroll parallax uses the system reduced-motion preference. Shared GSAP background layers use `ScrollParallax`, and Framer Motion is configured in `Providers`.
