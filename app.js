(function() {
  "use strict";
  const C = window.SITE_CONFIG;
  const VB = window.VB;
  if (!C || !VB) {
    console.error("Falta config.js o bot.js");
    return;
  }
  C.contacto = C.contacto || {};
  C.marca = C.marca || {};
  const S = C.secciones || {};
  const NUM = C.contacto.whatsapp;
  const MSJ = C.contacto.mensajes || {};
  const e = VB.esc;
  const msg = clave => MSJ[clave] || clave || MSJ.general || "Hola, quiero más información.";
  const T = Object.assign({
    menu: "Menú",
    abrirDemo: "Abrir demo",
    demoDe: "Demo en vivo",
    quieroUna: "Quiero una así",
    tambienPara: "También sirve para:",
    eligeGiro: "Elige tu giro",
    notaDemos: "Negocios ficticios con precios de ejemplo. Ábrelas en tu celular: todo funciona.",
    calcMensajes: "Mensajes nuevos al día",
    calcPerdidos: "Contestas tarde o nunca",
    calcCierre: "De esos, cuántos habrían comprado",
    calcTicket: "Venta promedio",
    calcMini: "Estimado al mes",
    formNombre: "Tu nombre",
    formNegocio: "Tu negocio",
    formGiro: "Giro",
    formGiroVacio: "Elige tu giro",
    formInteres: "¿Qué te interesa?",
    formComentario: "Algo más (opcional)",
    formError: "Escribe tu nombre y el de tu negocio para armar el mensaje."
  }, C.textos || {});
  VB.applyColors(C.marca.colores);
  VB.injectCSS();
  VB.analytics(C.analitica);
  const BTN = {
    primario: "inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-full bg-acento text-black font-semibold text-base hover:bg-acentoSuave active:scale-[.98] transition",
    secundario: "inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-full border border-linea text-texto font-medium hover:border-acento/70 hover:bg-white/[.03] active:scale-[.98] transition",
    texto: "inline-flex items-center gap-2 min-h-11 text-acento font-semibold hover:text-acentoSuave transition"
  };
  const wa = (texto, mensaje, origen, estilo, icono) => '<a href="' + e(VB.waUrl(NUM, mensaje)) + '" target="_blank" rel="noopener" data-origen="' + e(origen) + '" class="' + BTN[estilo || "primario"] + '">' + '<i data-lucide="' + (icono || "message-circle") + '" class="w-5 h-5 shrink-0"></i><span>' + e(texto) + "</span></a>";
  const wrap = (id, contenido, extra) => '<section id="' + id + '" class="px-5 sm:px-8 py-20 sm:py-28 ' + (extra || "") + '"><div class="mx-auto max-w-6xl">' + contenido + "</div></section>";
  const encabezado = (titulo, subtitulo) => '<h2 class="font-display font-semibold text-[2rem] leading-[1.1] sm:text-5xl sm:leading-[1.06] tracking-[-0.02em] max-w-3xl text-balance">' + e(titulo) + "</h2>" + (subtitulo ? '<p class="mt-4 text-lg text-textoSuave max-w-2xl leading-relaxed">' + e(subtitulo) + "</p>" : "");
  const wordmark = tam => '<span class="font-display font-bold uppercase tracking-tight ' + (tam || "text-[19px]") + '"><span>' + e(C.marca.nombreParte1) + '</span><span class="text-acento">' + e(C.marca.nombreParte2) + "</span></span>";
  const trianguloSVG = clase => '<svg aria-hidden="true" class="' + clase + '" viewBox="0 0 200 174" fill="none">' + '<path d="M100 2 L198 172 L2 172 Z" stroke="rgb(var(--c-acento))" stroke-opacity=".55" stroke-width="1.2"/>' + '<path d="M100 40 L165 152 L35 152 Z" stroke="rgb(var(--c-acento))" stroke-opacity=".22" stroke-width="1"/>' + "</svg>";
  const R = {};
  R.menu = s => {
    const links = s.links || [];
    const boton = s.boton || {
      texto: "WhatsApp",
      mensaje: "general"
    };
    return '<header class="sticky top-0 z-50 bg-fondo/85 backdrop-blur-md border-b border-linea/60">' + '<nav class="mx-auto max-w-6xl h-16 px-3 sm:px-8 flex items-center gap-2 sm:gap-6" aria-label="Principal">' + '<a href="#inicio" class="flex items-center gap-2 sm:gap-2.5 mr-auto shrink-0 min-h-11 px-1 sm:px-2" aria-label="' + e(C.marca.nombre) + ', inicio">' + '<img src="' + e(C.marca.logo) + '" alt="" class="h-7 w-auto">' + wordmark() + "</a>" + '<div class="hidden lg:flex items-center gap-7 text-[15px] text-textoSuave">' + links.map(l => '<a class="hover:text-texto transition" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + (links.length ? '<button type="button" data-menu-boton aria-expanded="false" aria-controls="menu-movil" class="lg:hidden w-11 h-11 grid place-items-center rounded-full text-texto hover:bg-white/5" aria-label="' + e(T.menu) + '"><i data-lucide="menu" class="w-6 h-6"></i></button>' : "") + '<a href="' + e(VB.waUrl(NUM, msg(boton.mensaje))) + '" target="_blank" rel="noopener" data-origen="menu" class="inline-flex items-center gap-2 h-11 px-4 whitespace-nowrap shrink-0 rounded-full bg-acento text-black text-sm font-semibold hover:bg-acentoSuave transition">' + '<i data-lucide="message-circle" class="w-4 h-4 max-[359px]:hidden"></i>' + e(boton.texto) + "</a>" + "</nav>" + '<div id="menu-movil" data-menu-panel hidden class="lg:hidden border-t border-linea/60 px-3 pb-3">' + links.map(l => '<a class="flex items-center h-12 px-2 text-lg border-b border-linea/40 last:border-0" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + "</header>";
  };
  R.hero = s => {
    const ch = s.chatEjemplo || {};
    s.botonPrincipal = s.botonPrincipal || {
      texto: "Escríbenos por WhatsApp",
      mensaje: "general"
    };
    s.botonSecundario = s.botonSecundario || {
      texto: "Ver demos",
      ancla: "#demos"
    };
    const demos = (s.chatsDemos || []).filter(d => d && d.mensajes && d.mensajes.length);
    return '<section id="inicio" class="relative overflow-hidden px-5 sm:px-8 pt-6 pb-16 sm:pt-20 sm:pb-28">' + '<div class="mx-auto max-w-6xl grid lg:grid-cols-[1.15fr_.85fr] lg:grid-rows-[auto_1fr] gap-x-10 gap-y-6 sm:gap-y-10 items-center">' + '<div class="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">' + '<p class="hidden sm:inline-flex items-center gap-2 rounded-full border border-linea px-3.5 py-1.5 text-sm text-textoSuave"><i data-lucide="map-pin" class="w-4 h-4 text-acento"></i>' + e(s.etiqueta) + "</p>" + '<h1 class="sm:mt-6 font-display font-semibold text-[2.15rem] leading-[1.06] sm:text-6xl lg:text-[4.25rem] tracking-[-0.025em] text-balance">' + e(s.titulo) + "</h1>" + '<p class="hidden sm:block mt-6 text-lg sm:text-xl text-textoSuave max-w-xl leading-relaxed">' + e(s.subtitulo) + "</p>" + '<p class="sm:hidden mt-3 text-[17px] text-textoSuave leading-snug">' + e(s.subtituloMovil || s.subtitulo) + "</p>" + "</div>" + '<div class="min-w-0 relative mx-auto w-full max-w-[340px] sm:max-w-[360px] lg:col-start-2 lg:row-start-1 lg:row-span-2">' + trianguloSVG("absolute left-1/2 -translate-x-1/2 -top-12 w-[150%] max-w-[560px] pointer-events-none") + (demos.length ? '<div role="tablist" aria-label="Demos" class="relative mb-3 sm:mb-4 -mx-5 px-5 sm:mx-0 sm:px-0 flex flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-1.5 overflow-x-auto sin-barra">' + demos.map((d, i) => '<button type="button" role="tab" id="tab-demo-' + i + '" aria-controls="hero-chat" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-demo-tab="' + i + '" class="shrink-0 inline-flex items-center gap-2 h-11 px-3.5 rounded-full border bg-fondo text-sm font-semibold transition aria-selected:bg-texto aria-selected:text-fondo aria-selected:border-texto border-linea text-textoSuave hover:text-texto"><span class="w-2.5 h-2.5 rounded-full" style="background:' + e(d.color || "#25D366") + '"></span>' + e(d.pestana) + "</button>").join("") + "</div>" : "") + '<div class="relative rounded-[2.4rem] border border-linea bg-[#0B141A] p-2 shadow-[0_50px_100px_-40px_rgb(var(--c-acento)/.45)]">' + '<div class="vbchat rounded-[1.9rem] overflow-hidden">' + '<div id="hero-cabeza" class="vb-head flex items-center gap-3 px-4 py-3 transition-colors"' + (demos.length ? ' style="background:' + e(VB.colorLegible(demos[0].color)) + '"' : "") + ">" + '<div id="hero-icono" class="w-9 h-9 rounded-full bg-white/20 grid place-items-center"><i data-lucide="' + e(demos.length ? demos[0].icono : "store") + '" class="w-[18px] h-[18px]"></i></div>' + '<div class="leading-tight"><p id="hero-negocio" class="font-semibold text-[15px]">' + e(demos.length ? demos[0].nombreNegocio : ch.nombreNegocio) + '</p><p class="text-xs text-white" id="hero-estado">' + e(ch.estado || "en línea") + "</p></div>" + "</div>" + '<div id="hero-chat" role="' + (demos.length ? "tabpanel" : "log") + '"' + (demos.length ? ' aria-labelledby="tab-demo-0"' : "") + ' class="vb-body h-[272px] sm:h-[390px] px-3 py-4 flex flex-col justify-end gap-1.5 overflow-hidden" aria-label="Conversación de ejemplo"></div>' + '<div class="vb-foot px-3 py-2.5 flex items-center gap-2" aria-hidden="true"><div class="flex-1 h-10 rounded-full vb-input px-4 flex items-center text-sm" style="color:var(--wa-sub)">Mensaje</div><div class="w-10 h-10 rounded-full bg-[#00A884] grid place-items-center"><i data-lucide="mic" class="w-[18px] h-[18px] text-white"></i></div></div>' + "</div>" + "</div>" + (demos.length ? '<p class="mt-4 text-center text-sm text-textoSuave">' + e(s.pieDemos || "") + ' <a id="hero-demo-link" href="' + e(demos[0].url) + '" class="inline-flex items-center gap-1 min-h-11 text-acento font-semibold hover:text-acentoSuave">' + e(s.abrirDemoTexto || "Abrir esta demo") + '<i data-lucide="arrow-up-right" class="w-4 h-4"></i></a></p>' : ch.pie ? '<p id="hero-pie" class="mt-5 text-center text-sm text-textoSuave transition-opacity duration-500 opacity-0">' + e(ch.pie) + "</p>" : "") + "</div>" + '<div class="lg:col-start-1 lg:row-start-2 lg:self-start">' + '<div class="flex flex-col sm:flex-row gap-3">' + wa(s.botonPrincipal.texto, msg(s.botonPrincipal.mensaje), "hero") + '<a href="' + e(s.botonSecundario.ancla) + '" class="' + BTN.secundario + '"><i data-lucide="play" class="w-[18px] h-[18px]"></i>' + e(s.botonSecundario.texto) + "</a>" + "</div>" + (s.notaBajoBotones ? '<p class="mt-4 text-[15px] text-textoSuave flex items-start gap-2 max-w-md"><i data-lucide="check" class="w-4 h-4 mt-1 text-acento"></i>' + e(s.notaBajoBotones) + "</p>" : "") + "</div>" + "</div>" + "</section>";
  };
  R.contraste = s => {
    const sin = s.sin || {}, con = s.con || {};
    if (!(sin.eventos || []).length || !(con.eventos || []).length) return "";
    return '<section id="contraste" class="relative px-5 sm:px-8 py-20 sm:py-28 bg-superficie mv-ruido border-y border-linea overflow-hidden">' + '<div class="mx-auto max-w-6xl grid lg:grid-cols-[.9fr_1.1fr] gap-10 lg:gap-16 items-center">' + "<div>" + '<p class="inline-flex items-center gap-2 text-sm font-semibold text-acento"><i data-lucide="moon" class="w-4 h-4"></i>' + e(s.etiqueta || "") + "</p>" + '<h2 class="mt-4 font-display font-semibold text-[2rem] leading-[1.1] sm:text-5xl sm:leading-[1.06] tracking-[-0.02em] text-balance">' + e(s.titulo) + "</h2>" + (s.subtitulo ? '<p class="mt-4 text-lg text-textoSuave max-w-md leading-relaxed">' + e(s.subtitulo) + "</p>" : "") + '<button type="button" id="contraste-switch" role="switch" aria-checked="false" aria-label="' + e(con.boton || "Con asistente") + '" class="mt-8 relative grid grid-cols-2 w-full max-w-sm h-14 rounded-full border border-linea bg-fondo p-1 text-[15px] font-semibold">' + '<span id="contraste-pulgar" class="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#3A2A2A] transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)]" aria-hidden="true"></span>' + '<span class="relative z-10 grid place-items-center" data-lado="sin">' + e(sin.boton || "Sin asistente") + "</span>" + '<span class="relative z-10 grid place-items-center" data-lado="con">' + e(con.boton || "Con asistente") + "</span>" + "</button>" + '<p id="contraste-resultado" class="mt-6 min-h-[3.5rem] flex items-center gap-3 font-display font-semibold text-2xl sm:text-3xl" aria-live="polite"></p>' + "</div>" + '<div class="relative rounded-3xl border border-linea bg-fondo p-5 sm:p-7">' + '<div class="relative min-h-[22rem]"><div class="absolute left-[92px] top-3 bottom-3 w-px bg-linea" aria-hidden="true"></div>' + '<ol id="contraste-linea" class="relative space-y-4"></ol></div>' + (s.nota ? '<p class="relative mt-5 text-sm text-textoSuave">' + e(s.nota) + "</p>" : "") + "</div>" + "</div>" + "</section>";
  };
  const NODOS_DEF = [ {
    icono: "message-circle",
    texto: "Mensaje"
  }, {
    icono: "globe",
    texto: "Tu página"
  }, {
    icono: "calendar-check",
    texto: "Cita"
  } ];
  R.comoFunciona = s => {
    const pasos = s.pasos || [];
    const nodos = s.nodos && s.nodos.length === 3 ? s.nodos : NODOS_DEF;
    const nodo = (n, i) => '<div class="relative z-10 flex flex-col items-center gap-2 w-20" data-nodo="' + i + '">' + '<span class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-linea bg-superficie text-textoSuave grid place-items-center transition-[background-color,color,border-color] duration-500" data-nodo-caja><i data-lucide="' + e(n.icono) + '" class="w-6 h-6 sm:w-7 sm:h-7"></i></span>' + '<span class="text-sm font-semibold text-textoSuave transition-colors duration-500" data-nodo-texto>' + e(n.texto) + "</span></div>";
    return wrap("como-funciona", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid lg:grid-cols-2 gap-10 lg:gap-16">' + '<div class="lg:order-2"><div class="lg:sticky lg:top-28 rounded-3xl border border-linea bg-superficie mv-ruido p-5 sm:p-8" id="diagrama">' + '<div class="relative flex items-start justify-between">' + '<div class="absolute left-10 right-10 top-7 sm:top-8 h-0.5 bg-linea" aria-hidden="true"><div id="diagrama-linea" class="h-full bg-acento origin-left transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style="transform:scaleX(0)"></div></div>' + nodos.map(nodo).join("") + "</div>" + '<div id="diagrama-pantalla" class="mt-7 min-h-[7.5rem] rounded-2xl bg-fondo border border-linea p-4 sm:p-5" aria-live="polite"></div>' + "</div></div>" + '<ol class="lg:order-1 space-y-4 lg:space-y-[28vh] lg:py-[8vh]" data-mv-hijos="izq" data-mv-paso="120">' + pasos.map((p, i) => '<li class="rounded-2xl border border-linea p-6 sm:p-7 transition-colors duration-500" data-paso="' + i + '">' + '<span class="font-display font-semibold text-4xl text-acento leading-none">' + (i + 1) + "</span>" + '<h3 class="mt-4 font-display font-semibold text-xl sm:text-2xl">' + e(p.titulo) + "</h3>" + '<p class="mt-2 text-textoSuave leading-relaxed">' + e(p.texto) + "</p></li>").join("") + "</ol>" + "</div>");
  };
  R.problema = s => wrap("problema", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid md:grid-cols-2 gap-4">' + '<div class="rounded-2xl border border-linea p-6 sm:p-8">' + '<h3 class="font-display font-semibold text-xl text-textoSuave">' + e(s.columnaHoy.titulo) + "</h3>" + '<ul class="mt-5 space-y-4">' + s.columnaHoy.puntos.map(p => '<li class="flex gap-3 text-textoSuave"><i data-lucide="x" class="w-5 h-5 mt-0.5 shrink-0 opacity-60"></i><span>' + e(p) + "</span></li>").join("") + "</ul>" + "</div>" + '<div class="rounded-2xl border border-acento/50 bg-acento/[.06] p-6 sm:p-8">' + '<h3 class="font-display font-semibold text-xl text-acento">' + e(s.columnaSolucion.titulo) + "</h3>" + '<ul class="mt-5 space-y-4">' + s.columnaSolucion.puntos.map(p => '<li class="flex gap-3"><i data-lucide="check" class="w-5 h-5 mt-0.5 shrink-0 text-acento"></i><span>' + e(p) + "</span></li>").join("") + "</ul>" + "</div>" + "</div>", "border-t border-linea/60");
  R.servicios = s => wrap("servicios", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid md:grid-cols-3 gap-px bg-linea border border-linea rounded-2xl overflow-hidden" data-mv-hijos="aparecer" data-mv-paso="140">' + s.lista.map(v => '<article class="relative p-7 sm:p-8 flex flex-col ' + (v.destacado ? "bg-superficie" : "bg-fondo") + '">' + (v.destacado ? '<span class="absolute inset-x-0 top-0 h-[3px] bg-acento"></span>' : "") + '<div class="w-11 h-11 rounded-xl bg-acento/10 text-acento grid place-items-center"><i data-lucide="' + e(v.icono) + '" class="w-[22px] h-[22px]"></i></div>' + '<h3 class="mt-5 font-display font-semibold text-xl">' + e(v.titulo) + "</h3>" + '<p class="mt-3 text-textoSuave leading-relaxed">' + e(v.descripcion) + "</p>" + '<ul class="mt-5 space-y-2.5 text-[15px]">' + (v.puntos || []).map(p => '<li class="flex gap-2.5"><i data-lucide="check" class="w-4 h-4 mt-1 text-acento shrink-0"></i>' + e(p) + "</li>").join("") + "</ul>" + '<div class="mt-auto pt-7">' + wa(v.boton, v.mensaje || VB.fill(msg("cotizar"), {
    servicio: v.titulo
  }), "servicio", "texto") + "</div>" + "</article>").join("") + "</div>");
  const demosVivas = s => (s.lista || []).filter(d => d.activo && d.url);
  const panelNicho = d => {
    const color = VB.hexOk(d.color) ? d.color : "#2A2A2F";
    return '<div class="relative justify-self-center" aria-hidden="true">' + '<div data-nicho-brillo class="absolute -inset-10 rounded-full blur-3xl opacity-50 transition-colors duration-500" style="background:' + e(color) + '"></div>' + '<div data-nicho-marco class="relative w-[236px] sm:w-[270px] h-[480px] sm:h-[548px] rounded-[2.6rem] border-[9px] border-[#151517] bg-[#151517] shadow-2xl overflow-hidden">' + '<span class="absolute z-10 left-1/2 -translate-x-1/2 top-1.5 w-20 h-5 rounded-full bg-[#151517]"></span>' + '<img data-nicho-img src="' + e(d.capturaLarga || d.captura || "") + '" alt="" width="390" height="' + (d.capturaLarga ? Number(d.altoCaptura) || 1800 : 760) + '" decoding="async" loading="lazy" class="block w-full h-auto transition-opacity duration-300">' + "</div>" + "</div>" + '<div class="relative">' + '<p class="inline-flex items-center gap-2 text-sm font-semibold text-acento"><i data-lucide="' + e(d.icono || "store") + '" class="w-[18px] h-[18px]"></i>' + e(T.demoDe) + "</p>" + '<h3 class="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em]">' + e(d.nombre) + "</h3>" + '<p class="mt-4 text-lg text-textoSuave leading-relaxed max-w-xl">' + e(d.descripcion) + "</p>" + ((d.destacados || []).length ? '<ul class="mt-6 space-y-3">' + d.destacados.map(x => '<li class="flex gap-3"><i data-lucide="check" class="w-5 h-5 mt-0.5 shrink-0 text-acento"></i><span>' + e(x) + "</span></li>").join("") + "</ul>" : "") + (d.tambienPara ? '<p class="mt-6 text-sm text-textoSuave"><span class="font-semibold text-texto">' + e(T.tambienPara) + "</span> " + e(d.tambienPara) + "</p>" : "") + '<div class="mt-8 flex flex-col sm:flex-row gap-3">' + '<a href="' + e(d.url) + '" data-demo="' + e(d.nombre) + '" class="' + BTN.primario + '"><span>' + e(T.abrirDemo) + '</span><i data-lucide="arrow-up-right" class="w-5 h-5"></i></a>' + wa(T.quieroUna, VB.fill(MSJ.demos || MSJ.general || "", {
      demo: VB.minus(d.nombre)
    }), "demo-" + slugDemo(d.nombre), "secundario") + "</div>" + "</div>";
  };
  const slugDemo = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  R.demos = s => {
    const vivas = demosVivas(s);
    if (s.selector === false || vivas.length < 2) return R.demosCuadricula(s);
    return wrap("demos", encabezado(s.titulo, s.subtitulo) + '<div class="mt-10 -mx-5 sm:mx-0 px-5 sm:px-0 flex gap-2 overflow-x-auto sin-barra lg:flex-wrap" role="tablist" aria-label="' + e(T.eligeGiro) + '">' + vivas.map((d, i) => '<button type="button" role="tab" id="tab-nicho-' + i + '" aria-controls="panel-nicho" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-nicho="' + i + '" class="shrink-0 inline-flex items-center gap-2 h-11 px-4 rounded-full border border-linea text-textoSuave font-medium aria-selected:bg-texto aria-selected:text-fondo aria-selected:border-texto hover:text-texto transition"><i data-lucide="' + e(d.icono || "store") + '" class="w-[18px] h-[18px]"></i>' + e(d.nicho || d.nombre) + "</button>").join("") + "</div>" + '<div id="panel-nicho" role="tabpanel" aria-labelledby="tab-nicho-0" tabindex="0" class="relative isolate mt-6 overflow-hidden rounded-3xl border border-linea bg-superficie px-5 py-10 sm:p-10 lg:p-14 grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-center">' + panelNicho(vivas[0]) + "</div>" + '<p class="mt-4 text-sm text-textoSuave">' + e(T.notaDemos) + "</p>" + (s.botonBot ? '<div class="mt-8"><button type="button" data-abrir-bot class="' + BTN.secundario + ' w-full sm:w-auto"><i data-lucide="bot" class="w-5 h-5"></i>' + e(s.botonBot) + "</button></div>" : ""));
  };
  R.demosCuadricula = s => wrap("demos", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5" data-mv-hijos="escala" data-mv-paso="90">' + (s.lista || []).filter(d => d.activo).map(d => {
    const vivo = !!d.url;
    const color = VB.hexOk(d.color) ? d.color : "#2A2A2F";
    const vista = d.captura ? '<div class="relative h-64 sm:h-72 overflow-hidden" style="background:linear-gradient(160deg,' + e(color) + ' 0%, #0B0B0C 85%)">' + '<div class="absolute left-1/2 -translate-x-1/2 top-7 w-[200px] h-[340px] rounded-[1.7rem] border-[6px] border-[#151517] bg-[#151517] shadow-2xl overflow-hidden transition-transform duration-300 group-hover:-translate-y-2">' + '<img src="' + e(d.capturaLarga || d.captura) + '" alt="Vista previa de la demo ' + e(d.nombre) + '" width="390" height="' + (d.capturaLarga ? Number(d.altoCaptura) || 1800 : 760) + '" loading="lazy" decoding="async" class="block w-full h-auto"' + (d.capturaLarga ? " data-desliza" : "") + ">" + "</div>" + "</div>" : '<div class="px-6 pt-6 sm:px-7 sm:pt-7"><div class="w-11 h-11 rounded-xl bg-acento/10 text-acento grid place-items-center"><i data-lucide="' + e(d.icono) + '" class="w-[22px] h-[22px]"></i></div></div>';
    const interior = vista + '<div class="p-6 sm:p-7">' + '<div class="flex items-center justify-between gap-3"><h3 class="font-display font-semibold text-xl">' + e(d.nombre) + "</h3>" + (vivo ? "" : '<span class="text-xs text-textoSuave">' + e(d.etiqueta || "Próximamente") + "</span>") + "</div>" + '<p class="mt-2 text-textoSuave leading-relaxed">' + e(d.descripcion) + "</p>" + (vivo ? '<span class="mt-5 inline-flex items-center gap-2 text-acento font-semibold">' + e(T.abrirDemo) + '<i data-lucide="arrow-up-right" class="w-[18px] h-[18px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i></span>' : "") + "</div>";
    return vivo ? '<a href="' + e(d.url) + '" data-demo="' + e(d.nombre) + '" class="group rounded-2xl border border-linea bg-superficie hover:border-acento/60 transition overflow-hidden">' + interior + "</a>" : '<div class="rounded-2xl border border-dashed border-linea opacity-70 overflow-hidden">' + interior + "</div>";
  }).join("") + "</div>" + '<div class="mt-8"><button type="button" data-abrir-bot class="' + BTN.secundario + ' w-full sm:w-auto"><i data-lucide="bot" class="w-5 h-5"></i>' + e(s.botonBot) + "</button></div>");
  R.calculadora = s => {
    const v = Object.assign({
      mensajesDia: 20,
      perdidos: 30,
      cierre: 20,
      ticket: 600
    }, s.valores || {});
    const control = (id, etiqueta, min, max, paso, valor, formato) => "<div>" + '<div class="flex items-baseline justify-between gap-4"><label for="calc-' + id + '" class="text-[15px] text-textoSuave">' + etiqueta + '</label><output id="out-' + id + '" class="font-display font-semibold text-lg tabular-nums" data-formato="' + formato + '"></output></div>' + '<input id="calc-' + id + '" data-calc="' + id + '" type="range" min="' + min + '" max="' + max + '" step="' + paso + '" value="' + valor + '" class="mt-3 w-full h-2 cursor-pointer">' + "</div>";
    return wrap("calculadora", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">' + '<div class="space-y-8 rounded-2xl border border-linea p-6 sm:p-8">' + '<div class="lg:hidden sticky top-16 z-10 -mx-6 -mt-6 px-6 py-3 rounded-t-2xl bg-superficie/95 backdrop-blur border-b border-linea flex items-baseline justify-between gap-3" aria-hidden="true"><span class="text-sm text-textoSuave">' + e(T.calcMini) + '</span><span id="calc-mini" class="font-display font-bold text-2xl text-acento tabular-nums">$0</span></div>' + control("mensajesDia", e(T.calcMensajes), 1, 200, 1, v.mensajesDia, "num") + control("perdidos", e(T.calcPerdidos), 0, 100, 5, v.perdidos, "pct") + control("cierre", e(T.calcCierre), 0, 100, 5, v.cierre, "pct") + control("ticket", e(T.calcTicket), 50, 1e4, 50, v.ticket, "mxn") + "</div>" + '<div class="rounded-2xl bg-superficie border border-linea p-6 sm:p-8 lg:sticky lg:top-24">' + '<p class="text-textoSuave">Con estos números, ' + e(s.textoResultado) + "</p>" + '<p id="calc-resultado" class="mt-3 font-display font-bold text-acento text-5xl sm:text-6xl tracking-tight tabular-nums" aria-live="polite">$0</p>' + '<div class="mt-6" aria-hidden="true"><div class="relative h-3 rounded-full overflow-hidden bg-[#4ADE80]/80"><div id="calc-barra-mal" class="absolute inset-0 bg-acento origin-right transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style="transform:scaleX(.3)"></div></div>' + '<div class="mt-2 flex justify-between text-xs text-textoSuave"><span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#4ADE80]/80"></span>Bien atendidos</span><span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-acento"></span>Tarde o nunca</span></div></div>' + '<p id="calc-detalle" class="mt-4 text-sm text-textoSuave leading-relaxed"></p>' + '<div class="mt-7 space-y-3"><div id="calc-boton"></div>' + (s.botonCompartir ? '<button type="button" id="calc-compartir" class="' + BTN.secundario + ' w-full"><i data-lucide="share-2" class="w-5 h-5"></i>' + e(s.botonCompartir) + "</button>" : "") + "</div>" + "</div>" + "</div>", "border-t border-linea/60");
  };
  R.proceso = s => wrap("proceso", encabezado(s.titulo) + '<ol class="mt-12 grid md:grid-cols-3 gap-10 md:gap-8" data-mv-hijos="subir" data-mv-paso="120">' + (s.pasos || []).map((p, i) => '<li class="border-t border-linea pt-6">' + '<span class="font-display font-semibold text-5xl text-acento leading-none">' + (i + 1) + "</span>" + '<h3 class="mt-5 font-display font-semibold text-xl">' + e(p.titulo) + "</h3>" + '<p class="mt-2 text-textoSuave leading-relaxed">' + e(p.descripcion) + "</p>" + "</li>").join("") + "</ol>");
  R.paquetes = s => {
    const lista = s.lista || [];
    const comp = s.comparativa && (s.comparativa.filas || []).length ? s.comparativa : null;
    const marca = si => si ? '<i data-lucide="check" class="w-5 h-5 mx-auto text-acento"></i><span class="sr-only">Incluido</span>' : '<span class="block w-3 h-px mx-auto bg-textoSuave/60" aria-hidden="true"></span><span class="sr-only">No incluido</span>';
    return wrap("paquetes", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid md:grid-cols-3 gap-4 items-stretch">' + lista.map(p => '<article class="relative rounded-2xl p-7 sm:p-8 flex flex-col ' + (p.destacado ? "border-2 border-acento bg-superficie" : "border border-linea") + '">' + (p.destacado && p.etiquetaDestacado ? '<span class="absolute -top-3 left-7 rounded-full bg-acento text-black text-xs font-semibold px-3 py-1">' + e(p.etiquetaDestacado) + "</span>" : "") + '<h3 class="font-display font-semibold text-2xl">' + e(p.nombre) + "</h3>" + '<p class="mt-2 text-textoSuave">' + e(p.para) + "</p>" + (s.mostrarPrecios && p.precio ? '<p class="mt-5 font-display font-bold text-3xl">' + e(p.precio) + "</p>" : "") + '<ul class="mt-6 space-y-3 text-[15px]' + (comp ? " lg:hidden" : "") + '">' + (p.incluye || []).map(i => '<li class="flex gap-2.5"><i data-lucide="check" class="w-4 h-4 mt-1 text-acento"></i>' + e(i) + "</li>").join("") + "</ul>" + '<div class="mt-auto pt-8">' + wa(p.boton, VB.fill(msg("cotizar"), {
      servicio: "paquete " + p.nombre
    }), "paquete", p.destacado ? "primario" : "secundario").replace('class="', 'class="w-full ') + "</div>" + "</article>").join("") + "</div>" + (comp ? '<div class="hidden lg:block mt-10 rounded-2xl border border-linea overflow-hidden">' + '<table class="w-full text-[15px]"><caption class="text-left px-5 sm:px-7 pt-6 pb-2 font-display font-semibold text-xl">' + e(comp.titulo || "¿Qué incluye cada opción?") + "</caption>" + '<thead><tr class="border-b border-linea text-sm text-textoSuave"><th scope="col" class="text-left font-medium px-5 sm:px-7 py-3">Incluye</th>' + lista.map(p => '<th scope="col" class="w-[22%] sm:w-[18%] px-2 py-3 font-semibold text-texto ' + (p.destacado ? "bg-acento/[.08]" : "") + '">' + e(p.nombre) + "</th>").join("") + "</tr></thead>" + '<tbody class="divide-y divide-linea">' + comp.filas.map(f => '<tr><th scope="row" class="text-left font-normal px-5 sm:px-7 py-3.5">' + e(f.texto) + "</th>" + lista.map((p, i) => '<td class="px-2 py-3.5 text-center ' + (p.destacado ? "bg-acento/[.08]" : "") + '">' + marca(f.en && f.en[i]) + "</td>").join("") + "</tr>").join("") + "</tbody></table>" + "</div>" : "") + (s.botonPrueba ? '<p class="mt-8 text-center">' + wa(s.botonPrueba, msg("prueba"), "paquetes-prueba", "texto", "sparkles") + "</p>" : ""), "border-t border-linea/60");
  };
  R.testimonios = s => wrap("testimonios", encabezado(s.titulo) + '<div class="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">' + (s.lista || []).map(t => '<figure class="rounded-2xl border border-linea bg-superficie p-7 flex flex-col">' + '<span class="font-display text-6xl leading-none text-acento h-8" aria-hidden="true">“</span>' + '<blockquote class="mt-2 text-lg leading-relaxed flex-1">' + e(t.texto) + "</blockquote>" + '<figcaption class="mt-6 pt-5 border-t border-linea text-[15px]"><span class="font-semibold">' + e(t.nombre) + '</span><span class="block text-textoSuave">' + e(t.negocio) + "</span>" + (t.fuente ? t.enlace ? '<a href="' + e(t.enlace) + '" target="_blank" rel="noopener" class="inline-flex items-center gap-1 min-h-11 text-sm text-acento hover:text-acentoSuave">' + e(t.fuente) + '<i data-lucide="arrow-up-right" class="w-4 h-4"></i></a>' : '<span class="block mt-1 text-sm text-textoSuave">' + e(t.fuente) + "</span>" : "") + "</figcaption>" + "</figure>").join("") + "</div>", "border-t border-linea/60");
  R.sobre = s => '<section id="sobre" class="px-5 sm:px-8 py-14 sm:py-20 border-t border-linea/60"><div class="mx-auto max-w-6xl grid lg:grid-cols-[1fr_1.2fr] gap-6 lg:gap-16 items-start">' + '<h2 class="font-display font-semibold text-[1.75rem] leading-[1.15] sm:text-4xl tracking-[-0.02em] text-balance">' + e(s.titulo) + "</h2>" + "<div>" + '<p class="text-lg text-textoSuave leading-relaxed">' + e(s.texto) + "</p>" + '<ul class="mt-6 flex flex-wrap gap-2">' + (s.puntos || []).map(p => '<li class="inline-flex items-center gap-2 rounded-full border border-linea px-4 py-2 text-[15px]"><i data-lucide="' + e(p.icono) + '" class="w-4 h-4 text-acento"></i>' + e(p.texto) + "</li>").join("") + "</ul>" + "</div>" + "</div></section>";
  R.faq = s => wrap("faq", encabezado(s.titulo) + '<div class="mt-10 divide-y divide-linea border-y border-linea max-w-3xl">' + (s.lista || []).map(f => '<details class="group py-5">' + '<summary class="flex items-center justify-between gap-4 min-h-11 cursor-pointer list-none font-medium text-lg">' + e(f.pregunta) + '<i data-lucide="plus" class="w-5 h-5 text-acento shrink-0 transition-transform group-open:rotate-45"></i></summary>' + '<p class="mt-3 text-textoSuave leading-relaxed">' + e(f.respuesta) + "</p>" + "</details>").join("") + "</div>");
  R.contacto = s => {
    const campo = "w-full h-12 rounded-xl bg-superficie border border-textoSuave/40 px-4 text-texto placeholder:text-textoSuave/60 focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/30 transition";
    return wrap("contacto", '<div class="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16">' + "<div>" + encabezado(s.titulo, s.subtitulo) + '<p class="mt-8 flex items-center gap-3 text-textoSuave"><i data-lucide="phone" class="w-5 h-5 text-acento"></i>WhatsApp: <a class="inline-flex items-center min-h-11 text-texto font-medium hover:text-acento" href="' + e(VB.waUrl(NUM, msg("general"))) + '" target="_blank" rel="noopener" data-origen="contacto-numero">' + e(C.contacto.whatsappVisible) + "</a></p>" + (C.contacto.correo ? '<p class="mt-3 flex items-center gap-3 text-textoSuave"><i data-lucide="mail" class="w-5 h-5 text-acento"></i><a class="text-texto hover:text-acento" href="mailto:' + e(C.contacto.correo) + '">' + e(C.contacto.correo) + "</a></p>" : "") + "</div>" + '<form id="form-contacto" class="space-y-5" novalidate>' + '<div class="grid sm:grid-cols-2 gap-5">' + '<label class="block"><span class="text-sm text-textoSuave">' + e(T.formNombre) + '</span><input name="nombre" required autocomplete="name" class="mt-2 ' + campo + '" placeholder="Laura"></label>' + '<label class="block"><span class="text-sm text-textoSuave">' + e(T.formNegocio) + '</span><input name="negocio" required autocomplete="organization" class="mt-2 ' + campo + '" placeholder="Estética Laura"></label>' + "</div>" + '<label class="block"><span class="text-sm text-textoSuave">' + e(T.formGiro) + '</span><div class="relative mt-2"><select name="giro" class="' + campo + ' appearance-none pr-10"><option value="">' + e(T.formGiroVacio) + "</option>" + (s.giros || []).map(g => "<option>" + e(g) + "</option>").join("") + '</select><i data-lucide="chevron-down" class="w-5 h-5 absolute right-3 top-3.5 text-textoSuave pointer-events-none"></i></div></label>' + '<fieldset><legend class="text-sm text-textoSuave">' + e(T.formInteres) + '</legend><div class="mt-2 flex flex-wrap gap-2">' + (s.necesidades || []).map((n, i) => '<label class="cursor-pointer"><input type="radio" name="necesidad" value="' + e(n) + '" class="peer sr-only"' + (i === 0 ? " checked" : "") + '><span class="inline-flex items-center min-h-11 rounded-full border border-textoSuave/50 px-4 text-[15px] peer-checked:border-acento peer-checked:bg-acento/10 peer-checked:text-acento peer-focus-visible:ring-2 peer-focus-visible:ring-acento transition">' + e(n) + "</span></label>").join("") + "</div></fieldset>" + '<label class="block"><span class="text-sm text-textoSuave">' + e(T.formComentario) + '</span><textarea name="comentario" rows="3" maxlength="300" class="mt-2 ' + campo + ' h-auto py-3 resize-none" placeholder="Ej. me escriben mucho de noche y no alcanzo a contestar"></textarea></label>' + '<p id="form-error" class="hidden text-sm text-[#F87171]" role="alert"></p>' + '<button type="submit" class="' + BTN.primario + ' w-full sm:w-auto"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(s.boton) + "</button>" + "</form>" + "</div>", "border-t border-linea/60");
  };
  R.ctaFinal = s => '<section id="empezar" class="relative overflow-hidden px-5 sm:px-8 py-24 sm:py-32 bg-superficie border-y border-linea">' + trianguloSVG("absolute -right-24 -bottom-10 w-[420px] sm:w-[560px] pointer-events-none opacity-70") + '<div class="relative mx-auto max-w-6xl">' + '<h2 class="font-display font-semibold text-[2.3rem] leading-[1.06] sm:text-6xl tracking-[-0.025em] max-w-3xl text-balance">' + e(s.titulo) + "</h2>" + '<p class="mt-5 text-lg text-textoSuave max-w-xl">' + e(s.subtitulo) + "</p>" + '<div class="mt-9">' + wa(s.boton.texto, msg(s.boton.mensaje), "cta-final") + "</div>" + "</div>" + "</section>";
  R.footer = s => {
    const redes = Object.entries(C.contacto.redes || {}).filter(([, url]) => url);
    return '<footer class="px-5 sm:px-8 pt-14 pb-28 sm:pb-14">' + '<div class="mx-auto max-w-6xl flex flex-col sm:flex-row gap-8 sm:items-end justify-between">' + "<div>" + '<div class="flex items-center gap-2.5"><img src="' + e(C.marca.logo) + '" alt="" class="h-7 w-auto">' + wordmark() + "</div>" + '<p class="mt-3 text-sm text-textoSuave max-w-xs">' + e(s.texto) + "</p>" + "</div>" + '<div class="text-sm text-textoSuave sm:text-right space-y-1.5">' + "<p>" + e(C.marca.ciudad) + "</p>" + '<p>WhatsApp <a class="text-texto hover:text-acento" href="' + e(VB.waUrl(NUM, msg("general"))) + '" target="_blank" rel="noopener" data-origen="footer">' + e(C.contacto.whatsappVisible) + "</a></p>" + (redes.length ? "<p>" + redes.map(([r, url]) => '<a class="capitalize hover:text-acento mr-3 sm:mr-0 sm:ml-3" href="' + e(url) + '" target="_blank" rel="noopener">' + e(r) + "</a>").join("") + "</p>" : "") + '<p class="pt-2">© ' + (new Date).getFullYear() + " " + e(C.marca.firma) + VB.enlacePrivacidad(C.avisoPrivacidad, "./privacidad.html") + "</p>" + "</div>" + "</div>" + "</footer>";
  };
  const activo = n => S[n] && S[n].activo;
  let html = activo("menu") ? VB.seguro(() => R.menu(S.menu), "el menú") : "";
  html += "<main>" + VB.secciones(C.orden, R, S) + "</main>";
  if (activo("footer")) html += VB.seguro(() => R.footer(S.footer), "el pie de página");
  if (activo("hero") && window.VBM && S.hero.barraMovil !== false) html += VB.seguro(() => '<div id="barra-movil" class="mv-barra lg:hidden fixed z-[55] inset-x-0 bottom-0 px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] bg-fondo/90 backdrop-blur border-t border-linea" aria-hidden="true">' + wa((S.hero.botonPrincipal || {}).texto || "Escríbenos", msg((S.hero.botonPrincipal || {}).mensaje), "barra-movil").replace('class="', 'class="w-full ') + "</div>", "la barra inferior");
  document.getElementById("app").innerHTML = html;
  if (activo("calculadora")) {
    const cfg = Object.assign({
      diasMes: 30,
      mensaje: "Hola, hice el cálculo: estimo ${resultado} al mes.",
      boton: "Enviarme este cálculo por WhatsApp"
    }, S.calculadora);
    const mxn = n => "$" + Math.round(n).toLocaleString("es-MX");
    const fmt = {
      num: n => n,
      pct: n => n + "%",
      mxn: mxn
    };
    let ultimo = {
      dinero: 0,
      v: {}
    }, calcVista = false;
    const calcular = () => {
      const v = {};
      document.querySelectorAll("[data-calc]").forEach(inp => {
        v[inp.dataset.calc] = Number(inp.value);
        const out = document.getElementById("out-" + inp.dataset.calc);
        out.textContent = fmt[out.dataset.formato](Number(inp.value));
      });
      const perdidosMes = v.mensajesDia * cfg.diasMes * (v.perdidos / 100);
      const ventas = perdidosMes * (v.cierre / 100);
      const dinero = ventas * v.ticket;
      const res = document.getElementById("calc-resultado"), mini = document.getElementById("calc-mini");
      [ res, mini ].forEach(el => {
        if (!el) return;
        if (window.VBM && calcVista) VBM.contar(el, dinero, {
          formato: mxn,
          ms: 280
        }); else {
          el.textContent = mxn(dinero);
          el.__mvValor = dinero;
        }
      });
      const pct = Math.max(0, Math.min(100, v.perdidos));
      document.getElementById("calc-barra-mal").style.transform = "scaleX(" + (calcVista || !window.VBM || !VBM.activo ? pct / 100 : 0) + ")";
      ultimo = {
        dinero: dinero,
        v: v
      };
      document.getElementById("calc-detalle").textContent = perdidosMes < 1 ? "Con estos números casi no se te escapan mensajes. ¡Bien!" : "≈ " + Math.round(perdidosMes).toLocaleString("es-MX") + " mensajes al mes sin buena respuesta, de los que unos " + Math.round(ventas) + " habrían sido venta, a " + mxn(v.ticket) + " cada una.";
      const texto = VB.fill(cfg.mensaje, {
        mensajesDia: v.mensajesDia,
        perdidos: v.perdidos,
        cierre: v.cierre,
        ticket: Math.round(v.ticket).toLocaleString("es-MX"),
        resultado: Math.round(dinero).toLocaleString("es-MX")
      });
      document.getElementById("calc-boton").innerHTML = wa(cfg.boton, texto, "calculadora").replace('class="', 'class="w-full ');
      VB.icons();
    };
    document.querySelectorAll("[data-calc]").forEach(inp => inp.addEventListener("input", () => {
      calcular();
      VB.trackUnaVez("calculadora_usada", {});
    }));
    const comp = document.getElementById("calc-compartir");
    if (comp) comp.addEventListener("click", () => VB.compartir({
      text: "Hice el cálculo en VoltBeam: contestando tarde podría estar dejando ir " + mxn(ultimo.dinero) + " al mes. Haz el tuyo:",
      url: location.href.split("#")[0] + "#calculadora"
    }, comp));
    calcular();
    if (window.VBM && VBM.activo) VBM.alEntrar(document.getElementById("calc-resultado"), () => {
      calcVista = true;
      VBM.contar(document.getElementById("calc-resultado"), ultimo.dinero, {
        desde: 0,
        formato: mxn,
        ms: 1200
      });
      document.getElementById("calc-barra-mal").style.transform = "scaleX(" + Math.max(0, Math.min(100, ultimo.v.perdidos)) / 100 + ")";
    }, .4); else calcVista = true;
  }
  const MV = window.VBM || {
    activo: false,
    completo: false,
    observar() {},
    alEntrar(el, fn) {
      if (el) fn(el);
    },
    contar(el, n, o) {
      if (el) el.textContent = (o && o.formato || String)(n);
    },
    barra() {},
    inclinar() {}
  };
  const ct = document.getElementById("contraste");
  if (ct) VB.seguro(() => {
    const s = S.contraste, sw = document.getElementById("contraste-switch"), linea = document.getElementById("contraste-linea");
    const res = document.getElementById("contraste-resultado"), pulgar = document.getElementById("contraste-pulgar");
    let tocado = false, actual = null;
    const burbuja = ev => {
      const quien = ev.de === "cliente" ? "cliente" : ev.de === "nadie" ? "nadie" : "negocio";
      const caja = quien === "cliente" ? "bg-[#1F2C34] text-[#E9EDEF] rounded-tl-none" : quien === "nadie" ? "border border-dashed border-linea text-textoSuave italic" : "bg-[#005C4B] text-[#E9EDEF] rounded-tr-none";
      return '<li class="relative flex items-start gap-3" data-de="' + quien + '">' + '<span class="w-[4.75rem] shrink-0 pt-2 text-right text-xs sm:text-sm whitespace-nowrap tabular-nums text-textoSuave">' + e(ev.hora || "") + "</span>" + '<span class="relative z-10 mt-3 w-2.5 h-2.5 rounded-full shrink-0 ' + (quien === "nadie" ? "bg-linea" : quien === "cliente" ? "bg-[#8696A0]" : "bg-[#25D366]") + '"></span>' + '<div class="flex-1 min-w-0 flex flex-col"><p class="max-w-[92%] sm:max-w-[80%] rounded-xl px-3.5 py-2.5 text-[15px] leading-snug ' + (quien === "negocio" ? "self-end " : "self-start ") + caja + '">' + e(ev.texto) + "</p>" + (ev.nota ? '<span class="mt-1 text-xs font-semibold text-[#4ADE80] ' + (quien === "negocio" ? "text-right" : "") + '">' + e(ev.nota) + "</span>" : "") + "</div>" + "</li>";
    };
    const pintar = (lado, animar) => {
      if (lado === actual) return;
      actual = lado;
      const d = lado === "con" ? s.con : s.sin;
      sw.setAttribute("aria-checked", String(lado === "con"));
      pulgar.style.transform = lado === "con" ? "translateX(100%)" : "none";
      pulgar.style.background = lado === "con" ? "rgb(var(--c-acento))" : "#3A2A2A";
      sw.querySelectorAll("[data-lado]").forEach(x => {
        x.style.color = x.dataset.lado === lado ? lado === "con" ? "#000" : "#fff" : "";
      });
      linea.innerHTML = (d.eventos || []).map(burbuja).join("");
      const r = d.resultado || {};
      res.innerHTML = '<span class="w-11 h-11 rounded-full grid place-items-center shrink-0 ' + (lado === "con" ? "bg-[#4ADE80] text-black" : "bg-[#3A2A2A] text-[#FF9B8A]") + '"><i data-lucide="' + e(r.icono || (lado === "con" ? "calendar-check" : "x")) + '" class="w-5 h-5"></i></span><span class="' + (lado === "con" ? "text-texto" : "text-[#FF9B8A]") + '">' + e(r.texto || "") + "</span>";
      VB.icons();
      if (animar && MV.activo && linea.animate) {
        const filas = [ ...linea.children ], paso = MV.completo ? 260 : 90;
        filas.forEach((li, i) => {
          const dx = li.dataset.de === "negocio" ? 28 : li.dataset.de === "nadie" ? 0 : -28;
          li.animate([ {
            opacity: 0,
            transform: "translate3d(" + dx + "px," + (dx ? 0 : 10) + "px,0)"
          }, {
            opacity: 1,
            transform: "none"
          } ], {
            duration: 480,
            delay: i * paso,
            easing: "cubic-bezier(.16,1,.3,1)",
            fill: "backwards"
          });
        });
        res.animate([ {
          opacity: 0,
          transform: "scale(.85)"
        }, {
          opacity: 1,
          transform: "scale(1.04)",
          offset: .7
        }, {
          opacity: 1,
          transform: "none"
        } ], {
          duration: 520,
          delay: filas.length * paso + 120,
          easing: "ease-out",
          fill: "backwards"
        });
      }
    };
    sw.addEventListener("click", () => {
      tocado = true;
      pintar(actual === "con" ? "sin" : "con", true);
      VB.track("contraste", {
        lado: actual
      });
    });
    pintar("sin", false);
    const fijarAlto = () => {
      if (tocado) return;
      const lado = actual, altoA = linea.offsetHeight, resA = res.offsetHeight;
      actual = null;
      pintar(lado === "con" ? "sin" : "con", false);
      const altoB = linea.offsetHeight, resB = res.offsetHeight;
      actual = null;
      pintar(lado, false);
      linea.style.minHeight = Math.max(altoA, altoB) + "px";
      res.style.minHeight = Math.max(resA, resB) + "px";
    };
    requestAnimationFrame(() => setTimeout(fijarAlto, 0));
    MV.alEntrar(ct, () => {
      if (!MV.activo) return;
      actual = null;
      pintar("sin", true);
      setTimeout(() => {
        if (!tocado) pintar("con", true);
      }, MV.completo ? 3600 : 2e3);
    }, .35);
  }, "la sección de contraste");
  const dg = document.getElementById("diagrama");
  if (dg) VB.seguro(() => {
    const pasos = S.comoFunciona && S.comoFunciona.pasos || [];
    const pantalla = document.getElementById("diagrama-pantalla"), lineaD = document.getElementById("diagrama-linea");
    if (!MV.activo) lineaD.style.transition = "none";
    const pantallaHTML = p => {
      const x = p.pantalla || {};
      if (x.tipo === "aviso") return '<div class="flex items-start gap-3"><span class="w-10 h-10 rounded-xl bg-acento text-black grid place-items-center shrink-0"><i data-lucide="bell" class="w-5 h-5"></i></span><div><p class="font-semibold">' + e(x.titulo || "") + '</p><p class="text-sm text-textoSuave mt-0.5">' + e(x.texto || "") + "</p></div></div>";
      const bot = x.tipo === "bot";
      return '<div class="vbchat"><p class="vb-b ' + (bot ? "vb-in" : "vb-out ml-auto") + '" style="max-width:92%">' + e(x.texto || "") + '<span class="vb-t">' + e(x.hora || "") + "</span></p></div>";
    };
    let activoN = -1;
    const encender = n => {
      if (n === activoN) return;
      activoN = n;
      dg.querySelectorAll("[data-nodo]").forEach((nd, i) => {
        const on = i <= n;
        const caja = nd.querySelector("[data-nodo-caja]");
        caja.style.background = on ? "rgb(var(--c-acento))" : "";
        caja.style.color = on ? "#000" : "";
        caja.style.borderColor = on ? "rgb(var(--c-acento))" : "";
        nd.querySelector("[data-nodo-texto]").style.color = i === n ? "rgb(var(--c-texto))" : "";
      });
      lineaD.style.transform = "scaleX(" + (n <= 0 ? 0 : n / 2) + ")";
      document.querySelectorAll("#como-funciona [data-paso]").forEach(li => {
        li.style.borderColor = Number(li.dataset.paso) === n ? "rgb(var(--c-acento) / .6)" : "";
      });
      if (pasos[n]) {
        pantalla.innerHTML = pantallaHTML(pasos[n]);
        VB.icons();
        if (MV.activo && pantalla.firstChild && pantalla.firstChild.animate) pantalla.firstChild.animate([ {
          opacity: 0,
          transform: "translate3d(0,10px,0) scale(.97)"
        }, {
          opacity: 1,
          transform: "none"
        } ], {
          duration: 420,
          easing: "cubic-bezier(.16,1,.3,1)"
        });
      }
    };
    const ancho = window.matchMedia("(min-width: 1024px)");
    if (ancho.matches && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(en => en.forEach(x => {
        if (x.isIntersecting) encender(Number(x.target.dataset.paso));
      }), {
        rootMargin: "-45% 0px -45% 0px"
      });
      document.querySelectorAll("#como-funciona [data-paso]").forEach(li => io.observe(li));
      encender(0);
    } else if (MV.activo) {
      encender(0);
      MV.alEntrar(dg, () => {
        [ 1, 2 ].forEach((n, k) => setTimeout(() => encender(n), (k + 1) * (MV.completo ? 1400 : 700)));
      }, .6);
    } else encender(pasos.length - 1);
  }, "cómo funciona");
  VB.seguro(() => {
    const panel = document.getElementById("panel-nicho");
    if (!panel) return;
    const vivas = demosVivas(S.demos);
    const tabs = [ ...document.querySelectorAll("[data-nicho]") ];
    let actual = 0, obs = null;
    const correr = () => {
      const img = panel.querySelector("[data-nicho-img]"), marco = panel.querySelector("[data-nicho-marco]");
      if (!img || !MV.completo) return;
      const medir = () => img.style.setProperty("--recorrido", -Math.max(0, img.clientHeight - marco.clientHeight) + "px");
      if (img.complete) medir(); else img.addEventListener("load", medir, {
        once: true
      });
      if (obs) obs.disconnect();
      if ("IntersectionObserver" in window) {
        obs = new IntersectionObserver(en => en.forEach(x => img.classList.toggle("mv-corre", x.isIntersecting)));
        obs.observe(marco);
      }
    };
    const elegir = (i, foco) => {
      if (i === actual && !foco) return;
      actual = i;
      tabs.forEach((t, k) => {
        t.setAttribute("aria-selected", String(k === i));
        t.tabIndex = k === i ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", "tab-nicho-" + i);
      panel.innerHTML = panelNicho(vivas[i]);
      VB.icons();
      if (MV.activo && panel.animate) panel.animate([ {
        opacity: .4,
        transform: "translateY(8px)"
      }, {
        opacity: 1,
        transform: "none"
      } ], {
        duration: 320,
        easing: "cubic-bezier(.22,1,.36,1)"
      });
      correr();
      if (foco) {
        tabs[i].focus();
        tabs[i].scrollIntoView({
          block: "nearest",
          inline: "nearest"
        });
      }
      VB.track("demo_nicho", {
        demo: vivas[i].nombre
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => elegir(i));
      t.addEventListener("keydown", ev => {
        const n = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0;
        if (ev.key === "Home" || ev.key === "End") {
          ev.preventDefault();
          elegir(ev.key === "Home" ? 0 : tabs.length - 1, true);
        } else if (n) {
          ev.preventDefault();
          elegir((i + n + tabs.length) % tabs.length, true);
        }
      });
    });
    correr();
  }, "el selector de demos");
  document.querySelectorAll("#demos [data-desliza]").forEach(img => {
    if (!MV.completo) return;
    const marco = img.parentElement, caja = marco.parentElement;
    const medir = () => {
      const visible = caja.clientHeight - marco.offsetTop - 6;
      img.style.setProperty("--recorrido", -Math.max(0, img.clientHeight - visible) + "px");
    };
    if (img.complete) medir(); else img.addEventListener("load", medir, {
      once: true
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(en => en.forEach(x => img.classList.toggle("mv-corre", x.isIntersecting))).observe(caja);
  });
  document.querySelectorAll("#demos a[data-demo]").forEach(a => MV.inclinar(a, 4));
  const barraMovil = document.getElementById("barra-movil");
  if (barraMovil) MV.barra(barraMovil, {
    despuesDe: document.getElementById("inicio"),
    ocultarEn: [ document.getElementById("contacto"), document.getElementById("empezar"), document.querySelector("footer") ],
    alCambiar: v => document.body.classList.toggle("vb-barra-activa", v && window.innerWidth < 1024)
  });
  MV.observar();
  const form = document.getElementById("form-contacto");
  if (form) {
    form.addEventListener("submit", ev => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(form).entries());
      const err = document.getElementById("form-error");
      if (!d.nombre.trim() || !d.negocio.trim()) {
        VB.track("error_formulario", {
          formulario: "contacto"
        });
        err.textContent = T.formError;
        err.classList.remove("hidden");
        form.querySelector(!d.nombre.trim() ? "[name=nombre]" : "[name=negocio]").focus();
        return;
      }
      err.classList.add("hidden");
      d.nombre = d.nombre.trim();
      d.negocio = d.negocio.trim();
      d.comentario = (d.comentario || "").trim();
      const texto = VB.fill(S.contacto.mensaje, d).replace(/\s*\(\s*\)/g, "");
      VB.track("formulario_enviado", {
        giro: d.giro || "sin giro",
        interes: d.necesidad
      });
      VB.openWA(NUM, texto, "formulario");
    });
  }
  VB.rastrearClicsWA();
  document.addEventListener("click", ev => {
    const d = ev.target.closest && ev.target.closest('a[href*="demos/"]');
    if (!d) return;
    const m = d.getAttribute("href").match(/demos\/([^/?#]+)/);
    VB.track("ver_demo", {
      demo: m ? m[1] : d.dataset.demo || "",
      origen: d.dataset.demo ? "portafolio" : d.id === "hero-demo-link" ? "hero" : "enlace"
    });
  });
  VB.activarMenuMovil();
  VB.icons();
  document.body.classList.add("listo");
  VB.jsonld({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: C.marca.nombre,
    description: S.hero && S.hero.subtitulo || "",
    url: location.href.split(/[?#]/)[0],
    image: new URL(C.marca.logo || "./assets/logo-mark.png", location.href).href,
    telephone: "+" + String(NUM || "").replace(/\D/g, ""),
    areaServed: C.marca.ciudad || "León, Guanajuato",
    address: {
      "@type": "PostalAddress",
      addressLocality: "León",
      addressRegion: "Guanajuato",
      addressCountry: "MX"
    }
  });
  if (activo("hero") && document.getElementById("hero-chat")) VB.seguro(() => {
    const h = S.hero, ch = h.chatEjemplo || {};
    const demos = (h.chatsDemos || []).filter(d => d && d.mensajes && d.mensajes.length);
    const cuerpo = document.getElementById("hero-chat");
    const estadoEl = document.getElementById("hero-estado");
    if (!demos.length) {
      setTimeout(() => VB.playChat(cuerpo, ch.mensajes, {
        estadoEl: estadoEl,
        estadoTexto: ch.estado,
        inmediatos: 1,
        alTerminar: () => {
          const p = document.getElementById("hero-pie");
          if (p) p.classList.remove("opacity-0");
        }
      }), 600);
      return;
    }
    const tabs = [ ...document.querySelectorAll("[data-demo-tab]") ];
    let token = 0, auto = !VB.reduceMotion, visible = true, pendiente = null;
    const jugar = (i, porUsuario) => {
      const t = ++token, d = demos[i];
      clearTimeout(pendiente);
      tabs.forEach((b, k) => {
        b.setAttribute("aria-selected", String(k === i));
        b.tabIndex = k === i ? 0 : -1;
      });
      cuerpo.setAttribute("aria-labelledby", "tab-demo-" + i);
      document.getElementById("hero-cabeza").style.background = VB.hexOk(d.color) ? VB.colorLegible(d.color) : "";
      document.getElementById("hero-negocio").textContent = d.nombreNegocio || "";
      document.getElementById("hero-icono").innerHTML = '<i data-lucide="' + e(d.icono || "store") + '" class="w-[18px] h-[18px]"></i>';
      const link = document.getElementById("hero-demo-link");
      if (link) link.href = d.url || "#demos";
      VB.icons();
      cuerpo.innerHTML = "";
      VB.playChat(cuerpo, d.mensajes, {
        estadoEl: estadoEl,
        estadoTexto: ch.estado || "en línea",
        inmediatos: porUsuario ? 0 : t === 1 ? 2 : 1,
        reservar: true,
        cancelado: () => t !== token,
        alTerminar: () => {
          if (auto) pendiente = setTimeout(() => {
            if (t === token && auto && visible) jugar((i + 1) % demos.length);
          }, 4e3);
        }
      });
    };
    tabs.forEach((b, i) => {
      b.addEventListener("click", () => {
        auto = false;
        jugar(i, true);
        VB.track("hero_demo", {
          demo: demos[i].pestana
        });
      });
      b.addEventListener("keydown", ev => {
        const d = ev.key === "ArrowRight" ? 1 : ev.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        ev.preventDefault();
        const n = (i + d + tabs.length) % tabs.length;
        tabs[n].focus();
        tabs[n].click();
      });
    });
    if ("IntersectionObserver" in window) new IntersectionObserver(en => en.forEach(x => {
      visible = x.isIntersecting;
    })).observe(cuerpo);
    jugar(0, false);
  }, "el chat del hero");
  VB.Bot(C.bot, NUM);
})();
