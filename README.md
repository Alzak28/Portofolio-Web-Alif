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

### Game previews

Place a silent MP4 or WebM clip in `public/`. Add a `gameplay` entry to the project's Markdown frontmatter to include it in the preview above Work. Six Left opens first. The Work list keeps its own project order and filters.

```yaml
gameplay:
  src: /six-left-gameplay.webm
  alt: The gunslinger dodges fire on the railway tracks.
```

The player uses `cover` as its poster and falls back to the project screenshot or the middle gallery image. For portrait games, supply three vertical screenshots in `gallery`. The first and last images flank the video on larger screens.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Framework preset: **Astro** (`npm run build`, output directory `dist`).
4. Before final launch, update `site` in `astro.config.mjs` and the `Sitemap:` URL in `public/robots.txt` to your production domain.
