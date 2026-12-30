(function () {
  "use strict";
  var B = window.__BRAND__;
  var $ = function (s) { return document.querySelector(s); };

  /* ---------- Botones de contacto fijos: solo cuando la portada ya no se ve ---------- */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      document.documentElement.classList.toggle("en-portada", e[0].isIntersecting);
    }).observe($(".rotulo .acciones"));
  }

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
    corto.hidden = $("[data-ahora]").hidden = false;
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
