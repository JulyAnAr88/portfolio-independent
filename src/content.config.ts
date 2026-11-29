import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORIES } from './config/navigation';

/**
 * Colecciones de contenido. Los proyectos y publicaciones se agregan
 * como archivos Markdown en src/content/<coleccion>/.
 */

const categoryEnum = z.enum(CATEGORIES);
const statusEnum = z.enum(['publicado', 'experimental', 'en-desarrollo']);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: categoryEnum,
    status: statusEnum,
    year: z.string().optional(),
    tech: z.array(z.string()).default([]),
    links: z
      .array(z.object({ label: z.string(), url: z.string().url() }))
      .default([]),
    /** Si está definida, la página de detalle embebe el recurso (p. ej. juego de itch.io). */
    embed: z
      .object({ url: z.string().url(), gamePage: z.string().url(), title: z.string() })
      .optional(),
    /** Textos opcionales de detalle. */
    problema: z.string().optional(),
    enfoque: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, journal };
