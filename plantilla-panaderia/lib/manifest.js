/* =============================================================
   Ajustes del negocio que usa el JavaScript.
   ✏️ EDITAR al personalizar para cada panadería.
   (El número de WhatsApp se cambia en index.html → <body data-whatsapp="…">)
   ============================================================= */
(function () {
  "use strict";
  window.__BRAND__ = {
    nombre: "Obrador La Espiga",

    // Zona horaria del local: el aviso "Abierto ahora" se calcula con la hora de aquí.
    zonaHoraria: "Europe/Madrid",

    // Mensaje que aparece escrito al pulsar cualquier botón de WhatsApp.
    mensajeWhatsApp: "Hola, os escribo desde la web. Quería preguntaros…",

    // Días mínimos de antelación para los encargos (el formulario no deja elegir antes).
    diasAntelacionEncargo: 2
  };
})();
