# Plantilla de panadería · Guía para personalizarla

La web es una carpeta estática: HTML, CSS y JavaScript, sin instalar nada.
Para verla, abre `index.html` con doble clic. Para publicarla, sube **todo el contenido de esta carpeta**
(incluido el archivo oculto `.htaccess`) a `public_html` en el Administrador de archivos de Hostinger.

En `index.html` y `lib/manifest.js`, cada parte que hay que cambiar lleva un comentario `✏️ EDITAR`.

---

## Lista rápida para cada panadería nueva

1. **Nombre.** Busca y reemplaza `Obrador La Espiga` en `index.html`, `aviso-legal.html` y `lib/manifest.js`.
   Si el nombre tiene otra forma (p. ej. «Horno San Juan»), ajusta también el logo:
   `<span class="marca-texto">Obrador <em>La Espiga</em></span>` (la parte en `<em>` sale en cursiva y en color).
2. **WhatsApp y teléfono.** Busca y reemplaza `34600000000` (WhatsApp: prefijo de país, sin `+` ni espacios),
   `+34600000000` y `600 000 000` por los del cliente.
3. **Dirección.** Busca y reemplaza `Calle del Horno, 12`, `28001 Madrid` y `Calle+del+Horno+12+Madrid`
   (esta última va en el mapa y en «Cómo llegar»: es la dirección con `+` en lugar de espacios).
4. **Horario.** Edita la tabla `data-horario` de la sección «Visítanos». El aviso «Abierto ahora / Cerrado»
   de la portada y la fila «Hoy» se calculan solos leyendo esa tabla, así que basta con cambiarla ahí.
   - Formato de horas: `7:30 – 14:30 · 17:00 – 20:30`. Si un día no abre, escribe `Cerrado`.
   - Actualiza también el bloque `openingHoursSpecification` del `<head>` (es lo que lee Google).
5. **Colores.** En la primera línea de `index.html` y de `aviso-legal.html` cambia `data-tema="trigo"` por uno de estos:

   | Tema | Estilo | Le va bien a |
   |---|---|---|
   | `trigo` | crema y corteza tostada | panadería clásica (el predeterminado) |
   | `oliva` | crema y verde aceituna | panadería de pueblo, ecológica |
   | `almendra` | rosa empolvado y frambuesa | pastelería, obrador dulce |
   | `centeno` | oscuro y cálido | panadería de autor, más moderna |

   ¿Quieres un color exacto de la marca? Cambia `--accent` y `--accent-ink` (una versión algo más oscura)
   dentro del tema en `styles.css`, sección 1.
6. **Textos.** Titular de la portada, historia («El oficio»), cifras, pasos de la madrugada, notas de encargos,
   opiniones (mejor si son reales, de Google) y lema del pie.
7. **Productos y carta.** Los 4 destacados son bloques `<article class="producto">`; la carta son líneas `<li>`.
   Ilustraciones disponibles para `<use href="#…">`: `i-hogaza`, `i-barra`, `i-centeno`, `i-croissant`,
   `i-ensaimada`, `i-magdalena`, `i-tarta`, `i-empanada`.
8. **Fotos de la galería.** Sustituye `assets/img/galeria-1.webp` … `galeria-4.webp` por fotos reales
   **con el mismo nombre** (mejor en WebP; vertical para la 1, cuadradas la 2 y la 3, apaisada la 4) y cambia sus `alt` y pies de foto.
   Cambia también `assets/img/og-imagen.webp` (1200×630), que es la imagen que sale al compartir el enlace por WhatsApp.
9. **Instagram.** Busca y reemplaza `https://instagram.com/` por el perfil del cliente.
10. **Aviso legal.** Completa los datos entre corchetes de `aviso-legal.html` (titular, NIF y correo).
11. **Antes de subir.** Si cambiaste `styles.css` o `main.js`, sube el número `?v=20261204` (pon la fecha del día)
    en los `<link>` y `<script>` de los dos HTML, para que nadie vea la versión antigua guardada en caché.

## Poner una foto en la portada en vez del dibujo

En la portada, dentro de `<div class="horno">`, sustituye la línea `<svg class="hero-pan" …>` por:

```html
<img class="hero-foto" src="assets/img/portada.webp" alt="Describe la foto" fetchpriority="high">
```

Borra también `<div class="horno-fuego">` y `<div class="vapor">` si no quieres el resplandor del horno encima de la foto.
Va mejor una foto vertical (4:5).

## Ajustes del archivo `lib/manifest.js`

- `zonaHoraria`: zona del local (`Europe/Madrid`, `Atlantic/Canary`…). Así el «Abierto ahora» sale bien aunque el visitante esté en otro país.
- `mensajeWhatsApp`: texto que aparece ya escrito al pulsar los botones de WhatsApp.
- `diasAntelacionEncargo`: días mínimos de antelación que permite el formulario de encargos.

## Cómo funciona el formulario de encargos

No hace falta servidor ni correo: al enviarlo se abre WhatsApp con el pedido ya escrito
(nombre, producto, fecha, cantidad y detalles) dirigido al número del negocio. El cliente solo tiene que pulsar «Enviar».

## Qué hay en la carpeta

```
index.html          la web
aviso-legal.html    aviso legal y privacidad
styles.css          diseño y temas de color
main.js             animaciones, horario automático, carta y formulario
lib/manifest.js     ajustes del negocio
lib/gsap*.js        librería de animación (no tocar)
assets/img/         imágenes, favicon e imagen para compartir
.htaccess           evita que Hostinger muestre versiones antiguas tras actualizar
```
