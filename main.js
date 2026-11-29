(function () { /* Carnicería Al Baraka — interacciones (IIFE, sin módulos) */
  'use strict';

  var B = window.__BRAND__ || {};
  var WA = B.whatsapp || '34600000000';
  var root = document.documentElement;

  function safe(fn, name) {
    try { fn(); } catch (e) { if (window.console) console.warn('[init ' + name + ']', e); }
  }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function euros(n) { return n.toFixed(2).replace('.', ',') + ' €'; }
  function kg(n) { return (n % 1 === 0 ? n.toFixed(0) : n.toFixed(1).replace('.', ',')) + ' kg'; }

  /* ---------- Splash ---------- */
  function initSplash() {
    var s = $('.splash');
    function hide() {
      if (s) s.classList.add('is-hidden');
      root.classList.add('is-ready');
      document.body.classList.add('is-ready');
    }
    if (document.readyState === 'complete') setTimeout(hide, 900);
    else window.addEventListener('load', function () { setTimeout(hide, 700); });
    setTimeout(hide, 3000); // red de seguridad
  }

  /* ---------- Navegación ---------- */
  function initNav() {
    var nav = $('.nav'), toggle = $('.nav-toggle'), menu = $('#menu'), wa = $('.wa-float');
    function onScroll() {
      var y = window.scrollY;
      nav.classList.toggle('is-scrolled', y > 40);
      if (wa) wa.classList.toggle('is-visible', y > window.innerHeight * 0.6);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    // Ocultar el botón flotante mientras se rellena el pedido (no tapa los +)
    var form = $('#pedido-form');
    if (wa && form && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { wa.classList.toggle('is-away', en[0].isIntersecting); }, { threshold: 0 }).observe(form);
    }
    function close() {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
      document.body.style.overflow = '';
    }
    toggle.addEventListener('click', function () {
      var open = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------- Reveal al hacer scroll ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () { els.forEach(function (el) { el.classList.add('is-in'); }); }, 6000);
  }

  /* ---------- Contadores ---------- */
  function initCounters() {
    $$('[data-count-to]').forEach(function (el) {
      var to = parseFloat(el.getAttribute('data-count-to'));
      var start = null, dur = 1600;
      el.textContent = '0';
      function step(t) {
        if (!start) start = t;
        var p = Math.min((t - start) / dur, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      setTimeout(function () { requestAnimationFrame(step); }, 1500);
    });
  }

  /* ---------- Abierto / cerrado ahora ---------- */
  function initEstado() {
    var h = B.horario; if (!h) return;
    var now = new Date(), d = now.getDay(), t = now.getHours() + now.getMinutes() / 60;
    var tramos = h[d] || [], abierto = null;
    tramos.forEach(function (r) { if (t >= r[0] && t < r[1]) abierto = r; });
    function fmt(x) { var hh = Math.floor(x), mm = Math.round((x - hh) * 60); return hh + ':' + (mm < 10 ? '0' : '') + mm; }
    function siguiente() {
      for (var i = 0; i < 8; i++) {
        var dd = (d + i) % 7, ts = h[dd] || [];
        for (var j = 0; j < ts.length; j++) {
          if (i > 0 || ts[j][0] > t) {
            var nombres = ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'];
            return (i === 0 ? 'hoy' : i === 1 ? 'mañana' : nombres[dd]) + ' a las ' + fmt(ts[j][0]);
          }
        }
      }
      return '';
    }
    var corto = $('[data-estado]'), dot = $('[data-estado-dot]'), largo = $('[data-estado-largo]');
    if (abierto) {
      corto.textContent = 'Abierto ahora · hasta las ' + fmt(abierto[1]);
      dot.classList.add('is-open');
      largo.innerHTML = '<b>Abierto ahora.</b> Cerramos a las ' + fmt(abierto[1]) + '.';
    } else {
      var sig = siguiente();
      corto.textContent = 'Cerrado · abrimos ' + sig.replace(' a las ', ' ');
      dot.classList.add('is-closed');
      largo.innerHTML = '<b class="cerrado-txt">Ahora cerrado.</b> Volvemos ' + sig + '.';
    }
    var fila = $('.dias li[data-dia="' + d + '"]');
    if (fila) fila.classList.add('hoy');
  }

  /* ---------- Showcase: scroll horizontal fijado (solo escritorio) ---------- */
  function initShowcase() {
    var sec = $('.showcase'), track = $('.showcase-track');
    if (!sec || !track) return;
    var mq = window.matchMedia('(min-width: 961px)');
    var dist = 0, ticking = false;

    function measure() {
      if (!mq.matches) {
        sec.classList.remove('is-pinned'); sec.style.removeProperty('--pin-h'); track.style.transform = '';
        return;
      }
      sec.classList.add('is-pinned');
      dist = Math.max(0, track.scrollWidth - window.innerWidth);
      sec.style.setProperty('--pin-h', (window.innerHeight + dist) + 'px');
      update();
    }
    function update() {
      ticking = false;
      if (!mq.matches) return;
      var r = sec.getBoundingClientRect();
      var total = sec.offsetHeight - window.innerHeight;
      var p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 0;
      track.style.transform = 'translate3d(' + (-dist * p) + 'px,0,0)';
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', measure);
    if (mq.addEventListener) mq.addEventListener('change', measure);
    measure();
    window.addEventListener('load', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  }

  /* ---------- Tilt 3D en tarjetas ---------- */
  function initTilt() {
    if (!window.matchMedia('(hover: hover)').matches) return;
    $$('[data-tilt]').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.classList.add('is-tilting');
        c.style.setProperty('--mx', (x * 100) + '%');
        c.style.setProperty('--my', (y * 100) + '%');
        c.style.setProperty('--ry', ((x - 0.5) * 12) + 'deg');
        c.style.setProperty('--rx', ((0.5 - y) * 10) + 'deg');
      });
      c.addEventListener('pointerleave', function () {
        c.classList.remove('is-tilting');
        c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- Tarjetas que giran (táctil) ---------- */
  function initFlips() {
    $$('.flip').forEach(function (f) {
      f.addEventListener('click', function () { f.classList.toggle('is-flipped'); });
    });
  }

  /* ---------- Pedido por WhatsApp ---------- */
  var pedido = {};
  function initPedido() {
    var form = $('#pedido-form'); if (!form) return;
    var lineas = $$('.linea', form), totalEl = $('[data-total]', form);
    var err = $('.pedido-error', form), ok = $('.pedido-ok', form), nombre = form.elements.nombre;
    var lastUrl = '';

    function render() {
      var total = 0;
      lineas.forEach(function (l) {
        var id = l.getAttribute('data-id'), q = pedido[id] || 0;
        $('output', l).textContent = kg(q);
        l.classList.toggle('has-qty', q > 0);
        total += q * parseFloat(l.getAttribute('data-precio'));
      });
      totalEl.textContent = euros(total);
    }
    function change(id, delta) {
      var q = Math.max(0, Math.min(20, (pedido[id] || 0) + delta));
      pedido[id] = Math.round(q * 10) / 10;
      var l = $('.linea[data-id="' + id + '"]', form);
      if (l) { l.classList.remove('bump'); void l.offsetWidth; l.classList.add('bump'); }
      err.hidden = true;
      render();
    }
    lineas.forEach(function (l) {
      var id = l.getAttribute('data-id');
      $$('[data-step]', l).forEach(function (b) {
        b.addEventListener('click', function () { change(id, parseInt(b.getAttribute('data-step'), 10) * 0.5); });
      });
    });

    // Botones "Añadir" del mostrador
    $$('[data-add]').forEach(function (b) {
      b.addEventListener('click', function () {
        change(b.getAttribute('data-add'), 1);
        b.classList.add('is-added'); b.textContent = '✓ Añadido';
        setTimeout(function () { b.classList.remove('is-added'); b.textContent = 'Añadir'; }, 1600);
      });
    });

    nombre.addEventListener('input', function () { nombre.classList.remove('is-invalid'); err.hidden = true; });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var items = lineas.filter(function (l) { return (pedido[l.getAttribute('data-id')] || 0) > 0; });
      if (!items.length) { err.textContent = 'Añade al menos un producto con los botones +.'; err.hidden = false; return; }
      if (!nombre.value.trim()) { err.textContent = 'Escribe tu nombre para preparar el pedido.'; err.hidden = false; nombre.classList.add('is-invalid'); nombre.focus(); return; }

      var msg = 'Hola Al Baraka, soy ' + nombre.value.trim() + '. Quiero hacer este pedido:\n\n';
      items.forEach(function (l) {
        var q = pedido[l.getAttribute('data-id')];
        msg += '• ' + kg(q) + ' de ' + $('.linea-nombre', l).firstChild.textContent.trim() + '\n';
      });
      msg += '\nRecogida: ' + form.elements.cuando.value;
      if (form.elements.notas.value.trim()) msg += '\nIndicaciones: ' + form.elements.notas.value.trim();
      msg += '\nTotal aproximado: ' + totalEl.textContent + '\n\nGracias.';

      lastUrl = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
      window.open(lastUrl, '_blank', 'noopener');
      ok.hidden = false;
      $('[data-wa-retry]', ok).setAttribute('href', lastUrl);
    });

    $('[data-wa-retry]', ok).setAttribute('target', '_blank');
    $('[data-reset]', ok).addEventListener('click', function () {
      pedido = {}; form.reset(); ok.hidden = true; render();
    });
    render();
  }

  function initAnio() { var a = $('#anio'); if (a) a.textContent = new Date().getFullYear(); }

  function boot() {
    safe(initSplash, 'splash');
    safe(initNav, 'nav');
    safe(initReveal, 'reveal');
    safe(initCounters, 'counters');
    safe(initEstado, 'estado');
    safe(initShowcase, 'showcase');
    safe(initTilt, 'tilt');
    safe(initFlips, 'flips');
    safe(initPedido, 'pedido');
    safe(initAnio, 'anio');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
