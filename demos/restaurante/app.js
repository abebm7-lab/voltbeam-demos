(function() {
  "use strict";
  const C = window.SITE_CONFIG;
  const VB = window.VB;
  if (!C || !VB) {
    console.error("Falta config.js o bot.js");
    return;
  }
  VB.prospecto(C, {
    suave: false
  });
  const S = C.secciones || {};
  const N = C.negocio || {};
  C.contacto = C.contacto || {};
  const NUM = C.contacto.whatsapp;
  const M = Object.assign({
    general: "Hola, quiero información de {negocio}.",
    reservacion: "Hola, quiero reservar mesa para {personas} el {fecha}, {hora}, a nombre de {nombre}. {nota}",
    pedidoInicio: "Hola, quiero hacer un pedido:"
  }, C.contacto.mensajes || {});
  const e = VB.esc;
  const ZONA = C.zonaHoraria || VB.zona;
  const H = N.horario || [];
  const T = Object.assign({
    pedido: "Pedido",
    aCotizar: "Precio a cotizar",
    tuPedido: "Tu pedido",
    total: "Total",
    verPedido: "Ver pedido",
    continuarPedido: "Revisar y enviar pedido",
    carritoVacio: "Aún no agregas nada. Elige algo del menú.",
    loMasPedido: "Lo más pedido",
    entrega: "Entrega",
    direccion: "Dirección",
    tuNombre: "Tu nombre",
    notas: "Notas (opcional)",
    personas: "Personas",
    fecha: "Fecha",
    hora: "Hora",
    aNombreDe: "A nombre de",
    algoQueSaber: "Algo que debamos saber (opcional)",
    sinHoras: "Ese día ya no tenemos horarios para reservar. Elige otra fecha.",
    escribir: "Escríbenos por WhatsApp",
    llamar: "Llamar",
    cerradoAviso: "Ahora estamos cerrados. Abrimos {cuando}. Puedes mandar tu pedido y lo preparamos en cuanto abramos.",
    notaFueraHorario: "Lo mando fuera de horario: lo preparan en cuanto abran.",
    errorVacio: "Agrega al menos un platillo del menú.",
    errorMinimo: "El pedido mínimo a domicilio es de {minimo}. Te faltan {falta}.",
    errorDireccion: "Escribe la dirección de entrega.",
    errorNombre: "Escribe tu nombre para el pedido.",
    errorReservaNombre: "Escribe a nombre de quién va la reservación.",
    errorFecha: "Elige una fecha de hoy en adelante.",
    errorHora: "Elige una hora disponible para ese día.",
    buscar: "Buscar: pastor, horchata…",
    sinResultados: "No encontramos platillos con esa búsqueda.",
    quitarFiltros: "Quitar filtros",
    enTuPedido: "en tu pedido",
    agregarAlPedido: "Agregar",
    paraCuando: "¿Para cuándo?",
    enCuantoAbran: "En cuanto abran",
    para: "Para"
  }, C.textos || {});
  VB.applyColors(C.colores);
  VB.injectCSS();
  VB.analytics(C.analitica);
  const ahora = () => VB.ahora(ZONA);
  const A0 = ahora();
  const diaHoy = A0.dia;
  const cuandoAbre = a => {
    const p = VB.proximaApertura(H, a.dia, a.min);
    if (!p) return "";
    return (p.enDias === 0 ? "hoy " : p.enDias === 1 ? "mañana " : "el " + VB.DIAS[p.dia] + " ") + VB.aLas(p.turno.txtAbre);
  };
  const estadoAbierto = () => {
    const a = ahora();
    const t = VB.turnoActivo(H, a.dia, a.min);
    if (t) return {
      abierto: true,
      texto: "Abierto, cierra " + VB.aLas(t.txtCierra)
    };
    const c = cuandoAbre(a);
    return {
      abierto: false,
      texto: c ? "Cerrado, abre " + c : "Cerrado"
    };
  };
  const rangoDia = d => VB.turnosDe(H, d).map(t => VB.hora12(t.txtAbre) + " a " + VB.hora12(t.txtCierra)).join(" y ");
  const horarioHoyTexto = (() => {
    const r = rangoDia(diaHoy);
    return r ? "de " + r : "cerrado";
  })();
  const horarioHoyFrase = (() => {
    const r = rangoDia(diaHoy);
    if (r) return "Hoy abrimos de " + r + (/\.$/.test(r) ? "" : ".");
    const c = cuandoAbre(A0);
    return "Hoy no abrimos" + (c ? "; te esperamos " + c : "") + ".";
  })();
  const promoHoy = S.promos && S.promos.porDia && S.promos.porDia[diaHoy] || "";
  const mxn = n => "$" + Number(n || 0).toLocaleString("es-MX");
  const cotizar = n => !(Number(n) > 0);
  const precioTxt = n => cotizar(n) ? T.aCotizar : mxn(n);
  const BTN = {
    primario: "inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full bg-acento text-white font-bold text-[17px] hover:brightness-110 active:scale-[.98] transition",
    claro: "inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full bg-white text-acento font-bold text-[17px] hover:bg-white/90 active:scale-[.98] transition",
    contorno: "inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full border-2 border-white text-white font-bold text-[17px] hover:bg-white/10 active:scale-[.98] transition",
    oscuro: "inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full bg-texto text-white font-bold text-[17px] hover:brightness-125 active:scale-[.98] transition",
    linea: "inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full border-2 border-texto text-texto font-bold text-[17px] hover:bg-texto hover:text-white active:scale-[.98] transition"
  };
  const ETIQUETA = {
    Favorito: "bg-acentoSuave text-texto",
    Picante: "bg-[#FFE1E1] text-[#B42318]",
    Vegetariano: "bg-[#DDF5E3] text-[#11643A]",
    Nuevo: "bg-acento text-white"
  };
  const slug = t => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");
  const campo = "w-full h-12 rounded-xl border border-textoSuave/40 bg-fondo px-4 text-[16px] focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25";
  const PLATILLOS = {};
  const CATS = S.menu && S.menu.categorias || [];
  CATS.forEach(cat => (cat.platillos || []).forEach(p => {
    const id = slug(cat.nombre + "-" + p.nombre);
    p._id = id;
    PLATILLOS[id] = p;
  }));
  const conFotos = true;
  const tipoIlus = cat => cat.ilustracion || (/taco|gringa|quesadilla/i.test(cat.nombre) ? "taco" : /bebida|agua|caf|refresco/i.test(cat.nombre) ? "bebida" : /postre|dulce/i.test(cat.nombre) ? "postre" : "plato");
  CATS.forEach(cat => (cat.platillos || []).forEach(p => {
    p._ilus = tipoIlus(cat);
  }));
  const tono = (n, tonos) => {
    const t = String(n).toLowerCase();
    const k = Object.keys(tonos).find(x => t.includes(x));
    return tonos[k || "otro"];
  };
  const ilusPlatillo = p => {
    const n = p.nombre, svg = c => '<svg viewBox="0 0 80 80" class="w-full h-full" aria-hidden="true">' + c + "</svg>";
    if (p._ilus === "taco") {
      const relleno = tono(n, {
        nopal: "#4E8B3A",
        gringa: "#E9B949",
        suadero: "#8C4A2F",
        campechano: "#7A3E2A",
        otro: "#C2502A"
      });
      return svg('<ellipse cx="40" cy="64" rx="28" ry="5" fill="#000" opacity=".08"/><path d="M12 56a28 28 0 0 1 56 0z" fill="#F2C46D"/><path d="M18 52a22 22 0 0 1 44 0" fill="' + relleno + '"/><circle cx="30" cy="42" r="3" fill="#FFF" opacity=".9"/><circle cx="40" cy="37" r="2.5" fill="#3E8E41"/><circle cx="48" cy="43" r="3" fill="#FFF" opacity=".9"/><circle cx="36" cy="46" r="2" fill="#3E8E41"/>' + (/pastor/i.test(n) ? '<rect x="44" y="34" width="6" height="6" rx="1.5" fill="#F6C343"/>' : "") + '<path d="M12 56a28 28 0 0 1 56 0" fill="none" stroke="#D9A441" stroke-width="2.5"/>');
    }
    if (p._ilus === "bebida") {
      const c = tono(n, {
        jamaica: "#9E1B32",
        horchata: "#F1E6CF",
        caf: "#5B3A29",
        refresco: "#7A2E1E",
        limon: "#9BC53D",
        otro: "#E88D3A"
      });
      if (/caf/i.test(n)) return svg('<ellipse cx="40" cy="66" rx="24" ry="4" fill="#000" opacity=".08"/><path d="M20 34h36l-4 28a6 6 0 0 1-6 5H30a6 6 0 0 1-6-5z" fill="#B5562C"/><path d="M56 40c8 0 8 12 0 12" fill="none" stroke="#B5562C" stroke-width="4"/><ellipse cx="38" cy="34" rx="18" ry="4" fill="' + c + '"/><path d="M32 24c-3-4 3-6 0-10M42 24c-3-4 3-6 0-10" fill="none" stroke="#C9B8A8" stroke-width="2" stroke-linecap="round"/>');
      return svg('<ellipse cx="40" cy="70" rx="18" ry="4" fill="#000" opacity=".08"/><path d="M24 18h32l-4 48a4 4 0 0 1-4 4H32a4 4 0 0 1-4-4z" fill="#FFF" stroke="#D8D2C8" stroke-width="2"/><path d="M26 30h28l-3 35a3 3 0 0 1-3 3H32a3 3 0 0 1-3-3z" fill="' + c + '"/><rect x="31" y="34" width="7" height="7" rx="2" fill="#FFF" opacity=".55"/><rect x="41" y="40" width="6" height="6" rx="2" fill="#FFF" opacity=".45"/><path d="M46 10l-6 30" stroke="' + (/jamaica/i.test(n) ? "#1F7A4D" : "#E2453C") + '" stroke-width="3" stroke-linecap="round"/>');
    }
    if (p._ilus === "postre") {
      if (/churro/i.test(n)) return svg('<ellipse cx="40" cy="66" rx="26" ry="5" fill="#000" opacity=".08"/>' + [ 0, 1, 2, 3 ].map(i => '<rect x="' + (18 + i * 11) + '" y="' + (16 + i % 2 * 6) + '" width="9" height="46" rx="4.5" fill="#C9822E" transform="rotate(' + (i * 6 - 9) + " " + (22 + i * 11) + ' 40)"/>').join("") + '<path d="M20 30h40M20 44h40" stroke="#F6E3C2" stroke-width="1.5" stroke-dasharray="2 3" opacity=".8"/><ellipse cx="40" cy="62" rx="16" ry="6" fill="#7B3F14"/>');
      return svg('<ellipse cx="40" cy="64" rx="30" ry="7" fill="#FFF" stroke="#E5DED3" stroke-width="2"/><path d="M22 60l5-26h26l5 26z" fill="#F2C14E"/><path d="M27 34h26l1.5 8c-5 3-24 3-29 0z" fill="#9A4A12"/><path d="M30 40c0 6-1 8-2 10M50 40c0 5 1 7 2 9" stroke="#9A4A12" stroke-width="3" stroke-linecap="round"/>');
    }
    const c = tono(n, {
      mineras: "#C0392B",
      rojos: "#B83227",
      chilaquiles: "#B83227",
      guacamole: "#6A994E",
      birria: "#8E2C1A",
      otro: "#D35400"
    });
    return svg('<ellipse cx="40" cy="44" rx="32" ry="26" fill="#FFF" stroke="#E5DED3" stroke-width="2"/><ellipse cx="40" cy="44" rx="23" ry="18" fill="' + c + '"/>' + (/guacamole/i.test(n) ? '<circle cx="34" cy="40" r="3" fill="#E63946"/><circle cx="46" cy="46" r="3" fill="#FFF"/><path d="M58 28l10-8M60 34l12-4" stroke="#F2C46D" stroke-width="5" stroke-linecap="round"/>' : '<path d="M26 40c6-4 10 4 16 0s10 4 14 0" fill="none" stroke="#FFF6E5" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="50" r="2.5" fill="#FFF"/><circle cx="46" cy="52" r="2.5" fill="#FFF"/><circle cx="44" cy="36" r="2" fill="#3E8E41"/><circle cx="32" cy="34" r="2" fill="#3E8E41"/>'));
  };
  const botonMas = (p, extra) => '<button type="button" data-mas="' + p._id + '" class="w-11 h-11 rounded-full bg-acento text-white grid place-items-center active:scale-95 transition ' + (extra || "") + '" aria-label="Agregar ' + e(p.nombre) + '"><i data-lucide="plus" class="w-5 h-5"></i></button>';
  const platoSVG = clase => '<svg viewBox="0 0 200 150" class="' + (clase || "") + '" aria-hidden="true">' + '<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85">' + '<path class="vapor" d="M70 58c-8-10 8-16 0-26s8-16 0-24"/>' + '<path class="vapor v2" d="M100 52c-8-10 8-16 0-26s8-16 0-24"/>' + '<path class="vapor v3" d="M130 58c-8-10 8-16 0-26s8-16 0-24"/>' + "</g>" + '<ellipse cx="100" cy="122" rx="94" ry="24" fill="rgb(var(--c-texto) / .25)"/>' + '<ellipse cx="100" cy="116" rx="94" ry="24" fill="#fff"/>' + '<ellipse cx="100" cy="114" rx="74" ry="16" fill="rgb(var(--c-superficie))"/>' + [ [ 52, 0 ], [ 100, -6 ], [ 148, 0 ] ].map(([x, dy]) => '<g transform="translate(' + x + " " + (dy + 108) + ')">' + '<path d="M-34 0A34 30 0 0 1 34 0Z" fill="#F2C14E"/>' + '<path d="M-28 -6c6-10 14-14 28-14s22 4 28 14" fill="none" stroke="#C2410C" stroke-width="9" stroke-linecap="round"/>' + '<circle cx="-14" cy="-17" r="3.2" fill="#16A34A"/><circle cx="2" cy="-21" r="3" fill="#fff"/><circle cx="14" cy="-16" r="3.2" fill="#16A34A"/><circle cx="-4" cy="-13" r="2.6" fill="#FFC83D"/>' + '<path d="M-34 0A34 30 0 0 1 34 0" fill="none" stroke="#D9A53A" stroke-width="2"/>' + "</g>").join("") + '<path d="M166 120l18-10a12 12 0 0 1-8 18z" fill="#65A30D"/><path d="M168 119l13-7" stroke="#D9F99D" stroke-width="2"/>' + "</svg>";
  const picado = () => '<svg class="block w-full h-10" aria-hidden="true" data-mv="caer"><defs><pattern id="picado" width="112" height="40" patternUnits="userSpaceOnUse">' + '<path d="M0 4H112" stroke="rgb(var(--c-texto))" stroke-width="1.5"/>' + '<path d="M6 4h44v24l-5.5 6-5.5-6-5.5 6-5.5-6-5.5 6-5.5-6-5.5 6-5.5-6z" fill="rgb(var(--c-acentoSuave))"/>' + '<path d="M62 4h44v24l-5.5 6-5.5-6-5.5 6-5.5-6-5.5 6-5.5-6-5.5 6-5.5-6z" fill="#fff"/>' + '<g fill="rgb(var(--c-acento))"><circle cx="28" cy="13" r="4"/><path d="M18 20h6v4h-6zM32 20h6v4h-6z"/><circle cx="84" cy="13" r="4"/><path d="M74 20h6v4h-6zM88 20h6v4h-6z"/></g>' + '</pattern></defs><rect width="100%" height="40" fill="url(#picado)"/></svg>';
  const R = {};
  R.avisoDemo = s => '<aside aria-label="Aviso de demostración" class="bg-texto text-white text-sm"><div class="mx-auto max-w-6xl px-2 sm:px-4 flex items-center gap-1">' + '<a href="../../" class="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-3 opacity-90 hover:opacity-100 shrink-0" aria-label="Volver a VoltBeam"><i data-lucide="arrow-left" class="w-4 h-4"></i></a>' + '<p class="flex-1 truncate opacity-90"><span class="sm:hidden">Demo VoltBeam</span><span class="hidden sm:inline">' + e(s.texto) + "</span></p>" + '<button type="button" data-compartir class="shrink-0 inline-flex items-center gap-1.5 min-h-11 min-w-11 justify-center px-3 font-semibold" aria-label="Compartir esta demo"><i data-lucide="share-2" class="w-4 h-4"></i><span class="hidden sm:inline">Compartir</span></button>' + '<a href="' + e(VB.waUrl(s.numero, s.mensaje)) + '" target="_blank" rel="noopener" data-origen="aviso-demo" class="shrink-0 inline-flex items-center min-h-11 px-3 font-semibold underline underline-offset-4">' + e(s.enlaceTexto) + "</a>" + "</div></aside>";
  const puntoEstado = (st, claro) => '<span data-estado-punto class="w-2 h-2 rounded-full ' + (st.abierto ? claro ? "bg-[#4ADE80] text-[#4ADE80] mv-pulso" : "bg-[#16A34A] text-[#16A34A] mv-pulso" : claro ? "bg-white/60" : "bg-textoSuave/60") + '"></span>';
  R.menuSuperior = () => {
    const st = estadoAbierto();
    return '<header class="sticky top-0 z-50 bg-fondo/90 backdrop-blur-md border-b border-linea">' + '<nav class="mx-auto max-w-6xl h-16 px-2 min-[380px]:px-3 sm:px-5 flex items-center gap-2 sm:gap-3" aria-label="Principal">' + '<a href="#inicio" class="mr-auto min-w-0 min-h-11 flex items-center px-2"><span data-marca data-marca-min="13" class="font-extrabold text-[clamp(18px,6vw,24px)] tracking-[-0.04em]">' + e(N.nombre) + "</span></a>" + '<span id="estado" class="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-textoSuave">' + puntoEstado(st) + "<span data-estado-texto>" + e(st.texto) + "</span></span>" + (activo("menu") ? '<button type="button" data-abrir-carrito class="relative shrink-0 inline-flex items-center gap-2 h-11 pl-3.5 pr-4 rounded-full bg-acento text-white text-sm font-bold"><i data-lucide="shopping-bag" class="w-[18px] h-[18px]"></i>' + e(T.pedido) + '<span data-cuenta class="hidden min-w-5 h-5 px-1 rounded-full bg-acentoSuave text-texto text-xs font-extrabold place-items-center"></span></button>' : "") + "</nav>" + "</header>";
  };
  R.hero = s => {
    const st = estadoAbierto();
    const favoritos = Object.values(PLATILLOS).filter(p => p.etiqueta === "Favorito").concat(Object.values(PLATILLOS).filter(p => p.etiqueta !== "Favorito")).slice(0, 4);
    return '<section id="inicio" class="bg-acento text-white pt-8 sm:pt-16 overflow-hidden">' + '<div class="mx-auto max-w-6xl px-5 pb-8 sm:pb-14 grid lg:grid-cols-[1.25fr_.75fr] gap-12 items-center">' + "<div>" + '<p class="inline-flex sm:hidden items-center gap-2 text-sm font-semibold text-white">' + puntoEstado(st, true) + "<span data-estado-texto>" + e(st.texto) + "</span></p>" + '<p class="hidden sm:block font-semibold text-white">' + e(N.tipo) + ", " + e(N.direccion) + "</p>" + '<h1 class="mt-3 sm:mt-4 font-extrabold text-[2.75rem] leading-[.95] sm:text-[5.5rem] tracking-[-0.045em] max-w-4xl text-balance">' + e(s.titulo) + "</h1>" + '<div class="mt-4 sm:mt-6 flex items-center gap-3">' + '<p class="flex-1 text-base sm:text-xl text-white max-w-xl leading-relaxed">' + e(s.subtitulo) + "</p>" + platoSVG("w-32 sm:w-44 shrink-0 -mr-2 lg:hidden") + "</div>" + '<div class="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3">' + (activo("menu") ? '<a href="#menu" class="' + BTN.claro + '"><i data-lucide="utensils" class="w-5 h-5"></i>' + e(s.botonMenu || "Ver el menú") + "</a>" : "") + (activo("reservar") ? '<a href="#reservar" class="' + BTN.contorno + '"><i data-lucide="calendar-days" class="w-5 h-5"></i>' + e(s.botonReservar || "Reservar mesa") + "</a>" : "") + "</div>" + (activo("promos") && promoHoy ? '<div class="mt-10 sm:mt-14" data-mv="voltear" style="--mv-dur:.8s"><div class="inline-block max-w-md -rotate-2 rounded-2xl bg-acentoSuave text-texto px-5 py-4 shadow-[6px_6px_0_rgb(var(--c-texto))]">' + '<p class="text-sm font-bold">Hoy, ' + VB.DIAS[diaHoy] + "</p>" + '<p class="mt-1 text-xl font-extrabold leading-snug tracking-[-0.02em]">' + e(promoHoy) + "</p>" + "</div></div>" : "") + "</div>" + (activo("menu") && favoritos.length ? '<div class="relative hidden lg:block">' + platoSVG("absolute -right-8 -top-28 w-44 z-10 rotate-6") + '<aside class="rounded-[2rem] bg-fondo text-texto p-6 shadow-[10px_10px_0_rgb(var(--c-texto))] rotate-1" aria-label="' + e(T.loMasPedido) + '">' + '<h2 class="text-2xl font-extrabold tracking-[-0.03em]">' + e(T.loMasPedido) + "</h2>" + '<ul class="mt-3 divide-y divide-linea">' + favoritos.map(p => '<li class="py-3 flex items-center gap-3">' + (p.foto ? "" : '<span class="w-12 h-12 rounded-xl bg-superficie p-1 shrink-0" aria-hidden="true">' + ilusPlatillo(p) + "</span>") + '<div class="flex-1 min-w-0"><p class="font-bold leading-tight">' + e(p.nombre) + '</p><p class="text-sm text-textoSuave">' + e(precioTxt(p.precio)) + '</p></div><div data-control="' + p._id + '"></div></li>').join("") + "</ul>" + '<a href="#menu" class="mt-3 inline-flex items-center gap-1.5 min-h-11 font-bold text-acento hover:underline underline-offset-4">Ver el menú completo<i data-lucide="arrow-down" class="w-4 h-4"></i></a>' + "</aside></div>" : "") + "</div>" + picado() + "</section>";
  };
  R.promos = s => {
    const orden = [ 1, 2, 3, 4, 5, 6, 0 ];
    const porDia = s.porDia || {};
    return '<section id="promos" class="py-14 sm:py-20"><div class="mx-auto max-w-6xl">' + '<h2 class="px-5 font-extrabold text-[2rem] sm:text-5xl tracking-[-0.035em]">' + e(s.titulo) + "</h2>" + '<ul class="mt-8 px-5 flex gap-3 overflow-x-auto sin-barra snap-x scroll-px-5 pb-2" tabindex="0" aria-label="Promociones de la semana" data-mv-hijos="caer" data-mv-paso="80">' + orden.filter(d => porDia[d]).map(d => '<li class="snap-start shrink-0 w-[15.5rem] rounded-2xl p-5 ' + (d === diaHoy ? "bg-acentoSuave" : "bg-superficie") + '">' + '<p class="flex items-center justify-between text-sm font-bold"><span>' + VB.DIAS_CORTOS[d] + "</span>" + (d === diaHoy ? '<span class="rounded-full bg-texto text-white px-2.5 py-0.5 text-xs">Hoy</span>' : "") + "</p>" + '<p class="mt-3 font-semibold leading-snug">' + e(porDia[d]) + "</p>" + "</li>").join("") + "</ul>" + "</div></section>";
  };
  const sinAcentos = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const etiquetasDe = p => [].concat(p.etiquetas || [], p.etiqueta ? [ p.etiqueta ] : []);
  const fila = p => '<li class="py-5 flex gap-3 sm:gap-4 items-start" data-buscar="' + e(sinAcentos(p.nombre + " " + p.descripcion)) + '" data-etiquetas="' + e(etiquetasDe(p).join(",")) + '">' + (conFotos ? p.foto ? '<img src="' + e(p.foto) + '" alt="" loading="lazy" decoding="async" width="88" height="88" class="w-[88px] h-[88px] rounded-2xl object-cover bg-superficie shrink-0">' : (S.menu || {}).ilustraciones !== false ? '<span class="w-[76px] h-[76px] sm:w-[88px] sm:h-[88px] rounded-2xl bg-superficie p-2 shrink-0" aria-hidden="true">' + ilusPlatillo(p) + "</span>" : "" : "") + '<div class="flex-1 min-w-0">' + '<p class="flex flex-wrap items-center gap-x-2 gap-y-1"><span class="text-lg font-bold leading-tight">' + e(p.nombre) + "</span>" + (p.etiqueta ? '<span class="rounded-full px-2 py-0.5 text-xs font-bold ' + (ETIQUETA[p.etiqueta] || "bg-superficie") + '">' + e(p.etiqueta) + "</span>" : "") + "</p>" + '<p class="mt-1 text-textoSuave leading-snug">' + e(p.descripcion) + "</p>" + '<p class="mt-2 font-bold">' + e(precioTxt(p.precio)) + "</p>" + "</div>" + '<div class="shrink-0 pt-1" data-control="' + p._id + '"></div>' + "</li>";
  R.menu = s => '<section id="menu" class="pb-16 sm:pb-24">' + '<nav class="sticky top-16 z-40 bg-fondo/95 backdrop-blur border-b border-linea" aria-label="Categorías del menú">' + '<div class="relative mx-auto max-w-6xl px-5 py-1.5 flex items-center gap-1 overflow-x-auto sin-barra" id="tabs-menu">' + CATS.map((cat, i) => '<a href="#cat-' + slug(cat.nombre) + '" data-tab="cat-' + slug(cat.nombre) + '"' + (i === 0 ? ' aria-current="true"' : "") + ' class="shrink-0 rounded-full px-4 h-11 inline-flex items-center text-[15px] font-bold transition-colors ' + (i === 0 ? "text-texto" : "text-textoSuave hover:text-texto") + '">' + e(cat.nombre) + "</a>").join("") + '<span id="tab-indicador" class="absolute left-0 bottom-1 h-[3px] w-[100px] rounded-full bg-acento origin-left pointer-events-none" aria-hidden="true"></span>' + "</div>" + "</nav>" + '<div class="mx-auto max-w-6xl px-5 lg:grid lg:grid-cols-[1fr_340px] lg:gap-12">' + "<div>" + '<div class="pt-10 flex items-end justify-between gap-4"><h2 class="font-extrabold text-[2.6rem] sm:text-6xl tracking-[-0.045em] leading-none">' + e(s.titulo) + '</h2><p class="text-sm text-textoSuave text-right">' + e(s.nota || "") + "</p></div>" + (s.buscador !== false || (s.filtros || []).length ? '<div class="mt-6 flex flex-col sm:flex-row gap-3">' + (s.buscador !== false ? '<label class="relative flex-1"><span class="sr-only">Buscar en el menú</span><i data-lucide="search" class="w-5 h-5 absolute left-3.5 top-3.5 text-textoSuave pointer-events-none"></i><input id="buscar-menu" type="search" autocomplete="off" placeholder="' + e(T.buscar) + '" class="' + campo + ' pl-11"></label>' : "") + ((s.filtros || []).length ? '<div class="flex gap-2" role="group" aria-label="Filtrar">' + s.filtros.map(f => '<button type="button" data-filtro="' + e(f) + '" aria-pressed="false" class="inline-flex items-center h-12 px-4 rounded-full border border-textoSuave/40 font-semibold aria-pressed:bg-texto aria-pressed:text-white aria-pressed:border-texto">' + e(f) + "</button>").join("") + "</div>" : "") + "</div>" + '<div id="menu-vacio" class="hidden mt-8 rounded-2xl bg-superficie p-6 text-center" role="status"><p class="font-semibold">' + e(T.sinResultados) + '</p><button type="button" data-limpiar-filtros class="mt-3 inline-flex items-center min-h-11 px-5 rounded-full bg-texto text-white font-bold">' + e(T.quitarFiltros) + "</button></div>" : "") + CATS.map(cat => '<div id="cat-' + slug(cat.nombre) + '" data-cat class="pt-10">' + '<h3 class="text-xl font-extrabold tracking-[-0.02em] pb-3 border-b-2 border-texto">' + e(cat.nombre) + "</h3>" + '<ul class="divide-y divide-linea" data-mv-hijos="subir" data-mv-paso="55">' + (cat.platillos || []).map(fila).join("") + "</ul>" + "</div>").join("") + "</div>" + '<aside class="hidden lg:block pt-10" aria-label="' + e(T.tuPedido) + '"><div class="sticky top-36 rounded-3xl border-2 border-texto p-6">' + '<h2 class="text-2xl font-extrabold tracking-[-0.03em]">' + e(T.tuPedido) + "</h2>" + '<ul data-lista-lateral class="mt-3 divide-y divide-linea max-h-[45vh] overflow-y-auto"></ul>' + '<p data-vacio-lateral class="py-6 text-textoSuave">' + e(T.carritoVacio) + "</p>" + '<div class="mt-3 pt-3 border-t border-linea flex items-center justify-between"><span class="text-textoSuave">' + e(T.total) + '</span><span class="text-2xl font-extrabold" data-total>$0</span></div>' + '<button type="button" data-abrir-carrito class="' + BTN.primario + ' w-full mt-4"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(T.continuarPedido) + "</button>" + "</div></aside>" + "</div>" + "</section>";
  R.reservar = s => '<section id="reservar" class="px-5 py-16 sm:py-24 bg-superficie"><div class="mx-auto max-w-6xl grid lg:grid-cols-[.9fr_1.1fr] gap-10 items-start">' + "<div>" + '<h2 class="font-extrabold text-[2.4rem] sm:text-6xl tracking-[-0.045em] leading-[.98]">' + e(s.titulo) + "</h2>" + '<p class="mt-4 text-lg text-textoSuave max-w-md">' + e(s.subtitulo) + "</p>" + "</div>" + '<form id="form-reserva" class="rounded-3xl bg-fondo border border-linea p-6 sm:p-8 space-y-6" novalidate>' + '<div role="group" aria-labelledby="lbl-personas"><p id="lbl-personas" class="text-sm font-semibold text-textoSuave">' + e(T.personas) + "</p>" + '<div class="mt-2 flex items-center gap-4"><button type="button" data-personas="-1" class="w-12 h-12 rounded-full border border-textoSuave/40 grid place-items-center" aria-label="Menos personas"><i data-lucide="minus" class="w-5 h-5"></i></button>' + '<output id="personas" class="text-3xl font-extrabold tabular-nums w-10 text-center" aria-live="polite">2</output>' + '<button type="button" data-personas="1" class="w-12 h-12 rounded-full border border-textoSuave/40 grid place-items-center" aria-label="Más personas"><i data-lucide="plus" class="w-5 h-5"></i></button></div></div>' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.fecha) + '</span><input type="date" name="fecha" required class="mt-2 ' + campo + '"></label>' + '<fieldset><legend class="text-sm font-semibold text-textoSuave">' + e(T.hora) + '</legend><div id="horas-reserva" class="mt-2 flex flex-wrap gap-2"></div></fieldset>' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.aNombreDe) + '</span><input name="nombre" required autocomplete="name" placeholder="Tu nombre" class="mt-2 ' + campo + '"></label>' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.algoQueSaber) + '</span><input name="nota" maxlength="120" placeholder="Es cumpleaños, silla para bebé…" class="mt-2 ' + campo + '"></label>' + '<p id="error-reserva" class="hidden text-sm font-semibold text-[#B42318]" role="alert"></p>' + '<button type="submit" class="' + BTN.primario + ' w-full"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(s.boton || "Pedir reservación") + "</button>" + "</form>" + "</div></section>";
  R.ubicacion = s => {
    const orden = [ 1, 2, 3, 4, 5, 6, 0 ];
    return '<section id="ubicacion" class="px-5 py-16 sm:py-24"><div class="mx-auto max-w-6xl grid md:grid-cols-2 gap-10">' + "<div>" + '<h2 class="font-extrabold text-[2.4rem] sm:text-5xl tracking-[-0.04em]">' + e(s.titulo) + "</h2>" + '<p class="mt-4 text-lg flex gap-2.5"><i data-lucide="map-pin" class="w-5 h-5 mt-1 text-acento"></i>' + e(N.direccion) + "</p>" + '<div class="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">' + '<a href="' + e(N.mapsUrl) + '" target="_blank" rel="noopener" class="' + BTN.oscuro + '"><i data-lucide="navigation" class="w-5 h-5"></i>' + e(s.botonMaps || "Cómo llegar") + "</a>" + '<a href="' + e(VB.waUrl(NUM, VB.fill(M.general, {
      negocio: N.nombre
    }))) + '" target="_blank" rel="noopener" data-origen="ubicacion" class="' + BTN.linea + '"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(T.escribir) + "</a>" + (N.telefono ? '<a href="tel:' + e(N.telefono) + '" class="' + BTN.primario + '"><i data-lucide="phone" class="w-5 h-5"></i>' + e(T.llamar) + "</a>" : "") + "</div>" + "</div>" + '<dl class="divide-y divide-linea border-y border-linea">' + orden.map(d => {
      const r = rangoDia(d);
      return '<div class="flex justify-between py-3 ' + (d === diaHoy ? "font-bold" : "") + '"><dt class="capitalize">' + VB.DIAS[d] + (d === diaHoy ? " (hoy)" : "") + '</dt><dd class="' + (d === diaHoy ? "" : "text-textoSuave") + '">' + (r || "Cerrado") + "</dd></div>";
    }).join("") + "</dl>" + "</div></section>";
  };
  R.ctaFinal = s => '<section class="px-5 pb-16"><div class="mx-auto max-w-6xl rounded-[2rem] bg-acentoSuave px-6 py-12 sm:p-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6">' + '<h2 class="font-extrabold text-[2.4rem] sm:text-6xl tracking-[-0.045em] leading-none">' + e(s.titulo) + "</h2>" + '<a href="#menu" class="' + BTN.oscuro + '"><i data-lucide="shopping-bag" class="w-5 h-5"></i>' + e(s.boton) + "</a>" + "</div></section>";
  R.footer = () => '<footer class="px-5 pt-4 pb-32"><div class="mx-auto max-w-6xl border-t border-linea pt-8 flex flex-col sm:flex-row gap-3 justify-between text-sm text-textoSuave">' + '<p><span class="font-extrabold text-texto text-base tracking-[-0.03em]">' + e(N.nombre) + "</span>, " + e(N.direccion) + "</p>" + '<p>Sitio por <a href="' + e(C.creditoUrl || "../../") + '" class="font-semibold text-texto hover:text-acento">VoltBeam</a>' + VB.enlacePrivacidad(C.avisoPrivacidad, "../../privacidad.html") + "</p>" + "</div></footer>";
  const P = Object.assign({
    tiposEntrega: [ "Para recoger", "A domicilio" ],
    minimoDomicilio: 0,
    boton: "Enviar pedido por WhatsApp"
  }, S.pedido || {});
  const carritoHTML = () => '<button type="button" id="barra-carrito" data-abrir-carrito class="hidden lg:!hidden fixed z-[55] left-3 right-3 bottom-3 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[380px] h-16 rounded-2xl bg-texto text-white px-5 items-center justify-between shadow-2xl">' + '<span class="flex items-center gap-3 font-bold"><i data-lucide="shopping-bag" class="w-5 h-5"></i><span data-cuenta-texto></span></span><span class="font-extrabold text-lg" data-total></span>' + "</button>" + '<div id="velo" class="velo fixed inset-0 z-[80] bg-black/40" data-open="false"></div>' + '<section id="hoja" class="hoja fixed z-[90] inset-x-0 bottom-0 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[420px] max-h-[92dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-fondo shadow-2xl" role="dialog" aria-labelledby="titulo-hoja" data-open="false">' + '<header class="flex items-center justify-between px-5 pt-4 pb-2"><h2 id="titulo-hoja" class="text-2xl font-extrabold tracking-[-0.03em]">' + e(T.tuPedido) + '</h2><button type="button" data-cerrar-carrito class="w-11 h-11 rounded-full bg-superficie grid place-items-center" aria-label="Cerrar"><i data-lucide="x" class="w-5 h-5"></i></button></header>' + '<form id="form-pedido" class="flex-1 overflow-y-auto px-5 pb-5" novalidate>' + '<p id="aviso-cerrado" class="hidden mt-1 mb-2 rounded-2xl bg-acentoSuave text-texto p-3.5 text-[15px] font-semibold leading-snug"></p>' + '<ul id="lista-carrito" class="divide-y divide-linea"></ul>' + '<p id="carrito-vacio" class="py-10 text-center text-textoSuave">' + e(T.carritoVacio) + "</p>" + '<div id="datos-pedido" class="space-y-5 pt-4">' + '<fieldset><legend class="text-sm font-semibold text-textoSuave">' + e(T.entrega) + '</legend><div class="mt-2 grid grid-cols-2 gap-2">' + P.tiposEntrega.map((t, i) => '<label class="cursor-pointer"><input type="radio" name="entrega" value="' + e(t) + '" class="peer sr-only"' + (i === 0 ? " checked" : "") + '><span class="flex items-center justify-center h-12 rounded-xl border border-textoSuave/40 font-semibold peer-checked:bg-texto peer-checked:text-white peer-checked:border-texto peer-focus-visible:ring-2 peer-focus-visible:ring-acento">' + e(t) + "</span></label>").join("") + "</div></fieldset>" + '<div id="bloque-domicilio" class="hidden space-y-2"><label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.direccion) + '</span><input name="direccion" autocomplete="street-address" placeholder="Calle, número y colonia" class="mt-2 ' + campo + '"></label><p class="text-sm text-textoSuave">' + e(P.notaDomicilio || "") + "</p></div>" + '<div id="bloque-programar" class="hidden"><label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.paraCuando) + '</span><div class="relative mt-2"><select name="programar" class="' + campo + ' appearance-none pr-10"></select><i data-lucide="chevron-down" class="w-5 h-5 absolute right-3 top-3.5 text-textoSuave pointer-events-none"></i></div></label></div>' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.tuNombre) + '</span><input name="nombre" autocomplete="name" placeholder="Para saber de quién es" class="mt-2 ' + campo + '"></label>' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.notas) + '</span><input name="notas" maxlength="140" placeholder="Sin cebolla, salsa aparte…" class="mt-2 ' + campo + '"></label>' + "</div>" + "</form>" + '<footer class="border-t border-linea px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">' + '<p id="error-pedido" class="hidden mb-3 text-sm font-semibold text-[#B42318]" role="alert"></p>' + '<div class="flex items-center justify-between mb-3"><span class="text-textoSuave">' + e(T.total) + '</span><span class="text-2xl font-extrabold" data-total>$0</span></div>' + '<button type="submit" form="form-pedido" class="' + BTN.primario + ' w-full"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(P.boton) + "</button>" + "</footer>" + "</section>" + '<section id="hoja-opciones" class="hoja fixed z-[92] inset-x-0 bottom-0 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[420px] max-h-[88dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-fondo shadow-2xl" role="dialog" aria-labelledby="titulo-opciones" data-open="false">' + '<header class="flex items-start justify-between gap-3 px-5 pt-4 pb-2"><div><h2 id="titulo-opciones" class="text-2xl font-extrabold tracking-[-0.03em]"></h2><p id="precio-opciones" class="text-textoSuave"></p></div><button type="button" data-cerrar-opciones class="w-11 h-11 rounded-full bg-superficie grid place-items-center shrink-0" aria-label="Cerrar"><i data-lucide="x" class="w-5 h-5"></i></button></header>' + '<form id="form-opciones" class="flex-1 overflow-y-auto px-5 pb-4 space-y-5" novalidate></form>' + '<footer class="border-t border-linea px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] flex items-center gap-3">' + '<div class="flex items-center gap-1 rounded-full bg-superficie p-0.5"><button type="button" id="op-menos" class="w-11 h-11 rounded-full bg-fondo grid place-items-center" aria-label="Uno menos"><i data-lucide="minus" class="w-4 h-4"></i></button><output id="op-q" class="w-6 text-center font-extrabold tabular-nums" aria-live="polite">1</output><button type="button" id="op-mas" class="w-11 h-11 rounded-full bg-fondo grid place-items-center" aria-label="Uno más"><i data-lucide="plus" class="w-4 h-4"></i></button></div>' + '<button type="submit" form="form-opciones" id="op-agregar" class="' + BTN.primario + ' flex-1 px-4">' + e(T.agregarAlPedido) + "</button>" + "</footer>" + "</section>";
  function activo(n) {
    return S[n] && S[n].activo;
  }
  let html = C.modoDemo && S.avisoDemo ? VB.seguro(() => R.avisoDemo(S.avisoDemo), "la barra de demo") : "";
  html += VB.seguro(R.menuSuperior, "el encabezado");
  html += "<main>" + VB.secciones(C.orden, R, S) + "</main>";
  html += VB.seguro(R.footer, "el pie de página");
  if (activo("menu")) html += VB.seguro(carritoHTML, "el carrito");
  document.getElementById("app").innerHTML = html;
  const carrito = {};
  const $ = s => document.querySelector(s);
  const MODS = S.menu && S.menu.modificadores || {};
  const CLAVE_LS = "vb-carrito:" + location.pathname;
  const precioDe = it => cotizar(PLATILLOS[it.id].precio) ? 0 : Number(PLATILLOS[it.id].precio) + (it.extra || 0);
  const sinPrecio = it => cotizar(PLATILLOS[it.id].precio);
  const total = () => Object.values(carrito).reduce((t, it) => t + precioDe(it) * it.q, 0);
  const hayCotizar = () => Object.values(carrito).some(sinPrecio);
  const totalTxt = () => mxn(total()) + (hayCotizar() ? " + " + T.aCotizar.toLowerCase() : "");
  const lineaTxt = it => sinPrecio(it) ? T.aCotizar.toLowerCase() : mxn(precioDe(it) * it.q);
  const piezas = () => Object.values(carrito).reduce((a, it) => a + it.q, 0);
  const cuantos = id => Object.values(carrito).filter(it => it.id === id).reduce((a, it) => a + it.q, 0);
  const modsDe = id => (PLATILLOS[id].modificadores || []).filter(k => MODS[k]);
  const opcion = o => typeof o === "string" ? {
    texto: o,
    precio: 0
  } : {
    texto: o.texto,
    precio: Number(o.precio) || 0
  };
  const guardar = () => {
    if (P.recordarCarrito === false) return;
    try {
      localStorage.setItem(CLAVE_LS, JSON.stringify({
        t: Date.now(),
        items: carrito
      }));
    } catch (e) {}
  };
  const cargar = () => {
    if (P.recordarCarrito === false) return;
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE_LS) || "null");
      if (!g || Date.now() - g.t > 12 * 36e5) return;
      Object.entries(g.items || {}).forEach(([k, it]) => {
        if (it && PLATILLOS[it.id] && it.q > 0) carrito[k] = {
          id: it.id,
          q: Math.min(99, it.q | 0),
          mods: it.mods || [],
          extra: Number(it.extra) || 0
        };
      });
    } catch (e) {}
  };
  const agregar = (id, mods, extra, q) => {
    const k = id + "|" + (mods || []).join("|");
    if (!carrito[k]) carrito[k] = {
      id: id,
      q: 0,
      mods: mods || [],
      extra: extra || 0
    };
    if (!cuantos(id)) VB.track("agregar_platillo", {
      platillo: PLATILLOS[id].nombre
    });
    carrito[k].q = Math.min(99, carrito[k].q + (q || 1));
  };
  const quitar = k => {
    if (!carrito[k]) return;
    carrito[k].q -= 1;
    if (carrito[k].q <= 0) delete carrito[k];
  };
  const stepper = (k, q, nombre) => '<div class="flex items-center gap-1 rounded-full bg-superficie p-0.5">' + '<button type="button" data-menos="' + e(k) + '" class="w-11 h-11 rounded-full bg-fondo grid place-items-center" aria-label="Quitar uno de ' + e(nombre) + '"><i data-lucide="minus" class="w-4 h-4"></i></button>' + '<span class="w-6 text-center font-extrabold tabular-nums">' + q + "</span>" + '<button type="button" data-mas-clave="' + e(k) + '" class="w-11 h-11 rounded-full bg-acento text-white grid place-items-center" aria-label="Agregar otro ' + e(nombre) + '"><i data-lucide="plus" class="w-5 h-5"></i></button>' + "</div>";
  const control = id => {
    const p = PLATILLOS[id];
    if (modsDe(id).length) {
      const n = cuantos(id);
      return '<div class="flex flex-col items-center gap-1"><button type="button" data-elegir="' + id + '" class="w-11 h-11 rounded-full bg-acento text-white grid place-items-center active:scale-95 transition" aria-label="Agregar ' + e(p.nombre) + ', elige opciones"><i data-lucide="plus" class="w-5 h-5"></i></button>' + (n ? '<span class="text-xs font-bold text-acento whitespace-nowrap">' + n + " " + e(T.enTuPedido) + "</span>" : "") + "</div>";
    }
    const k = id + "|";
    return carrito[k] ? stepper(k, carrito[k].q, p.nombre) : botonMas(p);
  };
  const filaCarrito = (k, it) => '<li class="py-3 flex items-center gap-3"><div class="flex-1 min-w-0"><p class="font-bold truncate">' + e(PLATILLOS[it.id].nombre) + "</p>" + (it.mods.length ? '<p class="text-sm text-textoSuave truncate">' + e(it.mods.join(", ")) + "</p>" : "") + '<p class="text-sm text-textoSuave">' + e(lineaTxt(it)) + "</p></div>" + stepper(k, it.q, PLATILLOS[it.id].nombre) + "</li>";
  const pintar = () => {
    const a = document.activeElement;
    const attrs = [ "data-mas", "data-mas-clave", "data-menos", "data-elegir" ];
    const foco = a && attrs.map(n => [ n, a.getAttribute && a.getAttribute(n) ]).find(([, v]) => v != null);
    const enHoja = a && a.closest && !!a.closest("#hoja");
    document.querySelectorAll("[data-control]").forEach(el => {
      el.innerHTML = control(el.dataset.control);
    });
    const n = piezas();
    const t = total();
    document.querySelectorAll("[data-total]").forEach(el => {
      el.textContent = hayCotizar() ? totalTxt() : mxn(t);
    });
    document.querySelectorAll("[data-cuenta]").forEach(el => {
      el.textContent = n;
      el.classList.toggle("hidden", !n);
      el.classList.toggle("grid", !!n);
    });
    document.querySelectorAll("[data-cuenta-texto]").forEach(el => {
      el.textContent = T.verPedido + " (" + n + (n === 1 ? " producto)" : " productos)");
    });
    const barra = $("#barra-carrito");
    if (barra) {
      barra.classList.toggle("hidden", !n);
      barra.classList.toggle("flex", !!n);
    }
    document.body.classList.toggle("carrito-activo", !!n);
    document.body.classList.toggle("vb-barra-activa", !!n && window.innerWidth < 1024);
    const filas = Object.entries(carrito).map(([k, it]) => filaCarrito(k, it)).join("");
    const lista = $("#lista-carrito");
    if (lista) {
      lista.innerHTML = filas;
      $("#carrito-vacio").classList.toggle("hidden", !!n);
      $("#datos-pedido").classList.toggle("hidden", !n);
    }
    const lateral = $("[data-lista-lateral]");
    if (lateral) {
      lateral.innerHTML = filas;
      $("[data-vacio-lateral]").classList.toggle("hidden", !!n);
    }
    VB.icons();
    guardar();
    if (foco) {
      const scope = enHoja ? $("#hoja") : document;
      const cssv = v => String(v).replace(/["\\]/g, "\\$&");
      let el = scope.querySelector("[" + foco[0] + '="' + cssv(foco[1]) + '"]');
      if (!el && foco[0] !== "data-elegir") {
        const id = String(foco[1]).split("|")[0];
        el = scope.querySelector('[data-mas="' + cssv(id) + '"], [data-elegir="' + cssv(id) + '"]') || (enHoja ? $("[data-cerrar-carrito]") : null);
      }
      if (el) el.focus({
        preventScroll: true
      });
    }
  };
  const rebote = () => document.querySelectorAll("[data-cuenta]").forEach(el => {
    el.classList.remove("rebote");
    void el.offsetWidth;
    el.classList.add("rebote");
  });
  const MV = window.VBM || {
    activo: false,
    vuela: () => Promise.resolve(),
    observar() {}
  };
  const enPantalla = el => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
  };
  const destinoCarrito = () => [ window.innerWidth >= 1024 ? $("[data-lista-lateral]") && $("[data-lista-lateral]").parentElement.querySelector("h2") : null, $("#barra-carrito"), $("header [data-abrir-carrito]") ].find(enPantalla);
  const volarYRebotar = origen => MV.vuela(origen, destinoCarrito(), {
    html: '<span class="grid place-items-center w-10 h-10 rounded-full bg-acentoSuave text-texto font-extrabold text-sm shadow-lg ring-2 ring-white">+1</span>'
  }).then(rebote);
  const hoja = $("#hoja"), velo = $("#velo"), hojaOp = $("#hoja-opciones");
  const dlg = hoja ? VB.dialogo(hoja, {
    excluir: [ velo ],
    inertFondo: () => true,
    alCerrar: () => {
      hoja.dataset.open = "false";
      velo.dataset.open = "false";
      document.documentElement.style.overflow = "";
    }
  }) : null;
  const dlgOp = hojaOp ? VB.dialogo(hojaOp, {
    excluir: [ velo ],
    inertFondo: () => true,
    alCerrar: () => {
      hojaOp.dataset.open = "false";
      velo.dataset.open = "false";
      document.documentElement.style.overflow = "";
    }
  }) : null;
  const opcionesProgramar = () => {
    const a = ahora(), p = VB.proximaApertura(H, a.dia, a.min);
    if (!p) return [];
    const dia = p.enDias === 0 ? "hoy" : p.enDias === 1 ? "mañana" : "el " + VB.DIAS[p.dia];
    const out = [ {
      valor: "",
      texto: T.enCuantoAbran + " (" + dia + " " + VB.aLas(p.turno.txtAbre) + ")"
    } ];
    for (let m = p.turno.abre + 30; m <= p.turno.cierra - 30 && out.length < 11; m += 30) {
      const h = VB.aHHMM(m);
      out.push({
        valor: dia + " " + VB.aLas(h),
        texto: dia.charAt(0).toUpperCase() + dia.slice(1) + " " + VB.aLas(h)
      });
    }
    return out;
  };
  const abrirCarrito = () => {
    if (!hoja) return;
    const st = estadoAbierto();
    const aviso = $("#aviso-cerrado");
    aviso.textContent = st.abierto ? "" : VB.fill(T.cerradoAviso, {
      cuando: cuandoAbre(ahora()) || "pronto"
    });
    aviso.classList.toggle("hidden", st.abierto);
    const prog = $("#bloque-programar");
    const ops = !st.abierto && P.permitirProgramar ? opcionesProgramar() : [];
    prog.classList.toggle("hidden", !ops.length);
    prog.querySelector("select").innerHTML = ops.map(o => '<option value="' + e(o.valor) + '">' + e(o.texto) + "</option>").join("");
    hoja.dataset.open = "true";
    velo.dataset.open = "true";
    document.documentElement.style.overflow = "hidden";
    VB.track("carrito_abierto", {
      productos: piezas()
    });
    dlg.abrir(hoja.querySelector("[data-cerrar-carrito]"));
  };
  const cerrarCarrito = () => {
    if (dlg) dlg.cerrar();
  };
  let opId = null, opQ = 1, opOrigen = null;
  const formOp = $("#form-opciones");
  const leerOpciones = () => {
    const mods = [], extra = [];
    modsDe(opId).forEach(k => formOp.querySelectorAll('[name="m-' + k + '"]:checked').forEach(inp => {
      const o = opcion(MODS[k].opciones[Number(inp.value)]);
      mods.push(o.texto);
      extra.push(o.precio);
    }));
    return {
      mods: mods,
      extra: extra.reduce((a, b) => a + b, 0)
    };
  };
  const pintarOpciones = () => {
    const r = leerOpciones();
    $("#op-q").textContent = opQ;
    $("#op-agregar").textContent = cotizar(PLATILLOS[opId].precio) ? T.agregarAlPedido : T.agregarAlPedido + " · " + mxn((Number(PLATILLOS[opId].precio) + r.extra) * opQ);
  };
  const abrirOpciones = (id, boton) => {
    if (!hojaOp) return;
    opId = id;
    opQ = 1;
    opOrigen = boton && boton.closest("[data-control]");
    const p = PLATILLOS[id];
    $("#titulo-opciones").textContent = p.nombre;
    $("#precio-opciones").textContent = precioTxt(p.precio);
    formOp.innerHTML = modsDe(id).map(k => {
      const g = MODS[k], tipo = g.tipo === "varias" ? "checkbox" : "radio";
      return '<fieldset><legend class="text-sm font-semibold text-textoSuave">' + e(g.titulo) + (tipo === "checkbox" ? " (opcional)" : "") + '</legend><div class="mt-2 grid gap-2">' + (g.opciones || []).map((o, i) => {
        o = opcion(o);
        return '<label class="cursor-pointer"><input type="' + tipo + '" name="m-' + e(k) + '" value="' + i + '" class="peer sr-only"' + (tipo === "radio" && i === 0 ? " checked" : "") + '><span class="flex items-center justify-between min-h-12 rounded-xl border border-textoSuave/40 px-4 font-semibold peer-checked:bg-texto peer-checked:text-white peer-checked:border-texto peer-focus-visible:ring-2 peer-focus-visible:ring-acento"><span>' + e(o.texto) + "</span>" + (o.precio ? "<span>+" + mxn(o.precio) + "</span>" : "") + "</span></label>";
      }).join("") + "</div></fieldset>";
    }).join("");
    pintarOpciones();
    hojaOp.dataset.open = "true";
    velo.dataset.open = "true";
    document.documentElement.style.overflow = "hidden";
    dlgOp.abrir(formOp.querySelector("input") || $("#op-agregar"));
  };
  if (formOp) {
    formOp.addEventListener("change", pintarOpciones);
    $("#op-menos").addEventListener("click", () => {
      opQ = Math.max(1, opQ - 1);
      pintarOpciones();
    });
    $("#op-mas").addEventListener("click", () => {
      opQ = Math.min(20, opQ + 1);
      pintarOpciones();
    });
    formOp.addEventListener("submit", ev => {
      ev.preventDefault();
      const r = leerOpciones();
      const vuelo = volarYRebotar($("#op-agregar"));
      agregar(opId, r.mods, r.extra, opQ);
      dlgOp.cerrar();
      pintar();
      vuelo;
      const b = opOrigen && opOrigen.querySelector("[data-elegir]");
      if (b) b.focus({
        preventScroll: true
      });
    });
  }
  document.addEventListener("click", ev => {
    const t = ev.target.closest && ev.target;
    if (!t) return;
    const elegir = t.closest("[data-elegir]"), mas = t.closest("[data-mas]"), masK = t.closest("[data-mas-clave]"), menos = t.closest("[data-menos]");
    if (elegir) {
      abrirOpciones(elegir.dataset.elegir, elegir);
      return;
    }
    if (mas) {
      volarYRebotar(mas);
      agregar(mas.dataset.mas, [], 0, 1);
      pintar();
      return;
    }
    if (masK) {
      const it = carrito[masK.dataset.masClave];
      if (it) it.q = Math.min(99, it.q + 1);
      pintar();
      rebote();
      return;
    }
    if (menos) {
      quitar(menos.dataset.menos);
      pintar();
      return;
    }
    if (t.closest("[data-abrir-carrito]")) {
      abrirCarrito();
      return;
    }
    if (t.closest("[data-cerrar-opciones]")) {
      if (dlgOp) dlgOp.cerrar();
      return;
    }
    if (t.closest("[data-cerrar-carrito]")) {
      cerrarCarrito();
      return;
    }
    if (t === velo) {
      if (hojaOp && hojaOp.dataset.open === "true") dlgOp.cerrar(); else cerrarCarrito();
      return;
    }
  });
  const buscador = $("#buscar-menu");
  const botonesFiltro = [ ...document.querySelectorAll("[data-filtro]") ];
  const filtrar = () => {
    const q = buscador ? sinAcentos(buscador.value.trim()) : "";
    const activos = botonesFiltro.filter(b => b.getAttribute("aria-pressed") === "true").map(b => b.dataset.filtro);
    let visibles = 0;
    document.querySelectorAll("[data-cat]").forEach(cat => {
      let n = 0;
      cat.querySelectorAll("li[data-buscar]").forEach(li => {
        const ok = (!q || li.dataset.buscar.includes(q)) && activos.every(f => li.dataset.etiquetas.split(",").includes(f));
        li.classList.toggle("hidden", !ok);
        if (ok) n++;
      });
      cat.classList.toggle("hidden", !n);
      visibles += n;
      const tab = document.querySelector('[data-tab="' + cat.id + '"]');
      if (tab) tab.classList.toggle("hidden", !n);
    });
    const vacio = $("#menu-vacio");
    if (vacio) vacio.classList.toggle("hidden", visibles > 0);
    if (typeof moverIndicador === "function") moverIndicador(document.querySelector("[data-tab][aria-current]:not(.hidden)") || document.querySelector("[data-tab]:not(.hidden)"));
  };
  if (buscador) buscador.addEventListener("input", () => {
    filtrar();
    VB.trackUnaVez("menu_buscado", {});
  });
  botonesFiltro.forEach(b => b.addEventListener("click", () => {
    b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    filtrar();
    VB.track("menu_filtro", {
      filtro: b.dataset.filtro
    });
  }));
  document.addEventListener("click", ev => {
    if (!ev.target.closest("[data-limpiar-filtros]")) return;
    if (buscador) buscador.value = "";
    botonesFiltro.forEach(b => b.setAttribute("aria-pressed", "false"));
    filtrar();
    if (buscador) buscador.focus();
  });
  const formPedido = $("#form-pedido");
  if (formPedido) VB.seguro(() => {
    formPedido.addEventListener("change", ev => {
      if (ev.target.name === "entrega") $("#bloque-domicilio").classList.toggle("hidden", ev.target.value !== P.tiposEntrega[1]);
    });
    formPedido.addEventListener("submit", ev => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(formPedido).entries());
      const err = $("#error-pedido");
      const fallo = (txt, campoNombre) => {
        err.textContent = txt;
        err.classList.remove("hidden");
        VB.track("error_formulario", {
          formulario: "pedido"
        });
        if (campoNombre) formPedido.querySelector("[name=" + campoNombre + "]").focus();
      };
      if (!piezas()) return fallo(T.errorVacio);
      const domicilio = d.entrega === P.tiposEntrega[1];
      if (domicilio && P.minimoDomicilio && total() < P.minimoDomicilio) return fallo(VB.fill(T.errorMinimo, {
        minimo: mxn(P.minimoDomicilio),
        falta: mxn(P.minimoDomicilio - total())
      }));
      if (domicilio && !(d.direccion || "").trim()) return fallo(T.errorDireccion, "direccion");
      if (!(d.nombre || "").trim()) return fallo(T.errorNombre, "nombre");
      err.classList.add("hidden");
      const lineas = Object.values(carrito).map(it => "• " + it.q + "x " + PLATILLOS[it.id].nombre + (it.mods.length ? " — " + it.mods.join(", ") : "") + " (" + lineaTxt(it) + ")");
      const datos = [ T.total + ": " + totalTxt(), "Entrega: " + d.entrega ];
      if (domicilio) datos.push("Dirección: " + d.direccion.trim());
      datos.push("Nombre: " + d.nombre.trim());
      if ((d.notas || "").trim()) datos.push("Notas: " + d.notas.trim());
      if (!estadoAbierto().abierto) datos.push(d.programar ? T.para + ": " + d.programar : T.notaFueraHorario);
      const texto = M.pedidoInicio + "\n" + lineas.join("\n") + "\n\n" + datos.join("\n");
      VB.track("pedido_enviado", {
        total: total(),
        productos: piezas()
      });
      VB.openWA(NUM, texto, "pedido");
    });
  }, "el formulario del pedido");
  const formReserva = $("#form-reserva");
  if (formReserva) VB.seguro(() => {
    const cfg = Object.assign({
      maxPersonas: 20,
      horas: [ "14:00", "20:00" ]
    }, S.reservar);
    const inFecha = formReserva.querySelector("[name=fecha]");
    const caja = $("#horas-reserva");
    const hoyIso = VB.iso(A0.fecha);
    inFecha.min = hoyIso;
    const horasPara = iso => {
      if (!iso || iso < hoyIso) return [];
      const [y, m, d] = iso.split("-").map(Number);
      const dia = new Date(y, m - 1, d).getDay();
      const a = ahora();
      return (cfg.horas || []).filter(h => {
        const min = VB.aMin(h);
        const dentro = VB.turnosDe(H, dia).some(t => min >= t.abre && min <= t.cierra - 60) || H.length === 0;
        return dentro && (iso !== hoyIso || min > a.min + 30);
      });
    };
    let primero = hoyIso;
    for (let i = 0; i < 14; i++) {
      const iso = VB.iso(VB.sumarDias(A0.fecha, i));
      if (horasPara(iso).length) {
        primero = iso;
        break;
      }
    }
    inFecha.value = primero;
    const pintarHoras = () => {
      const lista = horasPara(inFecha.value);
      caja.innerHTML = lista.length ? lista.map((h, i) => '<label class="cursor-pointer"><input type="radio" name="hora" value="' + e(h) + '" class="peer sr-only"' + (i === 0 ? " checked" : "") + '><span class="inline-flex items-center min-h-11 rounded-full border border-textoSuave/40 px-4 font-semibold peer-checked:bg-texto peer-checked:text-white peer-checked:border-texto peer-focus-visible:ring-2 peer-focus-visible:ring-acento transition">' + e(VB.hora12(h)) + "</span></label>").join("") : '<p class="text-sm text-textoSuave">' + e(T.sinHoras) + "</p>";
    };
    inFecha.addEventListener("change", pintarHoras);
    pintarHoras();
    let personas = 2;
    formReserva.addEventListener("click", ev => {
      const b = ev.target.closest("[data-personas]");
      if (!b) return;
      personas = Math.min(cfg.maxPersonas || 20, Math.max(1, personas + Number(b.dataset.personas)));
      $("#personas").textContent = personas;
    });
    formReserva.addEventListener("submit", ev => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(formReserva).entries());
      const err = $("#error-reserva");
      const fallo = (txt, el) => {
        err.textContent = txt;
        err.classList.remove("hidden");
        VB.track("error_formulario", {
          formulario: "reserva"
        });
        if (el) el.focus();
      };
      if (!(d.nombre || "").trim()) return fallo(T.errorReservaNombre, formReserva.querySelector("[name=nombre]"));
      if (!d.fecha || d.fecha < hoyIso) return fallo(T.errorFecha, inFecha);
      if (!d.hora || !horasPara(d.fecha).includes(d.hora)) return fallo(T.errorHora, caja.querySelector("input") || inFecha);
      err.classList.add("hidden");
      const [y, m, dd] = d.fecha.split("-").map(Number);
      const fecha = VB.fechaLarga(new Date(y, m - 1, dd));
      const texto = VB.fill(M.reservacion, {
        personas: personas + (personas === 1 ? " persona" : " personas"),
        fecha: fecha,
        hora: VB.aLas(d.hora),
        nombre: d.nombre.trim(),
        nota: (d.nota || "").trim() ? "Nota: " + d.nota.trim() : ""
      }).replace(/(\d+ personas?) personas\b/, "$1");
      VB.track("reserva_enviada", {
        personas: personas
      });
      VB.openWA(NUM, texto, "reservacion");
    });
  }, "las reservaciones");
  const tabs = document.querySelectorAll("[data-tab]");
  const indicador = $("#tab-indicador");
  const moverIndicador = t => {
    if (!indicador || !t) return;
    indicador.style.transform = "translateX(" + (t.offsetLeft + 12) + "px) scaleX(" + Math.max(.2, (t.offsetWidth - 24) / 100) + ")";
  };
  if (tabs.length) {
    moverIndicador(tabs[0]);
    if (MV.activo) requestAnimationFrame(() => {
      indicador.style.transition = "transform .45s cubic-bezier(.34,1.56,.64,1)";
    });
    window.addEventListener("resize", () => moverIndicador(document.querySelector("[data-tab][aria-current]")));
  }
  if (tabs.length && "IntersectionObserver" in window) {
    const marcar = id => tabs.forEach(t => {
      const on = t.dataset.tab === id;
      if (on) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
      t.classList.toggle("text-texto", on);
      t.classList.toggle("text-textoSuave", !on);
      if (on) {
        moverIndicador(t);
        if (t.parentElement) t.parentElement.scrollTo({
          left: Math.max(0, t.offsetLeft - 20),
          behavior: VB.suave
        });
      }
    });
    const obs = new IntersectionObserver(ents => ents.forEach(en => {
      if (en.isIntersecting) marcar(en.target.id);
    }), {
      rootMargin: "-140px 0px -60% 0px"
    });
    document.querySelectorAll("[data-cat]").forEach(el => obs.observe(el));
  }
  setInterval(() => {
    const st = estadoAbierto();
    document.querySelectorAll("[data-estado-texto]").forEach(el => {
      el.textContent = st.texto;
    });
  }, 6e4);
  window.addEventListener("resize", () => document.body.classList.toggle("vb-barra-activa", !!piezas() && window.innerWidth < 1024));
  cargar();
  pintar();
  if (VB.ajustarMarca) VB.ajustarMarca();
  MV.observar();
  VB.rastrearClicsWA();
  document.body.classList.add("listo");
  VB.jsonld({
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: N.nombre,
    description: N.lema || "",
    servesCuisine: N.cocina || "Mexicana",
    url: location.href.split(/[?#]/)[0],
    telephone: "+" + String(NUM || "").replace(/\D/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: N.direccion,
      addressLocality: "León",
      addressRegion: "Guanajuato",
      addressCountry: "MX"
    },
    acceptsReservations: !!activo("reservar"),
    openingHoursSpecification: VB.horarioLD(H)
  });
  if (C.bot) {
    C.bot.variables = Object.assign({
      negocio: N.nombre,
      direccion: N.direccion,
      horarioHoy: horarioHoyTexto,
      horarioHoyFrase: horarioHoyFrase,
      promoHoy: promoHoy || "sin promo especial, pero todo está buenísimo",
      mapsUrl: N.mapsUrl
    }, C.bot.variables || {});
    VB.Bot(C.bot, NUM);
  }
})();
