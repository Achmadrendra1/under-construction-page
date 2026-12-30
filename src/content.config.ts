import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number(),
      order: z.number(),
      small: z.boolean().default(false),
      summary: z.string(),
      role: z.string(),
      client: z.string(),
      period: z.string().optional(),
      stack: z.array(z.string()).min(1),
      color: z.string().regex(/^#[0-9a-f]{6}$/i),
      desktop: image().optional(),
      mobile: image().optional(),
      url: z.url().optional(),
      results: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    }),
});

export const collections = { projects };
