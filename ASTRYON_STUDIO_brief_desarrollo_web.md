# ASTRYON STUDIO — Brief de desarrollo del sitio web

> **Documento para un agente de desarrollo de software**  
> Versión: 1.0  
> Estado: definición conceptual y funcional inicial  
> Idioma principal del sitio: español, con posibilidad de incorporar inglés

---

## 1. Objetivo del proyecto

Desarrollar el sitio web institucional y portfolio de **ASTRYON STUDIO**, una marca independiente que explora la intersección entre datos, tecnología e inteligencia.

El sitio debe funcionar como:

- Presentación institucional de la marca.
- Portfolio de proyectos y experimentos.
- Catálogo claro de áreas de trabajo y servicios.
- Canal de contacto para potenciales clientes, colaboradores y organizaciones.
- Espacio editorial para publicar ideas, investigaciones, aprendizajes y casos de estudio.

No debe parecer una plantilla genérica de agencia digital ni una landing page de una startup SaaS. La experiencia debe transmitir una combinación de **biblioteca arcana, observatorio astronómico y estudio tecnológico contemporáneo**.

### Concepto central

**Knowledge is a journey.**

El conocimiento no es algo que simplemente se acumula: se explora, se cuestiona, se conecta y se transforma en soluciones.

ASTRYON toma la imagen de un observatorio del conocimiento: un lugar desde el cual observar problemas, descubrir patrones, conectar disciplinas y construir nuevas posibilidades.

### Posicionamiento

> An independent studio exploring the intersection of data, technology and intelligence.

La marca debe poder abarcar analítica de datos, inteligencia artificial, desarrollo de sistemas, automatización, investigación y experimentación sin quedar asociada a una tecnología o servicio único.

---

## 2. Identidad de marca

### 2.1 Personalidad

La identidad combina dos universos:

- **Biblioteca arcana:** sabiduría, profundidad, historia, curiosidad, investigación y exploración.
- **Geometría astronómica:** precisión, orientación, método, observación, patrones y tecnología.

La estética debe ser elegante, intelectual, sobria y ligeramente misteriosa, pero nunca esotérica ni medieval literal.

Evitar:

- Dragones, espadas, castillos, runas o símbolos de fantasía obvios.
- Estética gamer, cyberpunk o neón.
- Gradientes intensos y recursos visuales típicos de plantillas SaaS.
- Exceso de ornamentos que comprometan legibilidad o usabilidad.
- Imágenes de stock de personas mirando pantallas o apretones de manos.

### 2.2 Paleta cromática

Usar estos colores como base del sistema visual:

| Nombre | Hex | Uso |
|---|---|---|
| Midnight Library | `#101C2D` | Fondo principal, encabezados y superficies oscuras |
| Astral Slate | `#263A50` | Superficies secundarias y bloques |
| Antique Brass | `#B69A70` | Acento cálido, detalles y elementos destacados |
| Silver Mist | `#9CAFC3` | Texto secundario, líneas y diagramas |
| Parchment | `#E9E5DC` | Fondos claros y superficies editoriales |
| Celestial Cyan | `#38AFC1` | Acento tecnológico puntual |

Reglas:

- El azul nocturno debe ser el color dominante de la identidad.
- El latón antiguo debe utilizarse con moderación; no convertir toda la interfaz en dorada.
- El cian es un acento funcional para interacción, datos o estados destacados.
- El marfil debe permitir una variante editorial clara para artículos, informes y documentación.
- Mantener contraste suficiente entre texto y fondo. No sacrificar accesibilidad por estética.

### 2.3 Tipografía

Sistema tipográfico recomendado:

- **Cormorant Garamond:** títulos editoriales, frases destacadas y posibles aplicaciones del logotipo.
- **Inter:** textos de interfaz, párrafos, navegación, botones y contenido general.
- **IBM Plex Mono:** etiquetas, metadatos, números, referencias, categorías y elementos técnicos.

Cargar las fuentes de forma optimizada. Si alguna no está disponible, usar alternativas de sistema visualmente compatibles.

### 2.4 Símbolo y logotipo

El símbolo debe explorar una **A construida mediante círculos y ejes astronómicos**.

Concepto:

- La letra A debe sugerirse mediante geometría, no dibujarse como una letra convencional.
- Dos trazos ascendentes o arcos geométricos pueden definir la estructura de la A.
- La intersección central debe incorporar una estrella de cuatro u ocho puntas.
- Círculos concéntricos, ejes y marcas orbitales pueden completar la construcción.
- La estrella representa orientación y conocimiento; no es el destino, sino una referencia para encontrar el camino.

