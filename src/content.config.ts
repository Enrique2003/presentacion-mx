import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // video | proyecto | tutorial | nota | recomendacion
    type: z.enum(['video', 'proyecto', 'tutorial', 'nota', 'recomendacion']),
    draft: z.boolean().default(false),
    // Solo para videos
    youtubeId: z.string().optional(),
    duration: z.string().optional(),
    course: z.string().optional(),
    episode: z.number().optional(),
    chapters: z.array(z.object({ time: z.string(), title: z.string() })).default([]),
    resources: z.array(z.object({ label: z.string(), url: z.string(), kind: z.string().optional() })).default([]),
    // Para lectura
    readingTime: z.string().optional(),
    // Tarjeta lateral opcional del proyecto
    project: z.object({
      name: z.string(),
      description: z.string(),
      status: z.string().optional(),
      stack: z.array(z.string()).default([]),
      repo: z.string().optional(),
    }).optional(),
  }),
});

export const collections = { blog };
