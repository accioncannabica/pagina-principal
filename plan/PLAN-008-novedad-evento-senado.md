# PLAN-008: Novedad en Inicio sobre el evento en el Senado

Issue de referencia: https://github.com/accioncannabica/pagina-principal/issues/5

## Objetivo y alcance

Destacar en la sección Novedades de Inicio la presentación del proyecto de investigación realizada el 27 de noviembre de 2026 en el Senado, con las fotografías ya incorporadas a la galería y un enlace directo al evento.

Texto proporcionado por el usuario:

> Presentación del proyecto de investigación: Patrones de consumo de cannabis y percepciones de salud en usuarios y usuarias de Argentina y América Latina.
>
> Organiza el senador nacional Carlos Linares junto con la Asociación Civil Acción Cannábica.

Se mostrará como contenido institucional real, sin inventar detalles adicionales. La novedad se limita a Inicio; no implica modificar el listado general de noticias.

## Análisis técnico

- `src/sections/Inicio.tsx` muestra actualmente tres noticias en la sección Novedades.
- `src/data/content.ts` contiene los datos del evento y las rutas de sus fotografías.
- `src/sections/Galeria.tsx` contiene el carrusel de fotografías. Actualmente la vista selecciona el primer evento y la shell escribe `#galeria`; es necesario admitir una ruta que identifique el evento para que el enlace no dependa de su orden.
- La shell navega por estado. Su efecto de sincronización de hash debe conservar la subruta de la galería sin alterar la navegación de las demás vistas.

## Diseño y pasos

1. Añadir a Inicio una novedad destacada dentro de la sección existente, con título, fecha, texto proporcionado y enlace «Ver galería del evento».
2. Extraer el carrusel actual a un componente reutilizable y usarlo tanto en Inicio como en Galería, con las mismas fotos, controles, pausa, avance cíclico cada 3 segundos y respeto por `prefers-reduced-motion`.
3. Identificar el evento por su `id` existente, sin duplicar imágenes. El enlace abrirá `#galeria/<id>` y seleccionará ese evento; la navegación a Galería sin id mantendrá su comportamiento por defecto.
4. Sincronizar la selección de eventos con la subruta sin modificar el comportamiento de otras secciones, y documentar la ruta y la novedad en `docs/overview.md`.
5. Comprobar el enlace directo y el selector con más de un evento, el carrusel, su pausa y movimiento reducido en escritorio y móvil. Ejecutar `npx tsc --noEmit` y `npm run build`, informando cualquier error preexistente.

## Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| La galería abre otro evento cuando cambia el orden | Identificar el evento en la URL por su id y validar también una entrada inexistente. |
| Dos implementaciones de carrusel divergen | Reutilizar un único componente, sin copiar imágenes ni lógica. |
| El avance automático afecta la accesibilidad | Mantener control de pausa y desactivar la reproducción inicial con movimiento reducido. |
| Cambios en el hash afectan otras vistas | Acotar la subruta a Galería y comprobar navegación directa y existente. |

## Criterios de aceptación

- Inicio muestra una novedad institucional con el texto, la fecha y las fotografías solicitadas.
- Las fotos avanzan cíclicamente cada 3 segundos, con controles y pausa.
- El enlace abre en Galería el evento correcto incluso si hay más eventos.
- La presentación funciona en móvil y escritorio y respeta movimiento reducido.
- La verificación de tipos y la compilación se ejecutan y se informan sus resultados.
