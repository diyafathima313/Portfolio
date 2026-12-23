# Diya Fathima M — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, GSAP + ScrollTrigger and Lucide icons.

**Live site:** https://diyafathima313.github.io/Portfolio/  
**Repository:** https://github.com/diyafathima313/Portfolio

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site in out/
npm run start    # serve out/ locally
```

## Git remote

This project is published to `https://github.com/diyafathima313/Portfolio.git`.

If the old remote is still attached, remove it and add the new one:

```bash
git remote -v
git remote remove origin
git remote add origin https://github.com/diyafathima313/Portfolio.git
git branch -M main
git push -u origin main
```

If `origin` is already the new repo, update the URL instead of removing it:

```bash
git remote set-url origin https://github.com/diyafathima313/Portfolio.git
git push -u origin main
```

## Publish and deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the static site and publishes `out/` to GitHub Pages.

### Commands

```bash
git add .
git commit -m "Publish portfolio"
git push -u origin main
```

Same publish step through npm:

```bash
npm run publish
npm run deploy
```

Windows helper (commit any local changes, then push):

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\publish.ps1
powershell -ExecutionPolicy Bypass -File .\scripts\publish.ps1 -Message "Update portfolio"
```

You can also start a deploy without a new commit: GitHub repo → **Actions** → **Deploy to GitHub Pages** → **Run workflow**.

## Manual GitHub Pages setup

Do this once on the new repository:

1. Open https://github.com/diyafathima313/Portfolio
2. Go to **Settings → Pages**
3. Under **Build and deployment → Source**, choose **GitHub Actions**
4. Open **Actions** and wait for **Deploy to GitHub Pages** to finish
5. Visit https://diyafathima313.github.io/Portfolio/

If the first workflow fails because Pages is not enabled yet, turn on GitHub Actions as the Pages source, then run the workflow again.

The workflow sets `NEXT_PUBLIC_BASE_PATH` (`/Portfolio` for `https://diyafathima313.github.io/Portfolio/`) and `NEXT_PUBLIC_SITE_URL` automatically. Files in `public/` must be referenced through `withBase()` from `src/lib/basePath.ts` so they keep working under that sub-path. With a custom domain the base path is empty and nothing needs changing.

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
- `scripts/publish.ps1` — commit and push helper for GitHub Pages.

## Animation

- **Framer Motion:** loading progress and fade, navigation active indicator, mobile menu, staggered scroll headings, project card reveals and parallax, button interactions.
- **GSAP:** hero waves and ambient lights, scroll-driven hero and footer parallax, shared scroll reveals, scroll-scrubbed About statement, count-up numbers, scroll reveals in the "How I work" section, 3D card tilt, timeline progress, dark-panel transitions, footer wordmark.
- Scroll parallax uses the system reduced-motion preference. Shared GSAP background layers use `ScrollParallax`, and Framer Motion is configured in `Providers`.
