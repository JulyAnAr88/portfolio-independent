/**
 * Diccionario de la interfaz: todas las cadenas visibles del sitio, por idioma.
 * Agregar idiomas acá (y en astro.config + contenido) si algún día hace falta.
 */

import { SITE } from '../config/site';

export const LANGS = ['es', 'en'] as const;
export type Lang = 'es' | 'en';
export const DEFAULT_LANG: Lang = 'es';

export const LOCALE_TAGS: Record<Lang, string> = {
  es: 'es_AR',
  en: 'en_US',
};

const es = {
  nav: {
    inicio: 'Inicio',
    estudio: 'Estudio',
    areas: 'Áreas',
    proyectos: 'Proyectos',
    journal: 'Journal',
    contacto: 'Contacto',
  },
  a11y: {
    skip: 'Saltar al contenido principal',
    mainNav: 'Navegación principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    switchTo: 'Cambiar a inglés',
    filterGroup: 'Filtrar proyectos por categoría',
    flowAlt:
      'Diagrama: desde la matemática, pasando por datos y software, hasta los problemas reales.',
  },
  hero: {
    eyebrow: 'ESTUDIO INDEPENDIENTE · DATOS — TECNOLOGÍA — INTELIGENCIA',
    description:
      'Un estudio independiente que explora la intersección entre datos, tecnología e inteligencia.',
    primaryCta: 'Explorar proyectos',
    secondaryCta: 'Conversemos',
    strip: 'Explorar. Comprender. Transformar. — Cada pregunta abre un nuevo horizonte.',
  },
  sectionLabels: {
    filosofia: 'Filosofía',
    areas: 'Áreas de trabajo',
    proyectos: 'Proyectos',
    proceso: 'Proceso de trabajo',
    contacto: 'Contacto',
    estudio: 'El estudio',
  },
  philosophy: {
    statement:
      'Todo descubrimiento significativo comienza con una pregunta. Observamos, investigamos y conectamos ideas para comprender problemas complejos y transformar el conocimiento en soluciones útiles.',
    support:
      'Creemos que el conocimiento no simplemente se acumula: se explora, se cuestiona, se conecta y se transforma en algo significativo. ASTRYON opera como un observatorio del conocimiento: un lugar desde el cual mirar problemas, descubrir patrones y construir nuevas posibilidades.',
    link: 'Conocer el estudio',
    marginalia: 'EXPLORAR — COMPRENDER — TRANSFORMAR',
  },
  areasHome: {
    title: 'Cinco disciplinas, una misma mirada',
    link: 'Ver áreas en detalle',
  },
  featured: {
    title: 'Trabajos y experimentos seleccionados',
    link: 'Ver todos los proyectos',
    detail: 'Detalle',
  },
  process: {
    title: 'Un método es un mapa, no una jaula',
    steps: [
      { name: 'Observar', gloss: 'Mirar el problema y sus datos con atención.' },
      { name: 'Comprender', gloss: 'Entender el contexto antes de proponer.' },
      { name: 'Explorar', gloss: 'Probar caminos, comparar enfoques y aprender.' },
      { name: 'Construir', gloss: 'Armar la solución, por simple o compleja que sea.' },
      { name: 'Refinar', gloss: 'Medir, pulir y mejorar de forma iterativa.' },
    ],
  },
  cta: {
    quote:
      'Todo proyecto empieza en algún punto: una pregunta, un desafío o una idea que vale la pena explorar.',
    support: 'Contanos qué estás pensando y lo exploramos juntos.',
    primary: 'Explorémoslo juntos',
    secondary: 'Ver proyectos',
  },
  footer: {
    explore: 'Explorar',
    channels: 'Canales',
    staticNote: 'sitio estático construido con Astro',
  },
  seo: {
    home: {
      title: null as string | null,
      description: SITE.description,
    },
    studio: {
      title: 'Estudio',
      description:
        'La filosofía de ASTRYON STUDIO: qué significa Knowledge is a journey, cómo se combinan investigación, análisis y construcción, y los principios que guían el estudio.',
    },
    capabilities: {
      title: 'Áreas de trabajo',
      description:
        'Áreas de trabajo de ASTRYON STUDIO: datos y análisis, sistemas y automatización, inteligencia artificial, investigación y desarrollo, y videojuegos y experiencias interactivas.',
    },
    projects: {
      title: 'Proyectos',
      description:
        'Portfolio de proyectos de ASTRYON STUDIO: desarrollo web, herramientas a medida, datos e experiencias interactivas. Proyectos reales, académicos y experimentales, claramente identificados.',
    },
    journal: {
      title: 'Journal',
      description:
        'Journal de ASTRYON STUDIO: notas técnicas, ideas, experimentos, investigaciones y aprendizajes sobre datos, IA y tecnología.',
    },
    contact: {
      title: 'Contacto',
      description:
        'Contacto de ASTRYON STUDIO: conversemos sobre tu problema, idea o proyecto. Email, GitHub, LinkedIn y más.',
    },
    notFound: { title: 'Página no encontrada', description: 'Error 404: la página buscada no existe.' },
  },
  studio: {
    h1: 'Un observatorio del conocimiento.',
    lead: 'ASTRYON STUDIO es un estudio independiente que explora la intersección entre datos, tecnología e inteligencia.',
    journeyEyebrow: 'Filosofía',
    journeyH2: 'El conocimiento como recorrido',
    journeyP1:
      '«Knowledge is a journey» es más que un eslogan: es una manera de trabajar. El conocimiento no es algo que simplemente se acumula; se explora, se cuestiona, se conecta y se transforma en soluciones.',
    journeyP2:
      'Cada proyecto se trata como un recorrido: partir de una pregunta real, observar el problema y sus datos, explorar los caminos posibles y construir una respuesta que aporte claridad y utilidad. La estrella del símbolo de ASTRYON representa exactamente eso: una referencia para orientarse, no un destino final.',
    approachEyebrow: 'Enfoque',
    approachH2: 'Datos, tecnología e inteligencia',
    approachP:
      'Los tres campos se refuerzan entre sí. La matemática y el análisis dan base sólida; el software convierte ideas en herramientas; la inteligencia —humana y artificial— multiplica lo que se puede entender y automatizar. El punto de llegada siempre es el mismo: problemas reales, soluciones útiles.',
    flow: [
      { level: 'MATEMÁTICA', children: null },
      { level: 'DATOS', children: ['ANALÍTICA', 'ETL', 'VISUALIZACIÓN'] },
      { level: 'SOFTWARE', children: ['IA', 'NLP', 'AUTOMATIZACIÓN'] },
      { level: 'PROBLEMAS REALES', children: null },
    ],
    principlesEyebrow: 'Principios',
    principles: [
      { title: 'Curiosidad', text: 'Cada pregunta abre un horizonte. La curiosidad es el motor que inicia cada recorrido.' },
      { title: 'Rigor', text: 'Verificar antes de afirmar. Los datos y las afirmaciones se sostienen con evidencia.' },
      { title: 'Exploración', text: 'Probar, comparar y equivocarse rápido para encontrar el enfoque correcto.' },
      { title: 'Claridad', text: 'Explicar sin jerga innecesaria. La complejidad se resuelve, no se exhibe.' },
      { title: 'Utilidad', text: 'El resultado final tiene que resolver algo concreto para alguien concreto.' },
    ],
    founderEyebrow: 'Quién está detrás',
    founderLinks: { github: 'GitHub', linkedin: 'LinkedIn', portfolio: 'Portfolio personal' },
  },
  capabilities: {
    h1: 'Cinco formas de mirar un mismo problema.',
    lead: 'Cada área es una lente distinta sobre el conocimiento: observarlo, entenderlo y transformarlo en algo útil.',
  },
  projects: {
    h1: 'Proyectos y experimentos.',
    lead: 'Trabajos reales, proyectos académicos y experimentos. El estado de cada uno se indica de forma explícita: publicado, experimental o en desarrollo.',
    filterAll: 'Todas',
    empty: 'Todavía no hay proyectos publicados en esta área.',
    breadcrumb: '← Proyectos',
    labels: { status: 'Estado', period: 'Período', tech: 'Tecnologías' },
    noCaptures: 'SIN CAPTURAS DISPONIBLES TODAVÍA',
    problemHeading: 'Problema o contexto',
    approachHeading: 'Enfoque y solución',
    itchFrameTitle: 'Juego embebido desde itch.io',
    itchRun: '▶ EJECUTAR DEMO',
    itchHint: 'El juego se carga desde itch.io al iniciarlo',
    itchCaptionSuffix: '— jugar en itch.io',
  },
  status: {
    publicado: 'Publicado',
    experimental: 'Experimental',
    'en-desarrollo': 'En desarrollo',
  },
  journal: {
    h1: 'Cuaderno de exploraciones.',
    lead: 'Notas técnicas, ideas, experimentos y aprendizajes: el registro público de lo que se observa, se prueba y se aprende en el camino.',
    empty: 'No hay publicaciones todavía. Volverán pronto con notas y experimentos.',
    readingTime: 'min de lectura',
    back: '← Journal',
  },
  contact: {
    h1: 'Conversemos.',
    lead: 'Todo proyecto empieza con una conversación: un problema, una idea o una pregunta. Escribí y lo exploramos juntos.',
    channelsHeading: 'CANALES DIRECTOS',
    locationNote: 'Respuesta habitual en 24–48 hs',
    form: {
      nombre: 'Nombre',
      email: 'Email',
      asunto: 'Asunto',
      mensaje: 'Mensaje',
      asuntoPlaceholder: 'Elegí un asunto…',
      submit: 'Enviar mensaje',
      honeypotLabel: 'No completar este campo',
      statusOpening:
        'Abriendo tu cliente de correo… Si no se abre, escribí directamente al email de la izquierda.',
      statusInvalid: 'Revisá los campos marcados.',
      privacy:
        'PRIVACIDAD: el formulario abre tu cliente de correo con el mensaje ya escrito. No se envían datos a ningún servidor.',
      errors: {
        nombre: 'Escribí tu nombre (mínimo 2 caracteres).',
        email: 'Escribí un email válido.',
        asunto: 'Elegí un asunto para la consulta.',
        mensaje: 'Escribí tu mensaje (mínimo 10 caracteres).',
      },
      subjects: [
        'Consulta — proyecto de datos / BI',
        'Consulta — automatización / desarrollo',
        'Consulta — inteligencia artificial',
        'Colaboración',
        'Otro',
      ],
    },
  },
  notFound: {
    code: 'ERROR 404 — SEÑAL FUERA DE ÓRBITA',
    title: 'Deriva en el vacío.',
    description: 'La página que buscás no existe o cambió de posición.',
    back: 'Volver al inicio',
  },
};

