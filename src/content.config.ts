import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lastmod: z.coerce.date().optional(),
    slug: z.string(),
    language: z.enum(['es', 'en']).default('es'),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    series: z.string().optional(),
    seriesOrder: z.number().int().positive().optional(),
    comments: z.boolean().default(true),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

const books = defineCollection({
  loader: file('src/data/books.yaml'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    author: z.string(),
    url: z.url(),
    category: z.string(),
    language: z.enum(['es', 'en']),
    status: z.enum(['finished', 'reading', 'pending']),
    rating: z.number().int().min(1).max(5).nullable(),
  }),
});

const aiResources = defineCollection({
  loader: file('src/data/ai-resources.yaml'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    provider: z.string(),
    url: z.url(),
    section: z.enum(['training', 'resources']),
    format: z.string().optional(),
    description: z
      .union([
        z.string(),
        z.object({
          es: z.string(),
          en: z.string(),
        }),
      ])
      .optional(),
    language: z.enum(['es', 'en']),
    status: z.enum(['finished', 'in_progress', 'pending']),
    rating: z.number().int().min(1).max(5).nullable().default(null),
  }),
});

export const collections = { posts, pages, books, aiResources };
