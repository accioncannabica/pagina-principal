# PLAN-011: Actividades realizadas y galería social en Recorrido

Issue de referencia: https://github.com/accioncannabica/pagina-principal/issues/8

## Objetivo y alcance

Convertir `Recorrido` en la memoria pública de la actividad institucional de Acción Cannábica, con una cronología de actividades realizadas, descripciones breves y referencias a sus publicaciones o eventos originales.

El trabajo también incorporará una galería de fotos y reels asociada a esas actividades, mediante los medios locales ya autorizados y enlaces o incrustaciones seguras a las publicaciones públicas de Facebook, Instagram y YouTube. No se agregará backend, scraping automático, panel de carga ni una sincronización en vivo con redes sociales.

Este plan amplía `Recorrido` sin reemplazar la vista `Galería` creada para el issue #4.

## Relevamiento de fuentes

Se curarán únicamente actividades que puedan verificarse con al menos una fuente pública:

- Fotos públicas de Facebook: https://www.facebook.com/accannabica/photos?locale=es_LA
- Reels públicos de Facebook: https://www.facebook.com/accannabica/reels/?locale=es_LA
- Eventos pasados de Facebook: https://www.facebook.com/accannabica/past_hosted_events?locale=es_LA
- Perfil público y publicaciones de Instagram: https://www.instagram.com/accannabica/
- Fotografías y video institucionales ya provistos para la presentación del 27 de noviembre de 2026.

Facebook y, en menor medida, Instagram pueden ocultar contenido detrás de sesión o renderizado dinámico. El relevamiento se hará manualmente sobre las páginas accesibles y cada registro conservará el enlace original. No se inferirán fechas, lugares, asistentes ni resultados a partir de una imagen o de comentarios.

Evidencia inicial disponible al preparar el plan:

- Instagram documenta la presentación en el Senado como actividad programada para el 27 de noviembre de 2026, de 13 a 15 h, en el Salón Auditorio Emar Acosta del Senado de la Nación, con mesa sobre actualidad legal y judicial.
- La galería local existente confirma el evento del Senado y contiene fotografías y un video institucionales.
- Instagram documenta una volanteada en Plaza Congreso realizada el 19 de octubre de 2026 para convocar a la Marcha Nacional de la Marihuana del 28 de noviembre.

El resto del inventario, y especialmente los eventos antiguos de Facebook, debe revisarse durante la implementación. Si una fuente no permite confirmar que un evento ocurrió, no se incorporará como actividad realizada.

## Análisis técnico

- `src/sections/Recorrido.tsx` mezcla actualmente actividades históricas y agenda futura demo, con filtros por tipo.
- `src/data/content.ts` contiene `ACTIVIDADES`, pero el modelo solo admite fecha, tipo, título, lugar, provincia, detalle, alcance y la marca `demo`.
- `src/sections/Galeria.tsx`, `src/components/CarruselFotos.tsx` y `GALERIA` implementan selección por evento, carrusel y video de YouTube.
- La infraestructura de galería es reutilizable a nivel de componente, pero sus datos actuales solo admiten fotografías locales y videos de YouTube; deberá extenderse o crearse un modelo específico para referencias sociales.
- La navegación principal se mantiene sin cambios: el contenido se incorporará dentro de `#recorrido`.
- Todo contenido debe continuar siendo local y tipado, con enlaces públicos visibles y sin requests adicionales a redes sociales para obtener datos.

## Diseño propuesto

### Cronología de actividades realizadas

1. Separar visualmente las actividades realizadas de la agenda a confirmar.
2. Ordenar las realizadas por fecha descendente.
3. Mostrar para cada actividad:
   - fecha completa;
   - título;
   - tipo y alcance;
   - lugar;
   - descripción breve basada en la fuente;
   - una o más referencias con nombre de la plataforma;
   - acceso a medios relacionados cuando existan.
4. Mantener los filtros actuales únicamente para el bloque de cronología cuando sean útiles; `demo: true` no debe aparecer como actividad realizada.

### Galería integrada

1. Mostrar fotos y reels en el contexto de `Recorrido`, agrupados por actividad.
2. Reutilizar el carrusel existente para fotografías locales autorizadas.
3. Para reels y publicaciones de redes, preferir un enlace público con miniatura cuando no haya una URL de embed estable.
4. No replicar medios sociales en `public/` sin autorización explícita.
5. Mantener un enlace directo a la publicación original y un texto alternativo o descripción breve.
6. Conservar el soporte de reproducción externa cuando una plataforma no permita incrustar el contenido.

