/**
 * Navegación principal. El logo siempre vuelve al inicio.
 * El Journal existe como sección pero está oculta por ahora:
 * sus rutas siguen vivas (/journal/) pero sin enlaces en la navegación.
 */
export const NAV_LINKS = [
  { key: 'inicio', href: '/' },
  { key: 'estudio', href: '/studio/' },
  { key: 'areas', href: '/capabilities/' },
  { key: 'proyectos', href: '/projects/' },
  { key: 'contacto', href: '/contact/' },
] as const;

export type NavKey = (typeof NAV_LINKS)[number]['key'];
