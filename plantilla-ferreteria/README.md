# Plantilla web para ferreterías

Web de una sola página, sin dependencias. Abre `index.html` en el navegador para verla.

## Cómo personalizarla para un cliente

Todo lo que cambia de una tienda a otra está en el bloque `CONFIG`, al principio de `index.html`:

| Campo | Qué es |
|---|---|
| `nombre`, `eslogan`, `descripcion`, `desde` | Nombre, frase principal (las 2 últimas palabras salen en color), texto de presentación y año de apertura |
| `telefono`, `whatsapp`, `email` | Contacto. `whatsapp` va sin `+` ni espacios: `34600000000` |
| `direccion`, `ciudad`, `parking` | Dirección (el mapa y "Cómo llegar" se generan solos). `parking: ""` lo oculta |
| `colores.acento`, `colores.oscuro` | Color principal y color de los fondos oscuros |
| `horario` | Tramos por día. `[]` = cerrado. El aviso "Abierto ahora / Cerrado" se calcula solo |
| `cifras`, `necesidades`, `servicios`, `categorias`, `marcas` | Listas de cada sección. Una lista vacía `[]` oculta esa parte |
| `redes` | Instagram / Facebook. Vacío = no se muestra |

Iconos disponibles para las listas: `llave`, `gota`, `rodillo`, `rayo`, `taladro`, `candado`, `tijera`, `afilar`, `camion`, `caja`, `martillo`, `tuerca`, `hoja`, `casa`.

## Antes de entregar
- Revisar que las cifras, precios y marcas sean reales para esa tienda.
- Completar los textos legales del pie (aviso legal, privacidad, cookies).