export type UI = typeof es;

const en: UI = {
  nav: {
    inicio: 'Home',
    estudio: 'Studio',
    areas: 'Areas',
    proyectos: 'Projects',
    journal: 'Journal',
    contacto: 'Contact',
  },
  a11y: {
    skip: 'Skip to main content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchTo: 'Switch to Spanish',
    filterGroup: 'Filter projects by category',
    flowAlt: 'Diagram: from mathematics, through data and software, to real problems.',
  },
  hero: {
    eyebrow: 'INDEPENDENT STUDIO · DATA — TECHNOLOGY — INTELLIGENCE',
    description:
      'An independent studio exploring the intersection of data, technology and intelligence.',
    primaryCta: 'Explore projects',
    secondaryCta: 'Start a conversation',
    strip: 'Explore. Understand. Transform. — Every question opens a new horizon.',
  },
  sectionLabels: {
    filosofia: 'Philosophy',
    areas: 'Areas of work',
    proyectos: 'Projects',
    proceso: 'Work process',
    contacto: 'Contact',
    estudio: 'The studio',
  },
  philosophy: {
    statement:
      'Every meaningful discovery begins with a question. We observe, investigate and connect ideas to understand complex problems and turn knowledge into meaningful solutions.',
    support:
      'We believe knowledge is not simply collected: it is explored, questioned, connected and transformed into something meaningful. ASTRYON works as an observatory of knowledge: a place from which to look at problems, discover patterns and build new possibilities.',
    link: 'Meet the studio',
    marginalia: 'EXPLORE — UNDERSTAND — TRANSFORM',
  },
  areasHome: {
    title: 'Five disciplines, one way of looking',
    link: 'See areas in detail',
  },
  featured: {
    title: 'Selected work and experiments',
    link: 'View all projects',
    detail: 'Details',
  },
  process: {
    title: 'A method is a map, not a cage',
    steps: [
      { name: 'Observe', gloss: 'Look closely at the problem and its data.' },
      { name: 'Understand', gloss: 'Understand the context before proposing.' },
      { name: 'Explore', gloss: 'Try paths, compare approaches and learn.' },
      { name: 'Build', gloss: 'Build the solution, simple or complex as it may be.' },
      { name: 'Refine', gloss: 'Measure, polish and improve iteratively.' },
    ],
  },
  cta: {
    quote:
      'Every project begins somewhere: with a question, a challenge or an idea worth exploring.',
    support: 'Tell us what you are thinking and let’s explore it together.',
    primary: 'Let’s explore it together',
    secondary: 'View projects',
  },
  footer: {
    explore: 'Explore',
    channels: 'Channels',
    staticNote: 'static site built with Astro',
  },
  seo: {
    home: {
      title: null,
      description:
        'ASTRYON STUDIO is an independent studio exploring the intersection of data, technology and intelligence: analytics, automation, AI, research and interactive experiences.',
    },
    studio: {
      title: 'Studio',
      description:
        'The philosophy of ASTRYON STUDIO: what “Knowledge is a journey” means, how research, analysis and building combine, and the principles that guide the studio.',
    },
    capabilities: {
      title: 'Areas of work',
      description:
        'ASTRYON STUDIO’s areas of work: data & insights, systems & automation, artificial intelligence, research & development, and video games & interactive experiences.',
    },
    projects: {
      title: 'Projects',
      description:
        'ASTRYON STUDIO’s project portfolio: web development, bespoke tools, data and interactive experiences. Real, academic and experimental projects, clearly identified.',
    },
    journal: {
      title: 'Journal',
      description:
        'The ASTRYON STUDIO journal: technical notes, ideas, experiments, research and lessons learned about data, AI and technology.',
    },
    contact: {
      title: 'Contact',
      description:
        'Contact ASTRYON STUDIO: let’s talk about your problem, idea or project. Email, GitHub, LinkedIn and more.',
    },
    notFound: { title: 'Page not found', description: '404 error: the page you are looking for does not exist.' },
  },
  studio: {
    h1: 'An observatory of knowledge.',
    lead: 'ASTRYON STUDIO is an independent studio exploring the intersection of data, technology and intelligence.',
    journeyEyebrow: 'Philosophy',
    journeyH2: 'Knowledge as a journey',
    journeyP1:
      '“Knowledge is a journey” is more than a slogan: it is a way of working. Knowledge is not simply collected; it is explored, questioned, connected and transformed into solutions.',
    journeyP2:
      'Every project is treated as a journey: start from a real question, observe the problem and its data, explore the possible paths and build an answer that brings clarity and usefulness. The star in the ASTRYON symbol stands for exactly that: a reference to orient yourself by, not a final destination.',
    approachEyebrow: 'Approach',
    approachH2: 'Data, technology and intelligence',
    approachP:
      'The three fields reinforce each other. Mathematics and analysis provide a solid foundation; software turns ideas into tools; intelligence —human and artificial— multiplies what can be understood and automated. The destination is always the same: real problems, useful solutions.',
    flow: [
      { level: 'MATHEMATICS', children: null },
      { level: 'DATA', children: ['ANALYTICS', 'ETL', 'VISUALIZATION'] },
      { level: 'SOFTWARE', children: ['AI', 'NLP', 'AUTOMATION'] },
      { level: 'REAL PROBLEMS', children: null },
    ],
    principlesEyebrow: 'Principles',
    principles: [
      { title: 'Curiosity', text: 'Every question opens a horizon. Curiosity is the engine that starts every journey.' },
      { title: 'Rigor', text: 'Verify before claiming. Data and statements are backed by evidence.' },
      { title: 'Exploration', text: 'Test, compare and fail fast to find the right approach.' },
      { title: 'Clarity', text: 'Explain without unnecessary jargon. Complexity is solved, not displayed.' },
      { title: 'Usefulness', text: 'The end result has to solve something concrete for someone concrete.' },
    ],
    founderEyebrow: 'Who is behind it',
    founderLinks: { github: 'GitHub', linkedin: 'LinkedIn', portfolio: 'Personal portfolio' },
  },
  capabilities: {
    h1: 'Five ways of looking at the same problem.',
    lead: 'Each area is a different lens on knowledge: observing it, understanding it and turning it into something useful.',
  },
  projects: {
    h1: 'Projects and experiments.',
    lead: 'Real work, academic projects and experiments. The status of each one is stated explicitly: published, experimental or in development.',
    filterAll: 'All',
    empty: 'There are no published projects in this area yet.',
    breadcrumb: '← Projects',
    labels: { status: 'Status', period: 'Period', tech: 'Technologies' },
    noCaptures: 'NO SCREENSHOTS AVAILABLE YET',
    problemHeading: 'Problem or context',
    approachHeading: 'Approach and solution',
    itchFrameTitle: 'Game embedded from itch.io',
    itchRun: '▶ RUN DEMO',
    itchHint: 'The game loads from itch.io when you start it',
    itchCaptionSuffix: '— play on itch.io',
  },
  status: {
    publicado: 'Published',
    experimental: 'Experimental',
    'en-desarrollo': 'In development',
  },
  journal: {
    h1: 'A logbook of explorations.',
    lead: 'Technical notes, ideas, experiments and lessons learned: the public record of what is observed, tested and learned along the way.',
    empty: 'No posts yet. Notes and experiments will be back soon.',
    readingTime: 'min read',
    back: '← Journal',
  },
  contact: {
    h1: 'Let’s talk.',
    lead: 'Every project starts with a conversation: a problem, an idea or a question. Write to us and we’ll explore it together.',
    channelsHeading: 'DIRECT CHANNELS',
    locationNote: 'Usual response within 24–48 hours',
    form: {
      nombre: 'Name',
      email: 'Email',
      asunto: 'Subject',
      mensaje: 'Message',
      asuntoPlaceholder: 'Choose a subject…',
      submit: 'Send message',
      honeypotLabel: 'Do not fill in this field',
      statusOpening:
        'Opening your email client… If it doesn’t open, write directly to the email on the left.',
      statusInvalid: 'Please review the marked fields.',
      privacy:
        'PRIVACY: the form opens your email client with the message pre-written. No data is sent to any server.',
      errors: {
        nombre: 'Enter your name (at least 2 characters).',
        email: 'Enter a valid email.',
        asunto: 'Choose a subject for the inquiry.',
        mensaje: 'Write your message (at least 10 characters).',
      },
      subjects: [
        'Inquiry — data / BI project',
        'Inquiry — automation / development',
        'Inquiry — artificial intelligence',
        'Collaboration',
        'Other',
      ],
    },
  },
  notFound: {
    code: 'ERROR 404 — SIGNAL OUT OF ORBIT',
    title: 'Lost in the void.',
    description: 'The page you are looking for does not exist or has moved.',
    back: 'Back to home',
  },
};

export const ui: Record<Lang, UI> = { es, en };

/** Acceso a las cadenas de la interfaz para un idioma dado. */
export function getUI(lang: Lang): UI {
  return ui[lang] ?? ui[DEFAULT_LANG];
}
