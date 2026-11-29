/** Utilidades compartidas de contenido. */

/** Formatea una fecha al estilo editorial en español: "28 de noviembre de 2026". */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es-AR', {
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
