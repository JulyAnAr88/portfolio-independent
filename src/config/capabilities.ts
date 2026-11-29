/**
 * Áreas de trabajo de ASTRYON STUDIO (brief §4.3).
 * Textos editables; describen líneas de trabajo actuales,
 * no un catálogo cerrado de servicios garantizados.
 */

export interface Capability {
  id: string;
  name: string;
  tagline: string;
  bullets: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'data-insights',
    name: 'Datos y análisis',
    tagline: 'Convertir la información en comprensión.',
    bullets: [
      'Analítica y exploración de datos.',
      'Business Intelligence y dashboards.',
      'Modelado y preparación de datos.',
      'Visualización e interpretación de información.',
    ],
  },
  {
    id: 'systems-automation',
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
  {
    id: 'artificial-intelligence',
    name: 'Inteligencia artificial',
    tagline: 'Explorar nuevas formas de entender y crear.',
    bullets: [
      'Machine Learning.',
      'Procesamiento de lenguaje natural.',
      'Modelos generativos y asistentes.',
      'Aplicaciones prácticas de IA.',
    ],
  },
  {
    id: 'research-development',
    name: 'Investigación y desarrollo',
    tagline: 'Experimentar, aprender y construir más allá de las suposiciones.',
    bullets: [
      'Prototipos y pruebas de concepto.',
      'Investigación aplicada.',
      'Experimentación tecnológica.',
      'Evaluación de herramientas y enfoques.',
    ],
  },
  {
    id: 'video-games',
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
];

/** Nota editorial de honestidad para la página de áreas. */
export const CAPABILITIES_NOTE =
  'Estas áreas describen líneas de trabajo y exploración actuales, no un catálogo cerrado de servicios garantizados. Cada proyecto se define conversando el problema, el alcance y las herramientas más adecuadas.';
