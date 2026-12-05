# PLAN-007: Galería institucional de eventos

Issue de referencia: https://github.com/accioncannabica/pagina-principal/issues/4

## Objetivo y alcance

Agregar «Galería» al grupo Institucional, inmediatamente después de Novedades, para mostrar fotografías y videos de YouTube organizados por evento. La primera sección reunirá las fotografías y el video proporcionados por el usuario, que corresponden al mismo evento.

El contenido se mantendrá en el repositorio y se publicará con el sitio. No se desarrollará un panel de carga, backend ni almacenamiento externo.

## Análisis técnico

- `src/types.ts` define las vistas y el orden de `NAV`; `NAV_VISIBLE` alimenta la navegación, el buscador y la validación del hash.
- `src/App.tsx` renderiza las vistas mediante `VistaActual`, invocada como función para preservar el estado de las secciones.
- `src/data/content.ts` centraliza los datos institucionales; `src/sections/` contiene las vistas y `src/components/ui.tsx` las primitivas visuales.
- Vite copia `public/` a `dist/` y genera el HTML principal con JavaScript y CSS incrustados. Las fotos en `public/` se distribuirán como archivos adicionales y sus rutas deberán respetar la base de despliegue de Vite.

## Diseño propuesto

- Una vista `#galeria`, coherente con la estética existente, con un único encabezado y un selector de eventos. El evento seleccionado muestra un carrusel adaptable con flechas a los lados, contador y avance cíclico cada 3 segundos. El movimiento se puede pausar y respeta `prefers-reduced-motion`.
- Fotografías con texto alternativo descriptivo, carga diferida y enlace para ver la imagen completa, utilizable también mediante teclado.
- Reproductor de YouTube adaptable con título accesible, carga diferida y enlace visible al video original como alternativa si la inserción está deshabilitada.
- Datos tipados por evento: identificador, título, fotos con ruta y texto alternativo, y videos con título e identificador de YouTube. Admitir varios eventos, fotos y videos sin modificar la lógica de la vista.
- Primera sección con el título y la fecha indicados por el usuario: «27-11-2026 - Evento en el Senado - Proyecto de investigación sobre los patrones en el consumo de cannabis». Incluir las imágenes proporcionadas evitando duplicados exactos y el video `DvKv7JtDvxo`.
- Fotografías almacenadas en una carpeta específica bajo `public/`, sin alterar los archivos originales. Las rutas se resolverán con `import.meta.env.BASE_URL`, para soportar despliegues en subdirectorios.

## Pasos de implementación

1. Incorporar `galeria` al tipo `Vista`, a `NAV` después de Novedades y al `switch` de `VistaActual`.
2. Copiar las fotografías proporcionadas a `public/`, identificar duplicados exactos y asignar nombres estables.
3. Agregar los datos tipados de la galería en `src/data/content.ts` e incluir el evento inicial.
4. Crear `src/sections/Galeria.tsx` con selector de eventos, carrusel de fotografías, reproductores y enlaces alternativos accesibles.
5. Actualizar `docs/overview.md` con la vista y las instrucciones para agregar eventos, fotos y videos, aclarando que se necesita publicar una nueva versión del sitio.
6. Ejecutar `npx tsc --noEmit` y `npm run build`.
7. Comprobar la navegación y el hash directo; verificar la presentación y los enlaces en escritorio y móvil, incluyendo la carga de las imágenes generadas en `dist/` y la alternativa de YouTube.

## Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| El contexto del evento se interpreta incorrectamente | Usar el título y la fecha indicados por el usuario, sin añadir detalles no confirmados. |
| Un video no permite inserción o una red bloquea YouTube | Mantener siempre visible un enlace al video original; no asegurar que la reproducción embebida esté disponible. |
| Imágenes pesadas o duplicadas degradan la carga | Evitar duplicados exactos y usar carga diferida; revisar el tamaño y optimizar solo si es necesario sin modificar los originales. |
| La publicación omite los recursos de `public/` | Verificar que la salida incluya las fotos y documentar que deben publicarse junto al HTML. |
| El usuario espera subir contenido desde el navegador | Explicitar que la edición se realiza en el repositorio y requiere una nueva publicación. |

## Decisiones confirmadas

- Las fotos adjuntas y el video pertenecen al mismo evento.
- El contenido futuro se agregará al repositorio, no desde un panel web.
- El usuario aprobó el plan e indicó el título y la fecha del primer evento.
- El usuario pidió eliminar el encabezado duplicado y usar pestañas de eventos y carrusel de fotos.
- El usuario pidió controles a los lados de la imagen y avance automático cíclico cada 3 segundos.

## Criterios de aceptación

- «Galería» aparece después de Novedades en Institucional, funciona desde el buscador y se abre directamente con `#galeria`.
- Las fotografías proporcionadas y el video están agrupados en un evento y se pueden consultar de forma accesible en móvil y escritorio.
- El video puede reproducirse si YouTube permite la inserción y tiene enlace alternativo al original.
- Se pueden agregar eventos, imágenes y videos mediante los datos, sin cambiar la lógica de la vista.
- La documentación explica cómo mantener y publicar el contenido.
- La verificación de tipos y el build finalizan correctamente.