### Datos

Extender el modelo de contenido con campos que representen evidencia de manera explícita, por ejemplo:

- `fuentes`: plataforma, etiqueta visible y URL;
- `medios`: tipo (`foto`, `reel`, `video`), título/alternativa, origen (`local`, `Facebook`, `Instagram`, `YouTube`) y destino;
- estado de confirmación o fuente primaria cuando falte información;
- identificador estable para relacionar cronología, galería y enlaces directos.

Los registros existentes que no representen una actividad efectivamente realizada por Acción Cannábica deberán revisarse antes de mantenerse en la cronología; los hitos regulatorios pueden permanecer diferenciados si se decide conservarlos como contexto institucional.

## Pasos de implementación

1. Construir un inventario curado desde Facebook, Instagram y los datos provistos, con fecha, lugar, descripción, enlaces y estado de autorización de cada medio.
2. Contrastar el inventario contra `ACTIVIDADES` y clasificar cada registro como actividad realizada, agenda futura/demo o contexto general.
3. Diseñar y aplicar el modelo tipado de actividades y referencias en `src/data/content.ts`.
4. Reemplazar el listado mixto de `Recorrido` por un bloque principal de actividades realizadas y un bloque secundario claramente rotulado para agenda a confirmar.
5. Crear o adaptar componentes de cronología y galería social reutilizando `CarruselFotos` cuando haya fotografías locales.
6. Incorporar fotografías, reels, videos y enlaces públicos por actividad, sin descargar o redistribuir medios no autorizados.
7. Actualizar textos, badges y estados vacíos para no confundir una publicación futura, una actividad realizada y un dato no verificable.
8. Añadir referencias institucionales visibles y, si corresponde, actualizar las notas de mantenimiento en `docs/overview.md`.
9. Ejecutar `npx tsc --noEmit` y `npm run build`.
10. Validar escritorio y móvil: cronología, filtros, teclado, textos alternativos, enlaces externos, fallback de embeds y hash directo `#recorrido`.

## Criterios de aceptación

- `Recorrido` presenta una cronología ordenada de las actividades realizadas que cuentan con evidencia pública.
- Cada actividad incluye descripción breve y referencia visible al post, reel, video o evento original cuando está disponible.
- La galería integrada muestra medios locales autorizados y ofrece enlaces directos a Facebook/Instagram/YouTube sin asegurar una reproducción incrustada que dependa de terceros.
- La agenda futura o contenido demo permanece separado y rotulado.
- No se añaden actividades, fechas, lugares o resultados no verificables.
- Los datos pueden ampliarse editando `src/data/content.ts` sin modificar la lógica de la vista.
- Se preservan el diseño adaptable, el foco visible, `prefers-reduced-motion` y los textos alternativos.
- La verificación de tipos y la compilación finalizan correctamente.

## Decisiones confirmadas

1. **Cobertura histórica:** revisar todo el archivo público que pueda verificarse, sin limitarse a un período reciente.
2. **Medios:** las fotografías ya provistas se conservan localmente; el resto se presenta solo mediante enlaces o embeds, sin descargar ni republicar archivos.
3. **Embeds:** usar embeds cuando estén disponibles y mantener siempre un enlace visible a la publicación original.
4. **Fuentes privadas o incompletas:** omitir de la primera versión los contenidos de Facebook que no puedan verificarse sin sesión.

## Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| Facebook restringe el listado de fotos, reels o eventos pasados | No inventar contenido; usar enlaces individuales aportados o datos confirmados por la organización. |
| Instagram/Facebook cambian la URL o bloquean embeds | Mantener siempre un enlace visible al original y un fallback estático textual. |
| Se republica contenido sin permiso suficiente | Usar localmente solo medios provistos por la organización; los demás se enlazarán. |
| Se confunden convocatorias con hechos realizados | Exigir una fuente posterior o evidencia inequívoca antes de marcar una actividad como realizada. |
| `ACTIVIDADES` mezcla eventos y normas regulatorias | Separar tipos o bloques de contenido durante la curación, sin ocultar la naturaleza de cada registro. |
| El volumen histórico hace pesada la sección | Usar filtros, paginación o carga progresiva local solo si el inventario lo requiere; no agregar red en runtime. |
