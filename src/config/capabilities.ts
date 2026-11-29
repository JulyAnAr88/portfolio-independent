/**
 * Áreas de trabajo de ASTRYON STUDIO (brief §4.3), por idioma.
 * El `id` es estable (URLs de anclas y categoría de proyectos).
 * Textos editables; describen líneas de trabajo actuales,
 * no un catálogo cerrado de servicios garantizados.
 */

export interface LocalizedCapability {
  name: string;
  tagline: string;
  bullets: string[];
}

export interface Capability {
  id: string;
  es: LocalizedCapability;
  en: LocalizedCapability;
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'data-insights',
    es: {
      name: 'Datos y análisis',
      tagline: 'Convertir la información en comprensión.',
      bullets: [
        'Analítica y exploración de datos.',
        'Business Intelligence y dashboards.',
        'Modelado y preparación de datos.',
        'Visualización e interpretación de información.',
      ],
    },
    en: {
      name: 'Data & Insights',
      tagline: 'Turn information into understanding.',
      bullets: [
        'Data analytics and exploration.',
        'Business Intelligence and dashboards.',
        'Data modeling and preparation.',
        'Information visualization and interpretation.',
      ],
    },
  },
  {
    id: 'systems-automation',
    es: {
      name: 'Sistemas y automatización',
      tagline: 'Conectar herramientas, procesos e ideas.',
      bullets: [
        'Desarrollo de aplicaciones y herramientas.',
        'APIs e integraciones.',
        'Automatización de procesos.',
        'ETL y flujos de datos.',
        'Arquitectura e interoperabilidad.',
      ],
    },
    en: {
      name: 'Systems & Automation',
      tagline: 'Connect tools, processes and ideas.',
      bullets: [
        'Application and tool development.',
        'APIs and integrations.',
        'Process automation.',
        'ETL and data pipelines.',
        'Architecture and interoperability.',
      ],
    },
  },
  {
    id: 'artificial-intelligence',
    es: {
      name: 'Inteligencia artificial',
      tagline: 'Explorar nuevas formas de entender y crear.',
      bullets: [
        'Machine Learning.',
        'Procesamiento de lenguaje natural.',
        'Modelos generativos y asistentes.',
        'Aplicaciones prácticas de IA.',
      ],
    },
    en: {
      name: 'Artificial Intelligence',
      tagline: 'Explore new ways to understand and create.',
      bullets: [
        'Machine Learning.',
        'Natural language processing.',
        'Generative models and assistants.',
        'Practical applications of AI.',
      ],
    },
  },
  {
    id: 'research-development',
    es: {
      name: 'Investigación y desarrollo',
      tagline: 'Experimentar, aprender y construir más allá de las suposiciones.',
      bullets: [
        'Prototipos y pruebas de concepto.',
        'Investigación aplicada.',
        'Experimentación tecnológica.',
        'Evaluación de herramientas y enfoques.',
      ],
    },
    en: {
      name: 'Research & Development',
      tagline: 'Experiment, learn and build beyond assumptions.',
      bullets: [
        'Prototypes and proofs of concept.',
        'Applied research.',
        'Technology experimentation.',
        'Evaluation of tools and approaches.',
      ],
    },
  },
  {
    id: 'video-games',
    es: {
      name: 'Videojuegos y experiencias interactivas',
      tagline: 'Crear mundos lúdicos y experiencias interactivas con sentido.',
      bullets: [
        'Diseño y desarrollo de videojuegos.',
        'Prototipado de mecánicas y sistemas de juego.',
        'Experiencias interactivas y narrativas digitales.',
        'Herramientas, simulaciones y visualizaciones interactivas.',
        'Exploración de motores, tecnologías y procesos de producción.',
      ],
    },
    en: {
      name: 'Video Games & Interactive Experiences',
      tagline: 'Create playful worlds and meaningful interactive experiences.',
      bullets: [
        'Game design and development.',
        'Prototyping of game mechanics and systems.',
        'Digital interactive and narrative experiences.',
        'Interactive tools, simulations and visualizations.',
        'Exploration of engines, technologies and production processes.',
      ],
    },
  },
];

/** IDs de categoría (estables, usados en el frontmatter de proyectos). */
export const CATEGORY_IDS = [
  'data-insights',
  'systems-automation',
  'artificial-intelligence',
  'research-development',
  'video-games',
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

/** Etiqueta localizada de una categoría de proyecto. */
export function categoryLabel(id: string, lang: 'es' | 'en'): string {
  const area = CAPABILITIES.find((c) => c.id === id);
  return area ? area[lang].name : id;
}

/** Nota editorial de honestidad para la página de áreas. */
export const CAPABILITIES_NOTE = {
  es: 'Estas áreas describen líneas de trabajo y exploración actuales, no un catálogo cerrado de servicios garantizados. Cada proyecto se define conversando el problema, el alcance y las herramientas más adecuadas.',
  en: 'These areas describe current lines of work and exploration, not a closed catalog of guaranteed services. Every project is defined by discussing the problem, the scope and the most suitable tools.',
};
