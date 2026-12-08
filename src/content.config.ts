import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Páginas legales en Markdown: src/content/legal/<idioma>/<archivo>.md */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
  }),
});

/** Novedades por versión de la app: src/content/novedades/<idioma>/<version>.md */
const novedades = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/novedades' }),
  schema: z.object({
    version: z.string(),
    date: z.coerce.date(),
    title: z.string().optional(),
  }),
});

export const collections = { legal, novedades };
