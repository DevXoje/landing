# Repository Guidelines

## Como usar esta guia

- Este archivo define normas globales para trabajar en este repositorio.
- Si en el futuro hay subcarpetas con su propio AGENTS.md, esas guias tienen prioridad en su ambito.
- Mantener esta guia simple y actualizada: si cambia el stack o el flujo, actualizar primero este archivo.

## Objetivo de esta version (v2)

- Mantener una base ligera pero operativa para el trabajo diario.
- Agregar comandos de trabajo aunque el stack final aun no este cerrado.
- Definir reglas claras de animacion y scroll para evitar regresiones.
- Documentar un set minimo de skills auto-invoke para tareas comunes.

## Resumen del proyecto

Portfolio interactivo basado en un timeline narrativo con scroll:

- El scroll determina el progreso.
- El progreso activa segmentos del timeline.
- Cada segmento actualiza estado visual y contenido.
- Un avatar reacciona a cada evento del recorrido.

## Principios de arquitectura

- Separar datos, estado, vista y animacion.
- No mezclar logica de negocio con animaciones.
- Cada evento del timeline debe tener un ID estable.
- Cada estado del avatar debe estar ligado a una especificacion.
- La especificacion es la fuente de verdad antes de implementar.

## Estructura esperada

```txt
src/
	components/
	layouts/
	pages/
	styles/
	features/
public/
	images/
	avatar/
specs/
	timeline/
	avatar/
	ui/
tests/
```

## Comandos de desarrollo (provisional)

Hasta definir el stack final, usar estos nombres de scripts como contrato:

```bash
# instalacion
npm install

# desarrollo
npm run dev

# calidad
npm run lint
npm run test

# build
npm run build
```

- Si se usa pnpm, bun o yarn, mantener los mismos nombres de script: `dev`, `lint`, `test`, `build`.
- No crear scripts con nombres distintos sin actualizar README y esta guia.
- En PR, indicar que comandos se ejecutaron y su resultado.

## Convenciones de implementacion

- Mantener los datos del timeline fuera de los componentes visuales.
- Evitar acoplar estado global a detalles de rendering.
- Respetar `prefers-reduced-motion` en cualquier animacion.
- Garantizar usabilidad en movil y escritorio.
- Priorizar componentes pequenos, reutilizables y testeables.

## Reglas de animacion y scroll (GSAP / ScrollTrigger)

- Usar una sola fuente de verdad para el progreso de scroll (valor normalizado entre 0 y 1).
- Traducir progreso a IDs de segmento del timeline, no a indices implicitos.
- Animar preferentemente `transform` y `opacity`; evitar animar propiedades que fuerzan relayout.
- Aplicar `prefers-reduced-motion` con un modo degradado funcional.
- Destruir o limpiar triggers y listeners al desmontar vistas o cambiar de ruta.
- Mantener sincronizacion deterministica entre estado de timeline y estado del avatar.
- Definir un presupuesto inicial de complejidad:
	- Desktop: maximo 15 triggers activos por pantalla.
	- Mobile: maximo 8 triggers activos por pantalla.
- Si una animacion rompe fluidez en dispositivos medios, priorizar estabilidad sobre detalle visual.

## Skills auto-invoke (resumen)

Usar estas skills primero cuando aplique:

| Accion | Skill |
|--------|-------|
| Crear o editar AGENTS.md, prompts o skills | `agent-customization` |
| Inicializar flujo SDD | `sdd-init` |
| Explorar una idea o cambio | `sdd-explore` |
| Escribir propuesta de cambio | `sdd-propose` |
| Escribir o actualizar specs | `sdd-spec` |
| Crear checklist de tareas | `sdd-tasks` |
| Implementar tareas | `sdd-apply` |
| Verificar implementacion contra spec | `sdd-verify` |
| Archivar un cambio terminado | `sdd-archive` |
| Crear una skill nueva | `skill-creator` |

## Calidad minima

Antes de cerrar una tarea, verificar:

- Navegacion fluida por scroll.
- Estados visuales consistentes por segmento.
- Sincronizacion correcta entre timeline y avatar.
- Accesibilidad basica (teclado, contraste, textos).
- Rendimiento aceptable en dispositivos medios.
- Sin errores en consola durante recorrido principal.
- Sin bloqueos de scroll ni saltos bruscos en transiciones.

## Flujo de trabajo recomendado

1. Definir o actualizar spec.
2. Implementar por incrementos pequenos.
3. Validar comportamiento visual y funcional.
4. Documentar decisiones relevantes en README o specs.

## Commits y PR

- Usar commits pequenos y descriptivos.
- Formato sugerido: `feat: ...`, `fix: ...`, `docs: ...`, `refactor: ...`, `test: ...`.
- En PR con cambios visuales, incluir evidencia (capturas o video corto).
- En PR con cambios de scroll/animacion, incluir nota de pruebas en desktop y mobile.
- No mezclar refactors grandes con cambios funcionales en el mismo PR.

## Notas para agentes

- Si falta contexto tecnico (framework, scripts, tooling), preguntar o proponer una opcion minima antes de asumir.
- Evitar introducir dependencias nuevas sin justificar su necesidad.
- Priorizar soluciones simples y reversibles en etapas tempranas del proyecto.
- Si se define un stack definitivo, actualizar primero `README.md` y luego este archivo.
