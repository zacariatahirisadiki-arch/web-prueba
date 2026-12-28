"""Genera las webs de pastelerías a partir de datos.json.  Uso: python3 generar.py
Para personalizar una: cambia sus datos o colores y, si tienes fotos suyas en .webp, ponlas en
fotos/<carpeta>/ y nómbralas en "portada", "fachada" o como tercer dato de cada producto."""
import html, json, re, shutil
from pathlib import Path
from urllib.parse import quote
AQUI = Path(__file__).parent
e = html.escape
DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]

def tam(src):
    b = src.read_bytes()  # ancho y alto de un .webp VP8
    if b[12:16] == b"VP8 ": return (int.from_bytes(b[26:28], "little") & 0x3fff, int.from_bytes(b[28:30], "little") & 0x3fff)
    return (int.from_bytes(b[24:27], "little") + 1, int.from_bytes(b[27:30], "little") + 1)

def pagina(d, fotos):
    tel = "+34" + d["tel"].replace(" ", "")
    lugar = f'{d["nombre"]}, {d["direccion"].replace(", posterior", "")}, {d["cp"]} Móstoles'
    ruta = "https://www.google.com/maps/dir/?api=1&amp;destination=" + quote(lugar)
    h = d["horario"]; semana = [h["lv"]] * 5 + [h["s"], h["d"]]
    def img(n, alt, extra="", cls=""):
        w, a = tam(fotos / f"{n}.webp")
        return f'<img{f" class={cls}" if cls else ""} src="img/{n}.webp" width="{w}" height="{a}" alt="{e(alt)}" {extra}>'
    con = [p for p in d["productos"] if len(p) > 2]; sin = [p for p in d["productos"] if len(p) < 3]
    tipos = [t for t in ("dulce", "salado", "pan") if any(p[1] == t for p in d["productos"])]
    filtros = "" if len(tipos) < 2 else '<div class="filtros" role="group" aria-label="Filtrar productos">' + "".join(
        f'<button type="button" data-filtro="{t}" aria-pressed="{str(t == "todo").lower()}">{t.capitalize()}</button>' for t in ["todo"] + tipos) + "</div>"
    galeria = "" if not con else '<div class="fotos">' + "".join(
        f'<button type="button" class="foto" data-tipo="{p[1]}" data-nombre="{e(p[0])}">{img(p[2], p[0], "loading=lazy")}<span>{e(p[0])}</span></button>' for p in con) + "</div>"
    lista = '<ul class="lista">' + "".join(
        f'<li data-tipo="{p[1]}"><span>{e(p[0])}</span><a href="#encargo" data-pedir="{e(p[0])}" aria-label="Encargar {e(p[0].lower())}">Encargar</a></li>' for p in sin) + "</ul>"
    opciones = "".join(f'<label><input type="checkbox" name="que" value="{e(p[0])}"{" data-tarta" if p[0].startswith("Tarta") else ""}><span>{e(p[0])}</span></label>' for p in d["productos"])
    tarta = "" if "data-tarta" not in opciones else '''<fieldset data-paso="texto"><legend>Texto de la tarta</legend>
        <input type="text" id="texto" maxlength="60" autocomplete="off" aria-label="Texto de la tarta" aria-describedby="texto-nota" disabled>
        <p class="nota" id="texto-nota">Elige una tarta para escribirlo.</p></fieldset>'''
    filas = "".join(f'<tr data-dia="{(i + 1) % 7}"><th scope="row">{DIAS[i]}</th><td>{"".join(f"<span>{t}</span>" for t in semana[i])}</td></tr>' for i in range(7))
    palabras = d["nombre"].split(); ancho = max(map(len, palabras))
    nota = float(d["nota"].replace(",", "."))
    azulejos = "".join(f'<i><b style="width:{max(0, min(1, nota - i)) * 100:.0f}%"></b></i>' for i in range(5))
    datos = json.dumps({"nombre": d["nombre"], "horario": [[t.split("-") for t in semana[i]] for i in (6, 0, 1, 2, 3, 4, 5)]}, ensure_ascii=False)
    c = d["colores"]; portada = d.get("portada"); fachada = d.get("fachada")
    return f'''<!DOCTYPE html>
<html lang="es" style="{";".join(f"--{k}:{v}" for k, v in c.items())};--letras:{ancho}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>{e(d["nombre"])}, {e(d["frase"][0].lower() + d["frase"][1:])}</title>
<meta name="description" content="{e(d["nombre"])}: {e(d["direccion"])}, Móstoles. Llama al {d["tel"]} o prepara tu encargo.">
<meta name="theme-color" content="{c["claro"]}">
<link rel="icon" href="img/icono.svg" type="image/svg+xml">
<link rel="preload" href="fonts/oranienbaum.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css">
</head>
<body>
<p class="aviso">Propuesta de diseño, no es la web oficial</p>
<nav class="menu" aria-label="Principal">
  <a class="marca" href="#inicio">{e(d["nombre"])}</a>
  <a href="#productos">Productos</a><a href="#encargo">Encargos</a><a href="#visita">Horario y mapa</a>
  <a class="menu-tel" href="tel:{tel}">{d["tel"]}</a>
</nav>
<main>
  <header class="portada{" con-foto" if portada else ""}" id="inicio">
    {img(*portada, "fetchpriority=high", "portada-foto") if portada else ""}
    <div class="cartel">
      <h1>{" ".join(f"<span>{e(p)}</span>" for p in palabras)}</h1>
      <p>{e(d["frase"])}</p>
      <div class="acciones"><a class="boton boton-accion" href="tel:{tel}">Llamar</a><a class="boton boton-linea" href="{ruta}" target="_blank" rel="noopener">Cómo llegar</a></div>
    </div>
  </header>
  <section class="estado" id="estado" aria-label="Estado de la tienda" aria-live="polite"><p><strong id="estado-titulo">Horario</strong> <span id="estado-detalle">Abrimos todos los días</span></p></section>

  <section class="productos" id="productos" aria-labelledby="t-productos">
    <div class="productos-cabeza"><h2 id="t-productos">Del horno al mostrador</h2>{filtros}</div>
    <div class="vitrina{"" if con else " sin-fotos"}">{galeria}{lista}</div>
    <p class="oculto" id="filtro-aviso" aria-live="polite"></p>
  </section>

  <section class="encargo" id="encargo" aria-labelledby="t-encargo">
    <div class="encargo-intro"><h2 id="t-encargo">Prepara tu encargo</h2><p>Rellénalo aquí y tenlo a mano cuando llames. No se envía solo: se confirma por teléfono.</p></div>
    <form class="ficha" id="ficha" novalidate>
      <svg class="marco" id="marco" aria-hidden="true"></svg>
      <div class="pasos">
        <fieldset data-paso="que"><legend>¿Qué quieres?</legend><div class="opciones">{opciones}</div></fieldset>
        <fieldset data-paso="personas"><legend>¿Para cuántas personas?</legend><div class="contador"><button type="button" data-suma="-1" aria-label="Una persona menos">−</button><input type="number" id="personas" inputmode="numeric" min="1" max="200" placeholder="0" aria-label="Número de personas"><button type="button" data-suma="1" aria-label="Una persona más">+</button></div></fieldset>
        <fieldset data-paso="dia"><legend>¿Qué día lo recoges?</legend><input type="date" id="dia" aria-label="Día de recogida" aria-describedby="dia-nota"><p class="nota" id="dia-nota">Abrimos todos los días.</p></fieldset>
        {tarta}
      </div>
      <div class="resumen" data-paso="resumen"><h3>Tu encargo</h3><dl id="resumen"></dl>
        <button type="button" class="boton boton-fuerte" id="copiar">Copiar encargo</button><a class="boton boton-accion" href="tel:{tel}">Llamar para confirmarlo</a><p class="nota" id="copiado" role="status"></p></div>
    </form>
  </section>

  <section class="google" aria-labelledby="t-google">
    <h2 id="t-google"><span class="nota-grande">{d["nota"]}</span> sobre 5 en Google</h2>
    <div class="google-dato"><div class="nota-azulejos" aria-hidden="true">{azulejos}</div><p>Con {d["resenas"]} reseñas</p><a href="https://www.google.com/maps/search/?api=1&amp;query={quote(lugar)}" target="_blank" rel="noopener">Leerlas en Google</a></div>
  </section>

  <section class="visita{" con-fachada" if fachada else ""}" id="visita" aria-labelledby="t-visita">
    {img(*fachada, "loading=lazy", "fachada") if fachada else ""}
    <div class="visita-texto">
      <h2 id="t-visita">{e(d.get("visita", "Ven a la tienda"))}</h2>
      <address>{e(d["direccion"])}<br>{d["cp"]} Móstoles</address>
      <p><a class="telefono" href="tel:{tel}">{d["tel"]}</a></p>
      <table><caption class="oculto">Horario de la semana</caption><tbody id="horario">{filas}</tbody></table>
    </div>
    <div class="mapa"><iframe title="Mapa de {e(d["nombre"])}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q={quote(lugar)}&amp;z=17&amp;hl=es&amp;output=embed"></iframe><a class="boton boton-claro" href="{ruta}" target="_blank" rel="noopener">Cómo llegar</a></div>
  </section>
</main>
<nav class="barra" aria-label="Acciones rápidas"><a href="tel:{tel}">Llamar</a><a href="#encargo">Encargar</a><a href="{ruta}" target="_blank" rel="noopener">Cómo llegar</a></nav>
<dialog id="visor" aria-labelledby="visor-nombre"><img id="visor-foto" alt=""><div class="visor-pie"><p id="visor-nombre"></p><a class="boton boton-claro" id="visor-pedir" href="#encargo">Encargar</a><button type="button" class="boton boton-blanco" id="visor-cerrar">Cerrar</button></div></dialog>
<script type="application/json" id="datos">{datos}</script>
<script src="main.js" defer></script>
</body>
</html>
'''

