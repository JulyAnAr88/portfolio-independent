# Julián Aragón — Portfolio web

> *Knowledge is a journey.*

Portfolio personal de **Julián Aragón**: analista de datos, profesor de
matemática y desarrollador independiente. El diseño y la arquitectura
provenen del brief de ASTRYON STUDIO, adaptados a una marca personal:
datos, tecnología e inteligencia aplicados a problemas reales.

Sitio estático, multipágina, en español, con arquitectura preparada para
agregar inglés en una segunda etapa.

---

## Stack

| Herramienta | Uso |
|---|---|
| [Astro 5](https://astro.build) | Framework generador de sitios estáticos |
| TypeScript | Tipado de componentes, config y contenido |
| CSS vanilla con tokens | Sistema de diseño sin frameworks de estilos |
| [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/) | Sitemap automático |
| [@fontsource](https://fontsource.org/) | Fuentes autoalojadas (Cormorant Garamond, Inter, IBM Plex Mono) |

Sin backend, sin base de datos, sin CMS. El contenido se edita como archivos
Markdown con frontmatter tipado.

## Requisitos

- Node.js 20.3+ (probado con Node 24)
- npm

## Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Entorno de desarrollo (http://localhost:4321)
npm run dev

# Build de producción (salida en dist/)
npm run build

# Previsualizar el build
npm run preview
```

## Estructura del proyecto

```text
src/
  config/
    site.ts          Marca, email, redes sociales, fundador (datos reales)
    navigation.ts    Navegación principal + categorías de área
    capabilities.ts  Áreas de trabajo y sus capacidades
  content/
    projects/        Proyectos del portfolio (Markdown + frontmatter)
    journal/         Publicaciones del journal (Markdown + frontmatter)
  components/
    layout/          Header, Footer, menú móvil
    brand/           AstryonSymbol, CelestialDiagram, SectionEyebrow
    home/            Hero, Philosophy, CapabilitiesOverview, etc.
    projects/        ProjectCard, ItchEmbed
    journal/         ArticleCard
  layouts/
    Base.astro       SEO, fuentes, temas, JSON-LD, skip link
  pages/             Rutas: /, /studio, /capabilities, /projects, /journal, /contact
  styles/
    tokens.css       Paleta, tipografía, espaciado, temas
    global.css       Reset, tipografía editorial, botones, prosa
public/
  favicon.svg        Marca simplificada (placeholder)
  og.png             Imagen social 1200×630
  robots.txt
og-source.svg        Fuente vectorial de la imagen OG (regenerable)
```

## Sitio bilingüe (ES/EN)

- **Español** (principal): en la raíz — `/`, `/studio/`, `/projects/`…
- **Inglés**: bajo `/en/` — `/en/`, `/en/studio/`, `/en/projects/`…
- **Toggle** en el header (desktop y móvil): lleva de cada página a su
  equivalente en el otro idioma.
- SEO: `hreflang` + `x-default`, `og:locale` y sitemap con ambas versiones.

### Dónde vive cada idioma

| Qué | Dónde |
|---|---|
| Cadenas de la interfaz | `src/i18n/ui.ts` (diccionario `es` / `en`) |
| Áreas de trabajo | `src/config/capabilities.ts` (objetos por idioma, `id` estable) |
| Proyectos | `src/content/projects/es/*.md` y `src/content/projects/en/*.md` |
| Journal | `src/content/journal/es/*.md` y `src/content/journal/en/*.md` |
| Fundador | `src/config/site.ts` (`role` y `bio` por idioma) |

### Convención clave: slugs idénticos

El nombre de archivo (slug) de cada proyecto/publicación debe **coincidir
entre idiomas** (p. ej. `carrera-al-bachi.md` en `es/` y en `en/`): es lo que
permite que el toggle enlace la página equivalente. La categoría de los
proyectos se guarda como `id` del área (`data-insights`,
`systems-automation`, `artificial-intelligence`, `research-development`,
`video-games`) y se muestra traducida automáticamente.

## Cómo editar contenido

### Agregar un proyecto

Crear `src/content/projects/es/mi-proyecto.md` (y su versión
`src/content/projects/en/mi-proyecto.md` con el **mismo nombre** si hay
traducción):

```yaml
---
title: Nombre del proyecto
summary: "Resumen breve en una oración. Usar comillas si hay dos puntos."
category: data-insights          # id del área: data-insights, systems-automation,
                                 # artificial-intelligence, research-development, video-games
status: publicado                # publicado | experimental | en-desarrollo
year: '2026'                     # opcional
tech: ['Python', 'PostgreSQL']   # opcional
links:                           # opcionales
  - label: Repositorio
    url: https://github.com/...
problema: Contexto del proyecto. # opcional
enfoque: Cómo se resolvió.       # opcional
featured: true                   # aparece en la home (máx. 2 recomendado)
order: 1                         # orden de aparición
---

Cuerpo opcional en Markdown: descripción extendida, notas, aprendizajes.
```

La página de detalle se genera automáticamente en `/projects/mi-proyecto/`.

> Nota sobre enlaces: en los componentes usar el helper `withBase()` para
> rutas internas; en el cuerpo markdown de proyectos y notas, usar rutas
> relativas (p. ej. `../../projects/` desde una nota del journal). Así el
> sitio funciona igual en raíz que en subpath de GitHub Pages.

### Agregar una publicación al journal

Crear `src/content/journal/es/mi-nota.md` (y su par en `en/` con el mismo
nombre si corresponde):

```yaml
---
title: Título
description: Resumen para listados y SEO.
category: Notas                 # texto libre (Notas | Experimentos | Investigaciones | Aprendizajes)
pubDate: 2026-11-28
tags: ['datos', 'ia']           # opcionales
---

Cuerpo en Markdown. El tiempo de lectura se calcula automáticamente.
```

### Editar datos de marca y contacto

Todo en `src/config/site.ts`: nombre, tagline, email, redes sociales,
ubicación e información del fundador. Las áreas de trabajo se editan en
`src/config/capabilities.ts`.

## Símbolo / logotipo (PLACEHOLDER)

El símbolo actual es una **versión provisional** construida en SVG según el
concepto del brief (una A sugerida con arcos y una estrella de ocho puntas en
la intersección central):

- `src/components/brand/AstryonSymbol.astro` — componente (variantes `full` y `mark`).
- `public/favicon.svg` — favicon simplificado.

Cuando exista el logotipo definitivo, reemplazar esos dos archivos. El resto
del sitio no depende de ellos.

## Puesta en línea en GitHub Pages

El proyecto viene preconfigurado para publicarse como **página de proyecto**:

```
https://julyanar88.github.io/astryon-studio/
```

> Nota: si el repo se renombra (p. ej. a `portfolio`), ajustar `BASE` en
> `astro.config.mjs`, `SITE.url` en `src/config/site.ts` y la línea del
> sitemap en `public/robots.txt`.

Incluye: `base` configurado en `astro.config.mjs`, enlaces internos
base-aware (helper `src/utils/paths.ts`), `.nojekyll` (evita que GitHub
bloquee la carpeta `_astro/`) y el workflow `.github/workflows/deploy.yml`.

### Pasos

1. Crear un repositorio en GitHub llamado `astryon-studio` (o el nombre que
   prefieras).
2. Si el nombre del repo **no** es `astryon-studio`, ajustar:
   - `astro.config.mjs` → constante `BASE = '/nombre-del-repo'`
   - `src/config/site.ts` → `SITE.url`
   - `public/robots.txt` → URL del sitemap
3. Conectar el repo local y empujar:

   ```bash
   git remote add origin git@github.com:JulyAnAr88/astryon-studio.git
   git push -u origin main
   ```

4. En GitHub: **Settings → Pages → Build and deployment → Source**:
   elegir **GitHub Actions** (no "Deploy from a branch").
5. El workflow compila y publica en cada push a `main`. La primera ejecución
   está en la pestaña *Actions* del repo.

### Otros escenarios

- **Repo de usuario** (`julyanar88.github.io`) o **dominio propio** (raíz):
  en `astro.config.mjs` usar `BASE = '/'` y `SITE_URL = 'https://tudominio.com'`;
  actualizar `SITE.url` y `robots.txt`. Nada más cambia.
- **Vercel / Netlify**: importar el repo y dejar que detecten Astro
  (`npm run build`, salida `dist/`). Configuración cero.

## Decisiones y límites de esta versión

- **Formulario de contacto**: validación client-side + honeypot anti-spam.
  Al enviar, se abre el cliente de correo con el mensaje pre-armado
  (`mailto:`), así el sitio estático no necesita backend. Si más adelante se
  quiere envío real, solo hay que apuntar el form a un endpoint.
- **Proyectos iniciales**: son proyectos reales (UP Estudio Creativo, VELVET
  Nail Studio, Carrera al Bachi, portfolio 2022) con estados declarados de
  forma honesta. No hay métricas, clientes ni testimonios inventados.
- **Journal**: arranca con una nota de apertura real; la colección ya soporta
  categorías, tags, fecha y tiempo de lectura.
- **Idioma**: español principal (raíz) + versión inglesa completa bajo `/en/`
  con toggle en el header. Único texto en inglés en la versión ES: el tagline
  de marca *Knowledge is a journey.* y la cita de Madonna del journal.
- **Despliegue**: preconfigurado para GitHub Pages como página de proyecto
  (`base` + enlaces base-aware + `.nojekyll` + workflow de Actions).
- **Accesibilidad**: HTML semántico, skip link, foco visible, contraste
  verificado, `aria` en menú/filtros/formulario, `prefers-reduced-motion`
  respetado (la rotación del diagrama del hero se desactiva).
- **Rendimiento**: JS mínimo (menú, filtros, form, reveals), juego de itch.io
  con carga diferida bajo clic, fuentes autoalojadas por peso, CSS por tokens.

## Segunda iteración (pendiente)

- Logo definitivo y variantes (el símbolo actual es un placeholder).
- Capturas adicionales del sistema de gimnasio si se quiere mostrar el portal de socios.
- Reactivar el Journal (oculto de la navegación pero con sus rutas activas).
- Endpoint de formulario o integración de email.
- Analítica respetuosa con la privacidad, si se decide.
