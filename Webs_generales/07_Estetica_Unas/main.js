(function () {
  /* Comportamiento de la web. Todo el contenido está en index.html:
     este archivo solo añade animaciones y detalles (si falla, la web se sigue leyendo). */
  "use strict";

  var data = window.__BRAND__ || {};
  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }

  /* ---------- Navegación ---------- */
  function initNav() {
    var nav = $("[data-nav]");
    if (!nav) return;
    var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var burger = $("[data-burger]");
    var menu = $("[data-menu]");
    if (!burger || !menu) return;
    var set = function (open) {
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      menu.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-abierto", open);
      nav.classList.toggle("is-menu", open);
    };
    burger.addEventListener("click", function () { set(burger.getAttribute("aria-expanded") !== "true"); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { set(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  }

  /* ---------- Anclas con desplazamiento suave (scroll nativo) ---------- */
  function initAnchors() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var off = (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"), 10) || 72) + 8;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  function initReveals() {
    var els = $$("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
    // Red de seguridad: a los 6 s, mostrar lo que siga oculto en pantalla
    setTimeout(function () {
      $$("[data-reveal]:not(.is-in)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.2) el.classList.add("is-in");
      });
    }, 6000);
  }

  /* ---------- Horario: "Abierto ahora" + día de hoy ---------- */
  function aMin(hhmm) { var p = hhmm.split(":"); return (+p[0]) * 60 + (+p[1] || 0); }
  function tramos(str) {
    if (!str) return [];
    return str.split(",").map(function (t) {
      var p = t.split("-"); var a = aMin(p[0]); var b = aMin(p[1]);
      if (b <= a) b += 1440; // cierra pasada la medianoche
      return [a, b, p[0], p[1]];
    });
  }
  function initHorario() {
    var h = data.horario;
    if (!h || h.length !== 7) return;
    var now = new Date();
    var dia = (now.getDay() + 6) % 7; // 0 = lunes
    var min = now.getHours() * 60 + now.getMinutes();
    $$("[data-dia]").forEach(function (li) { li.classList.toggle("is-hoy", +li.getAttribute("data-dia") === dia); });

    var abierto = false, cierra = "";
    tramos(h[dia]).forEach(function (t) { if (min >= t[0] && min < t[1]) { abierto = true; cierra = t[3]; } });
    var ayer = (dia + 6) % 7;
    tramos(h[ayer]).forEach(function (t) { if (t[1] > 1440 && min + 1440 < t[1]) { abierto = true; cierra = t[3]; } });

    var texto;
    if (abierto) {
      texto = "Abierto ahora · hasta las " + cierra;
    } else {
      var prox = "";
      tramos(h[dia]).some(function (t) { if (t[0] > min) { prox = "hoy a las " + t[2]; return true; } return false; });
      for (var i = 1; !prox && i <= 7; i++) {
        var d = (dia + i) % 7; var tt = tramos(h[d]);
        if (tt.length) prox = (i === 1 ? "mañana" : ["el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado", "el domingo"][d]) + " a las " + tt[0][2];
      }
      texto = "Cerrado ahora" + (prox ? " · abrimos " + prox : "");
    }
    $$("[data-estado]").forEach(function (el) {
      el.textContent = texto;
      el.classList.add(abierto ? "is-abierto" : "is-cerrado");
    });
  }

  /* ---------- Contadores ---------- */
  function initCount() {
    var els = $$("[data-count]");
    if (!els.length || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, fin = parseFloat(el.getAttribute("data-count")), dec = (el.getAttribute("data-count").split(".")[1] || "").length;
        var t0 = performance.now(), dur = 1600;
        (function tick(t) {
          var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
          el.textContent = (fin * e).toFixed(dec).replace(".", ",");
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.01 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Tilt 3D sutil (solo ratón) ---------- */
  function initTilt() {
    if (!fineHover) return;
    $$("[data-tilt]").forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      var max = parseFloat(card.getAttribute("data-tilt")) || 6;
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(900px) rotateX(" + (-y * max) + "deg) rotateY(" + (x * max) + "deg)";
        card.style.setProperty("--hx", (x + 0.5) * 100 + "%");
        card.style.setProperty("--hy", (y + 0.5) * 100 + "%");
      });
      card.addEventListener("mouseout", function (e) {
        if (card.contains(e.relatedTarget)) return;
        card.style.transform = "";
      });
    });
  }

  /* ---------- Botones magnéticos ---------- */
  function initMagnetic() {
    if (!fineHover) return;
    $$("[data-magnetic]").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.22 + "px," + (e.clientY - r.top - r.height / 2) * 0.3 + "px)";
      });
      b.addEventListener("mouseout", function (e) { if (!b.contains(e.relatedTarget)) b.style.transform = ""; });
    });
  }

  /* ---------- Degradado que sigue al ratón ---------- */
  function initMouseGradient() {
    var el = $("[data-mouse-gradient]");
    if (!el) return;
    var tx = 50, ty = 40, x = 50, y = 40, running = false;
    function loop() {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      el.style.setProperty("--mx", x.toFixed(2) + "%");
      el.style.setProperty("--my", y.toFixed(2) + "%");
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) requestAnimationFrame(loop); else running = false;
    }
    var host = el.parentElement;
    host.addEventListener("pointermove", function (e) {
      var r = host.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 100; ty = ((e.clientY - r.top) / r.height) * 100;
      if (!running) { running = true; requestAnimationFrame(loop); }
    });
    if (!fineHover) { // en móvil: deriva lenta automática
      var t = 0;
      setInterval(function () { t += 0.02; tx = 50 + Math.sin(t) * 30; ty = 45 + Math.cos(t * 0.8) * 25; if (!running) { running = true; requestAnimationFrame(loop); } }, 60);
    }
  }

  /* ---------- Coordenadas junto al cursor (estilo brutalista) ---------- */
  function initCoords() {
    var el = $("[data-coords]");
    if (!el || !fineHover) return;
    var first = true;
    window.addEventListener("mousemove", function (e) {
      el.style.transform = "translate3d(" + (e.clientX + 16) + "px," + (e.clientY + 18) + "px,0)";
      el.textContent = "[" + e.clientX + ", " + e.clientY + "]";
      if (first) { first = false; el.classList.add("is-ready"); }
    });
  }

  /* ---------- Fecha de hoy (cabecera tipo periódico) ---------- */
  function initFecha() {
    var els = $$("[data-fecha]");
    if (!els.length) return;
    var txt = new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    txt = txt.charAt(0).toUpperCase() + txt.slice(1);
    els.forEach(function (el) { el.textContent = txt; });
  }

  /* ---------- Barra de progreso de lectura ---------- */
  function initProgress() {
    var bar = $("[data-progress]");
    if (!bar) return;
    var upd = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? window.scrollY / h : 0) + ")";
    };
    upd();
    window.addEventListener("scroll", upd, { passive: true });
  }

  /* ---------- Año del pie ---------- */
  function initAnio() { $$("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); }); }

  /* ---------- GSAP: entrada del hero + parallax suave ---------- */
  function initHeroIntro() {
    var items = $$("[data-hero-in]");
    if (!items.length) return;
    gsap.from(items, { y: 36, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, delay: 0.1, clearProps: "transform,opacity" });
  }
  function initParallax() {
    $$("[data-parallax]").forEach(function (el) {
      var amt = Math.min(40, parseFloat(el.getAttribute("data-parallax")) || 30);
      gsap.fromTo(el, { y: -amt / 2 }, {
        y: amt / 2, ease: "none",
        scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: 0.6 }
      });
    });
  }

  function boot() {
    document.documentElement.classList.add("fx");
    safe(initNav, "initNav");
    safe(initAnchors, "initAnchors");
    safe(initReveals, "initReveals");
    safe(initHorario, "initHorario");
    safe(initCount, "initCount");
    safe(initTilt, "initTilt");
    safe(initMagnetic, "initMagnetic");
    safe(initMouseGradient, "initMouseGradient");
    safe(initCoords, "initCoords");
    safe(initFecha, "initFecha");
    safe(initProgress, "initProgress");
    safe(initAnio, "initAnio");
    if (window.gsap && window.ScrollTrigger) {
      try { gsap.registerPlugin(ScrollTrigger); } catch (_) {}
      safe(initHeroIntro, "initHeroIntro");
      safe(initParallax, "initParallax");
    }
    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
