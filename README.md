# Batería CVE

App web para estudiar en el móvil la batería de **200 preguntas** de la parte específica
de **Conductor/a de Vehículos de Emergencias**, con las respuestas correctas ya marcadas.

Funciona sin conexión, se instala como app en el móvil y guarda el progreso en el
propio dispositivo. No hay servidor, ni cuentas, ni analítica: es un único fichero HTML.

## Cómo usarla

**Desde el móvil, la forma más cómoda** es abrir la web y añadirla a la pantalla de inicio:

- **iPhone (Safari)**: abre la página → botón *Compartir* → *Añadir a pantalla de inicio*.
- **Android (Chrome)**: abre la página → menú *⋮* → *Añadir a pantalla de inicio* / *Instalar app*.

A partir de ahí se abre a pantalla completa y funciona aunque no tengas cobertura.

**Sin conexión a internet de ninguna clase**: descarga `index.html`, guárdalo en el móvil y
ábrelo. Es autónomo — lleva las 200 preguntas dentro.

**En el ordenador**: abre `index.html` con doble clic, o sirve la carpeta:

```bash
python3 -m http.server 8000     # http://localhost:8000
```

## Qué trae

| Modo | Para qué sirve |
|---|---|
| **Estudiar las 200** | Recorrido completo con corrección inmediata tras cada respuesta |
| **Test rápido** | 20 preguntas al azar (configurable), con corrección |
| **Simulacro de examen** | 50 preguntas y 50 min por defecto, cronómetro y sin ayudas hasta el final |
| **Repasar falladas** | Solo las que fallaste la última vez |
| **Marcadas** | Las que guardaste con la estrella |
| **Sin responder** | Las que aún no has visto |
| **Por temas** | Siete bloques, con barra de dominio en cada uno |

Además:

- **Progreso guardado**: cierras la app, vuelves y sigues donde estabas — incluso a mitad de un simulacro.
- **Estadísticas**: porcentaje de acierto, preguntas dominadas, dominio por tema e historial de tests.
- **Buscador** sobre las 200 preguntas, sin distinguir tildes ni mayúsculas, con filtros por estado y tema.
- **Barajar respuestas** para no memorizar la posición de la correcta.
- **Copia de seguridad**: exporta e importa tu progreso en un JSON (útil al cambiar de móvil).
- Tema claro/oscuro, deslizar para pasar de pregunta, atajos de teclado (`a`–`d` o `1`–`4`, `Enter`).

## De dónde salen las respuestas

Del PDF oficial de la batería, donde la respuesta correcta viene **subrayada en amarillo**.
`tools/extraer_pdf.py` no adivina nada: lee las anotaciones de subrayado del PDF y las cruza
con la posición de cada opción. Las 200 preguntas tienen exactamente una respuesta marcada.

Para regenerar los datos desde el PDF:

```bash
pip install pdfplumber pypdf
python3 tools/extraer_pdf.py ruta/al/bateria.pdf
python3 tools/construir.py
```

La **clasificación por temas sí es una ayuda añadida**, no viene en el PDF: se deduce del
vocabulario de cada pregunta, con una lista de excepciones revisadas a mano. Sirve para
estudiar por bloques; no es una división oficial del temario.

## Estructura

```
index.html               App completa y autónoma (generada)
dist/artifact.html       Misma app sin envoltorio de documento (generada)
data/preguntas.json      Las 200 preguntas — fuente de la verdad
src/app.html             Estructura de la interfaz
src/app.css              Estilos
src/app.js               Lógica
tools/extraer_pdf.py     PDF -> data/preguntas.json
tools/construir.py       src/ + data/ -> index.html + dist/artifact.html
manifest.webmanifest     Instalación como app
sw.js                    Caché para uso sin conexión
```

`index.html` y `dist/artifact.html` **se generan**: no los edites a mano. Toca `src/` o
`data/preguntas.json` y vuelve a lanzar `python3 tools/construir.py`, que además comprueba
que sigan siendo 200 preguntas con 4 opciones y una respuesta válida cada una.

## Publicar en GitHub Pages

En *Settings → Pages*, elige la rama y la carpeta raíz (`/`). Con eso la app queda en
`https://<usuario>.github.io/herriki/`, lista para instalar en el móvil.
