# Portfolio Timeline

Portfolio interactivo basado en un timeline narrativo con scroll, donde un avatar avanza por distintas etapas y la interfaz cambia según el evento activo.

La idea del proyecto es convertir el portfolio en una experiencia secuencial: el usuario avanza haciendo scroll y cada tramo del recorrido activa un estado distinto de la UI, del contenido y del avatar.

## Concepto

Este proyecto no es solo una web de presentación. Es un sistema narrativo interactivo donde:

- el scroll determina el progreso
- el progreso activa segmentos del timeline
- cada segmento cambia el estado de la interfaz
- el avatar reacciona a los eventos del recorrido

## Objetivos

- Construir un portfolio visualmente memorable.
- Representar experiencia, proyectos y habilidades como una historia.
- Mantener una arquitectura clara y escalable.
- Diseñar el proyecto con enfoque Spec-Driven Development.
- Separar contenido, lógica de scroll, estados visuales y animación del avatar.

## Stack

La base tecnológica puede evolucionar, pero el enfoque actual es:

- **Frontend**: Astro, Vue o Angular según el módulo
- **Animación y scroll**: GSAP + ScrollTrigger
- **Avatar**: Rive, PixiJS o SVG/CSS según el nivel de complejidad
- **Contenido**: JSON/Markdown local en primera fase
- **Backend**: opcional, solo si el proyecto necesita CMS o administración

## Arquitectura

El proyecto sigue una estructura por responsabilidades:

- **contenido**: datos del timeline, textos, proyectos, hitos
- **estado**: lógica de segmentos, transiciones y condiciones
- **vista**: componentes visuales del portfolio
- **animación**: scroll, secuencias, entrada y salida de escenas
- **avatar**: comportamiento visual y estados del personaje

### Flujo principal

```txt
Scroll -> Timeline Segment -> UI State -> Avatar State
Enfoque SDD

Este proyecto se desarrolla a partir de especificaciones antes de implementar código.

Las specs definen:

qué representa cada tramo del timeline

qué ocurre al entrar o salir de cada evento

qué cambios visuales deben aplicarse

qué estado debe mostrar el avatar

qué criterios validan que la feature está completa

La idea es que la especificación sea la fuente de verdad del comportamiento.

Estructura del repositorio
.
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   └── features/
├── public/
│   ├── images/
│   └── avatar/
├── specs/
│   ├── timeline/
│   ├── avatar/
│   └── ui/
├── tests/
└── README.md
Convenciones

Mantener los datos del timeline separados de la vista.

No mezclar animación con lógica de negocio.

Cada evento del timeline debe tener un identificador estable.

Cada cambio de avatar debe poder trazarse a una spec.

Las animaciones deben respetar prefers-reduced-motion.

La UI debe mantenerse usable en móvil y escritorio.

Criterios de calidad

El proyecto debe cumplir, como mínimo:

navegación fluida por scroll

estados visuales consistentes

avatar sincronizado con el timeline

buena accesibilidad básica

rendimiento aceptable en dispositivos medios

comportamiento predecible y testeable

Roadmap
Fase 1

Definir la estructura base del proyecto y modelar el timeline en datos.

Fase 2

Implementar la navegación por scroll y los primeros estados visuales.

Fase 3

Integrar el avatar y vincularlo a los eventos del timeline.

Fase 4

Pulir animaciones, responsive, accesibilidad y rendimiento.

Fase 5

Añadir panel de edición, CMS o capa de administración si el proyecto lo necesita.

Licencia

Por definir.

Estado del proyecto

En desarrollo.
