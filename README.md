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

1. **Set the real domain.** Replace the placeholder domain in `astro.config.mjs` (`site`) and in
   `public/CNAME` with the actual custom domain once it's chosen. If you'd rather use the default
   `<username>.github.io/spatial-uh/` URL instead of a custom domain, delete `public/CNAME` and
   set `site`/`base` in `astro.config.mjs` accordingly.
2. **Enable GitHub Pages** in the repo's Settings → Pages, with source set to "GitHub Actions."
   The included workflow (`.github/workflows/deploy.yml`) builds and deploys on every push to
   `main`.

## Editing content

- **Add a News post** ("Spatial Work in Focus" feature or announcement): add a new Markdown file
  to `src/content/posts/`, with frontmatter matching the schema in `src/content.config.ts`
  (`title`, `date`, `category`, `author`, `summary`). It will automatically appear on the News
  index and, if it's the most recent post, get highlighted on the homepage.
- **Update the team roster**: edit `src/data/people.ts`.
- **Update courses**: edit `src/data/courses.ts`.
- **Everything else** (About copy, Research placeholder, Contact details) lives directly in the
  corresponding page under `src/pages/`.

## Project structure

```
src/
  content/posts/       News posts (Markdown, one file per post)
  content.config.ts    Content collection schema
  data/                Team roster and course listings (typed data, not content)
  components/          Reusable UI (cards, nav, hero, CTA banner, etc.)
  layouts/Layout.astro Base HTML shell, nav + footer, SEO meta
  pages/                Routes (one file/folder per URL)
  styles/global.css     Design tokens (color, type) and base styles
```
