import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORY_IDS } from './config/capabilities';

/**
 * Colecciones de contenido, con subdirectorios por idioma:
 *   src/content/projects/es/*.md  → español (raíz del sitio)
 *   src/content/projects/en/*.md  → inglés (/en/)
 * Convención: el nombre de archivo (slug) debe coincidir entre idiomas
 * para que el toggle de idioma pueda enlazar la página equivalente.
 */

const categoryEnum = z.enum(CATEGORY_IDS);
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
    /** Galería de capturas (rutas bajo /public, p. ej. '/projects/gimnasio/inicio.webp'). */
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
        })
      )
      .default([]),
    /**
     * 'default' → grilla 2 columnas por flujo automático.
     * 'full-left' → la primera imagen (página completa) queda en la columna
     * izquierda y el resto se apila a la derecha.
     */
    galleryLayout: z.enum(['default', 'full-left']).default('default'),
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
