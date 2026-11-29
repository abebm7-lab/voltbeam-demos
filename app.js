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
    return '<header class="sticky top-0 z-50 bg-fondo/85 backdrop-blur-md border-b border-linea/60">' + '<nav class="mx-auto max-w-6xl h-16 px-3 sm:px-8 flex items-center gap-2 sm:gap-6" aria-label="Principal">' + '<a href="#inicio" class="flex items-center gap-2.5 mr-auto min-h-11 px-2" aria-label="' + e(C.marca.nombre) + ', inicio">' + '<img src="' + e(C.marca.logo) + '" alt="" class="h-7 w-auto">' + wordmark() + "</a>" + '<div class="hidden lg:flex items-center gap-7 text-[15px] text-textoSuave">' + links.map(l => '<a class="hover:text-texto transition" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + (links.length ? '<button type="button" data-menu-boton aria-expanded="false" aria-controls="menu-movil" class="lg:hidden w-11 h-11 grid place-items-center rounded-full text-texto hover:bg-white/5" aria-label="' + e(T.menu) + '"><i data-lucide="menu" class="w-6 h-6"></i></button>' : "") + '<a href="' + e(VB.waUrl(NUM, msg(boton.mensaje))) + '" target="_blank" rel="noopener" data-origen="menu" class="inline-flex items-center gap-2 h-11 px-4 whitespace-nowrap shrink-0 rounded-full bg-acento text-black text-sm font-semibold hover:bg-acentoSuave transition">' + '<i data-lucide="message-circle" class="w-4 h-4"></i>' + e(boton.texto) + "</a>" + "</nav>" + '<div id="menu-movil" data-menu-panel hidden class="lg:hidden border-t border-linea/60 px-3 pb-3">' + links.map(l => '<a class="flex items-center h-12 px-2 text-lg border-b border-linea/40 last:border-0" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + "</header>";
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
    return '<section id="inicio" class="relative overflow-hidden px-5 sm:px-8 pt-10 pb-20 sm:pt-20 sm:pb-28">' + '<div class="mx-auto max-w-6xl grid lg:grid-cols-[1.15fr_.85fr] gap-14 lg:gap-10 items-center">' + "<div>" + '<p class="inline-flex items-center gap-2 rounded-full border border-linea px-3.5 py-1.5 text-sm text-textoSuave"><i data-lucide="map-pin" class="w-4 h-4 text-acento"></i>' + e(s.etiqueta) + "</p>" + '<h1 class="mt-6 font-display font-semibold text-[2.55rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem] tracking-[-0.025em] text-balance">' + e(s.titulo) + "</h1>" + '<p class="mt-6 text-lg sm:text-xl text-textoSuave max-w-xl leading-relaxed">' + e(s.subtitulo) + "</p>" + '<div class="mt-9 flex flex-col sm:flex-row gap-3">' + wa(s.botonPrincipal.texto, msg(s.botonPrincipal.mensaje), "hero") + '<a href="' + e(s.botonSecundario.ancla) + '" class="' + BTN.secundario + '"><i data-lucide="play" class="w-[18px] h-[18px]"></i>' + e(s.botonSecundario.texto) + "</a>" + "</div>" + (s.notaBajoBotones ? '<p class="mt-4 text-[15px] text-textoSuave flex items-start gap-2 max-w-md"><i data-lucide="check" class="w-4 h-4 mt-1 text-acento"></i>' + e(s.notaBajoBotones) + "</p>" : "") + "</div>" + '<div class="relative mx-auto w-full max-w-[340px] sm:max-w-[360px]">' + trianguloSVG("absolute left-1/2 -translate-x-1/2 -top-12 w-[150%] max-w-[560px] pointer-events-none") + (demos.length ? '<div role="tablist" aria-label="Demos" class="relative mb-4 flex flex-wrap justify-center gap-1.5">' + demos.map((d, i) => '<button type="button" role="tab" id="tab-demo-' + i + '" aria-controls="hero-chat" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-demo-tab="' + i + '" class="inline-flex items-center gap-2 h-11 px-3.5 rounded-full border bg-fondo text-sm font-semibold transition aria-selected:bg-texto aria-selected:text-fondo aria-selected:border-texto border-linea text-textoSuave hover:text-texto"><span class="w-2.5 h-2.5 rounded-full" style="background:' + e(d.color || "#25D366") + '"></span>' + e(d.pestana) + "</button>").join("") + "</div>" : "") + '<div class="relative rounded-[2.4rem] border border-linea bg-[#0B141A] p-2 shadow-[0_50px_100px_-40px_rgb(var(--c-acento)/.45)]">' + '<div class="vbchat rounded-[1.9rem] overflow-hidden">' + '<div id="hero-cabeza" class="vb-head flex items-center gap-3 px-4 py-3 transition-colors"' + (demos.length ? ' style="background:' + e(VB.colorLegible(demos[0].color)) + '"' : "") + ">" + '<div id="hero-icono" class="w-9 h-9 rounded-full bg-white/20 grid place-items-center"><i data-lucide="' + e(demos.length ? demos[0].icono : "store") + '" class="w-[18px] h-[18px]"></i></div>' + '<div class="leading-tight"><p id="hero-negocio" class="font-semibold text-[15px]">' + e(demos.length ? demos[0].nombreNegocio : ch.nombreNegocio) + '</p><p class="text-xs text-white" id="hero-estado">' + e(ch.estado || "en línea") + "</p></div>" + "</div>" + '<div id="hero-chat" role="' + (demos.length ? "tabpanel" : "log") + '"' + (demos.length ? ' aria-labelledby="tab-demo-0"' : "") + ' class="vb-body h-[390px] px-3 py-4 flex flex-col justify-end gap-1.5 overflow-hidden" aria-label="Conversación de ejemplo"></div>' + '<div class="vb-foot px-3 py-2.5 flex items-center gap-2" aria-hidden="true"><div class="flex-1 h-10 rounded-full vb-input px-4 flex items-center text-sm" style="color:var(--wa-sub)">Mensaje</div><div class="w-10 h-10 rounded-full bg-[#00A884] grid place-items-center"><i data-lucide="mic" class="w-[18px] h-[18px] text-white"></i></div></div>' + "</div>" + "</div>" + (demos.length ? '<p class="mt-4 text-center text-sm text-textoSuave">' + e(s.pieDemos || "") + ' <a id="hero-demo-link" href="' + e(demos[0].url) + '" class="inline-flex items-center gap-1 min-h-11 text-acento font-semibold hover:text-acentoSuave">' + e(s.abrirDemoTexto || "Abrir esta demo") + '<i data-lucide="arrow-up-right" class="w-4 h-4"></i></a></p>' : ch.pie ? '<p id="hero-pie" class="mt-5 text-center text-sm text-textoSuave transition-opacity duration-500 opacity-0">' + e(ch.pie) + "</p>" : "") + "</div>" + "</div>" + "</section>";
  };
  R.problema = s => wrap("problema", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid md:grid-cols-2 gap-4">' + '<div class="rounded-2xl border border-linea p-6 sm:p-8">' + '<h3 class="font-display font-semibold text-xl text-textoSuave">' + e(s.columnaHoy.titulo) + "</h3>" + '<ul class="mt-5 space-y-4">' + s.columnaHoy.puntos.map(p => '<li class="flex gap-3 text-textoSuave"><i data-lucide="x" class="w-5 h-5 mt-0.5 shrink-0 opacity-60"></i><span>' + e(p) + "</span></li>").join("") + "</ul>" + "</div>" + '<div class="rounded-2xl border border-acento/50 bg-acento/[.06] p-6 sm:p-8">' + '<h3 class="font-display font-semibold text-xl text-acento">' + e(s.columnaSolucion.titulo) + "</h3>" + '<ul class="mt-5 space-y-4">' + s.columnaSolucion.puntos.map(p => '<li class="flex gap-3"><i data-lucide="check" class="w-5 h-5 mt-0.5 shrink-0 text-acento"></i><span>' + e(p) + "</span></li>").join("") + "</ul>" + "</div>" + "</div>", "border-t border-linea/60");
  R.servicios = s => wrap("servicios", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid md:grid-cols-3 gap-px bg-linea border border-linea rounded-2xl overflow-hidden">' + s.lista.map(v => '<article class="relative p-7 sm:p-8 flex flex-col ' + (v.destacado ? "bg-superficie" : "bg-fondo") + '">' + (v.destacado ? '<span class="absolute inset-x-0 top-0 h-[3px] bg-acento"></span>' : "") + '<div class="w-11 h-11 rounded-xl bg-acento/10 text-acento grid place-items-center"><i data-lucide="' + e(v.icono) + '" class="w-[22px] h-[22px]"></i></div>' + '<h3 class="mt-5 font-display font-semibold text-xl">' + e(v.titulo) + "</h3>" + '<p class="mt-3 text-textoSuave leading-relaxed">' + e(v.descripcion) + "</p>" + '<ul class="mt-5 space-y-2.5 text-[15px]">' + (v.puntos || []).map(p => '<li class="flex gap-2.5"><i data-lucide="check" class="w-4 h-4 mt-1 text-acento shrink-0"></i>' + e(p) + "</li>").join("") + "</ul>" + '<div class="mt-auto pt-7">' + wa(v.boton, VB.fill(msg("cotizar"), {
    servicio: v.titulo
  }), "servicio", "texto") + "</div>" + "</article>").join("") + "</div>");
  R.demos = s => wrap("demos", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">' + (s.lista || []).filter(d => d.activo).map(d => {
    const vivo = !!d.url;
    const color = VB.hexOk(d.color) ? d.color : "#2A2A2F";
    const vista = d.captura ? '<div class="relative h-64 sm:h-72 overflow-hidden" style="background:linear-gradient(160deg,' + e(color) + ' 0%, #0B0B0C 85%)">' + '<div class="absolute left-1/2 -translate-x-1/2 top-7 w-[200px] rounded-[1.7rem] border-[6px] border-[#151517] bg-[#151517] shadow-2xl overflow-hidden transition-transform duration-300 group-hover:-translate-y-2">' + '<img src="' + e(d.captura) + '" alt="Vista previa de la demo ' + e(d.nombre) + '" width="390" height="760" loading="lazy" decoding="async" class="block w-full h-auto">' + "</div>" + "</div>" : '<div class="px-6 pt-6 sm:px-7 sm:pt-7"><div class="w-11 h-11 rounded-xl bg-acento/10 text-acento grid place-items-center"><i data-lucide="' + e(d.icono) + '" class="w-[22px] h-[22px]"></i></div></div>';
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
    return wrap("calculadora", encabezado(s.titulo, s.subtitulo) + '<div class="mt-12 grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">' + '<div class="space-y-8 rounded-2xl border border-linea p-6 sm:p-8">' + '<div class="lg:hidden sticky top-16 z-10 -mx-6 -mt-6 px-6 py-3 rounded-t-2xl bg-superficie/95 backdrop-blur border-b border-linea flex items-baseline justify-between gap-3" aria-hidden="true"><span class="text-sm text-textoSuave">' + e(T.calcMini) + '</span><span id="calc-mini" class="font-display font-bold text-2xl text-acento tabular-nums">$0</span></div>' + control("mensajesDia", e(T.calcMensajes), 1, 200, 1, v.mensajesDia, "num") + control("perdidos", e(T.calcPerdidos), 0, 100, 5, v.perdidos, "pct") + control("cierre", e(T.calcCierre), 0, 100, 5, v.cierre, "pct") + control("ticket", e(T.calcTicket), 50, 1e4, 50, v.ticket, "mxn") + "</div>" + '<div class="rounded-2xl bg-superficie border border-linea p-6 sm:p-8 lg:sticky lg:top-24">' + '<p class="text-textoSuave">Con estos números, ' + e(s.textoResultado) + "</p>" + '<p id="calc-resultado" class="mt-3 font-display font-bold text-acento text-5xl sm:text-6xl tracking-tight tabular-nums" aria-live="polite">$0</p>' + '<div class="mt-6" aria-hidden="true"><div class="flex h-3 rounded-full overflow-hidden bg-white/10"><div id="calc-barra-ok" class="h-full bg-[#4ADE80]/80 transition-all"></div><div id="calc-barra-mal" class="h-full bg-acento transition-all"></div></div>' + '<div class="mt-2 flex justify-between text-xs text-textoSuave"><span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#4ADE80]/80"></span>Bien atendidos</span><span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-acento"></span>Tarde o nunca</span></div></div>' + '<p id="calc-detalle" class="mt-4 text-sm text-textoSuave leading-relaxed"></p>' + '<div class="mt-7 space-y-3"><div id="calc-boton"></div>' + (s.botonCompartir ? '<button type="button" id="calc-compartir" class="' + BTN.secundario + ' w-full"><i data-lucide="share-2" class="w-5 h-5"></i>' + e(s.botonCompartir) + "</button>" : "") + "</div>" + "</div>" + "</div>", "border-t border-linea/60");
  };
  R.proceso = s => wrap("proceso", encabezado(s.titulo) + '<ol class="mt-12 grid md:grid-cols-3 gap-10 md:gap-8">' + (s.pasos || []).map((p, i) => '<li class="border-t border-linea pt-6">' + '<span class="font-display font-semibold text-5xl text-acento leading-none">' + (i + 1) + "</span>" + '<h3 class="mt-5 font-display font-semibold text-xl">' + e(p.titulo) + "</h3>" + '<p class="mt-2 text-textoSuave leading-relaxed">' + e(p.descripcion) + "</p>" + "</li>").join("") + "</ol>");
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
    return '<footer class="px-5 sm:px-8 pt-14 pb-28 sm:pb-14">' + '<div class="mx-auto max-w-6xl flex flex-col sm:flex-row gap-8 sm:items-end justify-between">' + "<div>" + '<div class="flex items-center gap-2.5"><img src="' + e(C.marca.logo) + '" alt="" class="h-7 w-auto">' + wordmark() + "</div>" + '<p class="mt-3 text-sm text-textoSuave max-w-xs">' + e(s.texto) + "</p>" + "</div>" + '<div class="text-sm text-textoSuave sm:text-right space-y-1.5">' + "<p>" + e(C.marca.ciudad) + "</p>" + '<p>WhatsApp <a class="text-texto hover:text-acento" href="' + e(VB.waUrl(NUM, msg("general"))) + '" target="_blank" rel="noopener" data-origen="footer">' + e(C.contacto.whatsappVisible) + "</a></p>" + (redes.length ? "<p>" + redes.map(([r, url]) => '<a class="capitalize hover:text-acento mr-3 sm:mr-0 sm:ml-3" href="' + e(url) + '" target="_blank" rel="noopener">' + e(r) + "</a>").join("") + "</p>" : "") + '<p class="pt-2">© ' + (new Date).getFullYear() + " " + e(C.marca.firma) + "</p>" + "</div>" + "</div>" + "</footer>";
  };
  const activo = n => S[n] && S[n].activo;
  let html = activo("menu") ? VB.seguro(() => R.menu(S.menu), "el menú") : "";
  html += "<main>" + VB.secciones(C.orden, R, S) + "</main>";
  if (activo("footer")) html += VB.seguro(() => R.footer(S.footer), "el pie de página");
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
    };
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
      document.getElementById("calc-resultado").textContent = mxn(dinero);
      const mini = document.getElementById("calc-mini");
      if (mini) mini.textContent = mxn(dinero);
      const pct = Math.max(0, Math.min(100, v.perdidos));
      document.getElementById("calc-barra-ok").style.width = 100 - pct + "%";
      document.getElementById("calc-barra-mal").style.width = pct + "%";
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
  }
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
    const d = ev.target.closest("[data-demo]");
    if (d) VB.track("ver_demo", {
      demo: d.dataset.demo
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
