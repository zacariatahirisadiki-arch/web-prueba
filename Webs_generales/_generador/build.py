#!/usr/bin/env python3
"""
Generador de las webs genéricas de Webs_generales/.

Uso:
    python3 build.py 01_panaderia        # genera una sola web
    python3 build.py --todas             # regenera todas

Cada web sale en Webs_generales/<carpeta>/ como un sitio estático listo para
subir a Hostinger (index.html + styles.css + main.js + lib/ + .htaccess).
Herramienta de desarrollo: NO hace falta para publicar las webs.
"""

import argparse
import importlib.util
import json
import shutil
import sys
from datetime import date
from pathlib import Path
from urllib.parse import quote

from jinja2 import Environment, FileSystemLoader, select_autoescape

AQUI = Path(__file__).resolve().parent
SALIDA = AQUI.parent
VERSION = date.today().strftime("%Y%m%d")

# ---- Datos de contacto de ejemplo (iguales en todas: fáciles de buscar y reemplazar)
CONTACTO = {
    "tel_visible": "600 000 000",
    "tel_link": "+34600000000",
    "whatsapp": "34600000000",
    "direccion": "Calle Ejemplo, 12",
    "cp_ciudad": "00000 Tu Ciudad",
    "ciudad": "Tu Ciudad",
    "email": "hola@tunegocio.es",
    "instagram": "@tunegocio",
    "mapa_q": "Puerta del Sol, Madrid",
}

DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
DIAS_SCHEMA = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]


def cargar_sitio(nombre):
    ruta = AQUI / "sitios" / f"{nombre}.py"
    spec = importlib.util.spec_from_file_location(nombre, ruta)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.SITIO


def horario_bonito(rangos):
    if not rangos:
        return "Cerrado"
    return " · ".join(r.replace("-", " – ") for r in rangos.split(","))


def wa(texto):
    return f"https://wa.me/{CONTACTO['whatsapp']}?text={quote(texto)}"


def fuentes_url(fuentes):
    fams = "&".join("family=" + f.replace(" ", "+") for f in fuentes)
    return f"https://fonts.googleapis.com/css2?{fams}&display=swap"


def favicon_svg(s):
    c = s["colores"]
    letra = s.get("inicial", s["nombre_corto"][0])
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        f'<rect width="64" height="64" rx="{s.get("favicon_radio", 16)}" fill="{c["accent"]}"/>'
        f'<text x="32" y="44" text-anchor="middle" font-family="Georgia,serif" font-size="36" '
        f'font-weight="700" fill="{c["on_accent"]}">{letra}</text></svg>'
    )


def schema_ld(s):
    horas = []
    for i, (_, r) in enumerate(s["horario"]):
        for tramo in filter(None, r.split(",")):
            a, b = tramo.split("-")
            horas.append({"@type": "OpeningHoursSpecification", "dayOfWeek": DIAS_SCHEMA[i], "opens": a, "closes": b})
    data = {
        "@context": "https://schema.org",
        "@type": s.get("schema_tipo", "LocalBusiness"),
        "name": s["nombre"],
        "description": s["meta_desc"],
        "telephone": CONTACTO["tel_link"],
        "email": CONTACTO["email"],
        "address": {
            "@type": "PostalAddress",
            "streetAddress": CONTACTO["direccion"],
            "postalCode": "00000",
            "addressLocality": CONTACTO["ciudad"],
            "addressCountry": "ES",
        },
        "openingHoursSpecification": horas,
    }
    return json.dumps(data, ensure_ascii=False, indent=2)


def manifest_js(s):
    data = {
        "nombre": s["nombre"],
        "tipo": s["tipo"],
        "telefono": CONTACTO["tel_link"],
        "whatsapp": CONTACTO["whatsapp"],
        "email": CONTACTO["email"],
        "direccion": CONTACTO["direccion"] + ", " + CONTACTO["cp_ciudad"],
        # Horario: lunes -> domingo. "" = cerrado. Varios tramos separados por coma.
        "horario": [r for _, r in s["horario"]],
    }
    cuerpo = json.dumps(data, ensure_ascii=False, indent=4)
    return (
        "/* Datos del negocio. Si cambias el horario aquí, cámbialo también en index.html\n"
        "   (este archivo solo se usa para el aviso \"Abierto ahora / Cerrado\"). */\n"
        "(function () {\n  \"use strict\";\n  window.__BRAND__ = " + cuerpo.replace("\n", "\n  ") + ";\n})();\n"
    )


