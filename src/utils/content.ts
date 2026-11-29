/** Utilidades compartidas de contenido. */
import type { CollectionEntry } from 'astro:content';
import type { Lang } from './paths';

/** Idioma de una entrada (primer segmento del id: 'es/slug' | 'en/slug'). */
export function entryLocale(entry: CollectionEntry<'projects' | 'journal'>): Lang {
  return entry.id.split('/')[0] as Lang;
}

/** Slug de una entrada (segundo segmento del id). */
export function entrySlug(entry: CollectionEntry<'projects' | 'journal'>): string {
  return entry.id.split('/')[1];
}

/** Formatea una fecha al estilo editorial: "28 de noviembre de 2026" / "November 28, 2026". */
export function formatDate(date: Date, lang: Lang = 'es'): string {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/** Tiempo de lectura estimado (200 palabras por minuto), mínimo 1. */
export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
