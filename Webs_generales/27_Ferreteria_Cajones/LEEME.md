# Ferretería «Los cajones»: plantilla

Web estática de una página. No hay que instalar nada: abre `index.html` con doble clic.

## Enseñarla con el nombre de cada ferretería
Añade el nombre y el color al enlace, sin tocar ningún archivo:

`index.html?nombre=Ferretería Paco&color=azul`

Colores: `verde`, `azul`, `rojo`, `gris`. Solo cambia lo que se ve: el teléfono, la dirección y el horario siguen siendo los de ejemplo.

## Personalizarla para un cliente
Buscar y reemplazar en `index.html`:

| Dato de ejemplo | Qué es |
|---|---|
| `Ferretería El Tornillo` y `Ferretería El&nbsp;Tornillo` | Nombre (también en `lib/manifest.js`) |
| `600 000 000` / `+34600000000` | Teléfono |
| `34600000000` | WhatsApp, con 34 y sin `+` (también en `lib/manifest.js`) |
| `Calle Ejemplo 1` y `Calle Ejemplo&nbsp;1` | Dirección |
| `Calle%20Ejemplo%201%2C%20Alcorc%C3%B3n%2C%20Madrid` | Dirección del botón «Cómo llegar» |
| `Alcorcón` | Ciudad |

- **Horario:** en `lib/manifest.js` (lista de días y aviso «Abierto ahora / Cerrado», con la hora de Madrid). Copia el mismo horario en `openingHours` y en la lista de días de `index.html`, que es lo que lee Google.
- **Color:** en `styles.css`, cambia `--marca` y `--acento`. Lo demás se calcula solo. Cambia también `theme-color` en `index.html`.
- **Confirma con el cliente** los productos de cada cajón y los textos de servicios (copia de llaves, bombines, asesoramiento): son de ejemplo.
- **Al entregar:** borra `lib/demo.js` y su línea `<script>` en `index.html`, y sube el número `?v=` de los archivos que cambies.

## Publicar
Sube todo el contenido de la carpeta, incluido `.htaccess` (está oculto), a `public_html`.

Las piezas en 3D de `assets/img/` están hechas para esta plantilla. Letra: Sofia Sans, licencia libre (`assets/fonts/OFL.txt`).
