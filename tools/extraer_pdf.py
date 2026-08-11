#!/usr/bin/env python3
"""Reconstruye data/preguntas.json a partir del PDF original de la batería.

El PDF trae los enunciados y las cuatro opciones como texto, y la respuesta
correcta marcada con un subrayado amarillo (anotación /Highlight de PDF). Este
script hace tres cosas:

  1. Extrae palabras con sus coordenadas (pdfplumber) y las reagrupa en líneas.
     Se usa pdfplumber y no la extracción de texto plana porque esta última
     parte palabras por la mitad ("cond ucir", "i nterior").
  2. Recompone preguntas y opciones a partir de la columna del marcador
     ("12.-", "a)") y de las líneas de continuación indentadas.
  3. Cruza cada anotación de subrayado con la opción cuya línea cae dentro del
     rectángulo resaltado: esa es la respuesta correcta.

Además clasifica cada pregunta en un tema. Esa clasificación es orientativa
(el PDF no trae temas) y sirve solo para poder estudiar por bloques.

Uso:  python3 tools/extraer_pdf.py bateria.pdf [-o data/preguntas.json]
Requiere:  pip install pdfplumber pypdf
"""

import argparse
import json
import pathlib
import re
import sys
import unicodedata

ALTO_PAGINA = 841.92          # A4 en puntos; el PDF de la batería es A4
COL_MARCADOR = 120            # x por debajo del cual está "12.-" o "a)"
X_MAX_SUBRAYADO = 145         # un subrayado de respuesta empieza a la izquierda

RE_NUM = re.compile(r"^(\d{1,3})\.-\s*")
RE_OPT = re.compile(r"^([a-d])\)\s*")

TEMA_MECANICA = "Mecánica del vehículo"
REGLAS = [
    ("Vías y carreteras",
     r"\b(red de carreteras|red funcional|autopista|autovia|n-6\d\d|como se denomina la carretera"
     r"|carretera de acceso|foronda|rontegi|erletxe|lugar mas peligroso para la produccion de accidentes)"),
    ("Transporte sanitario",
     r"\b(certificacion(es)? tecnic|autorizacion(es)? de transporte|transporte sanitario"
     r"|ambulancias? (clase|asistenciales)|rd 836|real decreto 836|orden pre|pre/1435|celula sanitaria"
     r"|dotacion de personal|registro de certificaciones|vigencia de las autorizaciones|transporte publico)"),
    ("Electricidad y vehículo eléctrico",
     r"\b(motor(es)? electric|brushless|ley de ohm|tension electrica|\buce\b|bateria|amperios"
     r"|corriente continua|asincrono|electromagnetismo|circuito de carga|circuito de maniobra"
     r"|circuito de encendido|trifasic|modo ii|rotor|estator|sistema electrico|verificacion de motores)"),
    ("Sanitario y SVB",
     r"\b(rcp\b|svb\b|desfibril|\bdea\b|intubacion|laringoscop|ventilacion mecanica|insuflac|paciente"
     r"|herido|victima|triaje|\bimv\b|cadena de supervivencia|collarin|inmoviliza|movilizar|fractura"
     r"|hemorragi|adrenalina|medicament|\bram\b|intraosea|venosa|sonda|sondaje|toracocentesis|convulsi"
     r"|epileptic|sincope|hipogluc|disnea|neonat|embarazada|preeclampsia|lactante|pediatric|trauma|shock"
     r"|kendrick|tablero espinal|lona de rescate|fowler|decubito|barrido a ciegas|capnograf|permeacion"
     r"|autolitico|neurodegenerativ|noria de rescate|informe de asistencia|via aerea|respiracion"
     r"|incubadora|\bitp\b|camilla|monitor|protocolo asistencial|marco estrategico|emisora del vehiculo"
     r"|metro de bilbao|eficacia de la ventilacion)"),
    ("Normativa y seguridad vial",
     r"\b(infraccion|sancion|temeraria|rd 1428|alcohol|semaforo|senal(es)? de|panel(es)? de mensaje"
     r"|permiso de circulacion|documentacion del vehiculo|obstaculo|agentes de la autoridad|prioridad"
     r"|luz de galibo|servicios de urgencia|franjas oblicuas|atencion permanente|limite maximo de velocidad"
     r"|velocidad moderada|normas de circulacion|carril|accidentes de circulacion"
     r"|depresion en la persona conductora)"),
    ("Conducción y dinámica",
     r"\b(fuerza centrifuga|distancia de (detencion|reaccion|parada)|viento lateral|aquaplaning"
     r"|suelo mojado)"),
]

# Preguntas que las reglas colocan mal por el vocabulario que usan.
# Revisadas una a una sobre el texto del PDF.
EXCEPCIONES = {
    5: "Normativa y seguridad vial",      # quién señala dónde se sitúan los vehículos de urgencia
    22: "Transporte sanitario",           # enunciado genérico; las opciones definen ambulancias clase B
    23: "Transporte sanitario",           # identificación exterior de la ambulancia
    24: "Transporte sanitario",           # documentos obligatorios en la ambulancia (RD 836/2012)
    72: "Sanitario y SVB",                # enunciado genérico; movilizar/inmovilizar
    131: TEMA_MECANICA,                   # alumbrado y señalización del automóvil
    163: "Sanitario y SVB",               # capnometría
    174: "Normativa y seguridad vial",    # dónde se producen más accidentes
}


