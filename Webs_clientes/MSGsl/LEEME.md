# Ferretería MSGsl (Alcorcón): web de prueba

Web estática de una página. Abre `index.html` con doble clic. Sale de `Webs_generales/27_Ferreteria_Cajones`.

- **Color de acento:** `--acento` en `styles.css` y el fondo de `assets/img/favicon.svg`. Las imágenes son neutras, así que combinan con cualquier color.
- **Horario:** en `lib/manifest.js` (lista de días y aviso «Abierto ahora / Cerrado») y en `index.html` (`openingHours`, lista de días y pie).
- **Imágenes:** renders 3D propios, sin fotos ni textos de la tienda del cliente.

## Al publicarla de verdad
1. Borra en `index.html` la línea `<meta name="robots" content="noindex">`, que evita que Google muestre la prueba.
2. Cambia `og:url` y `og:image` por el dominio definitivo.
3. Sube toda la carpeta, incluido `.htaccess` (está oculto), a `public_html`.

Letra: Sofia Sans, licencia libre (`assets/fonts/OFL.txt`).
