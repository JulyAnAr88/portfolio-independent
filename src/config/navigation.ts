/** Navegación principal. El logo siempre vuelve al inicio. */
export const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Estudio', href: '/studio/' },
  { label: 'Áreas', href: '/capabilities/' },
  { label: 'Proyectos', href: '/projects/' },
  { label: 'Journal', href: '/journal/' },
  { label: 'Contacto', href: '/contact/' },
] as const;

/** Categorías de área de trabajo (compartidas por capacidades y proyectos). */
export const CATEGORIES = [
  'Data & Insights',
  'Systems & Automation',
  'Artificial Intelligence',
  'Research & Development',
  'Video Games & Interactive Experiences',
] as const;

export type Category = (typeof CATEGORIES)[number];
