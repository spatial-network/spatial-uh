# Spatial-UH

The website for **Spatial-UH**, the Spatial Network at the University of Helsinki — a
cross-disciplinary community of researchers who work with or are interested in spatial
thinking, geospatial data, and GIS-related topics. Built with [Astro](https://astro.build) and
deployed to GitHub Pages.

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to ./dist
npm run preview   # preview the production build locally
```

## Before going live

The site is configured for the custom domain **spatial-uh.fi** (`astro.config.mjs`'s `site`,
and `public/CNAME`).

1. **Point DNS at GitHub Pages.** At your registrar, set an `ALIAS`/`ANAME` (or `A` records
   pointing at GitHub's Pages IPs) for the apex domain, per
   [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
2. **Enable GitHub Pages** in the repo's Settings → Pages, with source set to "GitHub Actions,"
   and the custom domain set to `spatial-uh.fi`. The included workflow
   (`.github/workflows/deploy.yml`) builds and deploys on every push to `main`, and also runs
   automatically once a month (see below) to keep ORCID-sourced content fresh.

## Editing content

- **Add a News post** ("Spatial Work in Focus" feature or announcement): add a new Markdown file
  to `src/content/posts/`, with frontmatter matching the schema in `src/content.config.ts`
  (`title`, `date`, `category`, `author`, `summary`). It will automatically appear on the News
  index and, if it's the most recent post, get highlighted on the homepage.
- **Update the team roster**: edit `src/data/people.ts`.
- **Update courses**: edit `src/data/courses.ts`.
- **Show someone's publications on the Research page**: add an `orcid` field (their ORCID iD,
  e.g. `0000-0002-6625-4922`) to their entry in `src/data/people.ts`. The Research page currently
  pulls this for everyone in the `board` tier, to extend it to another tier, edit the `board`
  lookup in `src/pages/research.astro`. Publications are fetched from ORCID's public API **at
  build time** (see `src/lib/orcid.ts`), not live in the browser. The deploy workflow rebuilds
  automatically on the 1st of each month to pick up new papers (see `schedule:` in
  `.github/workflows/deploy.yml`); push a commit or re-run the workflow manually anytime you
  don't want to wait for that.
- **Everything else** (About copy, Contact details) lives directly in the corresponding page
  under `src/pages/`.

## Project structure

```
src/
  content/posts/       News posts (Markdown, one file per post)
  content.config.ts    Content collection schema
  data/                Team roster and course listings (typed data, not content)
  lib/orcid.ts          Build-time fetch of recent publications from ORCID's public API
  components/          Reusable UI (cards, nav, hero, CTA banner, etc.)
  layouts/Layout.astro Base HTML shell, nav + footer, SEO meta
  pages/                Routes (one file/folder per URL)
  styles/global.css     Design tokens (color, type) and base styles
```