Dirección visual:

- Equilibrada: símbolo limpio y reconocible, con algunos detalles astronómicos.
- Acabado principal: latón antiguo sobre azul nocturno.
- Evitar un emblema excesivamente ornamental o difícil de reproducir en tamaños pequeños.

Preparar variantes:

1. Símbolo aislado.
2. Logotipo horizontal: símbolo + ASTRYON STUDIO.
3. Logotipo tipográfico sin símbolo.
4. Versión monocromática clara.
5. Versión monocromática oscura.
6. Versión simplificada para favicon y avatar.

**Importante:** el agente no debe inventar ni considerar definitivo un archivo de logo que no haya sido suministrado. Si no existe un asset aprobado, crear una versión provisional en SVG/CSS claramente identificada como placeholder y dejar el símbolo desacoplado para poder reemplazarlo.

### 2.5 Lenguaje gráfico

Utilizar como recursos complementarios:

- Mapas estelares y cartas astronómicas abstractas.
- Diagramas geométricos, círculos, ejes y puntos de intersección.
- Líneas finas y pequeñas anotaciones técnicas.
- Retículas editoriales.
- Numeración y etiquetas monoespaciadas.
- Texturas muy sutiles inspiradas en papel, grabados o atlas científicos.

Estos recursos deben ser decorativos y no interferir con el contenido ni la navegación.

---

## 3. Público y tono de comunicación

El sitio debe resultar atractivo para:

- Organizaciones que necesitan resolver problemas mediante datos y tecnología.
- Equipos que buscan automatizar procesos o integrar sistemas.
- Profesionales y organizaciones interesados en inteligencia artificial.
- Personas y equipos que valoran la investigación, la experimentación y el desarrollo de soluciones a medida.
- Potenciales colaboradores.

Tono de voz:

- Curioso, riguroso y reflexivo.
- Profesional, pero no corporativo ni distante.
- Claro y didáctico; explicar conceptos técnicos sin sobrecargar de jerga.
- Evitar promesas exageradas, frases vacías y afirmaciones de liderazgo no verificadas.

Frases de marca que pueden aparecer:

- **Knowledge is a journey.**
- Explore. Understand. Transform.
- Every question opens a new horizon.
- Discover patterns. Connect ideas. Create solutions.

El tagline principal es **Knowledge is a journey.** No reemplazarlo sin autorización.

---

## 4. Arquitectura del sitio

Crear una web multipágina o una experiencia de navegación equivalente, con estas secciones:

### 4.1 Inicio (`/`)

Objetivo: comunicar rápidamente qué es ASTRYON, qué hace y cómo explorar sus proyectos.

Bloques sugeridos:

1. **Hero**
   - Símbolo de ASTRYON.
   - Nombre ASTRYON STUDIO.
   - Tagline: “Knowledge is a journey.”
   - Descripción breve: “An independent studio exploring the intersection of data, technology and intelligence.”
   - CTA principal: “Explorar proyectos”.
   - CTA secundario: “Conversemos”.

2. **Introducción**
   - Explicar la filosofía de la marca.
   - Presentar el conocimiento como un proceso de observación, exploración y transformación.

3. **Áreas de trabajo**
   - Data & Insights.
   - Systems & Automation.
   - Artificial Intelligence.
   - Research & Development.

4. **Proyectos destacados**
   - Mostrar entre 2 y 4 proyectos.
   - Cada proyecto debe tener título, categoría, resumen, tecnologías y enlace a su detalle.
   - Si todavía no hay proyectos cargados, mostrar placeholders editoriales discretos, no proyectos ficticios presentados como reales.

5. **Proceso de trabajo**
   - Observe.
   - Understand.
   - Explore.
   - Build.
   - Refine.

6. **Cierre / contacto**
   - Invitación a conversar sobre un problema, idea o proyecto.

### 4.2 Estudio (`/studio` o `/about`)

Presentar la filosofía y el enfoque de ASTRYON.

Contenido:

- Qué significa “Knowledge is a journey”.
- Cómo se combinan investigación, pensamiento analítico y construcción de soluciones.
- La relación entre datos, tecnología e inteligencia.
- Principios: curiosidad, rigor, exploración, claridad y utilidad.

No inventar historia empresarial, años de experiencia, cantidad de clientes, equipo o credenciales. Si esos datos no fueron proporcionados, omitirlos o dejar campos configurables.

