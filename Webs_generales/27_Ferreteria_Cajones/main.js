(function () {
  "use strict";
  var B = window.__BRAND__;
  var $ = function (s) { return document.querySelector(s); };
  var suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Cajones de productos ---------- */
  var frentes = [].slice.call(document.querySelectorAll(".frente"));
  var ancha = matchMedia("(min-width: 900px)");

  function abrir(btn, si) {
    btn.setAttribute("aria-expanded", si);
    btn.closest(".mueble").classList.toggle("cerrado", !si);
  }
  function ajustar() {
    // En pantalla ancha están todos abiertos; en el móvil, solo el primero.
    frentes.forEach(function (b, i) {
      abrir(b, ancha.matches || i === 0);
      b.disabled = ancha.matches;
    });
  }
  ajustar();
  ancha.addEventListener("change", ajustar);
  frentes.forEach(function (b) {
    b.addEventListener("click", function () {
      abrir(b, b.getAttribute("aria-expanded") !== "true");
    });
  });
  function abrirDesdeEnlace(id) {
    var b = id && document.querySelector("#" + CSS.escape(id) + " .frente");
    if (b) abrir(b, true);
  }
  document.querySelectorAll(".cajon").forEach(function (a) {
    a.addEventListener("click", function () { abrirDesdeEnlace(a.hash.slice(1)); });
  });
  abrirDesdeEnlace(location.hash.slice(1));
  // Las animaciones de los cajones se activan después de colocarlos.
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { document.documentElement.classList.add("listo"); });
  });

  /* ---------- Botones flotantes: en pantalla ancha, solo tras la portada ---------- */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      document.documentElement.classList.toggle("en-portada", e[0].isIntersecting);
    }).observe($(".rotulo .acciones").parentNode);
  }

  /* ---------- Pregunta si lo tenemos ---------- */
  var form = $(".pregunta form"), campo = $("#busca"), error = $("#error"), vista = $("#vista");

  function limpio() { return campo.value.trim().replace(/[.\s]+$/, ""); }
  function pintar() {
    var t = limpio();
    vista.hidden = !t;
    if (t) {
      vista.textContent = texto(t);
      error.textContent = "";
      campo.removeAttribute("aria-invalid");
    }
  }
  function texto(t) { return "Hola, " + B.nombre + ". Estoy buscando: " + t + ". ¿Lo tenéis?"; }

  campo.addEventListener("input", pintar);
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var t = limpio();
    if (!t) {
      error.textContent = "Escribe qué buscas y lo mandamos por WhatsApp.";
      campo.setAttribute("aria-invalid", "true");
      campo.focus();
      return;
    }
    window.open("https://wa.me/" + B.whatsapp + "?text=" + encodeURIComponent(texto(t)), "_blank", "noopener");
  });
  document.querySelectorAll(".pieza").forEach(function (p) {
    p.addEventListener("click", function () {
      campo.value = p.dataset.busca;
      pintar();
      $("#pregunta").scrollIntoView({ behavior: suave ? "smooth" : "auto" });
      // El foco va al botón, no al texto, para que no salte el teclado del móvil.
      form.querySelector("button").focus({ preventScroll: true });
    });
  });
  pintar();

  /* ---------- Horario, siempre con la hora de Madrid ---------- */
  var DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
  var turnos = B.horario.map(function (h) {
    return h ? h.split(",").map(function (t) {
      return t.split("-").map(function (x) { var p = x.trim().split(":"); return p[0] * 60 + +p[1]; });
    }) : [];
  });
  function hora(m) { return Math.floor(m / 60) + ":" + ("0" + m % 60).slice(-2); }
  function alas(m) { return (Math.floor(m / 60) === 1 ? "a la " : "a las ") + hora(m); }

  function ahora() {
    var o = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    return { d: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(o.weekday), m: o.hour * 60 + +o.minute };
  }
  function estado() {
    var n = ahora(), i, k, t;
    for (i = 0; i < turnos[n.d].length; i++) {
      t = turnos[n.d][i];
      if (n.m >= t[0] && n.m < t[1]) return { si: true, d: n.d, txt: "Cerramos " + alas(t[1]) };
    }
    for (k = 0; k < 8; k++) {
      var d = (n.d + k) % 7;
      for (i = 0; i < turnos[d].length; i++) {
        t = turnos[d][i];
        if (k === 0 && t[0] <= n.m) continue;
        var cuando = k === 0 ? "hoy" : k === 1 ? "mañana" : "el " + DIAS[d].toLowerCase();
        return { si: false, d: n.d, txt: "Abrimos " + cuando + " " + alas(t[0]) };
      }
    }
    return { si: false, d: n.d, txt: "Llámanos para saber cuándo abrimos" };
  }
  var lista = $("[data-dias]");
  lista.textContent = "";
  DIAS.forEach(function (nombre, i) {
    var li = document.createElement("li"), a = document.createElement("span"), b = document.createElement("span");
    a.textContent = nombre;
    b.textContent = turnos[i].map(function (t) { return hora(t[0]) + "–" + hora(t[1]); }).join(" y ") || "Cerrado";
    li.append(a, b);
    lista.append(li);
  });
  function reloj() {
    var e = estado(), corto = $("[data-estado-corto]"), abierto = e.si ? "Abierto ahora" : "Cerrado";
    $("[data-estado]").textContent = abierto;
    $("[data-detalle]").textContent = e.txt + ".";
    corto.hidden = false;
    corto.textContent = abierto + ". " + e.txt;
    document.documentElement.dataset.abierto = e.si ? "si" : "no";
    [].forEach.call(lista.children, function (li, i) {
      if (i === e.d) li.setAttribute("aria-current", "date"); else li.removeAttribute("aria-current");
    });
  }
  reloj();
  setInterval(reloj, 20000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) reloj(); });
})();
