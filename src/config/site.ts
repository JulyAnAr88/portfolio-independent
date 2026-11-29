/**
 * Configuración de marca y datos de contacto de ASTRYON STUDIO.
 * Todos los datos institucionales viven acá para que sea fácil editarlos.
 * No inventar datos: solo se incluyen información real y verificada.
 */

export const SITE = {
  name: 'ASTRYON STUDIO',
  /** Frase de marca: se mantiene en inglés en ambas versiones del sitio. */
  tagline: 'Knowledge is a journey.',
  shortDescription:
    'Estudio independiente que explora la intersección entre datos, tecnología e inteligencia.',
  description:
    'ASTRYON STUDIO es un estudio independiente de datos, tecnología e inteligencia: analítica, automatización, IA, investigación y experiencias interactivas.',
  /** URL pública completa (dominio + subpath). Ajustar si cambia el nombre del repo o hay dominio propio. */
  url: 'https://julyanar88.github.io/astryon-studio',
  ogImage: '/og.png',
  location: 'Santa Fe, Argentina',
  email: 'july.an.ar88@gmail.com',
} as const;

/** Canales de contacto reales (tomados del portfolio y perfil de GitHub). */
export const SOCIALS = [
  { label: 'GitHub', url: 'https://github.com/JulyAnAr88', handle: '@JulyAnAr88' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/juli%C3%A1n-arag%C3%B3n-73a061220/',
    handle: 'Julián Aragón',
  },
  { label: 'Instagram', url: 'https://www.instagram.com/july.aragorn/', handle: '@july.aragorn' },
  { label: 'X', url: 'https://twitter.com/julyaragorn', handle: '@julyaragorn' },
  { label: 'WhatsApp', url: 'https://wa.me/5493425387363', handle: '+54 9 342 538-7363' },
] as const;

/** Fundador del estudio — datos reales del perfil de GitHub. */
export const FOUNDER = {
  name: 'Julián Aragón',
  role: {
    es: 'Analista de datos · Profesor de matemática · Maestría en Ciencia de Datos',
    en: 'Data Analyst · Math Teacher · Master’s student in Data Science',
  },
  bio: {
    es: 'Analista de datos y profesor de matemática, en maestría de Ciencia de Datos (UADER + UNLu). Construye flujos de ETL, capas semánticas y tableros, y explora la intersección entre la ingeniería de datos, la analítica, el software y la IA.',
    en: 'Data analyst and math teacher, currently doing a Master’s degree in Data Science (UADER + UNLu). Builds ETL pipelines, semantic layers and dashboards, and explores the intersection of data engineering, analytics, software and AI.',
  },
  links: {
    github: 'https://github.com/JulyAnAr88',
    linkedin: 'https://www.linkedin.com/in/juli%C3%A1n-arag%C3%B3n-73a061220/',
    portfolio: 'https://julyanar88.github.io/Portfolio/',
  },
} as const;

/** Frases de marca (brief §3, traducidas al español). La cita del journal queda en inglés. */
export const BRAND_PHRASES = [
  'El conocimiento es un viaje.',
  'Explorar. Comprender. Transformar.',
  'Cada pregunta abre un nuevo horizonte.',
  'Descubrir patrones. Conectar ideas. Crear soluciones.',
] as const;

export type Social = (typeof SOCIALS)[number];