### 4.3 Áreas de trabajo (`/capabilities`)

Presentar cinco áreas:

**Data & Insights**
- Analítica y exploración de datos.
- Business Intelligence y dashboards.
- Modelado y preparación de datos.
- Visualización e interpretación de información.

**Systems & Automation**
- Desarrollo de aplicaciones y herramientas.
- APIs e integraciones.
- Automatización de procesos.
- ETL y flujos de datos.
- Arquitectura e interoperabilidad.

**Artificial Intelligence**
- Machine Learning.
- Procesamiento de lenguaje natural.
- Modelos generativos y asistentes.
- Aplicaciones prácticas de IA.

**Research & Development**
- Prototipos y pruebas de concepto.
- Investigación aplicada.
- Experimentación tecnológica.
- Evaluación de herramientas y enfoques.

**Video Games & Interactive Experiences**
- Diseño y desarrollo de videojuegos.
- Prototipado de mecánicas y sistemas de juego.
- Experiencias interactivas y narrativas digitales.
- Desarrollo de herramientas, simulaciones y visualizaciones interactivas.
- Exploración de motores, tecnologías y procesos de producción de videojuegos.

Esta área debe contemplar tanto proyectos lúdicos como experiencias interactivas con objetivos educativos, culturales o experimentales. No asumir que todos los proyectos serán videojuegos comerciales.

No presentar todas las capacidades como servicios garantizados o productos existentes. Redactar con honestidad y permitir editar los textos.

### 4.4 Proyectos (`/projects`)

Portfolio filtrable por categoría:

- Data & Insights.
- Systems & Automation.
- Artificial Intelligence.
- Research & Development.
- Video Games & Interactive Experiences.

Cada proyecto debe admitir:

- Nombre.
- Slug.
- Descripción breve.
- Problema o contexto.
- Enfoque y solución.
- Tecnologías.
- Imágenes o capturas.
- Enlaces externos.
- Estado: publicado, experimental o en desarrollo.
- Fecha o período, si corresponde.
- Categorías.

Crear una página individual por proyecto (`/projects/[slug]`).

No inventar casos de éxito, resultados cuantitativos ni clientes. Si no hay contenido real, usar datos de demostración claramente identificados como tales.

### 4.5 Journal / Exploraciones (`/journal`)

Sección editorial opcional pero prevista en la arquitectura.

Puede incluir:

- Notas técnicas.
- Ideas y reflexiones.
- Tutoriales.
- Experimentos.
- Investigaciones.
- Aprendizajes sobre datos, IA y tecnología.

Cada publicación debe tener título, fecha, categoría, resumen, cuerpo, imagen opcional y tiempo estimado de lectura.

### 4.6 Contacto (`/contact`)

Incluir:

- Mensaje breve y cercano.
- Formulario con nombre, email, asunto y mensaje.
- Validación de campos.
- Estado de envío, éxito y error.
- Protección básica contra spam.
- Enlaces a perfiles profesionales, GitHub y otros canales cuando se configuren.

No inventar direcciones de correo ni perfiles adicionales. Utilizar variables de configuración o placeholders explícitos.

---

## 5. Dirección de diseño y experiencia

### 5.1 Estructura visual

La web debe tener una estética editorial contemporánea:

- Mucho espacio negativo.
- Composición basada en retículas.
- Jerarquía tipográfica clara.
- Títulos serif de gran presencia.
- Textos de lectura cómodos.
- Elementos técnicos en monoespaciada.
- Divisores finos y geometrías discretas.

La interfaz debe sentirse como una publicación científica/editorial contemporánea, no como un panel de administración.

### 5.2 Hero

El hero es el componente visual más importante.

Propuesta:

- Fondo Midnight Library.
- Símbolo geométrico ASTRYON de tamaño destacado.
- Nombre ASTRYON STUDIO.
- Tagline.
- Texto institucional breve.
- CTA principal y secundario.
- Un diagrama astronómico sutil como elemento de fondo.

Evitar animaciones que dificulten la lectura. El símbolo puede tener una animación lenta y discreta de aparición, trazado o rotación de elementos secundarios, siempre respetando `prefers-reduced-motion`.

### 5.3 Navegación

Navegación sugerida:

- Inicio.
- Estudio.
- Áreas.
- Proyectos.
- Journal.
- Contacto.

El logo debe volver al inicio. En escritorio, navegación simple y sobria. En móvil, menú accesible y fácil de operar.

