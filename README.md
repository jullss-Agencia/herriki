# PER · App de estudio

Aplicación web para preparar el examen del **PER (Patrón de Embarcación de Recreo)**:
apuntes de las 11 unidades teóricas del temario oficial y **622 preguntas** tipo test
con explicación en cada respuesta.

Funciona sin conexión, no necesita instalación ni servidor y guarda el progreso en
el propio navegador.

## Cómo usarla

**Opción rápida.** Abre `dist/per-app.html` haciendo doble clic. Es un único fichero
autónomo: puedes copiarlo a un móvil, a un pendrive o enviártelo por correo.

**Desde el repositorio.** Abre `index.html`, o levanta un servidor local:

```bash
npx http-server -p 8123     # y abre http://127.0.0.1:8123
```

## Qué incluye

| Sección | Contenido |
|---|---|
| **Teoría** | Apuntes de las 11 unidades, con tablas de referencia y diagramas de balizamiento y de los sectores de las luces de navegación |
| **Tests** | Test por temas, con el número de preguntas que elijas y corrección inmediata o al final |
| **Examen** | Simulacro del examen oficial: 45 preguntas repartidas por materias, 90 minutos y corrección con los criterios reales |
| **Progreso** | Estadísticas por unidad, historial de simulacros y repaso de las preguntas falladas |

Las preguntas que no has visto nunca y las que has fallado salen primero, así que
repetir tests no repite lo que ya dominas. Las cuatro opciones se barajan en cada
intento para que no memorices la posición de la respuesta.

Atajos de teclado durante un test: `A`/`B`/`C`/`D` o `1`–`4` para responder,
`→` o `Enter` para avanzar, `←` para retroceder.

## Estructura del examen oficial

Examen teórico tipo test de **45 preguntas** con 4 opciones y una sola correcta.
Duración máxima **90 minutos**. Hacen falta **32 aciertos** como mínimo y, además,
no superar el máximo de errores en las materias eliminatorias.

| Unidad | Preguntas | Errores máx. |
|---|---:|---:|
| 1. Nomenclatura náutica | 4 | — |
| 2. Elementos de amarre y fondeo | 2 | — |
| 3. Seguridad en la mar | 4 | — |
| 4. Legislación | 2 | — |
| 5. Balizamiento | 5 | **2** |
| 6. Reglamento (RIPA) | 10 | **5** |
| 7. Maniobra y navegación | 2 | — |
| 8. Emergencias en la mar | 3 | — |
| 9. Meteorología | 4 | — |
| 10. Teoría de navegación | 3 | — |
| 11. Carta de navegación | 6 | **2** |
| **Total** | **45** | |

## Banco de preguntas

| Unidad | Preguntas |
|---|---:|
| 1. Nomenclatura náutica | 79 |
| 2. Elementos de amarre y fondeo | 45 |
| 3. Seguridad en la mar | 53 |
| 4. Legislación | 44 |
| 5. Balizamiento | 64 |
| 6. Reglamento (RIPA) | 116 |
| 7. Maniobra y navegación | 39 |
| 8. Emergencias en la mar | 43 |
| 9. Meteorología | 52 |
| 10. Teoría de navegación | 54 |
| 11. Carta de navegación | 33 |
| **Total** | **622** |

## Estructura del proyecto

```
index.html                        Página principal
assets/css/styles.css             Estilos (tema claro y oscuro)
assets/js/app.js                  Rutas, tests, examen y progreso
assets/js/theory.js               Apuntes de las 11 unidades
assets/js/questions/ut01…ut11.js  Banco de preguntas, un fichero por unidad
tools/validate.mjs                Comprobación del banco de preguntas
tools/smoke.mjs                   Prueba de la app con un navegador real
tools/build.mjs                   Genera las versiones de un solo fichero
dist/per-app.html                 Versión autónoma lista para usar
```

## Añadir o corregir preguntas

Cada pregunta es un objeto en el fichero de su unidad:

```js
{
  q: 'Enunciado de la pregunta',
  a: ['Opción 1', 'Opción 2', 'Opción 3', 'Opción 4'],
  c: 0,                       // índice de la opción correcta (0-3)
  e: 'Por qué esa es la respuesta correcta.'
}
```

Las opciones se barajan al mostrarlas, así que no deben usarse respuestas del tipo
"todas las anteriores". Después de editar:

```bash
node tools/validate.mjs     # comprueba formato, duplicados y cobertura
node tools/smoke.mjs        # prueba la app en Chromium (requiere el servidor local)
node tools/build.mjs        # regenera dist/
```

## Aviso

Material de estudio **no oficial**, elaborado siguiendo el temario del PER definido
en el **Real Decreto 875/2014**. Sirve para practicar, no sustituye al temario
oficial ni a las prácticas obligatorias. Comprueba siempre la normativa vigente y
las condiciones de la convocatoria antes de presentarte al examen.
