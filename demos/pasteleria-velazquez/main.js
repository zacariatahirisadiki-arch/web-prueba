(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Datos ---------- */
  const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const { nombre: TIENDA, horario: HORARIO } = JSON.parse($("#datos").textContent);

  /* ---------- Abierto o cerrado, con la hora de Madrid ---------- */
  const minutos = h => { const [a, b] = h.split(":"); return a * 60 + +b; };
  function madrid() {
    const p = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    const fecha = `${p.year}-${p.month}-${p.day}`;
    return { fecha, dia: new Date(fecha + "T12:00Z").getUTCDay(), min: p.hour * 60 + +p.minute };
  }
  function estado({ dia, min }) {
    for (const [abre, cierra] of HORARIO[dia]) {
      if (min < minutos(abre)) return { abierto: false, detalle: `Abrimos hoy a las ${abre}` };
      if (min < minutos(cierra)) return { abierto: true, detalle: `Hasta las ${cierra}` };
    }
    return { abierto: false, detalle: `Abrimos mañana a las ${HORARIO[(dia + 1) % 7][0][0]}` };
  }
  let ultimo = "";
  function pintarEstado() {
    const ahora = madrid(), e = estado(ahora), clave = JSON.stringify([ahora.fecha, e]);
    if (clave === ultimo) return;
    ultimo = clave;
    $("#estado").classList.toggle("abierto", e.abierto);
    $("#estado-titulo").textContent = e.abierto ? "Abierto ahora" : "Cerrado";
    $("#estado-detalle").textContent = e.detalle;
    $$("#horario tr").forEach(tr => {
      const hoy = +tr.dataset.dia === ahora.dia;
      tr.classList.toggle("hoy", hoy);
      hoy ? tr.setAttribute("aria-current", "date") : tr.removeAttribute("aria-current");
    });
    $("#dia").min = ahora.fecha;
  }

  /* ---------- Filtros ---------- */
  $$("[data-filtro]").forEach(b => b.addEventListener("click", () => {
    const f = b.dataset.filtro;
    $$("[data-filtro]").forEach(x => x.setAttribute("aria-pressed", x === b));
    $$(".vitrina [data-tipo]").forEach(x => { x.hidden = f !== "todo" && x.dataset.tipo !== f; });
    if ($(".fotos")) {
      const vacia = !$(".foto:not([hidden])");
      $(".fotos").hidden = vacia;
      $(".vitrina").classList.toggle("sin-fotos", vacia);
    }
    const n = $$(".foto, .lista li").filter(x => !x.closest("[hidden]")).length;
    $("#filtro-aviso").textContent = n === 1 ? "1 producto" : n + " productos";
  }));

  /* ---------- Foto en grande ---------- */
  const visor = $("#visor");
  $$(".foto").forEach(b => b.addEventListener("click", () => {
    $("#visor-foto").src = $("img", b).src;
    $("#visor-foto").alt = $("img", b).alt;
    $("#visor-nombre").textContent = b.dataset.nombre;
    $("#visor-pedir").dataset.pedir = b.dataset.nombre;
    document.body.classList.add("con-visor");
    visor.showModal();
  }));
  $("#visor-cerrar").addEventListener("click", () => visor.close());
  $("#visor-foto").addEventListener("click", () => visor.close());
  visor.addEventListener("close", () => document.body.classList.remove("con-visor"));

  /* ---------- Encargo ---------- */
  const ficha = $("#ficha"), personas = $("#personas"), dia = $("#dia"), texto = $("#texto");
  const mayus = s => s[0].toUpperCase() + s.slice(1);
  const tramos = d => HORARIO[d].map(t => t.join("-")).join(" y ");

  function leer() {
    const ahora = madrid();
    const que = $$("[name=que]:checked").map(x => x.value);
    const n = Number(personas.value);
    const p = Number.isInteger(n) && n >= 1 && n <= 200 ? n : 0;
    let fecha = "", nota = "Abrimos todos los días.", d = null;
    if (dia.value) {
      d = new Date(dia.value + "T12:00Z");
      const turnos = HORARIO[d.getUTCDay()], cierre = minutos(turnos[turnos.length - 1][1]);
      if (dia.value < ahora.fecha) nota = "Ese día ya ha pasado. Elige otro.";
      else if (dia.value === ahora.fecha && ahora.min >= cierre) nota = "Hoy ya hemos cerrado. Elige otro día.";
      else {
        fecha = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(d);
        nota = `${mayus(DIAS[d.getUTCDay()])}: ${tramos(d.getUTCDay())}.`;
        if (dia.value === ahora.fecha) nota += " Es para hoy: llama cuanto antes.";
      }
    }
    const conTarta = !!$("[data-tarta]:checked");
    return { que, personas: p, fecha, nota, conTarta, texto: conTarta ? texto.value.trim() : "" };
  }
  const gente = n => n === 1 ? "1 persona" : n + " personas";
  const faltan = e => [!e.que.length && "que", !e.personas && "personas", !e.fecha && "dia"].filter(Boolean);

  function pintarEncargo() {
    const e = leer(), falta = faltan(e);
    if (texto) {
      texto.disabled = !e.conTarta;
      $("#texto-nota").textContent = e.conTarta ? "Si no quieres texto, déjalo vacío." : "Elige una tarta para escribirlo.";
    }
    $("#dia-nota").textContent = e.nota;
    const filas = [["Qué", e.que.join(", ")], ["Para", e.personas && gente(e.personas)], ["Día", e.fecha && mayus(e.fecha)]];
    if (e.conTarta) filas.push(["Texto", e.texto || "Sin texto"]);
    $("#resumen").replaceChildren(...filas.map(([k, v]) => {
      const div = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
      dt.textContent = k; dd.textContent = v || "Sin elegir"; dd.classList.toggle("falta", !v);
      div.append(dt, dd); return div;
    }));
    $("#copiado").textContent = "";
    hechos = { que: !!e.que.length, personas: !!e.personas, dia: !!e.fecha, texto: !!e.texto || !falta.length, resumen: !falta.length };
    pintarMarco();
  }
  ficha.addEventListener("input", pintarEncargo);
  ficha.addEventListener("submit", ev => ev.preventDefault());
  $$("[data-suma]").forEach(b => b.addEventListener("click", () => {
    personas.value = Math.min(200, Math.max(1, (parseInt(personas.value, 10) || 0) + +b.dataset.suma));
    pintarEncargo();
  }));
  document.addEventListener("click", ev => {
    const a = ev.target.closest("[data-pedir]");
    if (!a) return;
    $$("[name=que]").find(x => x.value === a.dataset.pedir).checked = true;
    pintarEncargo();
    if (visor.open) visor.close();
  });

  async function copiar(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (_) { /* navegador sin permiso */ }
    const ta = document.createElement("textarea");
    ta.value = t; ta.style.cssText = "position:fixed;opacity:0"; ta.readOnly = true;
    document.body.append(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) { /* sin soporte */ }
    ta.remove(); return ok;
  }
  $("#copiar").addEventListener("click", async () => {
    const e = leer(), falta = faltan(e);
    if (falta.length) {
      const frases = { que: "qué quieres", personas: "para cuántas personas", dia: "qué día lo recoges" };
      $("#copiado").textContent = "Falta elegir " + falta.map(f => frases[f]).join(", ").replace(/, ([^,]*)$/, " y $1") + ".";
      return;
    }
    const lineas = ["Encargo para " + TIENDA, "Qué: " + e.que.join(", "), "Para: " + gente(e.personas), "Día: " + e.fecha];
    if (e.conTarta) lineas.push("Texto de la tarta: " + (e.texto || "sin texto"));
    $("#copiado").textContent = await copiar(lineas.join("\n"))
      ? "Encargo copiado. Ahora llama para confirmarlo."
      : "No se ha podido copiar. Léelo de aquí cuando llames.";
  });

  /* ---------- Marco de azulejos: cada paso relleno colorea su tramo ---------- */
  const marco = $("#marco"), css = getComputedStyle(document.documentElement), COLORES = [css.getPropertyValue("--claro"), css.getPropertyValue("--fuerte"), "#fff"];
  let hechos = {}, piezas = [];
  function montarMarco() {
    const W = ficha.clientWidth, H = ficha.clientHeight, lado = W > 560 ? 26 : 18;
    const nx = Math.round(W / lado), ny = Math.round(H / lado), w = W / nx, h = H / ny;
    const zonas = $$("[data-paso]", ficha).map(x => ({ paso: x.dataset.paso, fin: x.getBoundingClientRect().bottom - ficha.getBoundingClientRect().top }));
    const ancho = matchMedia("(min-width:900px)").matches, total = 2 * (nx + ny) - 4;
    // En móvil cada tramo queda junto a su paso; en ordenador se completa dando la vuelta.
    const vuelta = (x, y) => y === 0 ? x : x === nx - 1 ? nx - 1 + y : y === ny - 1 ? 2 * nx + ny - 3 - x : total - y;
    const pasoEn = (x, y) => ancho ? zonas[Math.floor(vuelta(x, y) / total * zonas.length)].paso
      : (zonas.find(z => (y + .5) * h < z.fin) || zonas[zonas.length - 1]).paso;
    piezas = [];
    const pon = (x, y, i) => {
      const r = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      r.setAttribute("x", x * w); r.setAttribute("y", y * h); r.setAttribute("width", w); r.setAttribute("height", h);
      piezas.push({ r, paso: pasoEn(x, y), color: COLORES[i % 3] });
    };
    for (let x = 0; x < nx; x++) { pon(x, 0, x); pon(x, ny - 1, x); }
    for (let y = 1; y < ny - 1; y++) { pon(0, y, y); pon(nx - 1, y, y); }
    marco.replaceChildren(...piezas.map(p => p.r));
    pintarMarco();
  }
  function pintarMarco() { piezas.forEach(p => { p.r.style.fill = hechos[p.paso] ? p.color : "#fff"; }); }

  pintarEstado();
  setInterval(pintarEstado, 15000);
  document.addEventListener("visibilitychange", pintarEstado);
  pintarEncargo();
  new ResizeObserver(montarMarco).observe(ficha);
})();