def sin_tildes(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


def subrayados(pdf_path):
    """Rectángulos de las anotaciones /Highlight, por página, en coordenadas
    con el origen arriba (las mismas que usa pdfplumber)."""
    from pypdf import PdfReader

    por_pagina = {}
    for i, page in enumerate(PdfReader(str(pdf_path)).pages):
        marcas = []
        anots = page.get("/Annots")
        if anots is not None:
            for ref in anots.get_object():
                obj = ref.get_object()
                if obj.get("/Subtype") != "/Highlight":
                    continue
                qp = [float(v) for v in obj["/QuadPoints"]]
                xs, ys = qp[0::2], qp[1::2]
                marcas.append({
                    "top": ALTO_PAGINA - max(ys),
                    "bottom": ALTO_PAGINA - min(ys),
                    "x0": min(xs),
                })
        por_pagina[i + 1] = marcas
    return por_pagina


def lineas(pdf_path):
    """Líneas de texto con página, posición vertical y sangría."""
    import pdfplumber

    out = []
    with pdfplumber.open(str(pdf_path)) as pdf:
        for i, page in enumerate(pdf.pages):
            palabras = [w for w in page.extract_words(x_tolerance=1.6, y_tolerance=2.5)
                        if 100 < w["top"] < 790]          # fuera cabecera y pie
            grupos = []
            for w in sorted(palabras, key=lambda w: (w["top"], w["x0"])):
                for g in grupos:
                    if abs(g["top"] - w["top"]) < 3.5:
                        g["ws"].append(w)
                        break
                else:
                    grupos.append({"top": w["top"], "ws": [w]})
            for g in grupos:
                g["ws"].sort(key=lambda w: w["x0"])
                out.append({
                    "pagina": i + 1,
                    "top": g["top"],
                    "bottom": max(w["bottom"] for w in g["ws"]),
                    "x0": g["ws"][0]["x0"],
                    "texto": " ".join(w["text"] for w in g["ws"]),
                })
    out.sort(key=lambda l: (l["pagina"], l["top"]))
    return out


def parsear(lns):
    preguntas, actual, opcion = [], None, None
    for ln in lns:
        txt = re.sub(r"\s+", " ", ln["texto"]).strip()
        if not txt or txt == "PREGUNTAS" or "CONDUCTOR/A VEHÍCULOS" in txt:
            continue
        en_margen = ln["x0"] < COL_MARCADOR

        m = RE_NUM.match(txt)
        if m and en_margen:
            actual = {"id": int(m.group(1)), "pregunta": txt[m.end():].strip(), "opciones": []}
            preguntas.append(actual)
            opcion = None
            continue

        m = RE_OPT.match(txt)
        if m and en_margen and actual is not None:
            opcion = {"letra": m.group(1), "texto": txt[m.end():].strip(),
                      "pagina": ln["pagina"], "top": ln["top"], "bottom": ln["bottom"]}
            actual["opciones"].append(opcion)
            continue

        if actual is None:
            continue
        if opcion is not None:
            opcion["texto"] = (opcion["texto"] + " " + txt).strip()
        else:
            actual["pregunta"] = (actual["pregunta"] + " " + txt).strip()
    return preguntas


def clasificar(p):
    if p["id"] in EXCEPCIONES:
        return EXCEPCIONES[p["id"]]
    solo_enunciado = sin_tildes(p["pregunta"])
    completo = sin_tildes(p["pregunta"] + " " + " ".join(o["texto"] for o in p["opciones"]))
    for texto in (solo_enunciado, completo):
        for tema, patron in REGLAS:
            if re.search(patron, texto):
                return tema
    return TEMA_MECANICA


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("pdf", type=pathlib.Path, help="PDF de la batería con las respuestas subrayadas")
    ap.add_argument("-o", "--salida", type=pathlib.Path,
                    default=pathlib.Path(__file__).resolve().parent.parent / "data" / "preguntas.json")
    args = ap.parse_args()

    if not args.pdf.exists():
        sys.exit(f"No encuentro el PDF: {args.pdf}")

    marcas = subrayados(args.pdf)
    preguntas = parsear(lineas(args.pdf))

    errores = []
    salida = []
    for p in preguntas:
        letras = [o["letra"] for o in p["opciones"]]
        if letras != ["a", "b", "c", "d"]:
            errores.append(f"pregunta {p['id']}: opciones {letras}")
            continue

        correctas = []
        for idx, o in enumerate(p["opciones"]):
            centro = (o["top"] + o["bottom"]) / 2
            for h in marcas.get(o["pagina"], []):
                if h["top"] - 1.5 <= centro <= h["bottom"] + 1.5 and h["x0"] < X_MAX_SUBRAYADO:
                    correctas.append(idx)
                    break
        if len(correctas) != 1:
            errores.append(f"pregunta {p['id']}: {len(correctas)} respuestas subrayadas")
            continue

        salida.append({
            "id": p["id"],
            "tema": clasificar(p),
            "pregunta": p["pregunta"],
            "opciones": [o["texto"] for o in p["opciones"]],
            "correcta": correctas[0],
        })

    if errores:
        print("Revisa a mano:", file=sys.stderr)
        for e in errores:
            print("  " + e, file=sys.stderr)

    args.salida.parent.mkdir(parents=True, exist_ok=True)
    args.salida.write_text(json.dumps(salida, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(salida)} preguntas escritas en {args.salida}")
    clave = "".join("abcd"[p["correcta"]] for p in salida)
    print("Plantilla de respuestas:")
    for i in range(0, len(clave), 50):
        print(f"  {i + 1:>3}-{min(i + 50, len(clave)):<3} {clave[i:i + 50]}")


if __name__ == "__main__":
    main()
