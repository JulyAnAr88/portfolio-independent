// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * ─── Configuración de despliegue ────────────────────────────────────────────
 *
 * Escenario por defecto: GitHub Pages como página de PROYECTO
 *   https://julyanar88.github.io/portfolio-independent/
 *
 * Si cambia el escenario, ajustar SOLO estas dos constantes:
 *
 * 1. Repo de proyecto con otro nombre:
 *      SITE_URL  = 'https://julyanar88.github.io'
 *      BASE      = '/nombre-del-repo'
 *
 * 2. Repo de usuario (julyanar88.github.io) o dominio propio, en la raíz:
 *      SITE_URL  = 'https://tudominio.com'
 *      BASE      = '/'
 *
 * Los enlaces internos de componentes usan el helper withBase()
 * (src/utils/paths.ts). En el contenido markdown, usar rutas relativas
 * (p. ej. '../../projects/' desde una nota del journal).
 */

export const SITE_URL = 'https://julyanar88.github.io';
export const BASE = '/portfolio-independent';

export default defineConfig({
  site: SITE_URL,
  base: BASE,
  integrations: [
    // El Journal está oculto por ahora: fuera del sitemap (las rutas siguen existiendo)
    sitemap({
      filter: (page) => !page.includes('/journal'),
    }),
  ],
  // i18n nativo: español (por defecto) en la raíz, inglés bajo /en/.
  // La estructura de carpetas en src/pages/ ya respeta este esquema.
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
  },
  build: {
    format: 'directory',
  },
});
