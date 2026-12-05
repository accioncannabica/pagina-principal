# PLAN-010: Actualizar la sección FACC

Issue de referencia: https://github.com/accioncannabica/pagina-principal/issues/7

## Objetivo

Reemplazar la información desactualizada de la sección FACC por la nómina, los contactos, la Comisión Directiva y las referencias institucionales provistas, conservando la distinción entre datos disponibles, ausentes y no verificados.

## Análisis técnico

- La sección se renderiza en `src/sections/Facc.tsx` a partir de `FACC` y de las organizaciones con `facc: true` de `src/data/content.ts`.
- `ORGANIZACIONES` alimenta también el grafo y el directorio de `src/sections/Redes.tsx`; actualizar sus campos de miembros FACC debe mantener esos dos usos sincronizados.
- El modelo `Organizacion` admite `contacto`, `web` e `instagram`, pero hoy varias fichas FACC contienen texto genérico en lugar de correo electrónico y no muestran el contacto de manera accesible desde la sección.
- La cabecera de FACC todavía presenta la presidencia anterior y solo dos cargos.
- La vista presenta tres líneas de trabajo. Se agregará «Mesa consultiva REPROCANN» como cuarta línea, y se reemplazará la referencia «Mesa consultiva ARICCAME» del registro institucional FACC. Las referencias normativas a ARICCAME fuera de ese eje deben conservarse.
- El proyecto es frontend puro, sin backend, autenticación, base de datos ni persistencia. Una edición manual que guarde cambios para todo el público requeriría infraestructura nueva y un rol administrador; no corresponde simularla como persistente en el navegador.
- El logo oficial recibido se incorpora en `public/facc-logo.png` y se muestra en la cabecera de la sección.

## Diseño propuesto

### Datos y modelo

1. Reconciliar `ORGANIZACIONES` con las 25 organizaciones listadas para FACC:
   - ACUPEC Unidos por el Cannabis
   - ARCANN
   - AUPAC
   - Acción Cannábica
   - Cogollo Córdoba
   - Asociación Civil Familias Cultivando
   - Brotar
   - ACS / Cannabicultora del Sur
   - Cannabis Medicinal Bahía Blanca
   - Ciencia Sativa
   - Colectivo Cannábico Traslasierra
   - Dedo Verde
   - Doing Canna
   - Edén Club
   - MACCU
   - Mario Dispensario
   - Misiones Activa
   - Monte Cannabis
   - Orgánica
   - Proyecto Cáñamo
   - Raíces de Fuego
   - Simbiosis AC
   - Verdesco
   - Educannar
   - Venado Salud
2. Conservar nombre, correo y usuario o enlace de Instagram en campos separados. Para los usuarios provistos como `@`, mostrar un estado «Instagram no informado»; no fabricar perfiles, URLs ni nombres territoriales.
3. Mantener las organizaciones no FACC de `ORGANIZACIONES` y sus datos sin cambios, excepto correcciones necesarias para evitar contradicciones directas.
4. Separar en `FACC` el correo administrativo (`administracion.facc@gmail.com`), el Instagram (`@faccarg`) y la Comisión Directiva tipada.
5. Actualizar el contador y los textos a partir de los registros reales, evitando números duplicados o discrepancias.

### Interfaz FACC

1. Incorporar el logo oficial en la cabecera, con dimensiones estables, texto alternativo y tratamiento visual compatible con el tablero.
2. Sustituir las autoridades de cabecera por una sección «Comisión Directiva» limitada a los tres cargos principales confirmados:
   - Presidencia: Nicolás Emanuel Milione — Asociación Civil Acción Cannábica, CABA.
   - Secretaría: Nicolás Costamagna — Asociación Civil Cogollos Córdoba, Córdoba.
   - Tesorería: Agustín Pabón Maciel — Asociación Civil AUPAC, Santa Fe.
