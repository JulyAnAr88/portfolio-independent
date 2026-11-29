/**
 * Helper de rutas internas base-aware.
 * Con `base: '/'` no agrega nada; con `base: '/astryon-studio'` prefija
 * (necesario para GitHub Pages como página de proyecto).
 *
 * @example withBase('/projects/') // → '/astryon-studio/projects/'
 */
const rawBase = import.meta.env.BASE_URL ?? '/';

export const BASE = rawBase.replace(/\/+$/, '');

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path; // enlaces externos o anclas sueltas
  return BASE + path;
}
