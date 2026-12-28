# PRD: Aliffathur Zakaria, Personal Portfolio

## 1. Goal
A personal portfolio in English that helps Aliffathur get a job or internship and builds his personal brand as a web, mobile and game developer.

**Audience**
- Recruiters: skim in under a minute. Need role, projects, CV and contact fast.
- Technical interviewers: open a project and look for decisions and trade-offs.

**Success criteria**
- Name, role and first project are easy to see on phone and desktop.
- CV and email are one click away from any page.
- Each project explains the problem, what was built and one real technical decision.
- Lighthouse 95+ for Performance, Accessibility, Best Practices and SEO.

## 2. Scope
**In v1:** home page, 3 project pages, 404 page, CV download, contact links, social preview image.

**Not in v1:** blog, CMS, contact form, light theme, language switcher, analytics, 3D.

## 3. Pages
### Home `/`
1. **Intro:** name, one-line role, 2 to 3 sentences about him, links to CV, GitHub, LinkedIn and email.
2. **Selected work:** 3 large entries (not a card grid), each with a real screenshot, summary, stack and link.
3. **About:** short first-person story, plus skills grouped by area. Only skills used in real work.
4. **Experience and education:** dated list. Hidden if empty.
5. **Contact:** one sentence, email with a copy button, social links.

### Project `/work/[slug]`
Summary, role and stack, the problem, what I built, one key decision and why, screenshots or a short video, what I would do differently, links, next project.

## 4. Content
| Project | Summary | Stack | Proof to show |
|---|---|---|---|
| Rangers of Terra | A 2D tower defense game with modular, data-driven systems built on ScriptableObjects. | Unity, C# | Gameplay video, diagram of the data setup, playable build if available |
| Dapur Bucyn | A product catalog for homemade cookies and meals, with search, category filters, product details and WhatsApp ordering. | [FILL] | Mobile screenshots, live link |
| Review Analyzer ID | A dashboard of customer complaints from Indonesian-language reviews, with a measured comparison between a baseline model and an LLM. | Python, Streamlit | Dashboard screenshot, comparison table with real numbers, demo link |

**Fill in before launch:** bio, email, GitHub, LinkedIn, CV (PDF), screenshots, project links, your role on each project (solo or team), Dapur Bucyn stack, experience and education.

**Gap to consider:** none of the three projects is a mobile app. Add one, or drop "mobile" from the headline.

## 5. Design direction: "a developer's notebook, at night"
brittanychiang.com is a reference for restraint, type hierarchy and smooth feedback only. Warmth comes from paper-and-ink colors, a serif and margin notes.

**Colors**
| Token | Value | Use |
|---|---|---|
| `--bg` | `#191613` | Page background, warm near-black |
| `--surface` | `#231F1B` | Image frames, code |
| `--text` | `#EDE6DA` | Main text |
| `--muted` | `#ADA294` | Metadata, captions |
| `--line` | `#3A342D` | Thin dividers |
| `--accent` | `#E59A6F` | Links, focus, small marks only |

**Type**
- Headings: Newsreader (serif)
- Body: Instrument Sans, 17 to 18px, line height 1.6, max 65 characters per line
- Stack and dates only: IBM Plex Mono, small

**Layout**
- Desktop: a wide reading column with a narrow right margin for notes (year, role, stack, a short honest remark).
- Mobile: one column, margin notes move under their heading.
- Left aligned. Thin rules between sections. Generous, uneven vertical spacing.
- Simple top navigation: Work, About, Contact, CV.

**Signature element:** margin notes carrying real information, such as "solo project" or "rebuilt this system once", only if true.

**Motion:** link underlines draw in on hover, project images shift slightly, 150 to 250ms. No scroll fade-ins. Respect `prefers-reduced-motion`.

**Banned:** gradient text or backgrounds, glassmorphism, glows, blobs, particles, cursor effects, emoji as icons, skill percentage bars, grids of identical rounded cards, centered hero with two pill buttons, typewriter effect, invented testimonials or stats, buzzwords ("passionate", "crafting digital experiences", "seamless"), and copying the reference's sticky-sidebar split layout or navy and teal colors.

## 6. Technical requirements
- Astro (latest stable), TypeScript, plain CSS with custom properties. No UI kit.
- Project content in Markdown content collections.
- Static output, deployed to Vercel.
- Self-hosted fonts, optimized responsive images, minimal client JavaScript.
- Semantic HTML, keyboard navigation, visible focus, WCAG AA contrast, alt text.
- Works from 360px wide upward.
- Page titles, descriptions, Open Graph image, sitemap, favicon.

## 7. Milestones
1. Design tokens and home page
2. Project pages
3. Responsive and accessibility pass
4. SEO, performance, deploy
