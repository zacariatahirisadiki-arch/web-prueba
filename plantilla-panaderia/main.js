/* =============================================================
   PLANTILLA PANADERÍA — main.js
   Todo el contenido está escrito en index.html: este archivo solo
   añade movimiento y comodidades. Si falla, la web se sigue leyendo.
   ============================================================= */
(function () {
  "use strict";

  var data = window.__BRAND__ || {};
  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn("[" + name + "]", e); }
  }

  function numeroWhatsApp() {
    return (document.body.getAttribute("data-whatsapp") || "").replace(/\D/g, "");
  }
  function enlaceWhatsApp(texto) {
    var url = "https://wa.me/" + numeroWhatsApp();
    return texto ? url + "?text=" + encodeURIComponent(texto) : url;
  }

  /* ---------- Pantalla de entrada ---------- */
  function initSplash() {
    var splash = $("[data-splash]");
    if (!splash) return;
    var hecho = false;
    var ocultar = function () {
      if (hecho) return;
      hecho = true;
      splash.classList.add("is-out");
      setTimeout(function () { splash.style.display = "none"; }, 1400);
    };
    if (document.readyState === "complete") setTimeout(ocultar, 500);
    else window.addEventListener("load", function () { setTimeout(ocultar, 350); });
    setTimeout(ocultar, 2600);   // nunca esperar más de esto
  }

  /* ---------- Enlaces de WhatsApp ---------- */
  function initWhatsApp() {
    if (!numeroWhatsApp()) return;
    var href = enlaceWhatsApp(data.mensajeWhatsApp || "");
    $$("[data-wa]").forEach(function (a) { a.setAttribute("href", href); });
  }

  /* ---------- Navegación ---------- */
  function initNav() {
    var nav = $("[data-nav]");
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle("is-solid", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Resalta la sección en la que estás
    var enlaces = $$(".nav-links a[href^='#']");
    if (!("IntersectionObserver" in window) || !enlaces.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        enlaces.forEach(function (a) {
          a.classList.toggle("is-actual", a.getAttribute("href") === "#" + e.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    enlaces.forEach(function (a) {
      var s = document.getElementById(a.getAttribute("href").slice(1));
      if (s) io.observe(s);
    });
  }

  function initMenuMovil() {
    var boton = $("[data-menu-toggle]");
    var menu = $("[data-menu]");
    if (!boton || !menu) return;
    var abierto = false;

    function abrir() {
      abierto = true;
      menu.hidden = false;
      void menu.offsetWidth;   // fuerza el reflow para animar
      menu.classList.add("is-open");
      document.body.classList.add("menu-abierto");
      boton.setAttribute("aria-expanded", "true");
      boton.setAttribute("aria-label", "Cerrar menú");
      var primero = $("a", menu);
      if (primero) primero.focus({ preventScroll: true });
    }
    function cerrar(devolverFoco) {
      if (!abierto) return;
      abierto = false;
      menu.classList.remove("is-open");
      document.body.classList.remove("menu-abierto");
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-label", "Abrir menú");
      setTimeout(function () { if (!abierto) menu.hidden = true; }, 450);
      if (devolverFoco) boton.focus();
    }

    boton.addEventListener("click", function () { abierto ? cerrar(false) : abrir(); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) cerrar(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrar(true); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 960) cerrar(false); });
  }

  /* ---------- Apariciones al hacer scroll ---------- */
  function initReveals() {
    var items = $$(".reveal");
    if (!items.length) return;

    // Escalonado suave entre hermanos de una misma rejilla
    items.forEach(function (el) {
      var padre = el.parentElement;
      var hermanos = Array.prototype.filter.call(padre.children, function (c) { return c.classList.contains("reveal"); });
      if (hermanos.length > 1) el.style.setProperty("--delay", (hermanos.indexOf(el) * 0.09).toFixed(2) + "s");
    });

    var mostrar = function (el) { el.classList.add("is-visible"); };
    if (!("IntersectionObserver" in window)) { items.forEach(mostrar); return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { mostrar(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });

    // Red de seguridad: a los 6 s, todo lo que esté en pantalla se muestra
    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) mostrar(el);
      });
    }, 6000);
  }

  /* ---------- Horario: hoy + abierto/cerrado ---------- */
  var NOMBRES_DIA = ["", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

  function horaLocal() {
    // Día (1=lunes … 7=domingo) y minutos desde medianoche en la zona del local
    var ahora = new Date();
    try {
      var partes = new Intl.DateTimeFormat("en-GB", {
        timeZone: data.zonaHoraria || undefined,
        weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(ahora);
      var p = {};
      partes.forEach(function (x) { p[x.type] = x.value; });
      var dias = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
      return { dia: dias[p.weekday], min: (parseInt(p.hour, 10) % 24) * 60 + parseInt(p.minute, 10) };
    } catch (e) {
      var d = ahora.getDay() || 7;
      return { dia: d, min: ahora.getHours() * 60 + ahora.getMinutes() };
    }
  }

  function leerHorario(tabla) {
    // Lee las franjas escritas en la tabla del HTML: "7:30 – 14:30 · 17:00 – 20:30"
    var porDia = {};
    $$("tr[data-dias]", tabla).forEach(function (fila) {
      var celda = $("td", fila);
      var texto = celda ? celda.textContent : "";
      var franjas = [];
      var re = /(\d{1,2})[:.h](\d{2})\s*[–—-]\s*(\d{1,2})[:.h](\d{2})/g;
      var m;
      while ((m = re.exec(texto))) {
        franjas.push({ abre: +m[1] * 60 + +m[2], cierra: +m[3] * 60 + +m[4] });
      }
      fila.getAttribute("data-dias").split(",").forEach(function (d) {
        porDia[parseInt(d, 10)] = { franjas: franjas, fila: fila };
      });
    });
    return porDia;
  }

  function fmt(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return h + ":" + (m < 10 ? "0" : "") + m;
  }

  function initHorario() {
    var tabla = $("[data-horario]");
    if (!tabla) return;
    var horario = leerHorario(tabla);
    var t = horaLocal();
    if (horario[t.dia]) horario[t.dia].fila.classList.add("is-hoy");

    var estado = $("[data-estado]");
    var texto = $("[data-estado-texto]");
    if (!estado || !texto) return;

    var hoy = (horario[t.dia] || { franjas: [] }).franjas;
    var actual = hoy.filter(function (f) { return t.min >= f.abre && t.min < f.cierra; })[0];
    if (actual) {
      estado.setAttribute("data-abierto", "si");
      var quedan = actual.cierra - t.min;
      texto.textContent = quedan <= 45
        ? "Abierto · cerramos en " + quedan + " min"
        : "Abierto ahora · hasta las " + fmt(actual.cierra);
      return;
    }

    estado.setAttribute("data-abierto", "no");
    var luego = hoy.filter(function (f) { return f.abre > t.min; })[0];
    if (luego) { texto.textContent = "Cerrado ahora · abrimos a las " + fmt(luego.abre); return; }

    for (var i = 1; i <= 7; i++) {
      var d = ((t.dia - 1 + i) % 7) + 1;
      var fr = (horario[d] || { franjas: [] }).franjas;
      if (fr.length) {
        texto.textContent = i === 1
          ? "Cerrado · mañana abrimos a las " + fmt(fr[0].abre)
          : "Cerrado · abrimos el " + NOMBRES_DIA[d] + " a las " + fmt(fr[0].abre);
        return;
      }
    }
  }

  /* ---------- Carta con pestañas ---------- */
  function initCarta() {
    var carta = $("[data-carta]");
    if (!carta) return;
    var tabs = $$("[role='tab']", carta);
    var indicador = $(".carta-indicador", carta);
    if (!tabs.length) return;

    function moverIndicador(tab) {
      if (!indicador) return;
      indicador.style.setProperty("--ind-w", tab.offsetWidth + "px");
      indicador.style.setProperty("--ind-x", tab.offsetLeft + "px");
    }
    function activar(tab, foco) {
      tabs.forEach(function (t) {
        var sel = t === tab;
        t.setAttribute("aria-selected", sel ? "true" : "false");
        t.tabIndex = sel ? 0 : -1;
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.classList.toggle("is-activa", sel);
      });
      moverIndicador(tab);
      if (foco) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { activar(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") n = tabs[0];
        if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); activar(n, true); }
      });
    });

    activar(tabs[0], false);
    window.addEventListener("resize", function () {
      var sel = $("[aria-selected='true']", carta);
      if (sel) moverIndicador(sel);
    });
    // Las fuentes cambian el ancho de las pestañas al cargar
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        var sel = $("[aria-selected='true']", carta);
        if (sel) moverIndicador(sel);
      });
    }
  }

  /* ---------- Inclinación 3D suave ---------- */
  function initTilt() {
    if (!fineHover) return;
    $$("[data-tilt]").forEach(function (el) {
      if (el.dataset.tiltListo) return;
      el.dataset.tiltListo = "1";
      var max = el.classList.contains("horno") ? 5 : 6;
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", (x * max * 2).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-y * max * 2).toFixed(2) + "deg");
      });
      el.addEventListener("mouseout", function (e) {
        if (el.contains(e.relatedTarget)) return;
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- Contadores ---------- */
  function initContadores() {
    var nums = $$("[data-contar]");
    if (!nums.length || !("IntersectionObserver" in window)) return;

    function contar(el) {
      if (el.dataset.contado) return;
      el.dataset.contado = "1";
      var fin = parseInt(el.getAttribute("data-contar"), 10) || 0;
      var dur = 1600, t0 = null;
      function paso(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var e = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(fin * e).toString();
        if (p < 1) requestAnimationFrame(paso);
        else el.textContent = String(fin);
      }
      requestAnimationFrame(paso);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { contar(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.01 });
    nums.forEach(function (el) { io.observe(el); });

    // Si por lo que sea no se ha contado, que muestre la cifra final
    setTimeout(function () {
      nums.forEach(function (el) { if (!el.dataset.contado) el.textContent = el.getAttribute("data-contar"); });
    }, 15000);
  }

  /* ---------- Línea del proceso (madrugada) ---------- */
  function initProceso() {
    var seccion = $("[data-proceso]");
    var linea = $("[data-proceso-linea]");
    if (!seccion || !linea) return;
    var pasos = $$(".paso", seccion);
    var lista = $(".pasos", seccion);
    var horizontal = window.matchMedia("(min-width: 960px)");

    function pintar(p) {
      p = Math.max(0, Math.min(1, p));
      linea.style.transform = (horizontal.matches ? "scaleX(" : "scaleY(") + p.toFixed(3) + ")";
      pasos.forEach(function (paso, i) {
        var umbral = pasos.length > 1 ? i / (pasos.length - 1) : 0;
        paso.classList.toggle("is-activo", p >= umbral - 0.02);
      });
    }

    seccion.setAttribute("data-proceso-listo", "");
    pintar(0);

    if (window.gsap && window.ScrollTrigger) {
      window.ScrollTrigger.create({
        trigger: lista,
        start: "top 78%",
        end: "bottom 52%",
        onUpdate: function (self) { pintar(self.progress); },
        onRefresh: function (self) { pintar(self.progress); }
      });
    } else {
      var calcular = function () {
        var r = lista.getBoundingClientRect();
        var vh = window.innerHeight;
        var inicio = vh * 0.78, fin = vh * 0.52;
        var total = r.height + (inicio - fin);
        pintar((inicio - r.top) / total);
      };
      calcular();
      window.addEventListener("scroll", calcular, { passive: true });
      window.addEventListener("resize", calcular);
    }
  }

  /* ---------- Parallax suave en portada ---------- */
  function initParallax() {
    if (!window.gsap || !window.ScrollTrigger) return;
    var hero = $(".hero");
    if (!hero) return;
    window.gsap.to(".sello", {
      y: -36, ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 }
    });
    window.gsap.to(".hero-luz", {
      y: 40, ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 }
    });
  }

  /* ---------- Formulario de encargos → WhatsApp ---------- */
  function initEncargo() {
    var form = $("[data-encargo]");
    if (!form) return;
    var ok = $("[data-encargo-ok]", form);
    var fecha = form.elements.fecha;

    var dias = parseInt(data.diasAntelacionEncargo, 10);
    if (isNaN(dias)) dias = 2;
    var minimo = new Date();
    minimo.setHours(0, 0, 0, 0);
    minimo.setDate(minimo.getDate() + dias);
    var iso = function (d) {
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    };
    if (fecha) fecha.min = iso(minimo);

    function marcar(nombre, mal) {
      var campo = form.elements[nombre] && form.elements[nombre].closest(".campo");
      if (campo) campo.classList.toggle("is-error", mal);
      if (form.elements[nombre]) form.elements[nombre].setAttribute("aria-invalid", mal ? "true" : "false");
      return !mal;
    }
    function validar() {
      var v = true;
      v = marcar("nombre", !form.elements.nombre.value.trim()) && v;
      v = marcar("producto", !form.elements.producto.value) && v;
      var f = fecha.value ? new Date(fecha.value + "T00:00:00") : null;
      v = marcar("fecha", !f || isNaN(f) || f < minimo) && v;
      return v;
    }

    ["nombre", "producto", "fecha"].forEach(function (n) {
      var el = form.elements[n];
      if (!el) return;
      el.addEventListener("change", function () {
        if (el.closest(".campo").classList.contains("is-error")) validar();
      });
      el.addEventListener("input", function () {
        if (el.closest(".campo").classList.contains("is-error")) validar();
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (ok) ok.textContent = "";
      if (!validar()) {
        var primero = $(".is-error input, .is-error select", form);
        if (primero) primero.focus();
        return;
      }
      var el = form.elements;
      var fechaTexto = new Date(el.fecha.value + "T00:00:00").toLocaleDateString("es-ES", {
        weekday: "long", day: "numeric", month: "long"
      });
      var lineas = [
        "Hola, soy " + el.nombre.value.trim() + ". Me gustaría hacer un encargo:",
        "",
        "• Producto: " + el.producto.value,
        "• Para el " + fechaTexto
      ];
      if (el.cantidad.value) lineas.push("• Cantidad: " + el.cantidad.value);
      if (el.notas.value.trim()) lineas.push("• Detalles: " + el.notas.value.trim());
      lineas.push("", "¡Gracias!");

      var url = enlaceWhatsApp(lineas.join("\n"));
      var ventana = window.open(url, "_blank");
      if (ventana) { try { ventana.opener = null; } catch (_) {} }
      else window.location.href = url;

      if (ok) ok.textContent = "Listo: se ha abierto WhatsApp con tu encargo. Solo falta pulsar enviar.";
    });
  }

  /* ---------- Botón flotante de WhatsApp ---------- */
  function initWaFlotante() {
    var boton = $("[data-wa-flotante]");
    var hero = $(".hero");
    if (!boton) return;
    if (!hero || !("IntersectionObserver" in window)) { boton.classList.add("is-visible"); return; }
    var io = new IntersectionObserver(function (entries) {
      boton.classList.toggle("is-visible", !entries[0].isIntersecting);
    }, { threshold: 0, rootMargin: "-60% 0px 0px 0px" });
    io.observe(hero);
  }

  function initAnio() {
    $$("[data-anio]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  /* ---------- Arranque ---------- */
  function boot() {
    safe(initSplash, "initSplash");
    safe(initWhatsApp, "initWhatsApp");
    safe(initNav, "initNav");
    safe(initMenuMovil, "initMenuMovil");
    safe(initHorario, "initHorario");
    safe(initCarta, "initCarta");
    safe(initReveals, "initReveals");
    safe(initTilt, "initTilt");
    safe(initContadores, "initContadores");
    safe(initEncargo, "initEncargo");
    safe(initWaFlotante, "initWaFlotante");
    safe(initAnio, "initAnio");

    if (window.gsap && window.ScrollTrigger) {
      try { window.gsap.registerPlugin(window.ScrollTrigger); } catch (_) {}
    }
    safe(initProceso, "initProceso");
    if (!reduced) safe(initParallax, "initParallax");

    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
