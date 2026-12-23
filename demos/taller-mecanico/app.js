(function() {
  "use strict";
  const C = window.SITE_CONFIG;
  const VB = window.VB;
  if (!C || !VB) {
    console.error("Falta config.js o bot.js");
    return;
  }
  VB.prospecto(C, {
    suave: true
  });
  const S = C.secciones || {};
  const N = C.negocio || {};
  C.contacto = C.contacto || {};
  const NUM = C.contacto.whatsapp;
  const M = Object.assign({
    general: "Hola, quiero información de servicio para mi auto.",
    grua: "Hola, necesito una grúa. Mi auto está en: (escribe tu ubicación)",
    cotizacion: "Hola, quiero cotizar servicio para mi {vehiculo}.\nServicios:\n{servicios}\nEstimado de la página: {rango}\n¿Qué día puedo llevarlo?",
    diagnostico: "Hola, mi {vehiculo} tiene este síntoma: {sintoma}. Quiero agendar un diagnóstico.",
    mantenimiento: "Hola, mi auto lleva {km} km. {estado} Quiero agendar cambio de aceite.",
    seguimiento: "Hola, quiero saber el estado de mi auto, folio {folio}."
  }, C.contacto.mensajes || {});
  const e = VB.esc;
  const $ = s => document.querySelector(s);
  const T = Object.assign({
    tocaZona: "Toca dónde sientes la falla",
    menu: "Menú",
    tuVehiculo: "Tu vehículo",
    servicios: "Servicios",
    estimado: "Estimado",
    marcaModelo: "Marca, modelo y año",
    eligeServicio: "Elige al menos un servicio.",
    errorServicio: "Marca al menos un servicio para cotizar.",
    verEstimado: "Ver estimado",
    kmActuales: "Km actuales",
    kmUltimo: "Km del último cambio",
    tipoAceite: "Tipo de aceite",
    kmRevisa: "Revisa los kilómetros",
    kmNegativo: "Escribe kilómetros de 0 en adelante.",
    kmInvertidos: "El último cambio no puede ser mayor que el kilometraje actual.",
    kmVacio: "Escribe los kilómetros que marca tu tablero.",
    kmEnorme: "Ese kilometraje parece muy alto. Revisa que no sobre un cero.",
    folio: "Folio",
    buscar: "Buscar",
    etapaActual: "Etapa actual",
    noEncontrado: "No encontramos el folio {folio}",
    noEncontradoAyuda: "Revisa que esté igual que en tu orden de servicio, o pregúntanos directo.",
    pruebaFolios: "Para probar la demo usa",
    sinServicio: "¿No ves tu servicio? Pregúntanos",
    escribir: "Escríbenos por WhatsApp",
    llamar: "Llamar",
    domingo: "Domingo",
    pedirGrua: "Pedir grúa",
    tuVehiculo: "Tu auto",
    pideRevision: "Pide la revisión",
    marca: "Marca",
    modelo: "Modelo",
    anio: "Año",
    errorMarca: "Escribe la marca de tu auto.",
    errorModelo: "Escribe el modelo (ej. Versa, Aveo, Jetta).",
    errorAnio: "Elige el año de tu auto.",
    masAntiguo: "Anterior a {anio}"
  }, C.textos || {});
  VB.applyColors(C.colores);
  VB.injectCSS();
  VB.analytics(C.analitica);
  const mxn = n => "$" + Math.round(n).toLocaleString("es-MX");
  const redondear = n => Math.round(n / 50) * 50;
  const MV = window.VBM || {
    activo: false,
    completo: false,
    observar() {}
  };
  const vehiculoCorto = () => {
    const v = vehiculoTexto();
    return /^auto \(/.test(v) ? v.replace(/^auto \((.*)\)$/, "auto $1") : v;
  };
  function activo(n) {
    return S[n] && S[n].activo;
  }
  const BTN = {
    primario: "inline-flex items-center justify-center gap-2 min-h-14 px-6 py-2 bg-acento text-white font-display font-bold text-xl leading-tight tracking-wide text-center hover:brightness-110 active:translate-y-px transition",
    oscuro: "inline-flex items-center justify-center gap-2 min-h-14 px-6 py-2 bg-texto text-white font-display font-bold text-xl leading-tight tracking-wide text-center hover:bg-black active:translate-y-px transition",
    contorno: "inline-flex items-center justify-center gap-2 min-h-14 px-6 py-2 border-2 border-texto font-display font-bold text-xl leading-tight tracking-wide hover:bg-texto hover:text-white transition",
    contornoClaro: "inline-flex items-center justify-center gap-2 min-h-14 px-6 py-2 border-2 border-white text-white font-display font-bold text-xl leading-tight tracking-wide hover:bg-white hover:text-texto transition"
  };
  const waLink = (texto, mensaje, origen, estilo, icono) => '<a href="' + e(VB.waUrl(NUM, mensaje)) + '" target="_blank" rel="noopener" data-origen="' + e(origen) + '" class="' + BTN[estilo || "primario"] + '"><i data-lucide="' + e(icono || "message-circle") + '" class="w-5 h-5"></i>' + e(texto) + "</a>";
  const titulo = (t, sub, claro) => '<h2 class="font-display font-extrabold text-[2.6rem] leading-[.95] sm:text-6xl tracking-[-0.01em]">' + e(t) + "</h2>" + (sub ? '<p class="mt-3 text-lg max-w-2xl ' + (claro ? "text-white/80" : "text-textoSuave") + '">' + e(sub) + "</p>" : "");
  const seccion = (id, contenido, extra) => '<section id="' + id + '" class="px-5 sm:px-8 py-16 sm:py-24 ' + (extra || "") + '"><div class="mx-auto max-w-6xl">' + contenido + "</div></section>";
  const paso = (n, t, claro) => '<p class="flex items-center gap-3 font-display font-bold text-xl"><span class="w-8 h-8 grid place-items-center text-lg ' + (claro ? "bg-acento text-texto" : "bg-texto text-white") + '">' + n + "</span>" + e(t) + "</p>";
  const URG = {
    alta: {
      texto: "Urgente",
      clase: "bg-[#C81E1E] text-white",
      icono: "octagon-alert"
    },
    media: {
      texto: "Revisar pronto",
      clase: "bg-[#F5B800] text-texto",
      icono: "triangle-alert"
    },
    baja: {
      texto: "Puede esperar unos días",
      clase: "bg-[#2F855A] text-white",
      icono: "circle-check"
    }
  };
  const vehiculoTexto = () => {
    const fc = $("#form-cotizador");
    const cfg = S.cotizador || {};
    if (!fc || !cfg.tipos) return "auto";
    const t = cfg.tipos[Number((fc.querySelector("[name=tipo]:checked") || {}).value || 0)] || {
      nombre: ""
    };
    const auto = fc.querySelector("[name=auto]").value.trim();
    return auto ? auto + " (" + VB.minus(t.nombre) + ")" : "auto (" + VB.minus(t.nombre) + ")";
  };
  const ZONAS_DEF = [ [ 75, 78 ], [ 86, 50 ], [ 55, 42 ], [ 8, 74 ], [ 25, 78 ], [ 44, 33 ] ];
  const autoSVG = () => '<svg viewBox="0 0 400 170" class="block w-full h-auto" aria-hidden="true">' + '<path d="M8 160H392" stroke="rgb(255 255 255 / .18)" stroke-width="2" stroke-dasharray="10 8"/>' + '<g class="carro">' + '<path d="M20 118C20 100 30 92 50 88l60-8c20-22 50-36 90-38h50c28 0 50 14 68 34l42 8c18 4 26 14 26 28v10c0 6-6 10-14 10H28c-6 0-8-4-8-10z" fill="rgb(var(--c-acento))"/>' + '<path d="M122 82c18-20 40-30 74-30h10v30z" fill="rgb(var(--c-texto))" opacity=".85"/>' + '<path d="M216 52h30c22 0 42 10 58 28l-88 2z" fill="rgb(var(--c-texto))" opacity=".85"/>' + '<path d="M60 104H366" stroke="rgb(var(--c-texto))" stroke-opacity=".25" stroke-width="2"/>' + '<path d="M210 86v40" stroke="rgb(var(--c-texto))" stroke-opacity=".3" stroke-width="2"/>' + '<rect x="370" y="94" width="14" height="8" rx="2" fill="#FFF3C4"/><rect x="20" y="98" width="10" height="9" rx="2" fill="#FF6B5B"/>' + '<path d="M14 128h14" stroke="#8B9098" stroke-width="5" stroke-linecap="round"/>' + [ 100, 300 ].map(x => '<g class="rueda" style="transform-origin:' + x + 'px 132px"><circle cx="' + x + '" cy="132" r="26" fill="#15181C"/><circle cx="' + x + '" cy="132" r="14" fill="#8B9098"/><path d="M' + x + " 120v24M" + (x - 12) + ' 132h24" stroke="#15181C" stroke-width="4"/><circle cx="' + x + '" cy="132" r="4" fill="#15181C"/></g>').join("") + "</g>" + "</svg>";
  const autoZonas = () => {
    const lista = S.sintomas && S.sintomas.activo && S.sintomas.lista || [];
    if (!lista.length) return "";
    return '<div id="auto-zonas" class="relative">' + autoSVG() + lista.map((x, i) => {
      const z = Array.isArray(x.zona) ? x.zona : ZONAS_DEF[i % ZONAS_DEF.length];
      return '<button type="button" data-zona="' + i + '" class="zona group absolute w-11 h-11 -ml-[22px] -mt-[22px] grid place-items-center" style="left:' + Number(z[0]) + "%;top:" + Number(z[1]) + "%;--i:" + i + '" aria-label="' + e(x.nombre) + ': ver qué puede ser">' + '<span class="relative w-5 h-5 rounded-full bg-white text-white border-[5px] border-texto shadow-[0_0_0_3px_rgb(var(--c-acento))] mv-pulso group-hover:scale-125 group-focus-visible:scale-125 transition-transform"></span>' + '<span class="pointer-events-none absolute bottom-full mb-1 whitespace-nowrap bg-white text-texto text-xs font-bold px-2 py-1 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">' + e(x.nombre) + "</span>" + "</button>";
    }).join("") + "</div>" + '<p class="mt-2 text-sm text-white/70 flex items-center gap-2"><i data-lucide="hand" class="w-4 h-4 text-acento"></i>' + e(T.tocaZona) + "</p>";
  };
  const medidorSVG = () => '<svg viewBox="0 0 200 112" class="w-full max-w-[220px] h-auto" aria-hidden="true">' + '<path d="M22 100a78 78 0 0 1 156 0" fill="none" stroke="rgb(255 255 255 / .15)" stroke-width="12" stroke-linecap="round"/>' + '<path d="M136 34a78 78 0 0 1 42 66" fill="none" stroke="rgb(var(--c-acento))" stroke-width="12" stroke-linecap="round" opacity=".9"/>' + Array.from({
    length: 11
  }, (_, k) => {
    const a = Math.PI * (1 - k / 10);
    const x1 = 100 + 62 * Math.cos(a), y1 = 100 - 62 * Math.sin(a), x2 = 100 + (k % 5 ? 56 : 50) * Math.cos(a), y2 = 100 - (k % 5 ? 56 : 50) * Math.sin(a);
    return '<path d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + "L" + x2.toFixed(1) + " " + y2.toFixed(1) + '" stroke="rgb(255 255 255 / .55)" stroke-width="2"/>';
  }).join("") + '<g id="cot-aguja" style="transform-origin:100px 100px;transform:rotate(-90deg)"><path d="M100 104L97 100 100 34 103 100z" fill="#fff"/></g>' + '<circle cx="100" cy="100" r="8" fill="rgb(var(--c-acento))"/><circle cx="100" cy="100" r="3" fill="rgb(var(--c-texto))"/>' + "</svg>";
  const R = {};
  R.avisoDemo = s => '<aside aria-label="Aviso de demostración" class="bg-acento text-texto text-sm"><div class="mx-auto max-w-6xl px-2 sm:px-6 flex items-center gap-1">' + '<a href="../../" class="inline-flex items-center justify-center min-h-11 min-w-11 px-3 shrink-0" aria-label="Volver a VoltBeam"><i data-lucide="arrow-left" class="w-4 h-4"></i></a>' + '<p class="flex-1 truncate font-semibold"><span class="sm:hidden">Demo VoltBeam</span><span class="hidden sm:inline">' + e(s.texto) + "</span></p>" + '<button type="button" data-compartir class="shrink-0 inline-flex items-center gap-1.5 min-h-11 min-w-11 justify-center px-3 font-semibold" aria-label="Compartir esta demo"><i data-lucide="share-2" class="w-4 h-4"></i><span class="hidden sm:inline">Compartir</span></button>' + '<a href="' + e(VB.waUrl(s.numero, s.mensaje)) + '" target="_blank" rel="noopener" data-origen="aviso-demo" class="shrink-0 inline-flex items-center min-h-11 px-3 font-bold underline underline-offset-4">' + e(s.enlaceTexto) + "</a>" + "</div></aside>";
  R.menuSuperior = () => {
    const m = C.menu || {};
    const links = (m.links || [ {
      texto: "Cotizar",
      ancla: "#cotizador"
    }, {
      texto: "Síntomas",
      ancla: "#sintomas"
    }, {
      texto: "Mi auto",
      ancla: "#seguimiento"
    }, {
      texto: "Ubicación",
      ancla: "#ubicacion"
    } ]).filter(l => !/^#/.test(l.ancla) || activo(l.ancla.slice(1)));
    return '<header class="sticky top-0 z-50 bg-texto text-white">' + '<nav class="mx-auto max-w-6xl h-16 px-2 min-[380px]:px-3 sm:px-8 flex items-center gap-1 min-[380px]:gap-2 sm:gap-6" aria-label="Principal">' + '<a href="#inicio" class="mr-auto min-w-0 flex items-baseline gap-2 min-h-11 px-2 py-1.5"><span data-marca data-marca-min="15" class="font-display font-extrabold text-[clamp(22px,7.4vw,1.7rem)] tracking-tight leading-none">' + e(N.nombre) + '</span><span class="' + (String(N.nombre).length > 10 ? "hidden sm:inline " : "") + 'shrink-0 font-display font-semibold text-acento text-lg leading-none">' + e(N.ciudad) + "</span></a>" + '<div class="hidden md:flex gap-6 font-medium text-white/80">' + links.map(l => '<a href="' + e(l.ancla) + '" class="hover:text-white">' + e(l.texto) + "</a>").join("") + "</div>" + (links.length ? '<button type="button" data-menu-boton aria-expanded="false" aria-controls="menu-movil" class="md:hidden shrink-0 w-11 h-11 grid place-items-center" aria-label="' + e(T.menu) + '"><i data-lucide="menu" class="w-6 h-6"></i></button>' : "") + '<a href="' + e(VB.waUrl(NUM, M.grua)) + '" target="_blank" rel="noopener" data-origen="grua-menu" class="shrink-0 inline-flex items-center gap-2 h-11 px-3 min-[380px]:px-4 bg-acento text-texto font-display font-bold text-lg"><i data-lucide="siren" class="w-[18px] h-[18px]"></i>' + e(m.boton || "Grúa") + "</a>" + "</nav>" + '<div id="menu-movil" data-menu-panel hidden class="md:hidden border-t border-white/15 px-3 pb-3">' + links.map(l => '<a class="flex items-center h-12 px-2 font-display font-bold text-xl border-b border-white/10 last:border-0" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + "</header>";
  };
  R.hero = s => '<section id="inicio" class="bg-texto text-white mv-ruido">' + '<div class="mx-auto max-w-6xl px-5 sm:px-8 pt-8 pb-14 sm:pt-20 sm:pb-20">' + '<div class="grid lg:grid-cols-[1.05fr_.95fr] gap-6 lg:gap-12 items-center">' + "<div>" + '<p class="font-display font-semibold text-acento text-lg sm:text-xl">' + e(N.lema) + " en " + e(N.ciudad) + "</p>" + '<h1 class="mt-2 sm:mt-3 font-display font-extrabold text-[2.75rem] leading-[.92] sm:text-[5.4rem] tracking-[-0.015em] max-w-4xl text-balance">' + e(s.titulo) + "</h1>" + '<p class="mt-4 sm:mt-6 text-base sm:text-xl text-white/80 max-w-2xl leading-relaxed">' + e(s.subtitulo) + "</p>" + "</div>" + (s.auto !== false ? '<div class="max-w-[520px] w-full justify-self-center">' + autoZonas() + "</div>" : "") + "</div>" + '<div class="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15" data-mv-hijos="izq" data-mv-paso="70">' + (s.accesos || []).filter(a => activo(String(a.ancla).slice(1))).map(a => '<a href="' + e(a.ancla) + '" class="group bg-texto p-4 sm:p-6 flex flex-col gap-3 hover:bg-[#1f2329] transition">' + '<i data-lucide="' + e(a.icono) + '" class="w-7 h-7 text-acento"></i>' + '<span class="font-display font-bold text-[1.35rem] sm:text-2xl leading-tight">' + e(a.titulo) + "</span>" + '<span class="text-sm text-white/70 flex items-center justify-between gap-2">' + e(a.texto) + '<i data-lucide="arrow-down-right" class="w-4 h-4 text-white/50 group-hover:text-acento transition"></i></span>' + "</a>").join("") + "</div>" + (s.botonGrua ? '<div class="mt-8">' + waLink(s.botonGrua, M.grua, "grua-hero", "primario", "siren") + "</div>" : "") + "</div>" + '<div class="franja h-3" aria-hidden="true"></div>' + "</section>";
  R.cotizador = s => seccion("cotizador", titulo(s.titulo, s.subtitulo) + '<form id="form-cotizador" class="mt-10 grid lg:grid-cols-[1.3fr_1fr] border-2 border-texto bg-superficie" novalidate>' + '<div class="p-5 sm:p-8 space-y-8">' + "<div>" + paso(1, T.tuVehiculo) + '<div class="mt-4 grid grid-cols-3 gap-2">' + (s.tipos || []).map((t, i) => '<label class="cursor-pointer"><input type="radio" name="tipo" value="' + i + '" class="peer sr-only"' + (i === 0 ? " checked" : "") + ">" + '<span class="h-full flex flex-col items-center justify-center gap-2 text-center border-2 border-textoSuave/50 p-3 font-semibold leading-tight peer-checked:border-texto peer-checked:bg-texto peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-acento transition"><i data-lucide="' + e(t.icono) + '" class="w-6 h-6"></i><span class="text-sm sm:text-base">' + e(t.nombre) + "</span></span></label>").join("") + "</div>" + '<label class="block mt-4"><span class="sr-only">' + e(T.marcaModelo) + '</span><input name="auto" list="lista-marcas" placeholder="' + e(T.marcaModelo) + '" maxlength="60" autocomplete="off" class="w-full h-12 border-2 border-textoSuave/50 bg-fondo px-4 text-[16px] placeholder:text-textoSuave focus:border-texto focus:outline-none"></label>' + (s.marcas && s.marcas.length ? '<datalist id="lista-marcas">' + s.marcas.map(m => '<option value="' + e(m) + '">').join("") + "</datalist>" : "") + "</div>" + "<div>" + paso(2, T.servicios) + '<ul class="mt-4 divide-y divide-linea border-y border-linea">' + (s.servicios || []).map((sv, i) => '<li><label class="flex items-center gap-4 py-3.5 min-h-14 cursor-pointer">' + '<input type="checkbox" name="servicio" value="' + i + '" class="w-5 h-5 accent-[rgb(var(--c-acento))] shrink-0">' + '<span class="flex-1 font-medium leading-snug">' + e(sv.nombre) + "</span>" + '<span class="text-sm text-textoSuave tabular-nums text-right" data-rango="' + i + '"></span>' + "</label></li>").join("") + "</ul>" + "</div>" + "</div>" + '<div id="cot-panel" class="bg-texto text-white p-5 sm:p-8 flex flex-col">' + paso(3, T.estimado, true) + '<div class="mt-5">' + medidorSVG() + "</div>" + '<p id="cot-rango" class="mt-2 font-display font-extrabold text-[3.2rem] sm:text-6xl leading-none tabular-nums text-acento">$0</p>' + '<p id="cot-detalle" class="mt-3 text-white/75">' + e(T.eligeServicio) + "</p>" + '<ul id="cot-lista" class="mt-6 space-y-2 text-white/90"></ul>' + '<p id="cot-error" class="hidden mt-4 text-[#FFB59A] font-semibold" role="alert"></p>' + '<div class="mt-auto pt-8 space-y-2"><button type="submit" class="' + BTN.primario + ' w-full"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(s.boton || "Mandar cotización") + "</button>" + (s.botonImprimir ? '<button type="button" id="cot-imprimir" class="' + BTN.contornoClaro + ' w-full text-lg"><i data-lucide="printer" class="w-5 h-5"></i>' + e(s.botonImprimir) + "</button>" : "") + "</div>" + "</div>" + "</form>" + '<div id="cot-barra" class="lg:hidden invisible fixed z-[55] inset-x-0 bottom-0 bg-texto text-white border-t-4 border-acento px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] flex items-center gap-3 translate-y-full transition-transform duration-200" aria-hidden="true">' + '<div class="flex-1 min-w-0"><p class="text-xs text-white/70">' + e(T.estimado) + '</p><p id="cot-barra-rango" class="font-display font-extrabold text-2xl text-acento tabular-nums leading-tight">$0</p></div>' + '<a href="#cot-panel" tabindex="-1" class="inline-flex items-center gap-1.5 h-12 px-4 bg-acento text-texto font-display font-bold text-lg">' + e(T.verEstimado) + '<i data-lucide="arrow-down" class="w-4 h-4"></i></a>' + "</div>");
  R.sintomas = s => seccion("sintomas", titulo(s.titulo, s.subtitulo) + '<div class="mt-10 grid grid-cols-2 md:grid-cols-3 gap-2" role="group" aria-label="Síntomas">' + (s.lista || []).map((x, i) => '<button type="button" data-sintoma="' + i + '" aria-pressed="false" aria-controls="sintoma-detalle" class="text-left bg-superficie border-2 border-transparent p-4 sm:p-5 flex flex-col gap-3 hover:border-texto aria-pressed:border-texto aria-pressed:bg-texto aria-pressed:text-white transition">' + '<i data-lucide="' + e(x.icono) + '" class="w-6 h-6 text-acento"></i><span class="font-display font-bold text-xl leading-tight">' + e(x.nombre) + "</span>" + "</button>").join("") + "</div>" + '<div id="sintoma-detalle" class="mt-4 scroll-mt-24" aria-live="polite"></div>' + '<p class="mt-4 text-sm text-textoSuave flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i>' + e(s.aviso) + "</p>", "bg-[#E2E5E8]");
  R.mantenimiento = s => seccion("mantenimiento", '<div class="grid lg:grid-cols-2 gap-10">' + "<div>" + titulo(s.titulo, s.subtitulo) + "</div>" + '<div class="border-2 border-texto bg-superficie p-5 sm:p-8">' + '<div class="grid grid-cols-2 gap-3">' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.kmActuales) + '</span><input id="km-actual" type="number" inputmode="numeric" min="0" max="2000000" step="100" value="48500" class="mt-1.5 w-full h-12 border-2 border-textoSuave/50 bg-fondo px-3 text-lg font-semibold tabular-nums focus:border-texto focus:outline-none"></label>' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.kmUltimo) + '</span><input id="km-ultimo" type="number" inputmode="numeric" min="0" max="2000000" step="100" value="45000" class="mt-1.5 w-full h-12 border-2 border-textoSuave/50 bg-fondo px-3 text-lg font-semibold tabular-nums focus:border-texto focus:outline-none"></label>' + "</div>" + '<fieldset class="mt-4"><legend class="text-sm font-semibold text-textoSuave">' + e(T.tipoAceite) + '</legend><div class="mt-1.5 grid grid-cols-2 gap-2">' + (s.aceites || []).map((a, i) => '<label class="cursor-pointer"><input type="radio" name="aceite" value="' + a.intervalo + '" data-nombre="' + e(a.nombre) + '" class="peer sr-only"' + (i === 0 ? " checked" : "") + '><span class="flex flex-col items-center justify-center h-14 border-2 border-textoSuave/50 font-semibold leading-tight peer-checked:border-texto peer-checked:bg-texto peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-acento">' + e(a.nombre) + '<span class="text-xs opacity-80">cada ' + Number(a.intervalo).toLocaleString("es-MX") + " km</span></span></label>").join("") + "</div></fieldset>" + '<div class="mt-7"><div class="h-4 bg-[#E2E5E8] overflow-hidden" role="presentation"><div id="km-barra" class="h-full bg-texto transition-all"></div></div>' + '<p id="km-texto" class="mt-3 font-display font-extrabold text-3xl leading-tight" aria-live="polite"></p><p id="km-sub" class="mt-1 text-textoSuave"></p></div>' + '<label class="mt-5 flex items-center justify-between gap-3"><span class="text-sm font-semibold text-textoSuave">Km que manejas al mes (aprox.)</span><input id="km-mes" type="number" inputmode="numeric" min="100" max="20000" step="100" value="' + e(s.kmAlMes || 1200) + '" class="w-28 h-11 border-2 border-textoSuave/50 bg-fondo px-3 text-right font-semibold tabular-nums focus:border-texto focus:outline-none"></label>' + '<div id="km-boton" class="mt-6 space-y-2"></div>' + "</div>" + "</div>");
  R.seguimiento = s => seccion("seguimiento", titulo(s.titulo, s.subtitulo, true) + '<form id="form-folio" class="mt-8 flex max-w-xl" novalidate>' + '<label class="flex-1"><span class="sr-only">' + e(T.folio) + '</span><input name="folio" required autocomplete="off" autocapitalize="characters" placeholder="Ej. ML-1024" class="w-full h-14 bg-white text-texto px-4 text-lg font-semibold uppercase placeholder:normal-case placeholder:font-normal placeholder:text-textoSuave focus:outline-none focus:ring-4 focus:ring-acento/60"></label>' + '<button type="submit" class="h-14 px-6 bg-acento text-texto font-display font-bold text-xl">' + e(T.buscar) + "</button>" + "</form>" + (C.modoDemo && (s.ejemplos || []).length ? '<p class="mt-2 text-sm text-white/75 flex flex-wrap items-center gap-x-1">' + e(T.pruebaFolios) + " " + s.ejemplos.map(x => '<button type="button" data-folio="' + e(x.folio) + '" class="min-h-11 px-1.5 underline underline-offset-4 text-white font-semibold">' + e(x.folio) + "</button>").join(" o ") + "</p>" : "") + '<div id="folio-resultado" class="mt-8" aria-live="polite"></div>', "bg-texto text-white");
  R.servicios = s => seccion("servicios", titulo(s.titulo) + '<table class="mt-8 w-full max-w-3xl border-t-2 border-texto"><thead class="sr-only"><tr><th>Servicio</th><th>Tiempo aproximado</th></tr></thead><tbody class="divide-y divide-linea">' + (s.lista || []).map(x => '<tr><td class="py-4 font-display font-bold text-xl sm:text-2xl">' + e(x.nombre) + '</td><td class="py-4 text-right text-textoSuave whitespace-nowrap"><i data-lucide="clock" class="inline w-4 h-4 mr-1.5 -mt-0.5 align-middle"></i>' + e(x.tiempo) + "</td></tr>").join("") + "</tbody></table>" + '<div class="mt-6">' + waLink(T.sinServicio, M.general, "servicios", "contorno") + "</div>");
  R.garantia = s => seccion("garantia", titulo(s.titulo) + '<div class="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-linea border border-linea">' + (s.puntos || []).map(p => '<div class="bg-superficie p-6"><i data-lucide="' + e(p.icono) + '" class="w-7 h-7 text-acento"></i>' + '<h3 class="mt-4 font-display font-bold text-2xl leading-tight">' + e(p.titulo) + "</h3>" + '<p class="mt-2 text-textoSuave leading-relaxed">' + e(p.texto) + "</p></div>").join("") + "</div>", "pt-0 sm:pt-0");
  R.ubicacion = s => '<section id="ubicacion" class="bg-texto text-white"><div class="franja h-3" aria-hidden="true"></div>' + '<div class="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid md:grid-cols-2 gap-10">' + "<div>" + titulo(s.titulo, "", true) + '<p class="mt-5 text-lg flex gap-2.5"><i data-lucide="map-pin" class="w-5 h-5 mt-1 text-acento"></i>' + e(N.direccion) + "</p>" + '<div class="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">' + '<a href="' + e(N.mapsUrl) + '" target="_blank" rel="noopener" class="' + BTN.primario + '"><i data-lucide="navigation" class="w-5 h-5"></i>' + e(s.botonMaps || "Cómo llegar") + "</a>" + waLink(T.escribir, M.general, "ubicacion", "contornoClaro") + (N.telefono ? '<a href="tel:' + e(N.telefono) + '" class="' + BTN.contornoClaro + '"><i data-lucide="phone" class="w-5 h-5"></i>' + e(T.llamar) + "</a>" : "") + "</div>" + "</div>" + '<dl class="border-t-2 border-white/20 divide-y divide-white/15 self-start">' + (N.horario || []).map(h => '<div class="flex justify-between gap-4 py-4"><dt class="font-display font-bold text-xl">' + e(h.dias) + '</dt><dd class="text-white/80 text-right">' + e(h.horas) + "</dd></div>").join("") + (N.notaDomingo ? '<div class="flex justify-between gap-4 py-4"><dt class="font-display font-bold text-xl">' + e(T.domingo) + '</dt><dd class="text-white/80 text-right">' + e(N.notaDomingo) + "</dd></div>" : "") + "</dl>" + "</div>" + "</section>";
  R.footer = () => '<footer class="bg-texto text-white"><div class="mx-auto max-w-6xl px-5 sm:px-8 pb-32 sm:pb-12 pt-6 border-t border-white/10 text-sm text-white/70 flex flex-col sm:flex-row justify-between gap-2">' + "<p>" + e(N.nombre) + " " + e(N.ciudad) + ", " + e(N.direccion) + "</p>" + '<p>Sitio por <a href="' + e(C.creditoUrl || "../../") + '" class="text-white font-semibold hover:text-acento">VoltBeam</a>' + VB.enlacePrivacidad(C.avisoPrivacidad, "../../privacidad.html") + "</p>" + "</div></footer>";
  let html = C.modoDemo && S.avisoDemo ? VB.seguro(() => R.avisoDemo(S.avisoDemo), "la barra de demo") : "";
  html += VB.seguro(R.menuSuperior, "el encabezado");
  html += "<main>" + VB.secciones(C.orden, R, S) + "</main>";
  html += VB.seguro(R.footer, "el pie de página");
  html += '<section id="hoja-cotizacion" class="hidden bg-white text-black font-sans" aria-hidden="true"></section>';
  document.getElementById("app").innerHTML = html;
  const fc = $("#form-cotizador");
  if (fc) VB.seguro(() => {
    const cfg = S.cotizador;
    const barra = $("#cot-barra");
    let elegidosN = 0, panelVisible = false, seccionVisible = false;
    const ponerBarra = () => {
      const ver = elegidosN > 0 && seccionVisible && !panelVisible && window.innerWidth < 1024;
      barra.classList.toggle("translate-y-full", !ver);
      barra.classList.toggle("invisible", !ver);
      barra.setAttribute("aria-hidden", String(!ver));
      document.body.classList.toggle("vb-barra-activa", ver);
    };
    const escala = Number(cfg.medidorMax) || (cfg.servicios || []).map(sv => sv.max).sort((x, y) => y - x).slice(0, 3).reduce((x, y) => x + y, 0) || 1e4;
    const aguja = $("#cot-aguja");
    if (aguja && MV.activo) requestAnimationFrame(() => {
      aguja.style.transition = "transform .9s cubic-bezier(.34,1.35,.64,1)";
    });
    const moverAguja = v => {
      if (aguja) aguja.style.transform = "rotate(" + (-90 + 180 * Math.max(0, Math.min(1, v / escala))).toFixed(1) + "deg)";
    };
    let previo = {
      min: 0,
      max: 0
    }, rafRango = 0;
    const contarRango = (min, max, n) => {
      const el = $("#cot-rango"), de = previo;
      previo = {
        min: min,
        max: max
      };
      cancelAnimationFrame(rafRango);
      const pinta = (a, b) => {
        el.textContent = n ? mxn(a) + "–" + mxn(b).slice(1) : "$0";
      };
      if (!MV.activo || !n) {
        pinta(min, max);
        return;
      }
      const t0 = performance.now(), ms = 520;
      const paso = t => {
        const p = Math.min(1, (t - t0) / ms), k = 1 - Math.pow(1 - p, 4);
        pinta(redondear(de.min + (min - de.min) * k), redondear(de.max + (max - de.max) * k));
        if (p < 1) rafRango = requestAnimationFrame(paso);
      };
      rafRango = requestAnimationFrame(paso);
    };
    const calcular = () => {
      const f = (cfg.tipos[Number(fc.querySelector("[name=tipo]:checked").value)] || {
        factor: 1
      }).factor || 1;
      cfg.servicios.forEach((sv, i) => {
        fc.querySelector('[data-rango="' + i + '"]').textContent = mxn(redondear(sv.min * f)) + " a " + mxn(redondear(sv.max * f));
      });
      const elegidos = [ ...fc.querySelectorAll("[name=servicio]:checked") ].map(c => cfg.servicios[Number(c.value)]);
      const min = elegidos.reduce((a, sv) => a + redondear(sv.min * f), 0);
      const max = elegidos.reduce((a, sv) => a + redondear(sv.max * f), 0);
      const rango = elegidos.length ? mxn(min) + "–" + mxn(max).slice(1) : "$0";
      contarRango(min, max, elegidos.length);
      $("#cot-barra-rango").textContent = rango;
      moverAguja((min + max) / 2);
      $("#cot-rango").setAttribute("aria-label", elegidos.length ? "De " + mxn(min) + " a " + mxn(max) : "Sin servicios");
      $("#cot-detalle").textContent = elegidos.length ? elegidos.length + (elegidos.length === 1 ? " servicio" : " servicios") + " para " + vehiculoCorto() + "." : T.eligeServicio;
      $("#cot-lista").innerHTML = elegidos.map(sv => '<li class="flex gap-2"><i data-lucide="check" class="w-4 h-4 mt-1 text-acento"></i>' + e(sv.nombre) + "</li>").join("");
      elegidosN = elegidos.length;
      ponerBarra();
      VB.icons();
      return {
        elegidos: elegidos,
        min: min,
        max: max
      };
    };
    const imp = $("#cot-imprimir");
    if (imp) imp.addEventListener("click", () => {
      const r = calcular();
      const err = $("#cot-error");
      if (!r.elegidos.length) {
        err.textContent = T.errorServicio;
        err.classList.remove("hidden");
        return;
      }
      err.classList.add("hidden");
      const f = (cfg.tipos[Number(fc.querySelector("[name=tipo]:checked").value)] || {
        factor: 1
      }).factor || 1;
      const hoy = VB.ahora(C.zonaHoraria || VB.zona).fecha;
      $("#hoja-cotizacion").innerHTML = '<div style="font-family:Barlow,system-ui,sans-serif;max-width:720px;margin:0 auto">' + '<div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #15181C;padding-bottom:10px">' + "<div><p style=\"font:800 30px/1 'Barlow Condensed',sans-serif\">" + e(N.nombre) + ' <span style="color:#B93A00">' + e(N.ciudad) + "</span></p>" + '<p style="margin-top:4px;font-size:13px">' + e(N.direccion) + " · WhatsApp " + e(String(NUM).replace(/^52/, "").replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3")) + "</p></div>" + '<div style="text-align:right;font-size:13px"><p style="font:700 20px/1 \'Barlow Condensed\',sans-serif">Cotización estimada</p><p>' + e(VB.fechaLarga(hoy)) + " de " + hoy.getFullYear() + "</p></div>" + "</div>" + '<p style="margin-top:16px;font-size:15px"><b>Vehículo:</b> ' + e(vehiculoCorto()) + "</p>" + '<table style="width:100%;margin-top:12px;border-collapse:collapse;font-size:15px"><thead><tr><th style="text-align:left;border-bottom:1px solid #999;padding:8px 0">Servicio</th><th style="text-align:right;border-bottom:1px solid #999;padding:8px 0">Rango</th></tr></thead><tbody>' + r.elegidos.map(sv => '<tr><td style="padding:8px 0;border-bottom:1px solid #ddd">' + e(sv.nombre) + '</td><td style="padding:8px 0;border-bottom:1px solid #ddd;text-align:right">' + mxn(redondear(sv.min * f)) + " a " + mxn(redondear(sv.max * f)) + "</td></tr>").join("") + '</tbody><tfoot><tr><td style="padding:10px 0;font-weight:700">Total estimado</td><td style="padding:10px 0;text-align:right;font:800 22px \'Barlow Condensed\',sans-serif">' + mxn(r.min) + " a " + mxn(r.max) + "</td></tr></tfoot></table>" + '<p style="margin-top:14px;font-size:12px;color:#444">' + e(cfg.notaImpresion || "") + "</p>" + "</div>";
      VB.track("cotizacion_impresa", {
        servicios: r.elegidos.length
      });
      window.print();
    });
    fc.addEventListener("input", calcular);
    fc.addEventListener("change", () => {
      if (calcular().elegidos.length) VB.trackUnaVez("cotizador_usado", {});
    });
    fc.addEventListener("submit", ev => {
      ev.preventDefault();
      const r = calcular();
      const err = $("#cot-error");
      if (!r.elegidos.length) {
        err.textContent = T.errorServicio;
        err.classList.remove("hidden");
        VB.track("error_formulario", {
          formulario: "cotizador"
        });
        return;
      }
      err.classList.add("hidden");
      VB.track("cotizacion_enviada", {
        servicios: r.elegidos.length,
        minimo: r.min,
        maximo: r.max
      });
      VB.openWA(NUM, VB.fill(M.cotizacion, {
        vehiculo: vehiculoTexto(),
        servicios: r.elegidos.map(sv => "• " + sv.nombre).join("\n"),
        rango: mxn(r.min) + " a " + mxn(r.max)
      }), "cotizador");
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(en => en.forEach(x => {
        seccionVisible = x.isIntersecting;
        ponerBarra();
      }), {
        rootMargin: "0px 0px -30% 0px"
      }).observe(fc);
      new IntersectionObserver(en => en.forEach(x => {
        panelVisible = x.isIntersecting;
        ponerBarra();
      }), {
        threshold: .35
      }).observe($("#cot-panel"));
    }
    calcular();
  }, "el cotizador");
  const veh = {
    marca: "",
    modelo: "",
    anio: ""
  };
  const hoyAnio = (new Date).getFullYear();
  const ANIOS = Array.from({
    length: hoyAnio + 2 - 1990
  }, (_, k) => hoyAnio + 1 - k).concat([ VB.fill(T.masAntiguo, {
    anio: 1990
  }) ]);
  const campoRev = "mt-1.5 w-full h-12 border-2 border-textoSuave/50 bg-fondo px-3 text-[16px] placeholder:text-textoSuave focus:border-texto focus:outline-none";
  const desdeCotizador = () => {
    if (veh.marca || veh.modelo || veh.anio) return;
    const fc = $("#form-cotizador");
    const t = fc ? fc.querySelector("[name=auto]").value.trim() : "";
    if (!t) return;
    const an = (t.match(/\b(19[89]\d|20\d\d)\b/) || [])[1] || "";
    const resto = t.replace(an, "").trim().split(/\s+/).filter(Boolean);
    veh.marca = resto[0] || "";
    veh.modelo = resto.slice(1).join(" ");
    veh.anio = ANIOS.includes(Number(an)) ? an : "";
  };
  const tipoAuto = () => {
    const cfg = S.cotizador || {};
    const fc = $("#form-cotizador");
    if (!fc || !cfg.tipos) return "";
    const t = cfg.tipos[Number((fc.querySelector("[name=tipo]:checked") || {}).value || 0)];
    return t ? VB.minus(t.nombre) : "";
  };
  const det = $("#sintoma-detalle");
  if (det) VB.seguro(() => {
    const cfg = S.sintomas;
    document.querySelectorAll("[data-sintoma]").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll("[data-sintoma]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      const x = cfg.lista[Number(b.dataset.sintoma)];
      const u = URG[x.urgencia] || URG.media;
      const preguntas = (x.preguntas || []).slice(0, 3);
      VB.track("sintoma", {
        sintoma: x.nombre
      });
      desdeCotizador();
      det.innerHTML = '<div class="bg-superficie border-2 border-texto grid md:grid-cols-[1fr_1.2fr]">' + '<div class="p-5 sm:p-7 border-b-2 md:border-b-0 md:border-r-2 border-texto">' + '<span data-urgencia class="inline-flex items-center gap-1.5 px-2.5 py-1 text-sm font-bold ' + u.clase + '"><i data-lucide="' + u.icono + '" class="w-4 h-4"></i>' + u.texto + "</span>" + '<h3 class="mt-4 font-display font-extrabold text-3xl leading-tight">' + e(x.nombre) + "</h3>" + '<p class="mt-5 text-sm font-semibold text-textoSuave">Causas más comunes</p>' + '<ul class="mt-2 space-y-1.5">' + (x.causas || []).map(c => '<li class="flex gap-2"><i data-lucide="chevron-right" class="w-4 h-4 mt-1 text-acento"></i>' + e(c) + "</li>").join("") + "</ul>" + (preguntas.length ? '<div class="mt-6 pt-5 border-t-2 border-linea"><p class="font-display font-bold text-xl">Afina la urgencia</p>' + preguntas.map((q, k) => '<div class="mt-3" role="group" aria-label="' + e(q.texto) + '"><p class="leading-snug">' + e(q.texto) + '</p><div class="mt-2 flex gap-2">' + [ "Sí", "No" ].map(r => '<button type="button" data-respuesta="' + k + '" data-valor="' + r + '" aria-pressed="false" class="min-h-11 px-5 border-2 border-texto font-semibold aria-pressed:bg-texto aria-pressed:text-white">' + r + "</button>").join("") + "</div></div>").join("") + "</div>" : "") + "</div>" + '<div class="p-5 sm:p-7 flex flex-col gap-6">' + '<div><p class="text-sm font-semibold text-textoSuave">Qué hacer</p><p class="mt-2 text-lg leading-relaxed">' + e(x.recomendacion) + "</p></div>" + '<form data-form-revision class="mt-auto pt-5 border-t-2 border-linea" novalidate>' + '<p class="font-display font-bold text-xl flex items-center gap-2"><i data-lucide="car" class="w-5 h-5 text-acento"></i>' + e(T.pideRevision) + "</p>" + '<div class="mt-3 grid grid-cols-2 sm:grid-cols-[1fr_1fr_7.5rem] gap-2">' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.marca) + '</span><input name="marca" list="lista-marcas-rev" autocomplete="off" maxlength="30" placeholder="Nissan" value="' + e(veh.marca) + '" class="' + campoRev + '"></label>' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.modelo) + '</span><input name="modelo" autocomplete="off" maxlength="30" placeholder="Versa" value="' + e(veh.modelo) + '" class="' + campoRev + '"></label>' + '<label class="block col-span-2 sm:col-span-1"><span class="text-sm font-semibold text-textoSuave">' + e(T.anio) + '</span><select name="anio" class="' + campoRev + ' appearance-none"><option value="">—</option>' + ANIOS.map(a => "<option" + (String(a) === String(veh.anio) ? " selected" : "") + ">" + e(a) + "</option>").join("") + "</select></label>" + "</div>" + ((S.cotizador || {}).marcas ? '<datalist id="lista-marcas-rev">' + S.cotizador.marcas.map(m => '<option value="' + e(m) + '">').join("") + "</datalist>" : "") + '<p data-error-revision class="hidden mt-3 text-sm font-semibold text-[#B42318]" role="alert"></p>' + '<div data-acciones-sintoma class="mt-4 flex flex-col sm:flex-row gap-2"></div>' + "</form>" + "</div>" + "</div>";
      const resp = {};
      const ORDEN = {
        baja: 0,
        media: 1,
        alta: 2
      };
      const nivel = () => {
        const si = preguntas.filter((q, k) => resp[k] === "Sí").map(q => q.si || x.urgencia);
        if (si.length) return si.reduce((a, b) => ORDEN[b] > ORDEN[a] ? b : a, x.urgencia === "alta" ? "alta" : si[0]);
        if (preguntas.length && preguntas.every((q, k) => resp[k] === "No") && x.siTodoNo) return x.siTodoNo;
        return x.urgencia;
      };
      const pintarAcciones = () => {
        const n = nivel(), uu = URG[n] || URG.media;
        const badge = det.querySelector("[data-urgencia]");
        badge.className = "inline-flex items-center gap-1.5 px-2.5 py-1 text-sm font-bold " + uu.clase;
        badge.innerHTML = '<i data-lucide="' + uu.icono + '" class="w-4 h-4"></i>' + uu.texto;
        const notas = preguntas.map((q, k) => resp[k] ? q.texto.replace(/^¿|\?$/g, "") + ": " + resp[k].toLowerCase() : "").filter(Boolean);
        mensajeRevision = () => {
          const tipo = tipoAuto();
          const vehiculo = [ veh.marca, veh.modelo, veh.anio ].filter(Boolean).join(" ") + (tipo ? " (" + tipo + ")" : "");
          return VB.fill(M.diagnostico, {
            vehiculo: vehiculo,
            sintoma: VB.minus(x.nombre)
          }) + (notas.length ? "\nDetalles: " + notas.join("; ") + "." : "") + (n === "alta" ? "\nMe marcó como urgente." : "");
        };
        det.querySelector("[data-acciones-sintoma]").innerHTML = '<button type="submit" class="' + BTN.primario + '"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(cfg.boton) + "</button>" + (n === "alta" ? waLink(T.pedirGrua, M.grua, "grua-sintoma", "oscuro", "siren") : "");
        VB.icons();
      };
      let mensajeRevision = () => "";
      const fr = det.querySelector("[data-form-revision]");
      fr.addEventListener("input", ev => {
        if (ev.target.name in veh) veh[ev.target.name] = ev.target.value.trim();
      });
      fr.addEventListener("change", ev => {
        if (ev.target.name in veh) veh[ev.target.name] = ev.target.value.trim();
      });
      fr.addEventListener("submit", ev => {
        ev.preventDefault();
        const err = fr.querySelector("[data-error-revision]");
        const falta = !veh.marca ? [ "marca", T.errorMarca ] : !veh.modelo ? [ "modelo", T.errorModelo ] : !veh.anio ? [ "anio", T.errorAnio ] : null;
        if (falta) {
          err.textContent = falta[1];
          err.classList.remove("hidden");
          fr.querySelector("[name=" + falta[0] + "]").focus();
          VB.track("error_formulario", {
            formulario: "revision"
          });
          return;
        }
        err.classList.add("hidden");
        VB.track("revision_pedida", {
          sintoma: x.nombre,
          nivel: nivel()
        });
        VB.openWA(NUM, mensajeRevision(), "sintoma");
      });
      det.querySelectorAll("[data-respuesta]").forEach(rb => rb.addEventListener("click", () => {
        const k = rb.dataset.respuesta;
        resp[k] = rb.dataset.valor;
        det.querySelectorAll('[data-respuesta="' + k + '"]').forEach(o => o.setAttribute("aria-pressed", String(o === rb)));
        pintarAcciones();
        VB.track("sintoma_pregunta", {
          sintoma: x.nombre,
          nivel: nivel()
        });
      }));
      pintarAcciones();
      if (window.innerWidth < 768) det.scrollIntoView({
        behavior: VB.suave,
        block: "nearest"
      });
    }));
  }, "los síntomas");
  const kmA = $("#km-actual"), kmU = $("#km-ultimo");
  if (kmA) VB.seguro(() => {
    const calcKm = () => {
      const barra = $("#km-barra"), txt = $("#km-texto"), sub = $("#km-sub"), boton = $("#km-boton");
      const sel = document.querySelector("[name=aceite]:checked");
      const intervalo = Number(sel.value);
      const invalido = msj => {
        barra.style.width = "0%";
        txt.textContent = T.kmRevisa;
        sub.textContent = msj;
        boton.innerHTML = "";
      };
      if (kmA.value.trim() === "" || kmU.value.trim() === "") return invalido(T.kmVacio);
      const actual = Number(kmA.value), ultimo = Number(kmU.value);
      if (!isFinite(actual) || !isFinite(ultimo) || actual < 0 || ultimo < 0) return invalido(T.kmNegativo);
      if (actual > 2e6 || ultimo > 2e6) return invalido(T.kmEnorme);
      const recorridos = actual - ultimo;
      if (recorridos < 0) return invalido(T.kmInvertidos);
      const pct = Math.min(100, recorridos / intervalo * 100);
      const falta = intervalo - recorridos;
      barra.style.width = pct + "%";
      barra.className = "h-full transition-all " + (falta <= 0 ? "bg-[#C81E1E]" : falta <= intervalo * .15 ? "bg-acento" : "bg-texto");
      let estado;
      if (falta <= 0) {
        txt.textContent = "Ya te pasaste " + Math.abs(falta).toLocaleString("es-MX") + " km";
        sub.textContent = "Agenda tu cambio de aceite cuanto antes.";
        estado = "Ya me pasé " + Math.abs(falta).toLocaleString("es-MX") + " km del cambio.";
      } else {
        txt.textContent = "Te faltan " + falta.toLocaleString("es-MX") + " km";
        sub.textContent = "Próximo cambio a los " + (ultimo + intervalo).toLocaleString("es-MX") + " km. Llevas " + recorridos.toLocaleString("es-MX") + " km desde el último.";
        estado = "Me faltan " + falta.toLocaleString("es-MX") + " km para el cambio.";
      }
      boton.innerHTML = waLink(S.mantenimiento.boton, VB.fill(M.mantenimiento, {
        km: actual.toLocaleString("es-MX"),
        estado: estado,
        aceite: VB.minus(sel.dataset.nombre || "")
      }), "mantenimiento", falta <= intervalo * .15 ? "primario" : "oscuro", "calendar-check").replace('class="', 'class="w-full ');
      const kmMes = Math.max(100, Number($("#km-mes").value) || 1200);
      if (falta > 0 && S.mantenimiento.botonCalendario) {
        const dias = Math.max(1, Math.round(falta / kmMes * 30.4));
        const fecha = VB.sumarDias(VB.ahora(C.zonaHoraria || VB.zona).fecha, dias);
        boton.insertAdjacentHTML("beforeend", '<button type="button" id="km-ics" class="' + BTN.contorno + ' w-full text-lg"><i data-lucide="calendar-plus" class="w-5 h-5"></i>' + e(S.mantenimiento.botonCalendario) + '</button><p class="text-sm text-textoSuave text-center">Fecha estimada: ' + e(VB.fechaLarga(fecha)) + " de " + fecha.getFullYear() + "</p>");
        $("#km-ics").addEventListener("click", () => descargarICS(fecha, ultimo + intervalo));
      }
      VB.icons();
    };
    const descargarICS = (fecha, kmObjetivo) => {
      const f = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
      const t = x => String(x).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
      const nombre = N.nombre + " " + (N.ciudad || "");
      const ics = [ "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VoltBeam//Recordatorio//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT", "UID:" + Date.now() + "@voltbeam", "DTSTAMP:" + (new Date).toISOString().replace(/[-:]/g, "").replace(/\.\d+/, ""), "DTSTART;VALUE=DATE:" + f(fecha), "DTEND;VALUE=DATE:" + f(VB.sumarDias(fecha, 1)), "SUMMARY:" + t("Cambio de aceite · " + nombre.trim()), "DESCRIPTION:" + t("Te toca cambio de aceite cerca de los " + kmObjetivo.toLocaleString("es-MX") + " km. Agenda por WhatsApp: " + VB.waUrl(NUM, M.general)), "LOCATION:" + t(N.direccion || ""), "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:" + t("Mañana te toca cambio de aceite"), "END:VALARM", "END:VEVENT", "END:VCALENDAR" ].join("\r\n");
      const url = URL.createObjectURL(new Blob([ ics ], {
        type: "text/calendar;charset=utf-8"
      }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "recordatorio-cambio-de-aceite.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4e3);
      VB.track("recordatorio_calendario", {});
    };
    [ kmA, kmU ].forEach(i => i.addEventListener("input", () => {
      calcKm();
      VB.trackUnaVez("mantenimiento_usado", {});
    }));
    $("#km-mes").addEventListener("input", calcKm);
    document.querySelectorAll("[name=aceite]").forEach(i => i.addEventListener("change", calcKm));
    calcKm();
  }, "la calculadora de mantenimiento");
  const ff = $("#form-folio");
  if (ff) VB.seguro(() => {
    const cfg = S.seguimiento;
    const norm = f => String(f).toUpperCase().replace(/[^A-Z0-9]/g, "");
    const buscar = folio => {
      folio = folio.trim().toUpperCase();
      const out = $("#folio-resultado");
      const o = (cfg.ejemplos || []).find(x => norm(x.folio) === norm(folio));
      VB.track("seguimiento", {
        encontrado: !!o
      });
      if (!o) {
        out.innerHTML = '<div class="border-2 border-white/30 p-5 sm:p-6 max-w-xl"><p class="font-display font-bold text-2xl">' + e(VB.fill(T.noEncontrado, {
          folio: folio
        })) + "</p>" + '<p class="mt-2 text-white/80">' + e(T.noEncontradoAyuda) + "</p>" + '<div class="mt-5">' + waLink(cfg.boton, VB.fill(M.seguimiento, {
          folio: folio
        }), "seguimiento") + "</div></div>";
        VB.icons();
        return;
      }
      out.innerHTML = '<div class="bg-white text-texto max-w-3xl">' + '<div class="px-5 sm:px-7 py-4 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-texto"><p class="font-display font-extrabold text-2xl">' + e(o.vehiculo) + '</p><p class="font-semibold text-textoSuave">Folio ' + e(o.folio) + "</p></div>" + '<ol class="px-5 sm:px-7 py-6 grid gap-4 sm:grid-cols-4 sm:gap-0">' + (cfg.etapas || []).map((et, i) => {
        const hecho = i < o.etapa, actual = i === o.etapa;
        return '<li class="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2"' + (actual ? ' aria-current="step"' : "") + ">" + '<div class="flex items-center w-auto sm:w-full"><span class="w-9 h-9 grid place-items-center shrink-0 font-bold ' + (hecho ? "bg-texto text-white" : actual ? "bg-acento text-texto" : "border-2 border-textoSuave/50 text-textoSuave") + '">' + (hecho ? '<i data-lucide="check" class="w-5 h-5"></i>' : i + 1) + "</span>" + (i < cfg.etapas.length - 1 ? '<span class="hidden sm:block flex-1 h-0.5 ' + (hecho ? "bg-texto" : "bg-linea") + '"></span>' : "") + "</div>" + '<span class="font-display font-bold text-lg leading-tight ' + (hecho || actual ? "" : "text-textoSuave") + '">' + e(et) + (actual ? '<span class="block font-sans text-sm font-semibold text-[#B93A00]">' + e(T.etapaActual) + "</span>" : "") + "</span></li>";
      }).join("") + "</ol>" + '<p class="px-5 sm:px-7 py-4 bg-acentoSuave flex gap-2.5"><i data-lucide="info" class="w-5 h-5 text-texto mt-0.5"></i>' + e(o.nota) + "</p>" + "</div>" + '<div class="mt-4">' + waLink(cfg.boton, VB.fill(M.seguimiento, {
        folio: o.folio
      }), "seguimiento") + "</div>";
      VB.icons();
      if (MV.activo && out.animate) {
        const paso = MV.completo ? 180 : 60;
        out.querySelectorAll("ol > li").forEach((li, i) => {
          li.animate([ {
            opacity: 0,
            transform: "translate3d(-14px,0,0)"
          }, {
            opacity: 1,
            transform: "none"
          } ], {
            duration: 320,
            delay: i * paso,
            easing: "cubic-bezier(.2,.9,.2,1)",
            fill: "backwards"
          });
          const ln = li.querySelector(".flex-1.h-0\\.5");
          if (ln) {
            ln.style.transformOrigin = "left";
            ln.animate([ {
              transform: "scaleX(0)"
            }, {
              transform: "scaleX(1)"
            } ], {
              duration: 300,
              delay: i * paso + 160,
              easing: "linear",
              fill: "backwards"
            });
          }
        });
        const act = out.querySelector('[aria-current="step"] > div > span');
        if (act) act.classList.add("mv-pulso");
      }
    };
    ff.addEventListener("submit", ev => {
      ev.preventDefault();
      const v = ff.folio.value;
      if (v.trim()) buscar(v); else ff.folio.focus();
    });
    document.querySelectorAll("[data-folio]").forEach(b => b.addEventListener("click", () => {
      ff.folio.value = b.dataset.folio;
      buscar(b.dataset.folio);
    }));
  }, "el seguimiento");
  document.querySelectorAll("[data-zona]").forEach(z => z.addEventListener("click", () => {
    const b = document.querySelector('[data-sintoma="' + z.dataset.zona + '"]');
    if (!b) return;
    VB.track("zona_auto", {
      zona: Number(z.dataset.zona)
    });
    b.click();
    if (window.innerWidth >= 768) $("#sintomas").scrollIntoView({
      behavior: VB.suave,
      block: "start"
    });
    b.focus({
      preventScroll: true
    });
  }));
  if (VB.ajustarMarca) VB.ajustarMarca();
  MV.observar();
  VB.rastrearClicsWA();
  VB.activarMenuMovil();
  VB.icons();
  document.body.classList.add("listo");
  VB.jsonld({
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: N.nombre + " " + (N.ciudad || ""),
    url: location.href.split(/[?#]/)[0],
    telephone: "+" + String(NUM || "").replace(/\D/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: N.direccion,
      addressLocality: "León",
      addressRegion: "Guanajuato",
      addressCountry: "MX"
    },
    openingHours: (N.horario || []).map(h => h.dias + " " + h.horas).join(", ")
  });
  if (C.bot) {
    C.bot.variables = Object.assign({
      negocio: N.nombre + " " + N.ciudad,
      direccion: N.direccion,
      horario: N.horarioCorto,
      mapsUrl: N.mapsUrl
    }, C.bot.variables || {});
    VB.Bot(C.bot, NUM);
  }
})();
