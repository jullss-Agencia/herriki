#!/usr/bin/env python3
"""Ensambla la app a partir de src/ + data/preguntas.json.

Genera dos salidas equivalentes:

  index.html          Documento HTML completo y autónomo. Sirve tal cual desde
                      GitHub Pages, desde un servidor local o abierto con
                      file:// (incluso guardado en el propio móvil).

  dist/artifact.html  El mismo contenido pero sin <!doctype>/<html>/<head>/
                      <body>, para publicarlo como artifact (el contenedor
                      pone ese envoltorio).

Uso:  python3 tools/construir.py
"""

import json
import pathlib

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SRC = RAIZ / "src"

TITULO = "Batería CVE · Conductor/a de Vehículos de Emergencias"
DESC = ("App de estudio de la batería de 200 preguntas de la parte específica "
        "de Conductor/a de Vehículos de Emergencias.")


def leer(p):
    return p.read_text(encoding="utf-8")


def validar(preguntas):
    assert len(preguntas) == 200, f"esperaba 200 preguntas, hay {len(preguntas)}"
    ids = [p["id"] for p in preguntas]
    assert ids == list(range(1, 201)), "los ids deben ir de 1 a 200 sin huecos"
    for p in preguntas:
        assert p["pregunta"].strip(), f"la pregunta {p['id']} está vacía"
        assert len(p["opciones"]) == 4, f"la pregunta {p['id']} no tiene 4 opciones"
        assert 0 <= p["correcta"] <= 3, f"la pregunta {p['id']} tiene la respuesta fuera de rango"
        assert p["tema"].strip(), f"la pregunta {p['id']} no tiene tema"
        for o in p["opciones"]:
            assert o.strip(), f"la pregunta {p['id']} tiene una opción vacía"


def main():
    preguntas = json.loads(leer(RAIZ / "data" / "preguntas.json"))
    validar(preguntas)

    datos = json.dumps(preguntas, ensure_ascii=False, separators=(",", ":"))
    # `</script` dentro de una cadena JS cerraría la etiqueta antes de tiempo.
    datos = datos.replace("</", "<\\/")

    cabecera = (
        f"<title>{TITULO}</title>\n"
        f'<meta name="description" content="{DESC}">\n'
        f'<meta name="color-scheme" content="light dark">\n'
        f"<style>\n{leer(SRC / 'app.css')}</style>\n"
    )
    cuerpo = (
        f"{leer(SRC / 'app.html')}\n"
        f"<script>window.PREGUNTAS={datos};</script>\n"
        f"<script>\n{leer(SRC / 'app.js')}</script>\n"
    )

    (RAIZ / "dist").mkdir(exist_ok=True)
    artifact = cabecera + "\n" + cuerpo
    (RAIZ / "dist" / "artifact.html").write_text(artifact, encoding="utf-8")

    doc = (
        "<!doctype html>\n"
        '<html lang="es">\n<head>\n'
        '<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '<meta name="theme-color" content="#0d1117" media="(prefers-color-scheme: dark)">\n'
        '<meta name="theme-color" content="#f2f4f7" media="(prefers-color-scheme: light)">\n'
        '<meta name="mobile-web-app-capable" content="yes">\n'
        '<meta name="apple-mobile-web-app-capable" content="yes">\n'
        '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n'
        '<meta name="apple-mobile-web-app-title" content="Batería CVE">\n'
        '<link rel="manifest" href="manifest.webmanifest">\n'
        '<link rel="icon" href="icon.svg" type="image/svg+xml">\n'
        '<link rel="apple-touch-icon" href="icon-180.png">\n'
        + cabecera +
        "</head>\n<body>\n"
        + cuerpo +
        "</body>\n</html>\n"
    )
    (RAIZ / "index.html").write_text(doc, encoding="utf-8")

    temas = sorted({p["tema"] for p in preguntas})
    print(f"index.html          {len(doc.encode()):>9,} bytes")
    print(f"dist/artifact.html  {len(artifact.encode()):>9,} bytes")
    print(f"{len(preguntas)} preguntas · {len(temas)} temas")
    for t in temas:
        print(f"   {sum(1 for p in preguntas if p['tema'] == t):>3}  {t}")


if __name__ == "__main__":
    main()
