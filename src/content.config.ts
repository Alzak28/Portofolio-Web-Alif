import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    challenge: z.string(),
    decision: z.string(),
    outcome: z.string(),
    year: z.string(),
    role: z.string(),
    note: z.string().optional(),
    stack: z.array(z.string()),
    order: z.number(),
    cover: z.string().optional(),
    gameplay: z.object({ src: z.string(), alt: z.string() }).optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).length(3).optional(),
    screenshot: z.string().optional(),
    screenshotAlt: z.string().optional(),
    screenshotPlaceholder: z.string().optional(),
    screenshotAspect: z.enum(['16/9', '16/10', '9/16', '4/3']).default('16/9'),
    links: z
      .object({
        live: z.string().optional(),
        repo: z.string().optional(),
        demo: z.string().optional(),
        googlePlay: z.string().url().optional(),
        itch: z.string().url().optional(),
      })
      .optional(),
  }),
});

export const collections = { projects };