3. Mostrar correo e Instagram en cada ficha de miembro como enlaces cuando existan. En ausencia de Instagram, mostrar la falta del dato en texto legible.
4. Cambiar la referencia institucional `Mesa consultiva ARICCAME` por `Mesa consultiva REPROCANN` en los datos y tarjetas de FACC, e incorporarla como cuarta línea de trabajo.
5. Eliminar el badge y la nota «En actualización» una vez reemplazada la nómina por la lista provista, o reemplazarlos por una indicación de fecha/fuente si se recibe esa metadata.
6. Agregar una sección «Actualizar datos de la FACC» con:
   - explicación de que las modificaciones públicas requieren aprobación del administrador;
   - lista de campos necesarios;
   - un formulario cliente o enlace `mailto:` que prepare una solicitud dirigida a `administracion.facc@gmail.com`, sin prometer envío automático ni guardar datos;
   - aviso explícito de que la solicitud no publica cambios hasta su revisión.

### Documentación

Actualizar `docs/overview.md` para describir la fuente local de la nómina FACC, la representación de contactos ausentes y el flujo manual aprobado de actualización.

## Pasos de implementación

1. Copiar el logo oficial recibido a `public/facc-logo.png`.
2. Actualizar el modelo y los registros FACC en `src/data/content.ts`.
3. Adaptar `src/sections/Facc.tsx` para Comisión Directiva, contactos, cuarto eje y solicitudes de actualización.
4. Presentar el logo en la cabecera mediante el emblema de `SectionTitle`.
5. Revisar `src/sections/Redes.tsx` y los componentes compartidos para que el cambio de datos siga funcionando en el grafo y la tabla.
6. Revisar todas las referencias FACC afectadas en `src/App.tsx`, hitos y contenido relacionado, modificando solo las que describan la información institucional de FACC.
7. Actualizar `docs/overview.md`.
8. Verificar:
   - las 25 organizaciones y sus contactos;
   - ausencias de Instagram sin enlaces rotos;
   - nombres, cargos y alcance de Comisión Directiva;
   - cambio de ARICCAME por Mesa consultiva REPROCANN solo en el eje confirmado;
   - flujo de solicitud sin persistencia falsa;
   - diseño en móvil y escritorio;
   - `npx tsc --noEmit`;
   - `npm run build`.

## Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| Se publica un logo no autorizado o de baja calidad | Mantener la incorporación del logo como pendiente hasta recibir el archivo oficial; no generar una imitación. |
| Se confunde la FACC con una de sus organizaciones | Tratar `administracion.facc@gmail.com` como contacto de la federación, no como miembro adicional. |
| Los 25 registros quedan desalineados entre FACC y Redes | Mantener una sola lista `ORGANIZACIONES` como fuente compartida. |
| Los usuarios `@` se convierten en enlaces inválidos | Modelar el Instagram opcional y mostrar texto de dato no informado. |
| Se cambia una referencia normativa real de ARICCAME que no corresponde al eje | Limitar el reemplazo al contenido institucional FACC confirmado; conservar referencias legales en otras secciones. |
| Se da apariencia de edición administrativa sin backend | Presentar el flujo como solicitud; requerir revisión y cambio manual por el administrador antes de desplegar. |
| Los cambios actuales del usuario se mezclan con esta implementación | Trabajar sobre los archivos relevantes respetando el estado sucio actual y revisar el diff antes de implementar. |

## Criterios de aceptación

- Aparecen las 25 organizaciones indicadas, con correo e Instagram visible cuando fue provisto.
- Los datos vacíos no se inventan y no producen enlaces rotos.
- La Comisión Directiva reemplaza a las autoridades anteriores y muestra solo Presidencia, Secretaría y Tesorería.
- «Mesa consultiva REPROCANN» aparece como cuarto eje y reemplaza la referencia institucional previa.
- Existe un flujo claro para proponer actualizaciones que exige aprobación administrativa y no afirma publicar o guardar cambios automáticamente.
- FACC y Redes muestran información coherente.
- La comprobación de tipos y la compilación de producción finalizan correctamente.
- El logo oficial recibido aparece en la cabecera con texto alternativo.

## Decisiones requeridas

No quedan decisiones abiertas.
