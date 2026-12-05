# PLAN-009: Próximas actividades del Observatorio en Inicio

Issue de referencia: https://github.com/accioncannabica/pagina-principal/issues/6

## Objetivo

Reemplazar las actividades demo del panel de Inicio por hasta cinco próximos eventos con fecha confirmada del catálogo «Cultura y encuentros» del Observatorio, con un enlace directo a esa pestaña.

## Análisis técnico

- `src/sections/Inicio.tsx` muestra tres entradas de `ACTIVIDADES`, ordenadas por fecha, con enlace a Recorrido.
- `src/observatorio/lib/openData.ts` combina `CULTURAL_EVENTS`, `SCIENCE_EVENTS` y los eventos del feed por identificador. El feed puede actualizar, agregar o sustituir entradas y se valida antes de su uso.
- `CulturalEvent` incluye fecha de inicio y fin, ciudad, enlace de fuente y estado de confirmación. Hay fechas ausentes o pendientes; no deben presentarse como confirmadas.
- `src/observatorio/ObservatorioPage.tsx` identifica la pestaña mediante `#observatorio/cultura`. El enlace desde Inicio debe activar esa vista y conservar su subruta al sincronizar el hash de la shell.

## Diseño y pasos

1. Reutilizar la misma colección combinada y validada de eventos que utiliza el Observatorio, incluidas las actualizaciones del feed, sin duplicar registros ni editar su contenido. Evitar cargar datos ajenos a la agenda si es posible.
2. Seleccionar eventos con `dateStatus: confirmed`, fecha de inicio igual o posterior al día local actual y ordenar por fecha ascendente, con un desempate estable. Mostrar como máximo cinco; no completar con fechas no confirmadas ni eventos pasados.
3. Sustituir en Inicio el panel demo por nombres, fechas con año, ciudad y estado o enlace de fuente según los datos disponibles. Si no hay próximos eventos confirmados, mostrar un mensaje explícito; si falla la actualización del catálogo, indicar que se usa la versión disponible y no presentarla como actualización exitosa.
4. Añadir «Ver Cultura y encuentros» como enlace a `#observatorio/cultura`, conservando navegación normal, recarga directa y funcionamiento de las demás vistas.
5. Actualizar `docs/overview.md`. Verificar selección, fechas límite, cambios del feed, ausencia de datos y enlace directo; probar móvil y escritorio y ejecutar `npx tsc --noEmit` y `npm run build`.

## Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| Un evento antiguo aparece como próximo | Comparar su fecha de inicio con el día local y mostrar también el año. |
| Faltan cinco fechas confirmadas | Mostrar solo las disponibles o el estado vacío; no inventar fechas ni usar eventos pasados. |
| Inicio y el Observatorio difieren tras una actualización | Compartir la misma combinación de datos y validación del feed, sin modificar cifras ni fuentes. |
| El feed no carga o está desactualizado | Informar el error o uso de datos disponibles, conservando el comportamiento de validación del Observatorio. |
| La shell borra la subruta de la pestaña | Preservar `#observatorio/cultura` al navegar y probar también una URL directa. |

## Criterios de aceptación

- El panel muestra como máximo cinco próximos eventos con fecha confirmada del Observatorio, en orden cronológico.
- No aparecen los eventos demo anteriores ni se presentan fechas no confirmadas o pasadas como próximas.
- El enlace abre la pestaña Cultura y encuentros; la navegación y recarga directa conservan esa pestaña.
- La interfaz explica los estados vacío y de error de actualización.
- Se verifica el comportamiento en móvil y escritorio y se informan los resultados de tipos y compilación.

## Decisión confirmada

El usuario eligió los próximos eventos con fecha confirmada, ordenados por fecha; si hay menos de cinco, se mostrarán solo los disponibles.