### 5.4 Interacciones

Usar microinteracciones discretas:

- Transiciones suaves en enlaces y botones.
- Hover con cambios de color o subrayados.
- Aparición progresiva de bloques al desplazarse, sin ocultar contenido esencial.
- Transiciones entre páginas si la tecnología elegida lo permite.
- Interacciones geométricas muy sutiles.

No utilizar cursores personalizados intrusivos, scroll hijacking, parallax excesivo ni animaciones permanentes que distraigan.

### 5.5 Responsive

Diseñar desde mobile-first y verificar:

- Móvil pequeño.
- Móvil grande.
- Tablet.
- Notebook.
- Escritorio amplio.

El símbolo y el hero deben conservar legibilidad y proporciones en pantallas pequeñas. Las composiciones editoriales deben reorganizarse sin generar scroll horizontal.

---

## 6. Contenido inicial sugerido

Los textos pueden utilizarse como punto de partida y deben quedar centralizados para facilitar su edición.

### Hero

**ASTRYON STUDIO**

*Knowledge is a journey.*

> An independent studio exploring the intersection of data, technology and intelligence.

Botones:
- Explore projects.
- Start a conversation.

### Introducción

> Every meaningful discovery begins with a question. We observe, investigate and connect ideas to understand complex problems and turn knowledge into meaningful solutions.

### Filosofía

> We believe knowledge is not simply collected. It is explored, questioned, connected and transformed into something meaningful.

### Áreas

**Data & Insights**  
Turn information into understanding.

**Systems & Automation**  
Connect tools, processes and ideas.

**Artificial Intelligence**  
Explore new ways to understand and create.

**Research & Development**  
Experiment, learn and build beyond assumptions.

**Video Games & Interactive Experiences**  
Create playful worlds and meaningful interactive experiences.

### Cierre

> Every project begins somewhere: with a question, a challenge or an idea worth exploring.

Botón: **Let's explore it together.**

El sitio puede ser bilingüe en una segunda etapa. No es necesario implementar traducción completa en la primera versión, pero conviene evitar que la arquitectura impida agregar inglés y español posteriormente.

---

## 7. Requisitos técnicos

Antes de implementar:

1. Inspeccionar el repositorio y reconocer el stack existente.
2. Identificar framework, gestor de paquetes, estructura, convenciones y herramientas instaladas.
3. Reutilizar la arquitectura existente si es razonable.
4. Si el repositorio está vacío, proponer un stack moderno, liviano y mantenible antes de agregar dependencias innecesarias.
5. No reemplazar configuraciones existentes sin justificarlo.

Criterios técnicos:

- Componentes reutilizables.
- Contenido separado de la presentación.
- Estructura preparada para agregar proyectos y publicaciones.
- SEO técnico básico.
- Accesibilidad.
- Buen rendimiento.
- Seguridad básica en formularios.
- Código legible y mantenible.

### Contenido y datos

Para la primera versión puede utilizarse contenido local tipado (por ejemplo, JSON, YAML, Markdown o módulos de datos), sin necesidad de incorporar un CMS.

Separar claramente:

- Configuración de marca.
- Navegación.
- Áreas de trabajo.
- Proyectos.
- Publicaciones.
- Datos de contacto.

No incorporar base de datos, autenticación ni backend si no son necesarios para la primera versión.

### SEO

Implementar:

- Títulos y descripciones por página.
- Open Graph y tarjetas sociales.
- Favicon y variantes del símbolo.
- URLs legibles.
- Sitemap.
- Robots.txt.
- Datos estructurados apropiados cuando corresponda.
- Una imagen social coherente con la identidad.

No incluir afirmaciones no verificadas en metadatos.

### Accesibilidad

Objetivo: buenas prácticas WCAG 2.2 AA en la medida aplicable.

- HTML semántico.
- Navegación por teclado.
- Estados de foco visibles.
- Contraste suficiente.
- Etiquetas y mensajes accesibles en formularios.
- Texto alternativo para imágenes informativas.
- Decoraciones ocultas a lectores de pantalla.
- Respeto por `prefers-reduced-motion`.

### Rendimiento

- Optimizar imágenes y formatos.
- Evitar dependencias pesadas innecesarias.
- Cargar fuentes eficientemente.
- Evitar animaciones costosas.
- Priorizar carga rápida y estabilidad visual.
- Verificar Core Web Vitals cuando sea posible.

---

## 8. Estructura de componentes sugerida

El agente puede adaptar esta propuesta al framework elegido:

