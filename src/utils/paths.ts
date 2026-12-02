/**
 * Utilidades de rutas: base (GitHub Pages) + idioma (ES raíz / EN bajo /en/).
 */

export type Lang = 'es' | 'en';

/** Base del deploy (p. ej. '/portfolio-independent' en GitHub Pages, '' en raíz). */
export const BASE = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');

/** Prefija rutas internas con el base del deploy. */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  return BASE + path;
}

/**
 * Ruta interna para un idioma dado, base incluida.
 * @example withLocale('en', '/projects/') // → '/portfolio-independent/en/projects/'
 */
export function withLocale(lang: Lang, path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  const localized = lang === 'en' ? `/en${p}` : p;
  return withBase(localized);
}

/**
 * Convierte la ruta actual al idioma destino (para el toggle del header).
 * Requiere que los slugs coincidan entre idiomas (convención del proyecto).
 */
export function toggleLocalePath(pathname: string, target: Lang): string {
  let route = pathname;
  if (BASE && (route === BASE || route.startsWith(`${BASE}/`))) {
    route = route.slice(BASE.length) || '/';
  }
  if (route === '/en' || route.startsWith('/en/')) {
    route = route.slice(3) || '/';
  }
  return withBase(target === 'en' ? `/en${route}` : route);
}
