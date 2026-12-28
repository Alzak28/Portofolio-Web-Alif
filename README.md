# Aliffathur Zakaria — Personal Portfolio

Personal portfolio built with Astro, TypeScript, and plain CSS.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Edit content

- **Profile, bio, skills, experience, and links:** `src/data/site.ts`
- **Projects:** Add or edit Markdown files in `src/content/projects/`. Each file defines frontmatter (`title`, `summary`, `year`, `role`, `note`, `stack`, `order`, `screenshot`, `links`) and case-study sections.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Framework preset: **Astro** (`npm run build`, output directory `dist`).
4. Before final launch, update `site` in `astro.config.mjs` and the `Sitemap:` URL in `public/robots.txt` to your production domain.
