# Carnicería Al Baraka — web

Web estática (HTML + CSS + JS, sin instalaciones) lista para subir a Hostinger.

## Archivos
- `index.html` — contenido de la web.
- `styles.css` — diseño.
- `main.js` — interacciones (pedido por WhatsApp, horario en vivo, animaciones).
- `lib/manifest.js` — **datos editables**: número de WhatsApp, teléfono, horario y precios.
- `.htaccess` — evita que Hostinger muestre versiones antiguas tras actualizar.

## Publicar en Hostinger
Sube todo el contenido de la carpeta (incluido `.htaccess`) a `public_html` desde el File Manager.

## Cambiar datos
- Teléfono y WhatsApp: busca `600000000` en `index.html` y `lib/manifest.js` y sustitúyelo.
- Precios: en `index.html` (tarjetas y formulario de pedido) y en `lib/manifest.js`.
- Tras cada cambio, sube el número `?v=20261129` de `index.html` (por ejemplo a la fecha del día).