```text
src/
  components/
    layout/
      Header
      Footer
      Navigation
      MobileMenu
    brand/
      AstryonSymbol
      AstryonWordmark
      CelestialPattern
      SectionEyebrow
    home/
      Hero
      Philosophy
      CapabilitiesOverview
      FeaturedProjects
      Process
      ContactCTA
    projects/
      ProjectCard
      ProjectGrid
      ProjectFilters
      ProjectDetail
    journal/
      ArticleCard
      ArticleContent
    contact/
      ContactForm
  content/
    projects/
    journal/
    capabilities
  config/
    brand
    navigation
    site
  styles/
    tokens
    global
  pages-or-app/
```

Es una guía conceptual, no una exigencia de estructura. Adaptar a las convenciones del proyecto.

---

## 9. Entregables esperados

### Primera iteración — sitio funcional

- Sitio navegable y responsive.
- Inicio completo.
- Estudio.
- Áreas de trabajo.
- Portfolio con datos de ejemplo claramente identificados.
- Detalle de proyecto.
- Contacto.
- Identidad visual aplicada.
- SEO y accesibilidad básicos.
- README con instrucciones de instalación y ejecución.

### Segunda iteración — contenido y refinamiento

- Journal.
- Proyectos reales.
- Contenido definitivo.
- Ajustes de identidad.
- Animaciones y microinteracciones.
- Preparación para versión bilingüe.
- Integración de analítica respetuosa con la privacidad, si se decide.

### Criterios de aceptación

La primera iteración se considera lista cuando:

- La marca se reconoce visualmente en todas las páginas.
- La estrella/A geométrica tiene una implementación consistente y reemplazable.
- La web funciona correctamente en móvil y escritorio.
- La navegación y los enlaces funcionan.
- Los proyectos se pueden agregar desde la fuente de contenido definida.
- El formulario valida entradas y comunica claramente el resultado.
- No hay textos de demostración presentados como hechos reales.
- No hay errores visibles en consola ni fallos críticos de accesibilidad.
- El proyecto puede instalarse y ejecutarse siguiendo el README.

---

## 10. Instrucciones de trabajo para el agente

Trabajar de manera incremental.

### Fase 1 — reconocimiento y propuesta

- Inspeccionar el repositorio.
- Informar qué stack y estructura existen.
- Proponer una arquitectura adecuada.
- Identificar assets disponibles y assets faltantes.
- No comenzar una reescritura general sin necesidad.

### Fase 2 — sistema visual

- Definir tokens de color, tipografía, espaciado y radios.
- Construir el símbolo geométrico como componente independiente.
- Crear variantes del logo.
- Implementar header, footer y navegación.
- Verificar contraste y responsive.

### Fase 3 — páginas y contenido

- Implementar las páginas previstas.
- Centralizar el contenido.
- Crear componentes reutilizables.
- Utilizar datos de muestra explícitamente identificados.
- Mantener consistencia entre todas las secciones.

### Fase 4 — validación

- Ejecutar build y tests disponibles.
- Revisar navegación y formularios.
- Probar distintos tamaños de pantalla.
- Revisar accesibilidad, metadatos y rendimiento.
- Documentar decisiones y limitaciones.

### Forma de proceder

- No inventar datos institucionales, clientes, testimonios, resultados ni credenciales.
- No incorporar servicios externos pagos sin autorización.
- No agregar dependencias innecesarias.
- No sacrificar legibilidad por efectos visuales.
- Mantener los textos y contenidos fáciles de modificar.
- Explicar brevemente las decisiones técnicas relevantes.
- Si falta un asset definitivo, usar un placeholder limpio y documentarlo.
- Priorizar una primera versión coherente y terminada antes que una implementación sobredimensionada.

---

## 11. Resumen ejecutivo para orientar las decisiones

**ASTRYON STUDIO** es un estudio independiente de datos, tecnología e inteligencia.

Su identidad combina la profundidad de una biblioteca arcana con la precisión de la geometría astronómica. Su símbolo es una A sugerida mediante círculos y ejes, con una estrella en su centro. Su universo cromático utiliza azul nocturno, latón antiguo, plata, marfil y un acento cian.

El sitio debe sentirse como un observatorio contemporáneo del conocimiento: editorial, elegante, riguroso, curioso y tecnológico.

**Tagline:** Knowledge is a journey.

**Principio rector del desarrollo:** cada decisión visual y funcional debe ayudar a explorar, comprender o comunicar conocimiento.