def construir(nombre):
    s = cargar_sitio(nombre)
    arq = s["arquetipo"]
    destino = SALIDA / s["carpeta"]
    destino.mkdir(parents=True, exist_ok=True)
    (destino / "lib").mkdir(exist_ok=True)
    (destino / "assets" / "img").mkdir(parents=True, exist_ok=True)

    env = Environment(
        loader=FileSystemLoader(str(AQUI / "plantillas")),
        autoescape=select_autoescape(["html", "j2"]),
        trim_blocks=True,
        lstrip_blocks=True,
    )
    env.globals.update(wa=wa, horario_bonito=horario_bonito, DIAS=DIAS)

    s["horario_filas"] = [(d, r, horario_bonito(r)) for d, r in s["horario"]]
    ctx = dict(
        s=s,
        c=CONTACTO,
        v=VERSION,
        fuentes_url=fuentes_url(s["fuentes"]),
        cta_wa=wa(s["cta"]["mensaje"]),
        schema=schema_ld(s),
        anio=date.today().year,
    )
    html = env.get_template(f"{arq}.html.j2").render(**ctx)
    (destino / "index.html").write_text(html, encoding="utf-8")

    # CSS: tokens del sitio + base + arquetipo
    c = s["colores"]
    tokens = [":root {"]
    for k, val in c.items():
        tokens.append(f"  --{k.replace('_', '-')}: {val};")
    tokens.append(f"  --display: {s['familias']['display']};")
    tokens.append(f"  --body: {s['familias']['body']};")
    tokens.append(f"  --mono: {s['familias'].get('mono', 'ui-monospace, Menlo, monospace')};")
    tokens.append("}")
    cabecera = (
        f"/* {s['nombre']} — {s['tipo']}\n"
        "   Para cambiar colores o tipografías, edita solo el bloque :root de abajo. */\n\n"
        "/* =============================================================\n"
        "   1. Tokens (colores y fuentes de esta web)\n"
        "   ============================================================= */\n"
    )
    css = cabecera + "\n".join(tokens) + "\n\n"
    css += (AQUI / "css" / "base.css").read_text(encoding="utf-8") + "\n"
    css += (AQUI / "css" / f"{arq}.css").read_text(encoding="utf-8")
    if s.get("css_extra"):
        css += "\n/* Ajustes propios de esta web */\n" + s["css_extra"].strip() + "\n"
    (destino / "styles.css").write_text(css, encoding="utf-8")

    shutil.copy(AQUI / "js" / "main.js", destino / "main.js")
    shutil.copy(AQUI / "vendor" / "gsap.min.js", destino / "lib" / "gsap.min.js")
    shutil.copy(AQUI / "vendor" / "ScrollTrigger.min.js", destino / "lib" / "ScrollTrigger.min.js")
    shutil.copy(AQUI / "vendor" / "htaccess", destino / ".htaccess")
    (destino / "lib" / "manifest.js").write_text(manifest_js(s), encoding="utf-8")
    (destino / "assets" / "img" / "favicon.svg").write_text(favicon_svg(s), encoding="utf-8")
    (destino / "LEEME.md").write_text(env.get_template("leeme.md.j2").render(**ctx), encoding="utf-8")
    print(f"OK  {s['carpeta']}  ({arq})")
    return destino


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("sitios", nargs="*")
    ap.add_argument("--todas", action="store_true")
    a = ap.parse_args()
    nombres = sorted(p.stem for p in (AQUI / "sitios").glob("*.py")) if a.todas else a.sitios
    if not nombres:
        ap.print_help()
        sys.exit(1)
    for n in nombres:
        construir(n)


if __name__ == "__main__":
    main()
