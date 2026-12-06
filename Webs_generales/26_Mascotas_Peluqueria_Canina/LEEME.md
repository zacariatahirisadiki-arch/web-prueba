# Tu Tienda de Mascotas — web genérica de tienda de mascotas y peluquería canina

Web estática lista para subir a Hostinger o a cualquier hosting. No hay que instalar nada.

- **Ver en local:** abre `index.html` con doble clic.
- **Publicar:** sube **todo el contenido de esta carpeta**, incluido `.htaccess` (que está oculto), a `public_html` desde el Administrador de archivos de Hostinger.

## Qué cambiar para cada cliente

Usa **Buscar y reemplazar** en `index.html`:

| Dato de ejemplo | Qué es |
|---|---|
| `Tu Tienda de Mascotas` | Nombre del negocio (también en `lib/manifest.js`) |
| `Tu` + `Mascotas` | Logotipo de texto (menú y pie) |
| `600 000 000` / `+34600000000` | Teléfono |
| `34600000000` | Número de WhatsApp con prefijo 34, sin `+` (también en `lib/manifest.js`) |
| `Calle Ejemplo, 12` / `00000 Tu Ciudad` / `Tu Ciudad` | Dirección y ciudad |
| `hola@tunegocio.es` | Email |
| `@tunegocio` | Instagram |
| `Puerta del Sol, Madrid` | Ubicación del mapa (pon la dirección real) |

- **Precios, servicios, textos y opiniones:** están escritos tal cual en `index.html`.
- **Horario:** cámbialo en `index.html` (sección «Horario») **y** en `lib/manifest.js`. Este último es el que calcula el aviso «Abierto ahora / Cerrado».
- **Colores y tipografías:** `styles.css`, bloque `:root` del principio.
- **Fotos:** guárdalas en `assets/img/` en formato `.webp`.
- **Caché:** cada vez que cambies `styles.css` o `main.js`, sube el número `?v=20261206` en `index.html` (por ejemplo, a la fecha de hoy). Así nadie verá la versión antigua.

Estilo de esta web: **Revista alegre: crema, amarillo girasol y marrón chocolate, portada con titulares, índice de servicios y capitular**.