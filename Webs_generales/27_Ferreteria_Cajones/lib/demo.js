/* SOLO PARA ENSEÑAR LA PLANTILLA. Bórralo al entregar la web a un cliente
   (este archivo y su línea <script> en index.html).
   Cambia nombre y color desde el enlace, sin tocar nada:
     index.html?nombre=Ferretería Paco&color=azul
   Colores: verde, azul, rojo, gris */
(function () {
  "use strict";
  var q = new URLSearchParams(location.search);
  var nombre = (q.get("nombre") || "").trim().slice(0, 60);
  var color = q.get("color");
  if (/^(verde|azul|rojo|gris)$/.test(color || "")) {
    document.documentElement.dataset.color = color;
  }
  if (nombre) {
    document.title = document.title.replace(window.__BRAND__.nombre, nombre);
    window.__BRAND__.nombre = nombre;
    document.querySelectorAll("[data-nombre]").forEach(function (el) { el.textContent = nombre; });
  }
})();
