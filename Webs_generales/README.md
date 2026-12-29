# Webs_generales

Webs genéricas, una por tipo de comercio. Cada carpeta es una web estática completa, lista para subir a Hostinger: se sube **todo su contenido** a `public_html`, incluido el archivo oculto `.htaccess`.

Cada web trae su propio `LEEME.md`, que explica qué datos de ejemplo cambiar (nombre, teléfono, WhatsApp, dirección, horario…).

| Nº | Comercio | Estilo |
|---|---|---|
| 01 | Panadería / pastelería | Crema editorial (corteza y trigo) |
| 02 | Cafetería | Periódico de barrio (papel y verde botella) |
| 03 | Bar / restaurante | Oscuro cálido (granate y dorado) |
| 04 | Pizzería / para llevar | Brutalista (rojo tomate y amarillo) |
| 05 | Peluquería | Revista de moda (negro y rosa empolvado) |
| 06 | Barbería | Oscuro (verde bosque y latón) |
| 07 | Estética / uñas | Cristal pastel (rosa, melocotón, lavanda) |
| 08 | Gimnasio | Neón (negro y verde lima) |
| 09 | Fisioterapia | Ola líquida (aguamarina y menta) |
| 10 | Clínica dental | Cristal clínico (azul cielo y menta) |
| 11 | Óptica | Suizo-brutalista (blanco, negro y cobalto) |
| 12 | Farmacia / parafarmacia | Ola líquida (verde farmacia) |
| 13 | Floristería | Crema editorial (salvia y rosa) |
| 14 | Frutería | Hoja del mercado (naranja y verde hoja) |
| 15 | Carnicería | Oscuro (rojo buey y hueso) |
| 16 | Pescadería | Ola marina (azul marino y coral) |
| 17 | Tienda de ropa | Revista de moda (negro y camel) |
| 18 | Zapatería | Cristal cálido (melocotón y coral) |
| 19 | Ferretería | Brutalista industrial (amarillo y negro) |
| 20 | Taller mecánico | Neón (grafito y naranja) |
| 21 | Autoescuela | Cristal luminoso (azul cielo y amarillo) |
| 22 | Academia / clases | Cuaderno (azul tinta y rojo, cuadrícula) |
| 23 | Inmobiliaria | Crema editorial (piedra y oliva) |
| 24 | Móviles / reparación | Neón tecnológico (azul noche y cian) |
| 25 | Tintorería / lavandería | Ola de espuma (lavanda y aguamarina) |
| 26 | Mascotas / peluquería canina | Revista alegre (girasol y chocolate) |
| 27 | Ferretería (segunda opción) | Mueble de cajones con piezas en 3D (verde taller y naranja) |

## Fotos
Las webs no llevan fotos. Su diseño se apoya en la tipografía, los colores y los iconos, para que cada cliente ponga las suyas. Las fotos van en `assets/img/` en formato `.webp`.

## Carpeta `_generador`
Es la herramienta con la que se han creado las webs. **No hace falta para publicarlas.** Con ella se pueden regenerar todas de golpe (`python3 _generador/build.py --todas`) o crear webs nuevas a partir de los mismos estilos.
