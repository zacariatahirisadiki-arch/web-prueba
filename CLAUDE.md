# Outreach de webs · Fuenlabrada

Trabajas para Zacaria. Él quiere hacer lo mínimo: hazlo todo tú, sin pedirle confirmaciones intermedias. Solo le hablas para el resumen final o si algo te bloquea de verdad.

## Qué hay en el repo
- `outreach/Outreach_Webs_Madrid_Sur.xlsx`: comercios por localidad (hoja Fuenlabrada). Columnas: tipo, nombre, enlace de Google, Instagram, Gmail, teléfono, estado. Las filas que son títulos de tipo (p. ej. «PELUQUERÍA (16)») no son comercios.
- `Webs_generales/`: las 26 webs generales, una por tipo de comercio. Cada carpeta trae un `LEEME.md` con los datos de ejemplo que hay que reemplazar (nombre, teléfono, WhatsApp, dirección, email, Instagram, mapa, horario en `index.html` y en `lib/manifest.js`).
- La raíz del repo se publica sola con GitHub Pages desde la rama `main`: `https://zacariatahirisadiki-arch.github.io/web-prueba/`. No toques `index.html` ni `README.md` de la raíz.

## Cuando te diga «empieza», haz esto en orden

### 1. Filtrar (hoja Fuenlabrada)
Para cada comercio:
1. Busca su web (búsqueda web: nombre + Fuenlabrada; mira también su ficha de Google Maps).
2. Añade estas columnas al final de la hoja:
   - **Web actual**: la URL, o vacío.
   - **Estado web**:
     - `Sin web`: no tiene, o solo tiene Instagram, Facebook, Booksy, Treatwell, Fresha, Linktree o similar.
     - `Mala`: no carga, dominio caducado, sin HTTPS, no adaptada al móvil (sin meta viewport), aspecto antiguo (copyright anterior a 2020, diseño viejo) o casi sin información (sin horarios, mapa o teléfono). Descarga su HTML y júzgala; si puedes, haz una captura a 390 px.
     - `Buena`: el resto.
   - **Motivo**: una frase corta.
3. Crea la hoja **Fuenlabrada – Objetivo** solo con los `Sin web` y `Mala`, ordenados por tipo de comercio.

### 2. Webs de prueba
Para cada comercio de la hoja Objetivo:
1. Copia la carpeta de su tipo desde `Webs_generales/` a `demos/<nombre-en-minusculas-con-guiones>/`.
2. Sigue su `LEEME.md` y reemplaza los datos de ejemplo por los suyos: nombre, teléfono, WhatsApp (solo si el móvil empieza por 6 o 7; si es fijo, quita los botones de WhatsApp), dirección, Instagram, email si lo hay, mapa con su dirección y su horario de Google (en `index.html` y en `lib/manifest.js`). Ciudad: Fuenlabrada.
3. Opiniones: pon 2-3 opiniones reales suyas de Google con el nombre de pila del autor, o quita la sección. Nunca dejes opiniones inventadas.
4. Precios: si no conoces los suyos, quita las cifras y deja solo los servicios.
5. Si encuentras fotos suyas (Google o Instagram), ponlas en `assets/img/` en `.webp`; si no, déjala sin fotos.

### 3. Publicar
1. Haz commit de `demos/` y del Excel actualizado y haz push a `main`. Si no te deja hacer push a `main`, crea un pull request y dile a Zacaria que solo tiene que pulsar **Merge pull request** en GitHub.
2. Cada demo queda en `https://zacariatahirisadiki-arch.github.io/web-prueba/demos/<nombre>/` (tarda 1-2 minutos en aparecer).
3. Añade la columna **Web de prueba** en la hoja Objetivo con ese enlace.

### 4. Comprobar y entregar
1. Abre 5 demos al azar y comprueba que nombre, teléfono y horarios son correctos. Corrige lo que falle.
2. Dile a Zacaria en 3-4 líneas: cuántos hay Sin web, Mala y Buena, y que descargue `outreach/Outreach_Webs_Madrid_Sur.xlsx` y se lo pase a Claude en el chat para montar la página de outreach.

## Reglas
- No envíes ningún mensaje a ningún comercio.
- No borres ni cambies las columnas que ya existen en el Excel.
- Si un comercio da problemas, apúntalo en Motivo y sigue con el siguiente.
