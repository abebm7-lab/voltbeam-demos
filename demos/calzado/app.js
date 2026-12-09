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
    mayoreo: "Hola, quiero información para comprar por mayoreo en {negocio}.",
    pedidoInicio: "Hola, quiero hacer un pedido:",
    apartar: "Hola, quiero apartar {pares} del modelo {modelo}{clave}, talla {talla}, color {color}. ¿Me confirman si hay?"
  }, C.contacto.mensajes || {});
  const e = VB.esc;
  const ZONA = C.zonaHoraria || VB.zona;
  const H = N.horario || [];
  const T = Object.assign({
    bolsa: "Bolsa",
    tuPedido: "Tu pedido",
    subtotal: "Subtotal",
    verBolsa: "Ver bolsa",
    continuarPedido: "Revisar y enviar pedido",
    bolsaVacia: "Tu bolsa está vacía. Elige un modelo del catálogo.",
    menudeo: "Menudeo",
    aCotizar: "Precio a cotizar",
    mayoreo: "Mayoreo",
    mayoreoDesde: "desde {n} pares",
    elegir: "Elegir talla",
    enTuBolsa: "en tu bolsa",
    color: "Color",
    talla: "Talla",
    pares: "Pares",
    agregar: "Agregar",
    faltan: "Te faltan {n} para precio de mayoreo",
    faltanUno: "Te falta 1 par para precio de mayoreo",
    aplicado: "Precio de mayoreo aplicado",
    ahorras: "ahorras {monto}",
    entrega: "Entrega",
    ciudad: "Ciudad y estado",
    direccionEnvio: "Dirección o código postal (opcional)",
    factura: "Necesito factura",
    tuNombre: "Tu nombre o el de tu negocio",
    notas: "Notas (opcional)",
    escribir: "Escríbenos por WhatsApp",
    llamar: "Llamar",
    cerradoAviso: "La tienda está cerrada. Puedes mandar tu pedido y te contestamos {cuando}.",
    errorVacio: "Agrega al menos un modelo a tu bolsa.",
    errorTalla: "Elige una talla.",
    apartarWA: "Apartar por WhatsApp",
    apartarNota: "sin pagar aquí",
    tuTalla: "Tu talla",
    todasTallas: "Todas",
    sinTalla: "Ese modelo no viene en talla {talla}.",
    errorColor: "Elige un color.",
    errorCiudad: "Escribe la ciudad a la que te lo enviamos.",
    errorNombre: "Escribe tu nombre para el pedido.",
    buscar: "Buscar: botín, tenis, CA-201…",
    sinResultados: "No encontramos modelos con esa búsqueda.",
    quitarFiltros: "Quitar filtros",
    modelos: "modelos",
    tallas: "Tallas",
    ejemplo: "Ejemplo",
    preciosEjemplo: "Modelos y precios de ejemplo"
  }, C.textos || {});
  VB.applyColors(Object.assign({
    mayoreo: "#2E5B4E"
  }, C.colores));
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
  const horarioHoyFrase = (() => {
    const r = rangoDia(diaHoy);
    if (r) return "Hoy abrimos de " + r + (/\.$/.test(r) ? "" : ".");
    const c = cuandoAbre(A0);
    return "Hoy no abrimos" + (c ? "; te esperamos " + c : "") + ".";
  })();
  const CAT = S.catalogo || {};
  const CATS = (CAT.categorias || []).filter(c => c && c.nombre);
  const HEX = Object.assign({
    Negro: "#1E1B19",
    "Café": "#5B3A24",
    Miel: "#B0703A",
    Blanco: "#F3EFE8"
  }, CAT.coloresHex || {});
  const MAY = Object.assign({
    activo: false,
    minimoPares: 12,
    contar: "total"
  }, S.mayoreo || {});
  const MIN = Math.max(1, Number(MAY.minimoPares) || 12);
  const slug = t => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const sinAcentos = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const mxn = n => "$" + Number(n || 0).toLocaleString("es-MX");
  const cotizar = n => !(Number(n) > 0);
  const talla = t => {
    const n = Number(String(t).replace(",", ".").replace("½", ".5"));
    return isNaN(n) ? String(t) : String(n);
  };
  const rangoTallas = lista => lista.length ? talla(lista[0]) + " al " + talla(lista[lista.length - 1]) : "";
  const MODELOS = {};
  CATS.forEach(cat => (cat.modelos || []).forEach(m => {
    if (!m || !m.nombre) return;
    const id = slug(cat.nombre + "-" + (m.clave || m.nombre));
    m._id = id;
    m._cat = cat.nombre;
    m._tallas = (m.tallas || cat.tallas || []).slice();
    m._colores = (m.colores && m.colores.length ? m.colores : [ "Único" ]).slice();
    m.precio = Number(m.precio) || 0;
    m.precioMayoreo = Number(m.precioMayoreo) || 0;
    MODELOS[id] = m;
  }));
  const conMayoreo = m => MAY.activo && m.precioMayoreo > 0 && m.precioMayoreo < m.precio;
  const hexDe = nombre => VB.hexOk(HEX[nombre]) ? HEX[nombre] : "#7A5A44";
  const FORMAS = {
    tenis: {
      cuerpo: "M24 118C22 100 30 90 46 86L96 72C108 68 116 58 124 50L152 48C162 48 168 56 172 64C182 80 202 86 216 92C226 96 230 104 228 114V118Z",
      suela: "M18 116H232C233 124 228 130 220 130H28C21 130 17 124 18 116Z",
      detalle: "M128 58l6 4M134 54l8 6M188 92C200 96 212 100 222 108M40 106H220",
      claraSuela: true
    },
    choclo: {
      cuerpo: "M22 114C20 98 28 88 46 86C74 84 94 74 110 64C118 59 128 58 136 62C156 74 186 84 208 90C222 94 230 102 228 114Z",
      suela: "M18 114H232V120C232 125 228 128 222 128H74L70 132H24C20 132 18 128 18 124Z",
      detalle: "M118 70L140 66M122 77L146 72M126 84L152 79M60 86C80 92 100 92 112 84"
    },
    mocasin: {
      cuerpo: "M22 114C20 98 28 88 46 86C74 84 94 74 112 66C122 62 132 62 140 66C160 76 188 84 208 90C222 94 230 102 228 114Z",
      suela: "M18 114H232V120C232 125 228 128 222 128H74L70 132H24C20 132 18 128 18 124Z",
      detalle: "M140 72C162 70 190 80 204 94M114 72C122 84 140 88 152 78"
    },
    escolar: {
      cuerpo: "M26 114C24 100 32 90 48 88C70 86 90 80 104 74C120 68 150 70 176 80C200 88 222 94 228 110V114Z",
      suela: "M20 114H232V121C232 125 229 128 224 128H26C22 128 20 125 20 121Z",
      detalle: "M100 76C114 86 126 96 134 104",
      correa: true
    },
    flat: {
      cuerpo: "M26 116C26 106 34 100 48 100C80 100 110 96 136 92C170 88 206 92 222 104C228 108 230 112 228 116Z",
      suela: "M22 116H230V121C230 124 228 126 224 126H28C24 126 22 124 22 121Z",
      detalle: "M60 101C90 106 130 104 160 93M196 100l8-5l2 9z"
    },
    tacon: {
      cuerpo: "M44 60C58 60 72 72 88 86C112 104 150 110 200 110C218 110 228 114 228 122H130C110 122 96 114 84 104C72 94 60 88 46 88Z",
      suela: "M46 76L60 80L57 132H50ZM84 104C96 114 110 122 130 122H228V126H128C106 126 92 118 82 108Z",
      detalle: "M48 64C78 74 110 98 152 104"
    },
    botin: {
      cuerpo: "M58 24C72 22 102 22 116 24L119 78C123 88 140 92 162 95C190 99 211 104 222 111C228 115 229 119 228 122H52C46 108 44 92 46 74C47 56 51 38 58 24Z",
      suela: "M52 122H88L85 137H56ZM88 122H228V128H90Z",
      detalle: "M106 30L110 82M58 30H116"
    },
    bota: {
      cuerpo: "M42 20H122L126 78C156 82 192 88 212 96C224 101 230 110 228 118H36C34 96 36 60 42 20Z",
      suela: "M30 118H232V128C232 132 228 134 224 134H34C31 134 30 132 30 128Z",
      detalle: "M124 32l-10 4M125 44l-10 4M126 56l-10 4M126 68l-10 4M170 88C196 92 216 100 226 110M42 28H122"
    }
  };
  const ilustracion = (m, color, clase) => {
    const f = FORMAS[m.ilustracion] || FORMAS.choclo;
    const c = hexDe(color);
    const claro = VB.luminancia(c) > .55;
    const trazo = claro ? "rgba(35,26,21,.35)" : "rgba(255,255,255,.4)";
    const suela = f.claraSuela ? "#FBFAF7" : claro ? "#8A7A6C" : "#2A211C";
    return '<svg viewBox="0 0 250 150" class="' + (clase || "") + '" role="img" aria-label="Ilustración de ' + e(m.nombre) + " color " + e(color) + '">' + '<ellipse cx="128" cy="136" rx="104" ry="6" fill="rgb(var(--c-texto) / .1)"/>' + '<path d="' + f.cuerpo + '" fill="' + c + '" stroke="rgba(35,26,21,.28)" stroke-width="1.5"/>' + '<path d="' + f.suela + '" fill="' + suela + '" stroke="rgba(35,26,21,.25)" stroke-width="1.2"/>' + '<path d="' + f.detalle + '" fill="none" stroke="' + trazo + '" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="' + (m.ilustracion === "bota" || m.ilustracion === "choclo" ? "0" : "5 4") + '"/>' + (f.correa ? '<circle cx="134" cy="104" r="4.5" fill="none" stroke="' + trazo + '" stroke-width="2.5"/>' : "") + "</svg>";
  };
  const vista = (m, color, clase) => m.imagen ? '<img src="' + e(m.imagen) + '" alt="' + e(m.nombre) + '" loading="lazy" decoding="async" class="' + (clase || "") + ' object-contain">' : ilustracion(m, color, clase);
  const costura = (clase, color, radio, id) => '<svg class="overflow-visible ' + clase + '" aria-hidden="true" data-mv="aparecer"><defs><mask id="' + id + '"><rect width="100%" height="100%" rx="' + radio + '" fill="none" stroke="#fff" stroke-width="6" pathLength="1" data-trazo/></mask></defs>' + '<rect width="100%" height="100%" rx="' + radio + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-dasharray="7 6" mask="url(#' + id + ')"/></svg>';
  const MV = window.VBM || {
    activo: false,
    completo: false,
    observar() {},
    alEntrar() {}
  };
  const BTN = {
    primario: "inline-flex items-center justify-center gap-2 h-14 px-7 rounded-xl bg-acento text-white font-bold text-[17px] hover:brightness-110 active:scale-[.98] transition",
    oscuro: "inline-flex items-center justify-center gap-2 h-14 px-7 rounded-xl bg-texto text-fondo font-bold text-[17px] hover:brightness-125 active:scale-[.98] transition",
    linea: "inline-flex items-center justify-center gap-2 h-14 px-7 rounded-xl border-2 border-texto text-texto font-bold text-[17px] hover:bg-texto hover:text-fondo active:scale-[.98] transition",
    claro: "inline-flex items-center justify-center gap-2 h-14 px-7 rounded-xl bg-fondo text-texto font-bold text-[17px] hover:bg-white active:scale-[.98] transition"
  };
  const campo = "w-full h-12 rounded-xl border border-textoSuave/50 bg-white/70 px-4 text-[16px] focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25";
  const titulo = (txt, extra) => '<h2 class="font-display font-semibold text-[2.3rem] sm:text-6xl leading-[1] tracking-[-0.03em] ' + (extra || "") + '">' + e(txt) + "</h2>";
  const insignia = (txt, clase) => '<span class="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] ' + clase + '">' + e(txt) + "</span>";
  const R = {};
  function activo(n) {
    return S[n] && S[n].activo;
  }
  R.avisoDemo = s => '<aside aria-label="Aviso de demostración" class="bg-texto text-fondo text-sm"><div class="mx-auto max-w-6xl px-2 sm:px-4 flex items-center gap-1">' + '<a href="../../" class="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-3 opacity-90 hover:opacity-100 shrink-0" aria-label="Volver a VoltBeam"><i data-lucide="arrow-left" class="w-4 h-4"></i></a>' + '<p class="flex-1 truncate opacity-90"><span class="sm:hidden">Demo VoltBeam</span><span class="hidden sm:inline">' + e(s.texto) + "</span></p>" + '<button type="button" data-compartir class="shrink-0 inline-flex items-center gap-1.5 min-h-11 min-w-11 justify-center px-3 font-semibold" aria-label="Compartir esta demo"><i data-lucide="share-2" class="w-4 h-4"></i><span class="hidden sm:inline">Compartir</span></button>' + '<a href="' + e(VB.waUrl(s.numero, s.mensaje)) + '" target="_blank" rel="noopener" data-origen="aviso-demo" class="shrink-0 inline-flex items-center min-h-11 px-3 font-semibold underline underline-offset-4">' + e(s.enlaceTexto) + "</a>" + "</div></aside>";
  const punto = st => '<span class="w-2 h-2 rounded-full ' + (st.abierto ? "bg-[#2F8F4E]" : "bg-textoSuave/60") + '"></span>';
  R.menuSuperior = () => {
    const st = estadoAbierto();
    return '<header class="sticky top-0 z-50 bg-fondo/95 backdrop-blur border-b border-linea">' + '<nav class="mx-auto max-w-6xl h-16 px-2 min-[380px]:px-3 sm:px-5 flex items-center gap-2 sm:gap-3" aria-label="Principal">' + '<a href="#inicio" class="mr-auto min-w-0 min-h-11 flex items-center gap-2.5 px-2"><span class="shrink-0 w-9 h-9 rounded-full bg-acento text-fondo grid place-items-center font-display font-bold text-lg" aria-hidden="true">' + e(String(N.nombre || "C").replace(/^calzado\s+/i, "").charAt(0)) + '</span><span data-marca data-marca-min="13" class="font-display font-semibold text-[clamp(16px,5vw,20px)] tracking-[-0.02em] leading-none">' + e(N.nombre) + "</span></a>" + '<span class="hidden md:inline-flex items-center gap-2 text-sm font-medium text-textoSuave">' + punto(st) + "<span data-estado-texto>" + e(st.texto) + "</span></span>" + (activo("mayoreo") ? '<a href="#mayoreo" class="hidden sm:inline-flex items-center min-h-11 px-3 font-semibold text-mayoreo hover:underline underline-offset-4">' + e(T.mayoreo) + "</a>" : "") + (activo("catalogo") ? '<button type="button" data-abrir-bolsa class="relative shrink-0 inline-flex items-center gap-2 h-11 pl-3.5 pr-4 rounded-xl bg-acento text-white text-sm font-bold"><i data-lucide="shopping-bag" class="w-[18px] h-[18px]"></i>' + e(T.bolsa) + '<span data-cuenta class="hidden min-w-5 h-5 px-1 rounded-full bg-acentoSuave text-texto text-xs font-extrabold place-items-center"></span></button>' : "") + "</nav>" + "</header>";
  };
  const sello = txt => '<svg viewBox="0 0 120 120" class="w-28 h-28 sm:w-32 sm:h-32" aria-hidden="true">' + '<defs><path id="circ" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs>' + '<circle cx="60" cy="60" r="56" fill="rgb(var(--c-acentoSuave))"/><circle cx="60" cy="60" r="50" fill="none" stroke="rgb(var(--c-texto))" stroke-width="1" stroke-dasharray="3 3"/>' + '<text font-family="Figtree, sans-serif" font-size="11" font-weight="800" fill="rgb(var(--c-texto))"><textPath href="#circ" textLength="270" lengthAdjust="spacing">' + e(String(txt).toUpperCase()) + " · " + e(String(txt).toUpperCase()) + " ·</textPath></text>" + '<g transform="translate(36 44) scale(.2)"><path d="' + FORMAS.botin.cuerpo + '" fill="rgb(var(--c-texto))"/><path d="' + FORMAS.botin.suela + '" fill="rgb(var(--c-texto))"/></g>' + "</svg>";
  R.hero = s => {
    const st = estadoAbierto();
    const destacado = Object.values(MODELOS).find(m => m.ilustracion === "botin") || Object.values(MODELOS)[0];
    const dato = (icono, txt) => '<li class="flex items-center gap-2"><i data-lucide="' + icono + '" class="w-[18px] h-[18px] text-acento"></i>' + txt + "</li>";
    return '<section id="inicio" class="px-5 pt-8 pb-14 sm:pt-16 sm:pb-24 overflow-hidden">' + '<div class="mx-auto max-w-6xl grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center">' + "<div>" + '<p class="inline-flex md:hidden items-center gap-2 text-sm font-semibold text-textoSuave">' + punto(st) + "<span data-estado-texto>" + e(st.texto) + "</span></p>" + '<p class="hidden md:block text-sm font-bold uppercase tracking-[0.14em] text-acento">' + e(N.tipo) + " · " + e(N.direccion) + "</p>" + '<h1 class="mt-4 font-display font-semibold text-[2.9rem] leading-[.98] sm:text-[5.2rem] tracking-[-0.035em] text-balance">' + e(s.titulo) + "</h1>" + '<p class="mt-6 text-lg sm:text-xl text-textoSuave max-w-xl leading-relaxed">' + e(s.subtitulo) + "</p>" + '<div class="mt-8 flex flex-col sm:flex-row gap-3">' + (activo("catalogo") ? '<a href="#catalogo" class="' + BTN.primario + '"><i data-lucide="footprints" class="w-5 h-5"></i>' + e(s.botonCatalogo || "Ver catálogo") + "</a>" : "") + (activo("mayoreo") ? '<a href="#mayoreo" class="' + BTN.linea + '"><i data-lucide="package" class="w-5 h-5"></i>' + e(s.botonMayoreo || "Precios de mayoreo") + "</a>" : "") + "</div>" + '<ul class="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold">' + dato("shopping-bag", "Menudeo desde 1 par") + (MAY.activo ? dato("package", "Mayoreo desde " + MIN + " pares") : "") + (activo("envios") ? dato("truck", "Envíos a todo México") : "") + "</ul>" + "</div>" + (destacado ? '<div class="relative mr-3 sm:mr-0" aria-hidden="true">' + '<div class="aspect-[16/11] sm:aspect-[5/4] rounded-[2rem] sm:rounded-[2.5rem] bg-superficie border border-linea relative overflow-hidden">' + costura("absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)]", "rgb(var(--c-linea))", 30, "c-hero") + '<div class="absolute inset-0 grid place-items-center p-8 sm:p-10">' + ilustracion(destacado, destacado._colores[destacado._colores.length - 1], "w-full h-auto drop-shadow-sm") + "</div>" + '<p class="absolute left-6 bottom-5 sm:left-8 sm:bottom-7 font-display text-lg"><span class="text-textoSuave text-sm font-sans font-semibold">' + e(destacado.clave || "") + "</span><br>" + e(destacado.nombre) + "</p>" + "</div>" + (s.sello ? '<div class="absolute -top-8 -right-3 sm:-top-6 sm:-right-2 rotate-12 scale-[.8] sm:scale-100 origin-top-right">' + sello(s.sello) + "</div>" : "") + "</div>" : "") + "</div>" + "</section>";
  };
  R.categorias = s => '<section id="categorias" class="px-5 pb-6"><div class="mx-auto max-w-6xl">' + '<h2 class="sr-only">' + e(s.titulo || "Categorías") + "</h2>" + '<ul class="grid grid-cols-2 lg:grid-cols-4 gap-3" data-mv-hijos="subir" data-mv-paso="80">' + CATS.map(cat => {
    const n = (cat.modelos || []).length;
    return '<li><a href="#cat-' + slug(cat.nombre) + '" class="group flex flex-col h-full rounded-2xl border border-linea bg-superficie p-4 sm:p-5 hover:border-acento transition">' + '<span class="w-10 h-10 rounded-full bg-fondo text-acento grid place-items-center"><i data-lucide="' + e(cat.icono || "footprints") + '" class="w-5 h-5"></i></span>' + '<span class="mt-3 font-display font-semibold text-xl leading-tight">' + e(cat.nombre) + "</span>" + '<span class="mt-1 text-sm text-textoSuave">' + n + " " + e(T.modelos) + (cat.tallas && cat.tallas.length ? " · " + e(rangoTallas(cat.tallas)) : "") + "</span>" + "</a></li>";
  }).join("") + "</ul>" + "</div></section>";
  const TODAS_TALLAS = [ ...new Set(Object.values(MODELOS).flatMap(m => m._tallas.map(Number))) ].filter(x => !isNaN(x)).sort((a, b) => a - b);
  const chipTalla = "shrink-0 min-w-11 h-11 px-3 rounded-xl border border-linea bg-white/60 font-bold text-[15px] aria-pressed:bg-texto aria-pressed:text-fondo aria-pressed:border-texto transition";
  const etiquetasDe = m => [].concat(m.etiquetas || [], m.etiqueta ? [ m.etiqueta ] : []);
  const tarjeta = m => {
    const may = conMayoreo(m);
    return '<li class="flex" data-buscar="' + e(sinAcentos([ m.nombre, m.descripcion, m.clave, m._cat ].concat(m._colores).join(" "))) + '" data-etiquetas="' + e(etiquetasDe(m).join(",")) + '" data-tallas="' + e(m._tallas.join(",")) + '">' + '<article class="flex flex-col w-full rounded-2xl bg-white/60 border border-linea overflow-hidden">' + '<div class="relative bg-superficie">' + '<div class="flex items-center justify-between gap-2 px-3 pt-2.5 text-[11px] font-bold tracking-[0.08em] text-textoSuave"><span>' + e(m.clave || "") + "</span>" + (etiquetasDe(m).includes("Nuevo") ? insignia("Nuevo", "bg-acento text-white") : "") + "</div>" + '<div class="px-3 pb-2">' + vista(m, m._colores[0], "w-full h-auto aspect-[5/3]") + "</div>" + "</div>" + '<div class="flex-1 flex flex-col p-3 sm:p-4">' + '<p class="flex items-center gap-1 mb-1.5" aria-label="Colores: ' + e(m._colores.join(", ")) + '">' + m._colores.map(c => '<span class="w-3.5 h-3.5 rounded-full border border-texto/25" style="background:' + hexDe(c) + '"></span>').join("") + '<span class="ml-1 text-xs text-textoSuave">' + m._colores.length + (m._colores.length === 1 ? " color" : " colores") + "</span></p>" + '<h4 class="font-display font-semibold text-[17px] sm:text-xl leading-tight">' + e(m.nombre) + "</h4>" + '<p class="mt-1 text-sm text-textoSuave leading-snug line-clamp-2 sm:line-clamp-none">' + e(m.descripcion || "") + "</p>" + '<div class="mt-auto pt-3">' + (cotizar(m.precio) ? '<p class="text-base font-bold leading-none">' + e(T.aCotizar) + "</p>" : '<p class="text-xl font-extrabold leading-none">' + mxn(m.precio) + ' <span class="text-xs font-semibold text-textoSuave">' + e(T.menudeo.toLowerCase()) + "</span></p>") + (may ? '<p class="mt-1.5 text-sm font-bold text-mayoreo leading-tight">' + mxn(m.precioMayoreo) + ' <span class="font-semibold">' + e(T.mayoreo.toLowerCase()) + " " + e(VB.fill(T.mayoreoDesde, {
      n: MIN
    })) + "</span></p>" : "") + '<button type="button" data-elegir="' + m._id + '" class="mt-3 w-full inline-flex items-center justify-center gap-1.5 h-11 rounded-xl bg-texto text-fondo font-bold text-[15px] hover:brightness-125 active:scale-[.98] transition" aria-label="' + e(T.elegir + ": " + m.nombre) + '"><i data-lucide="ruler" class="w-4 h-4"></i>' + e(T.elegir) + "</button>" + '<p data-en-bolsa="' + m._id + '" class="hidden mt-1.5 text-center text-xs font-bold text-acento"></p>' + "</div>" + "</div>" + "</article>" + "</li>";
  };
  R.catalogo = s => '<section id="catalogo" class="pb-16 sm:pb-24">' + '<nav class="sticky top-16 z-40 bg-fondo/95 backdrop-blur border-b border-linea" aria-label="Categorías del catálogo">' + '<div class="mx-auto max-w-6xl px-5 py-2 flex items-center gap-2 overflow-x-auto sin-barra">' + CATS.map((cat, i) => '<a href="#cat-' + slug(cat.nombre) + '" data-tab="cat-' + slug(cat.nombre) + '"' + (i === 0 ? ' aria-current="true"' : "") + ' class="shrink-0 rounded-xl px-4 h-11 inline-flex items-center text-[15px] font-semibold border transition ' + (i === 0 ? "bg-texto text-fondo border-texto" : "border-linea text-textoSuave hover:text-texto") + '">' + e(cat.nombre) + "</a>").join("") + "</div>" + "</nav>" + '<div class="mx-auto max-w-6xl px-5 lg:grid lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-10">' + "<div>" + '<div class="pt-10 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">' + titulo(s.titulo || "Catálogo") + '<p class="text-sm text-textoSuave">' + (C.modoDemo ? insignia(T.ejemplo, "bg-acentoSuave text-texto mr-1.5") + e(T.preciosEjemplo) + ". " : "") + e(s.nota || "") + "</p></div>" + (s.buscador !== false || (s.filtros || []).length ? '<div class="mt-6 flex flex-col sm:flex-row gap-3">' + (s.buscador !== false ? '<label class="relative flex-1"><span class="sr-only">Buscar en el catálogo</span><i data-lucide="search" class="w-5 h-5 absolute left-3.5 top-3.5 text-textoSuave pointer-events-none"></i><input id="buscar-catalogo" type="search" autocomplete="off" placeholder="' + e(T.buscar) + '" class="' + campo + ' pl-11"></label>' : "") + ((s.filtros || []).length ? '<div class="flex gap-2" role="group" aria-label="Filtrar">' + s.filtros.map(f => '<button type="button" data-filtro="' + e(f) + '" aria-pressed="false" class="inline-flex items-center h-12 px-4 rounded-xl border border-textoSuave/50 font-semibold aria-pressed:bg-texto aria-pressed:text-fondo aria-pressed:border-texto">' + e(f) + "</button>").join("") + "</div>" : "") + "</div>" + (s.filtroTallas !== false && TODAS_TALLAS.length ? '<div class="mt-3 flex items-center gap-3"><p id="etq-talla" class="shrink-0 text-sm font-semibold text-textoSuave">' + e(T.tuTalla) + '</p><div class="min-w-0 -mr-5 pr-5 lg:mr-0 lg:pr-0 flex gap-1.5 overflow-x-auto sin-barra py-1" role="group" aria-labelledby="etq-talla">' + [ '<button type="button" data-talla-filtro="" aria-pressed="true" class="' + chipTalla + '">' + e(T.todasTallas) + "</button>" ].concat(TODAS_TALLAS.map(t => '<button type="button" data-talla-filtro="' + e(t) + '" aria-pressed="false" class="' + chipTalla + '">' + e(talla(t)) + "</button>")).join("") + "</div></div>" : "") + '<div id="catalogo-vacio" class="hidden mt-8 rounded-2xl bg-superficie p-6 text-center" role="status"><p class="font-semibold">' + e(T.sinResultados) + '</p><button type="button" data-limpiar-filtros class="mt-3 inline-flex items-center min-h-11 px-5 rounded-xl bg-texto text-fondo font-bold">' + e(T.quitarFiltros) + "</button></div>" : "") + CATS.map(cat => '<div id="cat-' + slug(cat.nombre) + '" data-cat class="pt-10">' + '<div class="flex items-baseline justify-between gap-3 pb-3 mb-4 border-b-2 border-texto"><h3 class="font-display font-semibold text-2xl">' + e(cat.nombre) + "</h3>" + (cat.tallas && cat.tallas.length ? '<p class="text-sm text-textoSuave">' + e(T.tallas) + " " + e(rangoTallas(cat.tallas)) + "</p>" : "") + "</div>" + '<ul class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4" data-mv-hijos="escala" data-mv-paso="70">' + (cat.modelos || []).filter(m => m && m._id).map(tarjeta).join("") + "</ul>" + "</div>").join("") + "</div>" + '<aside class="hidden lg:block pt-10" aria-label="' + e(T.tuPedido) + '"><div class="sticky top-36 rounded-3xl border-2 border-texto bg-white/50 p-6">' + '<h2 class="font-display font-semibold text-2xl">' + e(T.tuPedido) + "</h2>" + '<ul data-lista-lateral class="mt-3 divide-y divide-linea max-h-[40vh] overflow-y-auto"></ul>' + '<p data-vacio-lateral class="py-6 text-textoSuave">' + e(T.bolsaVacia) + "</p>" + '<div data-progreso class="mt-3"></div>' + '<div class="mt-3 pt-3 border-t border-linea flex items-center justify-between"><span class="text-textoSuave">' + e(T.subtotal) + '</span><span class="text-2xl font-extrabold" data-total>$0</span></div>' + '<button type="button" data-abrir-bolsa class="' + BTN.primario + ' w-full mt-4"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(T.continuarPedido) + "</button>" + "</div></aside>" + "</div>" + "</section>";
  R.mayoreo = s => '<section id="mayoreo" class="px-5 py-16 sm:py-24 bg-mayoreo text-white"><div class="mx-auto max-w-6xl">' + '<div class="grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-16">' + "<div>" + '<p class="font-display font-semibold text-[5rem] sm:text-[7rem] leading-none tracking-[-0.04em]">' + MIN + '<span class="text-2xl sm:text-3xl font-sans font-bold tracking-normal"> pares</span></p>' + '<p class="mt-2 text-white/85 font-semibold">' + e("mínimo para precio de mayoreo, surtidos") + "</p>" + titulo(s.titulo || "Cómo comprar por mayoreo", "mt-8 text-white") + '<p class="mt-4 text-lg text-white/85 max-w-md">' + e(s.subtitulo || "") + "</p>" + "</div>" + "<div>" + '<ol class="grid sm:grid-cols-2 gap-4" data-mv-hijos="subir" data-mv-paso="110">' + (s.pasos || []).map((p, i) => '<li class="rounded-2xl border border-white/25 p-5 sm:p-6">' + '<p class="font-display text-4xl text-acentoSuave leading-none">' + (i + 1) + "</p>" + '<h3 class="mt-3 text-lg font-bold">' + e(p.titulo) + "</h3>" + '<p class="mt-1.5 text-white/85 leading-relaxed">' + e(p.texto) + "</p>" + "</li>").join("") + "</ol>" + (s.nota ? '<p class="mt-6 text-white/90 font-semibold">' + e(s.nota) + "</p>" : "") + '<div class="mt-6 flex flex-col sm:flex-row gap-3">' + '<a href="' + e(VB.waUrl(NUM, VB.fill(M.mayoreo, {
    negocio: N.nombre
  }))) + '" target="_blank" rel="noopener" data-origen="mayoreo" class="' + BTN.claro + '"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(s.boton || "Cotizar mayoreo") + "</a>" + (activo("catalogo") ? '<a href="#catalogo" class="inline-flex items-center justify-center gap-2 h-14 px-7 rounded-xl border-2 border-white/70 text-white font-bold text-[17px] hover:bg-white/10 transition"><i data-lucide="footprints" class="w-5 h-5"></i>Armar mi pedido</a>' : "") + "</div>" + "</div>" + "</div>" + "</div></section>";
  R.envios = s => '<section id="envios" class="px-5 py-16 sm:py-24"><div class="mx-auto max-w-6xl grid md:grid-cols-[1fr_1fr] gap-10 items-center">' + "<div>" + titulo(s.titulo || "Envíos") + '<p class="mt-4 text-lg text-textoSuave max-w-lg leading-relaxed">' + e(s.texto || "") + "</p>" + '<ul class="mt-6 space-y-3">' + (s.puntos || []).map(p => '<li class="flex gap-3"><i data-lucide="check" class="w-5 h-5 mt-0.5 text-acento shrink-0"></i><span>' + e(p) + "</span></li>").join("") + "</ul>" + "</div>" + '<div class="rounded-3xl bg-superficie border border-linea p-6 sm:p-8">' + '<svg viewBox="0 0 300 120" class="w-full h-auto" aria-hidden="true"><path d="M30 40h240v70H30z" fill="rgb(var(--c-acentoSuave))"/><path d="M20 26h260v18H20z" fill="rgb(var(--c-acento))"/><rect x="170" y="58" width="80" height="38" rx="3" fill="rgb(var(--c-fondo))"/><path d="M180 70h46M180 80h60M180 88h32" stroke="rgb(var(--c-texto))" stroke-width="3" stroke-linecap="round"/><path d="M50 60h90M50 72h70" stroke="rgb(var(--c-texto) / .35)" stroke-width="3" stroke-dasharray="6 5"/></svg>' + ((s.ciudades || []).length ? '<p class="mt-6 text-sm font-bold uppercase tracking-[0.1em] text-textoSuave">' + e(s.ciudadesTitulo || "Enviamos a") + "</p>" + '<ul class="mt-3 flex flex-wrap gap-2">' + s.ciudades.map(c => '<li class="rounded-lg bg-fondo border border-linea px-3 py-1.5 text-sm font-semibold"><i data-lucide="map-pin" class="inline w-3.5 h-3.5 mr-1 text-acento"></i>' + e(c) + "</li>").join("") + "</ul>" : "") + "</div>" + "</div></section>";
  R.ubicacion = s => {
    const orden = [ 1, 2, 3, 4, 5, 6, 0 ];
    return '<section id="ubicacion" class="px-5 py-16 sm:py-24 bg-superficie"><div class="mx-auto max-w-6xl grid md:grid-cols-2 gap-10">' + "<div>" + titulo(s.titulo || "Dónde estamos") + '<p class="mt-4 text-lg flex gap-2.5"><i data-lucide="map-pin" class="w-5 h-5 mt-1 text-acento"></i>' + e(N.direccion) + "</p>" + '<div class="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">' + '<a href="' + e(N.mapsUrl) + '" target="_blank" rel="noopener" class="' + BTN.oscuro + '"><i data-lucide="navigation" class="w-5 h-5"></i>' + e(s.botonMaps || "Cómo llegar") + "</a>" + '<a href="' + e(VB.waUrl(NUM, VB.fill(M.general, {
      negocio: N.nombre
    }))) + '" target="_blank" rel="noopener" data-origen="ubicacion" class="' + BTN.linea + '"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(T.escribir) + "</a>" + (N.telefono ? '<a href="tel:' + e(N.telefono) + '" class="' + BTN.primario + '"><i data-lucide="phone" class="w-5 h-5"></i>' + e(T.llamar) + "</a>" : "") + "</div>" + "</div>" + '<dl class="divide-y divide-linea border-y border-linea">' + orden.map(d => {
      const r = rangoDia(d);
      return '<div class="flex justify-between py-3 ' + (d === diaHoy ? "font-bold" : "") + '"><dt><span class="capitalize">' + VB.DIAS[d] + "</span>" + (d === diaHoy ? " (hoy)" : "") + '</dt><dd class="' + (d === diaHoy ? "" : "text-textoSuave") + '">' + (r || "Cerrado") + "</dd></div>";
    }).join("") + "</dl>" + "</div></section>";
  };
  R.ctaFinal = s => '<section class="px-5 py-16"><div class="mx-auto max-w-6xl rounded-[2rem] bg-acento text-white px-6 py-12 sm:p-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative overflow-hidden">' + costura("absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] pointer-events-none", "rgb(255 255 255 / .3)", 24, "c-cta") + '<h2 class="relative font-display font-semibold text-[2.3rem] sm:text-6xl tracking-[-0.03em] leading-none">' + e(s.titulo) + "</h2>" + '<a href="#catalogo" class="relative ' + BTN.claro + '"><i data-lucide="shopping-bag" class="w-5 h-5"></i>' + e(s.boton) + "</a>" + "</div></section>";
  R.footer = () => '<footer class="px-5 pt-4 pb-32"><div class="mx-auto max-w-6xl border-t border-linea pt-8 flex flex-col sm:flex-row gap-3 justify-between text-sm text-textoSuave">' + '<p><span class="font-display font-semibold text-texto text-base">' + e(N.nombre) + "</span>, " + e(N.direccion) + "</p>" + '<p>Sitio por <a href="' + e(C.creditoUrl || "../../") + '" class="font-semibold text-texto hover:text-acento">VoltBeam</a>' + VB.enlacePrivacidad(C.avisoPrivacidad, "../../privacidad.html") + "</p>" + "</div></footer>";
  const P = Object.assign({
    tiposEntrega: [ "Recoger en tienda", "Envío por paquetería" ],
    pedirFactura: true,
    boton: "Enviar pedido por WhatsApp"
  }, S.pedido || {});
  const bolsaHTML = () => '<button type="button" id="barra-bolsa" data-abrir-bolsa class="hidden lg:!hidden fixed z-[55] left-3 right-3 bottom-3 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[380px] min-h-16 rounded-2xl bg-texto text-fondo px-5 py-2.5 items-center justify-between gap-3 shadow-2xl text-left">' + '<span class="min-w-0"><span class="flex items-center gap-2.5 font-bold"><i data-lucide="shopping-bag" class="w-5 h-5"></i><span data-cuenta-texto></span></span><span data-progreso-corto class="block text-xs font-semibold text-acentoSuave truncate"></span></span><span class="font-extrabold text-lg shrink-0" data-total></span>' + "</button>" + '<div id="velo" class="velo fixed inset-0 z-[80] bg-black/40" data-open="false"></div>' + '<section id="hoja" class="hoja fixed z-[90] inset-x-0 bottom-0 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[440px] max-h-[92dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-fondo shadow-2xl" role="dialog" aria-labelledby="titulo-hoja" data-open="false">' + '<header class="flex items-center justify-between px-5 pt-4 pb-2"><h2 id="titulo-hoja" class="font-display font-semibold text-2xl">' + e(T.tuPedido) + '</h2><button type="button" data-cerrar-bolsa class="w-11 h-11 rounded-full bg-superficie grid place-items-center" aria-label="Cerrar"><i data-lucide="x" class="w-5 h-5"></i></button></header>' + '<form id="form-pedido" class="flex-1 overflow-y-auto px-5 pb-5" novalidate>' + '<p id="aviso-cerrado" class="hidden mt-1 mb-2 rounded-2xl bg-superficie p-3.5 text-[15px] font-semibold leading-snug"></p>' + '<ul id="lista-bolsa" class="divide-y divide-linea"></ul>' + '<p id="bolsa-vacia" class="py-10 text-center text-textoSuave">' + e(T.bolsaVacia) + "</p>" + '<div data-progreso class="mt-2"></div>' + '<div id="datos-pedido" class="space-y-5 pt-4">' + '<fieldset><legend class="text-sm font-semibold text-textoSuave">' + e(T.entrega) + '</legend><div class="mt-2 grid grid-cols-2 gap-2">' + P.tiposEntrega.map((t, i) => '<label class="cursor-pointer"><input type="radio" name="entrega" value="' + e(t) + '" class="peer sr-only"' + (i === 0 ? " checked" : "") + '><span class="flex items-center justify-center text-center min-h-12 px-2 rounded-xl border border-textoSuave/50 font-semibold leading-tight peer-checked:bg-texto peer-checked:text-fondo peer-checked:border-texto peer-focus-visible:ring-2 peer-focus-visible:ring-acento">' + e(t) + "</span></label>").join("") + "</div></fieldset>" + '<div id="bloque-envio" class="hidden space-y-3">' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.ciudad) + '</span><input name="ciudad" autocomplete="address-level2" placeholder="Querétaro, Qro." class="mt-2 ' + campo + '"></label>' + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.direccionEnvio) + '</span><input name="direccion" autocomplete="street-address" placeholder="Calle, número, colonia o C.P." class="mt-2 ' + campo + '"></label>' + '<p class="text-sm text-textoSuave">' + e(P.notaEnvio || "") + "</p>" + "</div>" + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.tuNombre) + '</span><input name="nombre" autocomplete="name" placeholder="Para saber de quién es" class="mt-2 ' + campo + '"></label>' + (P.pedirFactura ? '<label class="flex items-center gap-3 min-h-11 cursor-pointer"><input type="checkbox" name="factura" class="w-5 h-5 accent-[rgb(var(--c-acento))]"><span class="font-semibold">' + e(T.factura) + "</span></label>" : "") + '<label class="block"><span class="text-sm font-semibold text-textoSuave">' + e(T.notas) + '</span><input name="notas" maxlength="140" placeholder="Horma ancha, es para regalo…" class="mt-2 ' + campo + '"></label>' + "</div>" + "</form>" + '<footer class="border-t border-linea px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">' + '<p id="error-pedido" class="hidden mb-3 text-sm font-semibold text-[#B42318]" role="alert"></p>' + '<div class="flex items-center justify-between mb-3"><span class="text-textoSuave">' + e(T.subtotal) + '</span><span class="text-2xl font-extrabold" data-total>$0</span></div>' + '<button type="submit" form="form-pedido" class="' + BTN.primario + ' w-full"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(P.boton) + "</button>" + "</footer>" + "</section>" + '<section id="hoja-modelo" class="hoja fixed z-[92] inset-x-0 bottom-0 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[460px] max-h-[92dvh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-fondo shadow-2xl" role="dialog" aria-labelledby="titulo-modelo" data-open="false">' + '<header class="flex items-start justify-between gap-3 px-5 pt-4 pb-1"><div><p id="clave-modelo" class="text-xs font-bold tracking-[0.1em] text-textoSuave"></p><h2 id="titulo-modelo" class="font-display font-semibold text-2xl leading-tight"></h2></div><button type="button" data-cerrar-modelo class="w-11 h-11 rounded-full bg-superficie grid place-items-center shrink-0" aria-label="Cerrar"><i data-lucide="x" class="w-5 h-5"></i></button></header>' + '<form id="form-modelo" class="flex-1 overflow-y-auto px-5 pb-4" novalidate>' + '<div id="vista-modelo" class="relative rounded-2xl bg-superficie px-6 py-2"></div>' + '<div id="precios-modelo" class="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1"></div>' + '<fieldset class="mt-5" id="grupo-color"><legend class="text-sm font-semibold text-textoSuave">' + e(T.color) + ' <span id="color-elegido" class="text-texto"></span></legend><div id="op-colores" class="mt-2 flex flex-wrap gap-2"></div></fieldset>' + '<fieldset class="mt-5" id="grupo-talla"><legend class="text-sm font-semibold text-textoSuave">' + e(T.talla) + ' <span class="font-normal">(mexicana)</span></legend><div id="op-tallas" class="mt-2 grid grid-cols-5 gap-2"></div>' + (CAT.guiaTallas ? '<p class="mt-2 text-sm text-textoSuave flex gap-1.5"><i data-lucide="ruler" class="w-4 h-4 mt-0.5 shrink-0"></i>' + e(CAT.guiaTallas) + "</p>" : "") + "</fieldset>" + '<p id="error-modelo" class="hidden mt-4 text-sm font-semibold text-[#B42318]" role="alert"></p>' + "</form>" + '<footer class="border-t border-linea px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]"><div class="flex items-center gap-3">' + '<div class="flex items-center gap-1 rounded-xl bg-superficie p-0.5" role="group" aria-label="' + e(T.pares) + '"><button type="button" id="m-menos" class="w-11 h-11 rounded-lg bg-fondo grid place-items-center" aria-label="Un par menos"><i data-lucide="minus" class="w-4 h-4"></i></button><output id="m-q" class="w-7 text-center font-extrabold tabular-nums" aria-live="polite">1</output><button type="button" id="m-mas" class="w-11 h-11 rounded-lg bg-fondo grid place-items-center" aria-label="Un par más"><i data-lucide="plus" class="w-4 h-4"></i></button></div>' + '<button type="submit" form="form-modelo" id="m-agregar" class="' + BTN.primario + ' flex-1 px-4">' + e(T.agregar) + "</button>" + "</div>" + (CAT.apartar !== false ? '<button type="button" id="m-apartar" class="mt-2 w-full inline-flex items-center justify-center gap-2 min-h-11 rounded-xl font-bold underline-offset-4 hover:underline"><i data-lucide="message-circle" class="w-[18px] h-[18px] text-acento"></i>' + e(T.apartarWA) + '<span class="font-normal text-textoSuave">· ' + e(T.apartarNota) + "</span></button>" : "") + "</footer>" + "</section>";
  let html = C.modoDemo && S.avisoDemo ? VB.seguro(() => R.avisoDemo(S.avisoDemo), "la barra de demo") : "";
  html += VB.seguro(R.menuSuperior, "el encabezado");
  html += "<main>" + VB.secciones(C.orden, R, S) + "</main>";
  html += VB.seguro(R.footer, "el pie de página");
  if (activo("catalogo")) html += VB.seguro(bolsaHTML, "la bolsa");
  document.getElementById("app").innerHTML = html;
  const bolsa = {};
  const $ = s => document.querySelector(s);
  const CLAVE_LS = "vb-bolsa:" + location.pathname;
  const pares = () => Object.values(bolsa).reduce((a, it) => a + it.q, 0);
  const paresDe = id => Object.values(bolsa).filter(it => it.id === id).reduce((a, it) => a + it.q, 0);
  const aplicaMayoreo = it => conMayoreo(MODELOS[it.id]) && (MAY.contar === "modelo" ? paresDe(it.id) : pares()) >= MIN;
  const precioDe = it => aplicaMayoreo(it) ? MODELOS[it.id].precioMayoreo : MODELOS[it.id].precio;
  const total = () => Object.values(bolsa).reduce((t, it) => t + precioDe(it) * it.q, 0);
  const hayCotizar = () => Object.values(bolsa).some(it => cotizar(MODELOS[it.id].precio));
  const totalMenudeo = () => Object.values(bolsa).reduce((t, it) => t + MODELOS[it.id].precio * it.q, 0);
  const ahorroPosible = () => Object.values(bolsa).reduce((t, it) => t + (conMayoreo(MODELOS[it.id]) ? (MODELOS[it.id].precio - MODELOS[it.id].precioMayoreo) * it.q : 0), 0);
  const hayMayoreo = () => Object.values(bolsa).some(aplicaMayoreo);
  const guardar = () => {
    if (P.recordarCarrito === false) return;
    try {
      localStorage.setItem(CLAVE_LS, JSON.stringify({
        t: Date.now(),
        items: bolsa
      }));
    } catch (er) {}
  };
  const cargar = () => {
    if (P.recordarCarrito === false) return;
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE_LS) || "null");
      if (!g || Date.now() - g.t > 12 * 36e5) return;
      Object.entries(g.items || {}).forEach(([k, it]) => {
        const m = it && MODELOS[it.id];
        if (m && it.q > 0 && m._tallas.map(String).includes(String(it.talla)) && m._colores.includes(it.color)) bolsa[k] = {
          id: it.id,
          talla: it.talla,
          color: it.color,
          q: Math.min(999, it.q | 0)
        };
      });
    } catch (er) {}
  };
  const agregar = (id, t, color, q) => {
    const k = id + "|" + t + "|" + color;
    if (!bolsa[k]) bolsa[k] = {
      id: id,
      talla: t,
      color: color,
      q: 0
    };
    if (!paresDe(id)) VB.track("agregar_modelo", {
      modelo: MODELOS[id].nombre
    });
    bolsa[k].q = Math.min(999, bolsa[k].q + (q || 1));
  };
  const quitar = k => {
    if (!bolsa[k]) return;
    bolsa[k].q -= 1;
    if (bolsa[k].q <= 0) delete bolsa[k];
  };
  const stepper = (k, q, nombre) => '<div class="flex items-center gap-1 rounded-xl bg-superficie p-0.5">' + '<button type="button" data-menos="' + e(k) + '" class="w-11 h-11 rounded-lg bg-fondo grid place-items-center" aria-label="Quitar un par de ' + e(nombre) + '"><i data-lucide="minus" class="w-4 h-4"></i></button>' + '<span class="w-7 text-center font-extrabold tabular-nums">' + q + "</span>" + '<button type="button" data-mas="' + e(k) + '" class="w-11 h-11 rounded-lg bg-acento text-white grid place-items-center" aria-label="Agregar otro par de ' + e(nombre) + '"><i data-lucide="plus" class="w-5 h-5"></i></button>' + "</div>";
  const filaBolsa = (k, it) => {
    const m = MODELOS[it.id], may = aplicaMayoreo(it);
    return '<li class="py-3 flex items-center gap-3">' + '<span class="w-14 shrink-0 rounded-lg bg-superficie px-1">' + vista(m, it.color, "w-full h-auto") + "</span>" + '<div class="flex-1 min-w-0"><p class="font-bold truncate">' + e(m.nombre) + "</p>" + '<p class="text-sm text-textoSuave truncate">' + e(T.talla) + " " + e(talla(it.talla)) + " · " + e(it.color) + "</p>" + '<p class="text-sm"><span class="font-semibold">' + (cotizar(precioDe(it)) ? e(T.aCotizar.toLowerCase()) : mxn(precioDe(it) * it.q)) + "</span>" + (may ? ' <span class="text-mayoreo font-bold">· ' + e(T.mayoreo.toLowerCase()) + "</span>" : "") + "</p></div>" + stepper(k, it.q, m.nombre) + "</li>";
  };
  const progresoHTML = () => {
    if (!MAY.activo || !pares() || !Object.values(bolsa).some(it => conMayoreo(MODELOS[it.id]))) return "";
    if (MAY.contar !== "modelo") {
      const n = pares(), falta = MIN - n;
      const pct = Math.min(100, Math.round(n / MIN * 100));
      setTimeout(() => {
        pctAntes = pct;
      });
      const txt = falta > 0 ? falta === 1 ? T.faltanUno : VB.fill(T.faltan, {
        n: falta + " pares"
      }) : T.aplicado;
      const ahorro = falta > 0 ? ahorroPosible() : totalMenudeo() - total();
      return '<div class="rounded-2xl ' + (falta > 0 ? "bg-superficie" : "bg-mayoreo text-white") + ' p-3.5">' + '<p class="flex items-center gap-2 text-[15px] font-bold"><i data-lucide="' + (falta > 0 ? "package" : "badge-check") + '" class="w-[18px] h-[18px]"></i>' + e(txt) + "</p>" + (ahorro > 0 ? '<p class="mt-0.5 text-sm ' + (falta > 0 ? "text-textoSuave" : "text-white/90") + '">' + e(falta > 0 ? "Con mayoreo " + VB.fill(T.ahorras, {
        monto: mxn(ahorro)
      }) : VB.fill(T.ahorras, {
        monto: mxn(ahorro)
      }).replace(/^./, c => c.toUpperCase())) + "</p>" : "") + (falta > 0 ? '<div class="mt-2.5 h-2 rounded-full bg-linea overflow-hidden" role="progressbar" aria-label="Pares para mayoreo" aria-valuemin="0" aria-valuemax="' + MIN + '" aria-valuenow="' + n + '"><div class="h-full bg-mayoreo rounded-full origin-left transition-transform duration-500 ease-[cubic-bezier(.3,.7,.2,1)]" data-barra-may="' + pct / 100 + '" style="transform:scaleX(' + (MV.activo ? pctAntes : pct) / 100 + ')"></div></div>' : "") + "</div>";
    }
    const ya = hayMayoreo();
    return '<p class="rounded-2xl bg-superficie p-3.5 text-sm font-semibold">' + e(ya ? T.aplicado + " en algunos modelos." : "Mayoreo desde " + MIN + " pares del mismo modelo.") + "</p>";
  };
  const progresoCorto = () => {
    if (!MAY.activo || MAY.contar === "modelo" || !pares()) return "";
    const falta = MIN - pares();
    return falta > 0 ? falta === 1 ? T.faltanUno : VB.fill(T.faltan, {
      n: falta + " pares"
    }) : T.aplicado;
  };
  let hayMayoreoAntes = null, pctAntes = 0;
  const celebrar = caja => {
    if (!caja || !MV.activo || !caja.animate || !caja.getClientRects().length) return;
    caja.animate([ {
      transform: "scale(.94)"
    }, {
      transform: "scale(1.03)",
      offset: .6
    }, {
      transform: "none"
    } ], {
      duration: 520,
      easing: "cubic-bezier(.3,.7,.2,1)"
    });
    if (getComputedStyle(caja).position === "static") caja.style.position = "relative";
    for (let i = 0; i < 10; i++) {
      const p = document.createElement("span"), a = Math.PI * 2 * i / 10;
      p.setAttribute("aria-hidden", "true");
      p.style.cssText = "position:absolute;left:1.55rem;top:1.45rem;width:8px;height:3px;border-radius:2px;background:rgb(var(--c-acentoSuave));pointer-events:none;opacity:0";
      caja.appendChild(p);
      p.animate([ {
        opacity: 1,
        transform: "rotate(" + a + "rad) translateX(4px)"
      }, {
        opacity: 0,
        transform: "rotate(" + a + "rad) translateX(30px)"
      } ], {
        duration: 650,
        easing: "cubic-bezier(.2,.8,.2,1)"
      }).finished.then(() => p.remove()).catch(() => {});
    }
  };
  const pintar = () => {
    const a = document.activeElement;
    const attrs = [ "data-mas", "data-menos" ];
    const foco = a && attrs.map(n => [ n, a.getAttribute && a.getAttribute(n) ]).find(([, v]) => v != null);
    const enHoja = a && a.closest && !!a.closest("#hoja");
    const n = pares(), t = total();
    document.querySelectorAll("[data-en-bolsa]").forEach(el => {
      const q = paresDe(el.dataset.enBolsa);
      el.textContent = q ? q + (q === 1 ? " par " : " pares ") + T.enTuBolsa : "";
      el.classList.toggle("hidden", !q);
    });
    document.querySelectorAll("[data-total]").forEach(el => {
      el.textContent = mxn(t) + (hayCotizar() ? " + " + T.aCotizar.toLowerCase() : "");
    });
    document.querySelectorAll("[data-cuenta]").forEach(el => {
      el.textContent = n;
      el.classList.toggle("hidden", !n);
      el.classList.toggle("grid", !!n);
    });
    document.querySelectorAll("[data-cuenta-texto]").forEach(el => {
      el.textContent = T.verBolsa + " (" + n + (n === 1 ? " par)" : " pares)");
    });
    const yaEra = hayMayoreoAntes;
    hayMayoreoAntes = hayMayoreo();
    document.querySelectorAll("[data-progreso]").forEach(el => {
      el.innerHTML = progresoHTML();
      if (yaEra === false && hayMayoreoAntes) celebrar(el.firstElementChild);
    });
    requestAnimationFrame(() => document.querySelectorAll("[data-barra-may]").forEach(b => {
      b.style.transform = "scaleX(" + b.dataset.barraMay + ")";
    }));
    document.querySelectorAll("[data-progreso-corto]").forEach(el => {
      el.textContent = progresoCorto();
    });
    const barra = $("#barra-bolsa");
    if (barra) {
      barra.classList.toggle("hidden", !n);
      barra.classList.toggle("flex", !!n);
      if (yaEra === false && hayMayoreoAntes) celebrar(barra);
    }
    document.body.classList.toggle("vb-barra-activa", !!n && window.innerWidth < 1024);
    const filas = Object.entries(bolsa).map(([k, it]) => filaBolsa(k, it)).join("");
    const lista = $("#lista-bolsa");
    if (lista) {
      lista.innerHTML = filas;
      $("#bolsa-vacia").classList.toggle("hidden", !!n);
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
      if (!el) el = enHoja ? $("[data-cerrar-bolsa]") : document.querySelector('[data-elegir="' + cssv(String(foco[1]).split("|")[0]) + '"]');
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
  const hoja = $("#hoja"), velo = $("#velo"), hojaM = $("#hoja-modelo");
  const cerrarVelo = () => {
    velo.dataset.open = "false";
    document.documentElement.style.overflow = "";
  };
  const dlg = hoja ? VB.dialogo(hoja, {
    excluir: [ velo ],
    inertFondo: () => true,
    alCerrar: () => {
      hoja.dataset.open = "false";
      cerrarVelo();
    }
  }) : null;
  const dlgM = hojaM ? VB.dialogo(hojaM, {
    excluir: [ velo ],
    inertFondo: () => true,
    alCerrar: () => {
      hojaM.dataset.open = "false";
      cerrarVelo();
    }
  }) : null;
  const abrirBolsa = () => {
    if (!hoja) return;
    const st = estadoAbierto();
    const aviso = $("#aviso-cerrado");
    aviso.textContent = st.abierto ? "" : VB.fill(T.cerradoAviso, {
      cuando: cuandoAbre(ahora()) || "pronto"
    });
    aviso.classList.toggle("hidden", st.abierto);
    hoja.dataset.open = "true";
    velo.dataset.open = "true";
    document.documentElement.style.overflow = "hidden";
    VB.track("carrito_abierto", {
      pares: pares()
    });
    dlg.abrir(hoja.querySelector("[data-cerrar-bolsa]"));
  };
  let mId = null, mQ = 1, mOrigen = null, tallaSel = "";
  const formM = $("#form-modelo");
  const elegido = name => {
    const i = formM.querySelector('[name="' + name + '"]:checked');
    return i ? i.value : "";
  };
  const pintarModelo = () => {
    const m = MODELOS[mId];
    const color = elegido("color") || m._colores[0];
    const caja = $("#vista-modelo"), antes = caja.lastElementChild;
    if (antes && antes.dataset.color === color && antes.dataset.modelo === mId) {} else if (antes && antes.dataset.modelo === mId && MV.activo && antes.animate) {
      caja.querySelectorAll("[data-saliendo]").forEach(v => v.remove());
      antes.getAnimations().forEach(a => a.finish());
      antes.setAttribute("class", "w-full h-auto max-h-44");
      antes.setAttribute("data-saliendo", "");
      caja.insertAdjacentHTML("beforeend", vista(m, color, "absolute inset-x-6 top-2 w-[calc(100%-3rem)] h-auto max-h-44"));
      const nuevo = caja.lastElementChild;
      nuevo.dataset.color = color;
      nuevo.dataset.modelo = mId;
      nuevo.animate([ {
        opacity: 0,
        transform: "scale(.96) rotate(-1.5deg)"
      }, {
        opacity: 1,
        transform: "none"
      } ], {
        duration: 420,
        easing: "cubic-bezier(.3,.7,.2,1)"
      });
      antes.animate([ {
        opacity: 1
      }, {
        opacity: 0
      } ], {
        duration: 380,
        fill: "forwards"
      }).finished.then(() => {
        if (!antes.isConnected) return;
        antes.remove();
        nuevo.setAttribute("class", "w-full h-auto max-h-44");
      }).catch(() => {});
    } else {
      caja.innerHTML = vista(m, color, "w-full h-auto max-h-44");
      caja.firstElementChild.dataset.color = color;
      caja.firstElementChild.dataset.modelo = mId;
    }
    $("#color-elegido").textContent = elegido("color") ? "· " + elegido("color") : "";
    $("#m-q").textContent = mQ;
    const paresConEstos = (MAY.contar === "modelo" ? paresDe(mId) : pares()) + mQ;
    const may = conMayoreo(m) && paresConEstos >= MIN;
    $("#m-agregar").textContent = cotizar(m.precio) ? T.agregar : T.agregar + " · " + mxn((may ? m.precioMayoreo : m.precio) * mQ);
  };
  const abrirModelo = (id, boton) => {
    if (!hojaM || !MODELOS[id]) return;
    const m = MODELOS[id];
    mId = id;
    mQ = 1;
    mOrigen = boton || null;
    $("#clave-modelo").textContent = (m.clave ? m.clave + " · " : "") + m._cat;
    $("#titulo-modelo").textContent = m.nombre;
    $("#precios-modelo").innerHTML = (cotizar(m.precio) ? '<p class="text-xl font-bold">' + e(T.aCotizar) + "</p>" : '<p class="text-2xl font-extrabold">' + mxn(m.precio) + ' <span class="text-sm font-semibold text-textoSuave">' + e(T.menudeo.toLowerCase()) + "</span></p>") + (conMayoreo(m) ? '<p class="font-bold text-mayoreo">' + mxn(m.precioMayoreo) + " " + e(T.mayoreo.toLowerCase()) + " " + e(VB.fill(T.mayoreoDesde, {
      n: MIN
    })) + (MAY.contar === "modelo" ? " de este modelo" : " surtidos") + "</p>" : "");
    const unico = m._colores.length === 1;
    $("#op-colores").innerHTML = m._colores.map(c => '<label class="cursor-pointer"><input type="radio" name="color" value="' + e(c) + '" class="peer sr-only"' + (unico ? " checked" : "") + '><span class="inline-flex items-center gap-2 min-h-11 rounded-xl border border-textoSuave/50 pl-2 pr-3.5 font-semibold peer-checked:border-texto peer-checked:ring-2 peer-checked:ring-texto peer-focus-visible:ring-2 peer-focus-visible:ring-acento"><span class="w-6 h-6 rounded-full border border-texto/20" style="background:' + hexDe(c) + '"></span>' + e(c) + "</span></label>").join("");
    $("#op-tallas").innerHTML = m._tallas.map(t => '<label class="cursor-pointer"><input type="radio" name="talla" value="' + e(t) + '" class="peer sr-only"><span class="flex items-center justify-center h-12 rounded-xl border border-textoSuave/50 bg-white/60 shadow-[0_3px_0_rgb(var(--c-linea))] font-bold tabular-nums transition-[transform,box-shadow] duration-150 peer-checked:translate-y-[3px] peer-checked:shadow-[inset_0_2px_0_rgb(0_0_0/.25)] peer-checked:bg-texto peer-checked:text-fondo peer-checked:border-texto peer-focus-visible:ring-2 peer-focus-visible:ring-acento">' + e(talla(t)) + "</span></label>").join("");
    $("#error-modelo").classList.add("hidden");
    if (tallaSel) {
      const i = [ ...formM.querySelectorAll('[name="talla"]') ].find(x => Number(x.value) === Number(tallaSel));
      if (i) i.checked = true;
    }
    pintarModelo();
    hojaM.dataset.open = "true";
    velo.dataset.open = "true";
    document.documentElement.style.overflow = "hidden";
    VB.track("ver_modelo", {
      modelo: m.nombre
    });
    dlgM.abrir(formM.querySelector(unico ? '[name="talla"]' : '[name="color"]') || $("#m-agregar"));
  };
  if (formM) {
    formM.addEventListener("change", () => {
      $("#error-modelo").classList.add("hidden");
      pintarModelo();
    });
    $("#m-menos").addEventListener("click", () => {
      mQ = Math.max(1, mQ - 1);
      pintarModelo();
    });
    $("#m-mas").addEventListener("click", () => {
      mQ = Math.min(200, mQ + 1);
      pintarModelo();
    });
    formM.addEventListener("submit", ev => {
      ev.preventDefault();
      const err = $("#error-modelo");
      const color = elegido("color"), t = elegido("talla");
      const fallo = (txt, sel) => {
        err.textContent = txt;
        err.classList.remove("hidden");
        const i = formM.querySelector(sel);
        if (i) i.focus();
      };
      if (!color) return fallo(T.errorColor, '[name="color"]');
      if (!t) return fallo(T.errorTalla, '[name="talla"]');
      agregar(mId, t, color, mQ);
      dlgM.cerrar();
      pintar();
      rebote();
      if (mOrigen && document.contains(mOrigen)) mOrigen.focus({
        preventScroll: true
      });
    });
  }
  const apartarBtn = $("#m-apartar");
  if (apartarBtn) apartarBtn.addEventListener("click", () => {
    const err = $("#error-modelo");
    const color = elegido("color"), t = elegido("talla");
    const fallo = (txt, sel) => {
      err.textContent = txt;
      err.classList.remove("hidden");
      const i = formM.querySelector(sel);
      if (i) i.focus();
    };
    if (!color) return fallo(T.errorColor, '[name="color"]');
    if (!t) return fallo(T.errorTalla, '[name="talla"]');
    const m = MODELOS[mId];
    VB.track("apartar_modelo", {
      modelo: m.nombre,
      talla: t
    });
    VB.openWA(NUM, VB.fill(M.apartar, {
      modelo: m.nombre,
      clave: m.clave ? " (" + m.clave + ")" : "",
      talla: talla(t),
      color: VB.minus(color),
      pares: mQ + (mQ === 1 ? " par" : " pares"),
      negocio: N.nombre
    }), "apartar");
  });
  document.addEventListener("click", ev => {
    const t = ev.target.closest && ev.target;
    if (!t) return;
    const elegir = t.closest("[data-elegir]"), mas = t.closest("[data-mas]"), menos = t.closest("[data-menos]");
    if (elegir) {
      abrirModelo(elegir.dataset.elegir, elegir);
      return;
    }
    if (mas) {
      const it = bolsa[mas.dataset.mas];
      if (it) it.q = Math.min(999, it.q + 1);
      pintar();
      rebote();
      return;
    }
    if (menos) {
      quitar(menos.dataset.menos);
      pintar();
      return;
    }
    if (t.closest("[data-abrir-bolsa]")) {
      abrirBolsa();
      return;
    }
    if (t.closest("[data-cerrar-modelo]")) {
      if (dlgM) dlgM.cerrar();
      return;
    }
    if (t.closest("[data-cerrar-bolsa]")) {
      if (dlg) dlg.cerrar();
      return;
    }
    if (t === velo) {
      if (hojaM && hojaM.dataset.open === "true") dlgM.cerrar(); else if (dlg) dlg.cerrar();
      return;
    }
  });
  const buscador = $("#buscar-catalogo");
  const botonesFiltro = [ ...document.querySelectorAll("[data-filtro]") ];
  const botonesTalla = [ ...document.querySelectorAll("[data-talla-filtro]") ];
  const filtrar = () => {
    const q = buscador ? sinAcentos(buscador.value.trim()) : "";
    const activos = botonesFiltro.filter(b => b.getAttribute("aria-pressed") === "true").map(b => b.dataset.filtro);
    let visibles = 0;
    document.querySelectorAll("[data-cat]").forEach(cat => {
      let n = 0;
      cat.querySelectorAll("li[data-buscar]").forEach(li => {
        const ok = (!q || li.dataset.buscar.includes(q)) && activos.every(f => li.dataset.etiquetas.split(",").includes(f)) && (!tallaSel || li.dataset.tallas.split(",").map(Number).includes(Number(tallaSel)));
        li.classList.toggle("hidden", !ok);
        li.classList.toggle("flex", ok);
        if (ok) n++;
      });
      cat.classList.toggle("hidden", !n);
      visibles += n;
      const tab = document.querySelector('[data-tab="' + cat.id + '"]');
      if (tab) tab.classList.toggle("hidden", !n);
    });
    const vacio = $("#catalogo-vacio");
    if (vacio) vacio.classList.toggle("hidden", visibles > 0);
  };
  if (buscador) buscador.addEventListener("input", () => {
    filtrar();
    VB.trackUnaVez("catalogo_buscado", {});
  });
  botonesFiltro.forEach(b => b.addEventListener("click", () => {
    b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    filtrar();
    VB.track("catalogo_filtro", {
      filtro: b.dataset.filtro
    });
  }));
  botonesTalla.forEach(b => b.addEventListener("click", () => {
    tallaSel = b.dataset.tallaFiltro;
    botonesTalla.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    filtrar();
    if (tallaSel) VB.track("catalogo_talla", {
      talla: tallaSel
    });
  }));
  document.addEventListener("click", ev => {
    if (!ev.target.closest("[data-limpiar-filtros]")) return;
    if (buscador) buscador.value = "";
    botonesFiltro.forEach(b => b.setAttribute("aria-pressed", "false"));
    tallaSel = "";
    botonesTalla.forEach((x, i) => x.setAttribute("aria-pressed", String(i === 0)));
    filtrar();
    if (buscador) buscador.focus();
  });
  const formPedido = $("#form-pedido");
  if (formPedido) VB.seguro(() => {
    formPedido.addEventListener("change", ev => {
      if (ev.target.name === "entrega") $("#bloque-envio").classList.toggle("hidden", ev.target.value !== P.tiposEntrega[1]);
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
      if (!pares()) return fallo(T.errorVacio);
      const envio = d.entrega === P.tiposEntrega[1];
      if (envio && !(d.ciudad || "").trim()) return fallo(T.errorCiudad, "ciudad");
      if (!(d.nombre || "").trim()) return fallo(T.errorNombre, "nombre");
      err.classList.add("hidden");
      const lineas = Object.values(bolsa).map(it => {
        const m = MODELOS[it.id];
        return "• " + m.nombre + (m.clave ? " (" + m.clave + ")" : "") + ", talla " + talla(it.talla) + ", " + it.color + ": " + it.q + (it.q === 1 ? " par" : " pares") + (cotizar(precioDe(it)) ? " (" + T.aCotizar.toLowerCase() + ")" : " × " + mxn(precioDe(it)) + " = " + mxn(precioDe(it) * it.q));
      });
      const n = pares();
      const datos = [ T.pares + ": " + n + (MAY.activo ? hayMayoreo() ? " · Precio de MAYOREO (desde " + MIN + " pares" + (MAY.contar === "modelo" ? " por modelo" : "") + ")" : " · Precio de menudeo" : "") ];
      datos.push(T.subtotal + ": " + mxn(total()) + (hayCotizar() ? " + modelos a cotizar" : "") + (hayMayoreo() && totalMenudeo() > total() ? " (ahorro de " + mxn(totalMenudeo() - total()) + ")" : ""));
      datos.push("Entrega: " + d.entrega);
      if (envio) {
        datos.push("Ciudad de envío: " + d.ciudad.trim());
        if ((d.direccion || "").trim()) datos.push("Dirección: " + d.direccion.trim());
        datos.push("El costo del envío lo cotizamos por aquí.");
      }
      if (d.factura) datos.push("Necesito factura.");
      datos.push("Nombre: " + d.nombre.trim());
      if ((d.notas || "").trim()) datos.push("Notas: " + d.notas.trim());
      const texto = M.pedidoInicio + "\n" + lineas.join("\n") + "\n\n" + datos.join("\n");
      VB.track("pedido_enviado", {
        total: total(),
        pares: n,
        mayoreo: hayMayoreo()
      });
      VB.openWA(NUM, texto, "pedido");
    });
  }, "el formulario del pedido");
  const tabs = document.querySelectorAll("[data-tab]");
  if (tabs.length && "IntersectionObserver" in window) {
    const marcar = id => tabs.forEach(t => {
      const on = t.dataset.tab === id;
      if (on) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
      t.classList.toggle("bg-texto", on);
      t.classList.toggle("text-fondo", on);
      t.classList.toggle("border-texto", on);
      t.classList.toggle("text-textoSuave", !on);
      t.classList.toggle("border-linea", !on);
      if (on && t.parentElement) t.parentElement.scrollTo({
        left: Math.max(0, t.offsetLeft - 20),
        behavior: VB.suave
      });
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
  window.addEventListener("resize", () => document.body.classList.toggle("vb-barra-activa", !!pares() && window.innerWidth < 1024));
  cargar();
  pintar();
  if (VB.ajustarMarca) VB.ajustarMarca();
  MV.observar();
  VB.rastrearClicsWA();
  document.body.classList.add("listo");
  VB.jsonld({
    "@context": "https://schema.org",
    "@type": "ShoeStore",
    name: N.nombre,
    description: N.lema || "",
    url: location.href.split(/[?#]/)[0],
    telephone: "+" + String(NUM || "").replace(/\D/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: N.direccion,
      addressLocality: "León",
      addressRegion: "Guanajuato",
      addressCountry: "MX"
    },
    openingHoursSpecification: VB.horarioLD(H)
  });
  if (C.bot) {
    const vars = {
      negocio: N.nombre,
      direccion: N.direccion,
      horarioHoyFrase: horarioHoyFrase,
      mapsUrl: N.mapsUrl,
      minimoPares: MIN
    };
    CATS.forEach(cat => {
      vars["tallas" + String(cat.nombre).split(/\s+/)[0].normalize("NFD").replace(/[\u0300-\u036f]/g, "")] = rangoTallas(cat.tallas || []);
    });
    C.bot.variables = Object.assign(vars, C.bot.variables || {});
    VB.Bot(C.bot, NUM);
  }
})();
