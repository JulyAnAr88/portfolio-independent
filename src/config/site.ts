/**
 * Configuración de marca y datos de contacto.
 * El sitio es el portfolio personal de Julián Aragón.
 * Todos los datos viven acá para que sea fácil editarlos.
 * No inventar datos: solo se incluye información real y verificada.
 */

export const SITE = {
  name: 'Julián Aragón',
  /** Frase de marca: se mantiene en inglés en ambas versiones del sitio. */
  tagline: 'Knowledge is a journey.',
  /** Descriptor profesional (hero, JSON-LD, redes). */
  descriptor: {
    es: 'Analista de datos · Profesor de matemática · Desarrollador independiente',
    en: 'Data Analyst · Math Teacher · Independent Developer',
  },
  description: {
    es: 'Portfolio de Julián Aragón: analista de datos, profesor de matemática y desarrollador independiente. Datos, tecnología e inteligencia aplicados a problemas reales.',
    en: "Julián Aragón's portfolio: data analyst, math teacher and independent developer. Data, technology and intelligence applied to real problems.",
  },
  /** URL pública completa (dominio + subpath). Ajustar si cambia el nombre del repo o hay dominio propio. */
  url: 'https://julyanar88.github.io/portfolio-independent',
  ogImage: '/og.png',
  location: 'Santa Fe, Argentina',
  email: 'july.an.ar88@gmail.com',
  whatsapp: 'https://wa.me/5493425387363',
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

export type Social = (typeof SOCIALS)[number];