def azulejos_svg(c):
    col = [c["claro"], c["fuerte"], "#fff"]
    r = "".join(f'<path fill="{col[max(x, y) % 4 % 3 if x in (0, 4) and y in (0, 4) else (x if y in (0, 4) else y) - 0]}" d="M{x*10} {y*10}h10v10h-10z"/>'
                if (x in (0, 4) and y in (0, 4)) else f'<path fill="{col[[None, 1, 0, 2][x if y in (0, 4) else y]]}" d="M{x*10} {y*10}h10v10h-10z"/>'
                for x in range(5) for y in range(5) if x in (0, 4) or y in (0, 4))
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 50 50"><g stroke="{c["tinta"]}">{r}</g></svg>'

for d in json.loads((AQUI / "datos.json").read_text("utf-8")):
    out = AQUI.parent / d["carpeta"]; fotos = AQUI / "fotos" / d["carpeta"]
    (out / "img").mkdir(parents=True, exist_ok=True)
    shutil.copytree(AQUI / "base", out, dirs_exist_ok=True)
    if fotos.exists(): shutil.copytree(fotos, out / "img", dirs_exist_ok=True)
    c = d["colores"]
    (out / "img/azulejos.svg").write_text(azulejos_svg(c))
    (out / "img/icono.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"><path fill="{c["fuerte"]}" d="M0 0h50v50H0z"/><path fill="{c["claro"]}" d="M8 8h34v34H8z"/><path fill="{c["accion"]}" d="M17 17h16v16H17z"/></svg>')
    (out / "index.html").write_text(re.sub(r"\n\s*\n", "\n", pagina(d, fotos)), "utf-8")
    print(d["carpeta"])
