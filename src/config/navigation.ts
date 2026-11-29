/** Navegación principal. El logo siempre vuelve al inicio. Claves de etiqueta en i18n/ui. */
export const NAV_LINKS = [
  { key: 'inicio', href: '/' },
  { key: 'estudio', href: '/studio/' },
  { key: 'areas', href: '/capabilities/' },
  { key: 'proyectos', href: '/projects/' },
  { key: 'journal', href: '/journal/' },
  { key: 'contacto', href: '/contact/' },
] as const;

export type NavKey = (typeof NAV_LINKS)[number]['key'];
