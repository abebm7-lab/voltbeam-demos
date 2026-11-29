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
    general: "Hola, quiero información sobre sus tratamientos.",
    cita: "Hola, quiero agendar una cita de {tratamiento} para {dia}, en la {turno}.",
    tratamiento: "Hola, quiero información sobre {tratamiento}.",
    urgencia: "Hola, tengo una urgencia dental y necesito cita hoy."
  }, C.contacto.mensajes || {});
  const e = VB.esc;
  const ZONA = C.zonaHoraria || VB.zona;
  const T = Object.assign({
    menu: "Menú",
    tratamiento: "Tratamiento",
    dia: "Día",
    turno: "Horario",
    sinTurnos: "Ese día ya no quedan horarios. Elige otro día.",
    agendar: "Agendar",
    preguntar: "Preguntar",
    ejemplo: "Ejemplo",
    fotoEjemplo: "Aquí va la foto de la doctora o del consultorio",
    probarAsistente: "Probar el asistente",
    llamar: "Llamar",
    escribir: "Escribir por WhatsApp",
    abiertoAhora: "Abierto ahora",
    cerrado: "Cerrado"
  }, C.textos || {});
  VB.applyColors(C.colores);
  VB.injectCSS();
  VB.analytics(C.analitica);
  const HS = N.horarioSemanal || null;
  const ahora = VB.ahora(ZONA);
  const agendaCfg = S.hero && S.hero.agenda || {};
  const TURNOS = agendaCfg.turnosHorario || [ {
    nombre: "Mañana",
    desde: "09:00",
    hasta: "14:00"
  }, {
    nombre: "Tarde",
    desde: "14:00",
    hasta: "20:00"
  } ];
  const turnosDelDia = fecha => {
    if (!HS) return (agendaCfg.turnos || [ "Mañana", "Tarde" ]).map(t => ({
      nombre: t,
      rango: ""
    }));
    const esHoy = VB.iso(fecha) === VB.iso(ahora.fecha);
    const abiertos = VB.turnosDe(HS, fecha.getDay());
    return TURNOS.filter(t => abiertos.some(a => {
      const ini = Math.max(a.abre, VB.aMin(t.desde)), fin = Math.min(a.cierra, VB.aMin(t.hasta));
      return fin - ini >= 60 && (!esHoy || fin - Math.max(ini, ahora.min) >= 60);
    })).map(t => {
      const a = abiertos[0];
      const ini = Math.max(a.abre, VB.aMin(t.desde)), fin = Math.min(a.cierra, VB.aMin(t.hasta));
      return {
        nombre: t.nombre,
        rango: VB.hora12(VB.aHHMM(ini)).replace(/ [ap]\.m\./, "") + " a " + VB.hora12(VB.aHHMM(fin))
      };
    });
  };
  const diasDisponibles = () => {
    if (!HS) return (agendaCfg.dias || [ "Hoy", "Mañana" ]).map(d => ({
      iso: d,
      etiqueta: d,
      texto: VB.minus(d)
    }));
    const out = [];
    for (let i = 0; i < 21 && out.length < (agendaCfg.diasAMostrar || 6); i++) {
      const f = VB.sumarDias(ahora.fecha, i);
      if (!turnosDelDia(f).length) continue;
      const largo = VB.fechaLarga(f);
      out.push({
        iso: VB.iso(f),
        fecha: f,
        etiqueta: i === 0 ? "Hoy" : i === 1 ? "Mañana" : VB.DIAS_CORTOS[f.getDay()] + " " + f.getDate(),
        sub: i <= 1 ? VB.DIAS_CORTOS[f.getDay()] + " " + f.getDate() : "",
        texto: (i === 0 ? "hoy " : i === 1 ? "mañana " : "el ") + largo
      });
    }
    return out;
  };
  const DIAS = diasDisponibles();
  const turnosDeIso = iso => {
    const d = DIAS.find(x => x.iso === iso);
    return d && d.fecha ? turnosDelDia(d.fecha) : turnosDelDia(ahora.fecha);
  };
  const estadoAhora = () => {
    if (!HS) return null;
    const t = VB.turnoActivo(HS, ahora.dia, ahora.min);
    if (t) return {
      abierto: true,
      texto: T.abiertoAhora + " · cierra " + VB.aLas(t.txtCierra)
    };
    const p = VB.proximaApertura(HS, ahora.dia, ahora.min);
    if (!p) return {
      abierto: false,
      texto: T.cerrado
    };
    return {
      abierto: false,
      texto: T.cerrado + " · abre " + (p.enDias === 0 ? "hoy " : p.enDias === 1 ? "mañana " : "el " + VB.DIAS[p.dia] + " ") + VB.aLas(p.turno.txtAbre)
    };
  };
  const BTN = {
    primario: "inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-2xl bg-acento text-white font-semibold text-base hover:brightness-110 active:scale-[.98] transition shadow-[0_10px_24px_-12px_rgb(var(--c-acento)/.8)]",
    secundario: "inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-2xl bg-superficie border border-textoSuave/40 text-texto font-semibold hover:border-acento active:scale-[.98] transition",
    texto: "inline-flex items-center gap-2 min-h-11 text-acento font-semibold hover:underline underline-offset-4"
  };
  const wa = (texto, mensaje, origen, estilo, icono) => '<a href="' + e(VB.waUrl(NUM, mensaje)) + '" target="_blank" rel="noopener" data-origen="' + e(origen) + '" class="' + BTN[estilo || "primario"] + '">' + '<i data-lucide="' + e(icono || "message-circle") + '" class="w-5 h-5"></i><span>' + e(texto) + "</span></a>";
  const wrap = (id, contenido, extra) => '<section id="' + id + '" class="px-5 sm:px-8 py-16 sm:py-24 ' + (extra || "") + '"><div class="mx-auto max-w-6xl">' + contenido + "</div></section>";
  const titulo = (t, sub) => '<h2 class="text-[1.9rem] leading-[1.12] sm:text-[2.6rem] font-extrabold tracking-[-0.02em] max-w-2xl text-balance">' + e(t) + "</h2>" + (sub ? '<p class="mt-3 text-lg text-textoSuave max-w-2xl">' + e(sub) + "</p>" : "");
  const logo = tam => N.logo ? '<img src="' + e(N.logo) + '" alt="" class="' + (tam || "h-9") + ' w-auto">' : '<span class="' + (tam || "w-9 h-9") + ' rounded-full bg-acento text-white grid place-items-center shrink-0"><i data-lucide="' + e(N.logoIcono || "smile") + '" class="w-5 h-5"></i></span>';
  const horarioTexto = N.horarioCorto || (N.horario || []).map(h => h.dias + " " + h.horas).join(", ");
  const etiquetaEjemplo = C.modoDemo ? '<span class="text-xs font-semibold rounded-md bg-fondo border border-linea px-2 py-0.5 text-textoSuave">' + e(T.ejemplo) + "</span>" : "";
  const chip = (nombre, valor, etiqueta, sub, marcado) => '<label class="cursor-pointer"><input type="radio" name="' + nombre + '" value="' + e(valor) + '" class="peer sr-only"' + (marcado ? " checked" : "") + ">" + '<span class="flex flex-col items-center justify-center min-h-11 min-w-[4.5rem] rounded-xl border border-textoSuave/40 bg-superficie px-3.5 py-1.5 text-[15px] font-semibold leading-tight peer-checked:border-acento peer-checked:bg-acento peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-acento transition">' + e(etiqueta) + (sub ? '<span class="text-xs font-medium">' + e(sub) + "</span>" : "") + "</span></label>";
  const chipsTurno = lista => lista.length ? lista.map((t, i) => chip("turno", t.nombre, t.nombre, t.rango, i === 0)).join("") : '<p class="text-sm text-textoSuave">' + e(T.sinTurnos) + "</p>";
  const R = {};
  R.avisoDemo = s => '<aside aria-label="Aviso de demostración" class="bg-texto text-white text-sm">' + '<div class="mx-auto max-w-6xl px-2 sm:px-6 flex items-center gap-1">' + '<a href="../../" class="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-3 opacity-90 hover:opacity-100 shrink-0" aria-label="Volver a VoltBeam"><i data-lucide="arrow-left" class="w-4 h-4"></i><span class="hidden sm:inline">VoltBeam</span></a>' + '<p class="flex-1 truncate opacity-90"><span class="sm:hidden">Demo VoltBeam</span><span class="hidden sm:inline">' + e(s.texto) + "</span></p>" + '<button type="button" data-compartir class="shrink-0 inline-flex items-center gap-1.5 min-h-11 min-w-11 justify-center px-3 font-semibold" aria-label="Compartir esta demo"><i data-lucide="share-2" class="w-4 h-4"></i><span class="hidden sm:inline">Compartir</span></button>' + '<a href="' + e(VB.waUrl(s.numero, s.mensaje)) + '" target="_blank" rel="noopener" data-origen="aviso-demo" class="shrink-0 inline-flex items-center min-h-11 px-3 font-semibold underline underline-offset-4">' + e(s.enlaceTexto) + "</a>" + "</div>" + "</aside>";
  R.menu = s => {
    const links = s.links || [];
    return '<header class="sticky top-0 z-50 bg-fondo/90 backdrop-blur-md border-b border-linea">' + '<nav class="mx-auto max-w-6xl h-16 px-3 sm:px-8 flex items-center gap-2 sm:gap-6" aria-label="Principal">' + '<a href="#inicio" class="flex items-center gap-2 mr-auto min-w-0 min-h-11 px-1 sm:px-2">' + logo() + '<span class="font-extrabold text-base sm:text-lg tracking-tight truncate">' + e(N.nombreCorto || N.nombre) + "</span></a>" + '<div class="hidden md:flex items-center gap-7 text-[15px] font-medium text-textoSuave">' + links.map(l => '<a class="hover:text-texto" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + (links.length ? '<button type="button" data-menu-boton aria-expanded="false" aria-controls="menu-movil" class="md:hidden w-11 h-11 grid place-items-center rounded-xl" aria-label="' + e(T.menu) + '"><i data-lucide="menu" class="w-6 h-6"></i></button>' : "") + '<a href="#agenda" class="inline-flex items-center gap-2 h-11 px-3 sm:px-4 rounded-xl bg-acento text-white text-sm font-semibold hover:brightness-110 shrink-0"><i data-lucide="calendar-check" class="w-4 h-4"></i>' + e(s.boton || "Agendar cita") + "</a>" + "</nav>" + '<div id="menu-movil" data-menu-panel hidden class="md:hidden border-t border-linea px-3 pb-3 bg-fondo">' + links.map(l => '<a class="flex items-center h-12 px-2 text-lg font-medium border-b border-linea last:border-0" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + "</header>";
  };
  R.hero = s => {
    const a = s.agenda || {};
    const st = estadoAhora();
    const turnos = DIAS.length ? turnosDeIso(DIAS[0].iso) : [];
    return '<section id="inicio" class="px-5 sm:px-8 pt-10 pb-14 sm:pt-16 sm:pb-24">' + '<div class="mx-auto max-w-6xl grid lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-14 items-center">' + "<div>" + '<p class="flex flex-wrap items-center gap-x-3 gap-y-2 text-textoSuave font-medium">' + e(N.giro) + " en " + e(N.ciudad) + (st ? '<span class="inline-flex items-center gap-1.5 rounded-full bg-superficie border border-linea px-2.5 py-0.5 text-sm text-texto"><span class="w-2 h-2 rounded-full ' + (st.abierto ? "bg-[#16A34A]" : "bg-textoSuave/60") + '"></span>' + e(st.texto) + "</span>" : "") + "</p>" + '<h1 class="mt-4 text-[2.5rem] leading-[1.05] sm:text-6xl sm:leading-[1.02] font-extrabold tracking-[-0.03em] text-balance">' + e(s.titulo) + "</h1>" + '<p class="mt-5 text-lg sm:text-xl text-textoSuave max-w-xl leading-relaxed">' + e(s.subtitulo) + "</p>" + (s.botonUrgencia ? '<div class="mt-6">' + wa(s.botonUrgencia, M.urgencia, "hero-urgencia", "texto", "siren") + "</div>" : "") + "</div>" + '<form id="agenda" class="rounded-3xl bg-superficie border border-linea p-6 sm:p-8 shadow-[0_30px_60px_-30px_rgb(var(--c-texto)/.25)]" novalidate>' + '<div class="flex items-center gap-3"><span class="w-10 h-10 rounded-xl bg-acentoSuave text-acento grid place-items-center"><i data-lucide="calendar-check" class="w-5 h-5"></i></span><h2 class="text-xl font-extrabold">' + e(a.titulo || "Agenda tu cita") + "</h2></div>" + '<label class="block mt-6"><span class="text-sm font-semibold text-textoSuave">' + e(T.tratamiento) + "</span>" + '<div class="relative mt-2"><select name="tratamiento" class="w-full h-12 appearance-none rounded-xl border border-textoSuave/40 bg-fondo px-4 pr-10 text-[16px] font-medium focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25">' + (a.tratamientos || [ "Valoración general" ]).map(t => "<option>" + e(t) + "</option>").join("") + '</select><i data-lucide="chevron-down" class="w-5 h-5 absolute right-3 top-3.5 text-textoSuave pointer-events-none"></i></div></label>' + '<fieldset class="mt-5"><legend class="text-sm font-semibold text-textoSuave">' + e(T.dia) + '</legend><div class="mt-2 flex flex-wrap gap-2">' + DIAS.map((d, i) => chip("dia", d.iso, d.etiqueta, d.sub, i === 0)).join("") + "</div></fieldset>" + '<fieldset class="mt-5"><legend class="text-sm font-semibold text-textoSuave">' + e(T.turno) + '</legend><div id="agenda-turnos" class="mt-2 flex flex-wrap gap-2">' + chipsTurno(turnos) + "</div></fieldset>" + '<button type="submit" class="' + BTN.primario + ' w-full mt-7"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(a.boton || "Pedir cita por WhatsApp") + "</button>" + '<p class="mt-3 text-sm text-textoSuave text-center">' + e(a.nota || "") + "</p>" + "</form>" + "</div>" + "</section>";
  };
  R.confianza = s => '<section class="px-5 sm:px-8"><div class="mx-auto max-w-6xl grid grid-cols-2 lg:grid-cols-4 gap-px bg-linea border border-linea rounded-2xl overflow-hidden">' + (s.puntos || []).map(p => '<div class="bg-superficie p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0"><i data-lucide="' + e(p.icono) + '" class="w-5 h-5 text-acento"></i><span class="text-[15px] font-medium leading-snug break-words">' + e(p.texto) + "</span></div>").join("") + "</div></section>";
  R.tratamientos = s => wrap("tratamientos", titulo(s.titulo, s.mostrarPrecios ? s.subtitulo : "") + '<ul class="mt-10 grid md:grid-cols-2 gap-x-10 border-t border-linea">' + (s.lista || []).map(t => '<li class="py-5 border-b border-linea flex gap-4">' + '<span class="w-11 h-11 rounded-xl bg-acentoSuave text-acento grid place-items-center shrink-0"><i data-lucide="' + e(t.icono || "sparkles") + '" class="w-[22px] h-[22px]"></i></span>' + '<div class="flex-1 min-w-0">' + '<div class="flex flex-wrap items-baseline justify-between gap-x-3"><h3 class="text-lg font-bold">' + e(t.nombre) + "</h3>" + (s.mostrarPrecios && t.precio ? '<p class="font-bold text-acento">' + e(t.precio) + "</p>" : "") + "</div>" + '<p class="mt-1 text-textoSuave leading-relaxed">' + e(t.descripcion) + "</p>" + '<div class="mt-2 flex flex-wrap gap-x-5">' + '<button type="button" data-agendar="' + e(t.nombre) + '" class="' + BTN.texto + ' text-[15px]"><i data-lucide="calendar-plus" class="w-4 h-4"></i>' + e(T.agendar) + "</button>" + '<a href="' + e(VB.waUrl(NUM, VB.fill(M.tratamiento, {
    tratamiento: VB.minus(t.nombre)
  }))) + '" target="_blank" rel="noopener" data-origen="tratamiento" class="' + BTN.texto + ' text-[15px] text-textoSuave"><i data-lucide="message-circle" class="w-4 h-4"></i>' + e(T.preguntar) + "</a>" + "</div>" + "</div>" + "</li>").join("") + "</ul>");
  R.financiamiento = s => {
    const lista = s.tratamientos || [];
    if (!lista.length) return "";
    const meses = s.meses || [ 3, 6, 12 ];
    return wrap("financiamiento", '<div class="grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-14 items-start">' + "<div>" + titulo(s.titulo, s.subtitulo) + '<p class="mt-6 text-sm text-textoSuave max-w-md">' + e(s.nota || "") + "</p></div>" + '<form id="form-msi" class="rounded-3xl bg-superficie border border-linea p-6 sm:p-8" novalidate>' + '<fieldset><legend class="text-sm font-semibold text-textoSuave">' + e(T.tratamiento) + '</legend><div class="mt-2 flex flex-wrap gap-2">' + lista.map((t, i) => chip("msi-trat", String(i), t.nombre, "", i === 0)).join("") + "</div></fieldset>" + '<label class="block mt-5"><span class="text-sm font-semibold text-textoSuave">Monto</span>' + '<div class="relative mt-2"><span class="absolute left-4 top-3 text-textoSuave font-semibold">$</span><input id="msi-monto" type="number" inputmode="numeric" min="100" step="100" value="' + e(lista[0].monto) + '" class="w-full h-12 rounded-xl border border-textoSuave/40 bg-fondo pl-8 pr-4 text-[16px] font-semibold tabular-nums focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25"></div></label>' + '<fieldset class="mt-5"><legend class="text-sm font-semibold text-textoSuave">Meses</legend><div class="mt-2 flex flex-wrap gap-2">' + meses.map((m, i) => chip("msi-meses", String(m), m + " meses", "", i === Math.min(1, meses.length - 1))).join("") + "</div></fieldset>" + '<div class="mt-6 rounded-2xl bg-acentoSuave px-5 py-4 flex items-baseline justify-between gap-3" aria-live="polite"><span class="text-textoSuave font-medium text-texto">Pagarías</span><span><span id="msi-mensual" class="text-3xl font-extrabold text-texto tabular-nums">$0</span><span class="text-texto font-semibold"> al mes</span></span></div>' + '<p id="msi-error" class="hidden mt-3 text-sm font-semibold text-[#B42318]" role="alert"></p>' + '<button type="submit" class="' + BTN.primario + ' w-full mt-5"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(s.boton || "Preguntar por WhatsApp") + "</button>" + "</form>" + "</div>", "border-t border-linea");
  };
  const dientes = (color, mancha) => '<svg viewBox="0 0 600 320" class="w-full h-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">' + '<rect width="600" height="320" fill="#F3D9D6"/>' + '<path d="M40 120 Q300 20 560 120 L560 0 L40 0Z" fill="#D9817A"/>' + '<path d="M40 210 Q300 310 560 210 L560 320 L40 320Z" fill="#D9817A"/>' + [ [ 70, 118, 62, 92 ], [ 134, 104, 66, 104 ], [ 202, 94, 72, 118 ], [ 276, 90, 76, 124 ], [ 354, 94, 72, 118 ], [ 428, 104, 66, 104 ], [ 496, 118, 62, 92 ] ].map(([x, y, w, h]) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="22" fill="' + color + '" stroke="' + mancha + '" stroke-width="3"/>').join("") + "</svg>";
  R.antesDespues = s => {
    const capa = (img, color, mancha, alt) => img ? '<img src="' + e(img) + '" alt="' + e(alt) + '" loading="lazy" class="absolute inset-0 w-full h-full object-cover">' : '<div class="absolute inset-0">' + dientes(color, mancha) + "</div>";
    const ilustracion = !(s.imagenAntes && s.imagenDespues);
    return wrap("antes-despues", titulo(s.titulo, s.subtitulo) + '<div class="mt-8 max-w-3xl">' + '<div id="comparador" class="relative aspect-[15/8] rounded-3xl overflow-hidden border border-linea select-none" style="--corte:50%">' + capa(s.imagenDespues, "#FFFFFF", "#E7ECEC", s.etiquetaDespues) + '<div class="absolute inset-0" style="clip-path:inset(0 calc(100% - var(--corte)) 0 0)">' + capa(s.imagenAntes, "#E9D29A", "#C9AE6E", s.etiquetaAntes) + "</div>" + '<div class="absolute inset-y-0 w-1 bg-white shadow-[0_0_0_1px_rgba(0,0,0,.15)] pointer-events-none" style="left:calc(var(--corte) - 2px)"><span class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-texto shadow-lg grid place-items-center"><i data-lucide="move-horizontal" class="w-5 h-5"></i></span></div>' + '<span class="absolute top-3 left-3 rounded-full bg-texto/80 text-white text-sm font-semibold px-3 py-1">' + e(s.etiquetaAntes || "Antes") + "</span>" + '<span class="absolute top-3 right-3 rounded-full bg-texto/80 text-white text-sm font-semibold px-3 py-1">' + e(s.etiquetaDespues || "Después") + "</span>" + (ilustracion ? '<span class="absolute bottom-3 left-3 rounded-md bg-white/90 text-texto text-xs font-semibold px-2 py-1">' + e(s.aviso || "Ilustración") + "</span>" : "") + '<input type="range" min="0" max="100" value="50" aria-label="Comparar antes y después" class="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize">' + "</div>" + "</div>");
  };
  R.porque = s => wrap("porque", titulo(s.titulo) + '<div class="mt-10 grid md:grid-cols-3 gap-8">' + (s.lista || []).map(p => '<div class="border-l-[3px] border-acento pl-5">' + '<h3 class="text-lg font-bold">' + e(p.titulo) + "</h3>" + '<p class="mt-2 text-textoSuave leading-relaxed">' + e(p.texto) + "</p>" + "</div>").join("") + "</div>", "bg-superficie border-y border-linea");
  R.doctora = s => wrap("doctora", '<div class="grid md:grid-cols-[.7fr_1.3fr] gap-8 md:gap-14 items-center">' + (s.foto ? '<img src="' + e(s.foto) + '" alt="' + e(s.nombre) + '" class="w-full max-w-sm aspect-[4/5] object-cover rounded-3xl">' : '<div class="relative w-full max-w-sm aspect-[5/4] md:aspect-[4/5] rounded-3xl bg-acentoSuave overflow-hidden" aria-hidden="true">' + '<svg viewBox="0 0 200 200" class="absolute inset-0 m-auto w-1/2 h-1/2 text-acento" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M100 46c-14-14-58-18-62 22-3 30 10 44 14 70 4 26 10 40 20 40 12 0 10-36 28-36s16 36 28 36c10 0 16-14 20-40 4-26 17-40 14-70-4-40-48-36-62-22z"/><path d="M78 70c8 4 16 4 22 0" opacity=".5"/></svg>' + (C.modoDemo ? '<p class="absolute inset-x-4 bottom-4 text-center text-sm font-semibold text-texto">' + e(T.fotoEjemplo) + "</p>" : "") + "</div>") + "<div>" + '<p class="text-textoSuave font-medium">' + e(s.titulo) + "</p>" + '<div class="mt-2 flex flex-wrap items-center gap-3"><h2 class="text-[2rem] sm:text-[2.6rem] font-extrabold tracking-[-0.02em] leading-tight">' + e(s.nombre) + "</h2>" + etiquetaEjemplo + "</div>" + '<p class="mt-1 text-acento font-semibold">' + e(s.especialidad) + "</p>" + (s.cedula ? '<p class="mt-1 text-sm text-textoSuave">' + e(s.cedula) + "</p>" : "") + '<p class="mt-5 text-lg text-textoSuave leading-relaxed max-w-xl">' + e(s.texto) + "</p>" + '<ul class="mt-6 space-y-2.5">' + (s.puntos || []).map(p => '<li class="flex gap-2.5"><i data-lucide="check" class="w-5 h-5 text-acento"></i>' + e(p) + "</li>").join("") + "</ul>" + "</div>" + "</div>");
  R.proceso = s => wrap("proceso", titulo(s.titulo) + '<ol class="mt-10 grid md:grid-cols-3 gap-4">' + (s.pasos || []).map((p, i) => '<li class="rounded-2xl bg-superficie border border-linea p-6">' + '<span class="w-9 h-9 rounded-full bg-acento text-white font-bold grid place-items-center">' + (i + 1) + "</span>" + '<h3 class="mt-4 text-lg font-bold">' + e(p.titulo) + "</h3>" + '<p class="mt-1.5 text-textoSuave leading-relaxed">' + e(p.texto) + "</p>" + "</li>").join("") + "</ol>" + '<div class="mt-8"><button type="button" data-abrir-bot class="' + BTN.secundario + ' w-full sm:w-auto"><i data-lucide="bot" class="w-5 h-5 text-acento"></i>' + e(T.probarAsistente) + "</button></div>");
  R.testimonios = s => wrap("testimonios", titulo(s.titulo) + '<div class="mt-10 grid md:grid-cols-3 gap-4">' + (s.lista || []).map(t => '<figure class="rounded-2xl bg-superficie border border-linea p-6 flex flex-col">' + '<div class="flex items-center justify-between"><span class="flex gap-0.5 text-[#B7791F]" role="img" aria-label="5 de 5 estrellas">' + '<i data-lucide="star" class="w-4 h-4 fill-current"></i>'.repeat(5) + "</span>" + etiquetaEjemplo + "</div>" + '<blockquote class="mt-4 leading-relaxed flex-1">' + e(t.texto) + "</blockquote>" + '<figcaption class="mt-5 text-sm"><span class="font-bold">' + e(t.nombre) + '</span><span class="text-textoSuave">, ' + e(t.detalle) + "</span></figcaption>" + "</figure>").join("") + "</div>", "bg-superficie border-y border-linea");
  R.faq = s => wrap("faq", titulo(s.titulo) + '<div class="mt-8 max-w-3xl divide-y divide-linea border-y border-linea">' + (s.lista || []).map(f => '<details class="group">' + '<summary class="flex items-center justify-between gap-4 min-h-14 py-3 cursor-pointer list-none text-lg font-semibold">' + e(f.pregunta) + '<i data-lucide="plus" class="w-5 h-5 text-acento transition-transform group-open:rotate-45"></i></summary>' + '<p class="pb-5 text-textoSuave leading-relaxed">' + e(f.respuesta) + "</p>" + "</details>").join("") + "</div>");
  R.ubicacion = s => wrap("ubicacion", '<div class="rounded-3xl bg-superficie border border-linea p-6 sm:p-10 grid md:grid-cols-2 gap-8">' + "<div>" + titulo(s.titulo) + '<p class="mt-4 flex gap-3 text-lg"><i data-lucide="map-pin" class="w-5 h-5 text-acento mt-1"></i>' + e(N.direccion) + "</p>" + "</div>" + "<div>" + '<dl class="divide-y divide-linea border-y border-linea">' + (N.horario || []).map(h => '<div class="flex justify-between gap-4 py-3"><dt class="font-medium">' + e(h.dias) + '</dt><dd class="text-textoSuave text-right">' + e(h.horas) + "</dd></div>").join("") + "</dl>" + '<div class="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">' + '<a href="' + e(N.mapsUrl) + '" target="_blank" rel="noopener" class="' + BTN.secundario + '"><i data-lucide="navigation" class="w-5 h-5 text-acento"></i>' + e(s.botonMaps || "Cómo llegar") + "</a>" + wa(T.escribir, M.general, "ubicacion", "secundario") + (C.contacto.telefono ? '<a href="tel:' + e(C.contacto.telefono) + '" class="' + BTN.secundario + '"><i data-lucide="phone" class="w-5 h-5 text-acento"></i>' + e(T.llamar) + "</a>" : "") + "</div>" + "</div>" + "</div>");
  R.ctaFinal = s => '<section class="px-5 sm:px-8 pb-16 sm:pb-24"><div class="mx-auto max-w-6xl rounded-3xl bg-acento text-white px-6 py-12 sm:p-16">' + '<h2 class="text-[2rem] leading-[1.1] sm:text-5xl font-extrabold tracking-[-0.02em] max-w-2xl text-balance">' + e(s.titulo) + "</h2>" + '<p class="mt-4 text-lg">' + e(s.subtitulo) + "</p>" + '<a href="' + e(VB.waUrl(NUM, M.general)) + '" target="_blank" rel="noopener" data-origen="cta-final" class="mt-8 inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-2xl bg-white text-acento font-bold hover:bg-white/90 active:scale-[.98] transition w-full sm:w-auto"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(s.boton) + "</a>" + "</div></section>";
  R.footer = () => '<footer class="px-5 sm:px-8 pb-28 sm:pb-12 pt-4"><div class="mx-auto max-w-6xl border-t border-linea pt-8 flex flex-col sm:flex-row gap-4 justify-between text-sm text-textoSuave">' + '<div class="flex items-center gap-2.5">' + logo("w-7 h-7") + '<span class="font-bold text-texto">' + e(N.nombre) + "</span></div>" + "<p>" + e(N.direccion) + "</p>" + '<p>Sitio por <a href="../../" class="font-semibold text-texto hover:text-acento">VoltBeam</a></p>' + "</div></footer>";
  const activo = n => S[n] && S[n].activo;
  let html = C.modoDemo && S.avisoDemo ? VB.seguro(() => R.avisoDemo(S.avisoDemo), "la barra de demo") : "";
  html += activo("menu") ? VB.seguro(() => R.menu(S.menu), "el menú") : "";
  html += "<main>" + VB.secciones(C.orden, R, S) + "</main>";
  html += VB.seguro(R.footer, "el pie de página");
  document.getElementById("app").innerHTML = html;
  const fm = document.getElementById("form-msi");
  if (fm) VB.seguro(() => {
    const cfg = S.financiamiento;
    const monto = document.getElementById("msi-monto");
    const mxn = n => "$" + Math.round(n).toLocaleString("es-MX");
    const leer = () => {
      const t = cfg.tratamientos[Number((fm.querySelector("[name=msi-trat]:checked") || {}).value || 0)];
      const m = Number((fm.querySelector("[name=msi-meses]:checked") || {}).value || 1);
      return {
        t: t,
        m: m,
        monto: Math.max(0, Number(monto.value) || 0)
      };
    };
    const calcular = () => {
      const r = leer();
      document.getElementById("msi-mensual").textContent = mxn(r.monto / r.m);
    };
    fm.addEventListener("change", ev => {
      if (ev.target.name === "msi-trat") monto.value = cfg.tratamientos[Number(ev.target.value)].monto;
      calcular();
      VB.trackUnaVez("msi_usado", {});
    });
    monto.addEventListener("input", calcular);
    fm.addEventListener("submit", ev => {
      ev.preventDefault();
      const r = leer(), err = document.getElementById("msi-error");
      if (r.monto < 100) {
        err.textContent = "Escribe un monto de al menos $100.";
        err.classList.remove("hidden");
        monto.focus();
        return;
      }
      err.classList.add("hidden");
      VB.track("msi_consulta", {
        tratamiento: r.t.nombre,
        meses: r.m
      });
      VB.openWA(NUM, VB.fill(cfg.mensaje || "Hola, me interesa {tratamiento} a {meses} meses sin intereses.", {
        tratamiento: VB.minus(r.t.nombre),
        monto: mxn(r.monto),
        meses: r.m,
        mensualidad: mxn(r.monto / r.m)
      }), "financiamiento");
    });
    calcular();
  }, "los meses sin intereses");
  const comp = document.getElementById("comparador");
  if (comp) comp.querySelector("input").addEventListener("input", ev => {
    comp.style.setProperty("--corte", ev.target.value + "%");
    VB.trackUnaVez("antes_despues", {});
  });
  const agenda = document.getElementById("agenda");
  if (agenda) VB.seguro(() => {
    agenda.addEventListener("change", ev => {
      if (ev.target.name !== "dia") return;
      document.getElementById("agenda-turnos").innerHTML = chipsTurno(turnosDeIso(ev.target.value));
    });
    agenda.addEventListener("submit", ev => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(agenda).entries());
      if (!d.turno) {
        document.getElementById("agenda-turnos").querySelector("p, input")?.focus();
        return;
      }
      const dia = DIAS.find(x => x.iso === d.dia);
      let trat = String(d.tratamiento || "");
      if (/^otro$/i.test(trat)) trat = "valoración general";
      const texto = VB.fill(M.cita, {
        tratamiento: VB.minus(trat),
        dia: dia ? dia.texto : VB.minus(d.dia),
        turno: VB.minus(d.turno)
      });
      VB.track("cita_enviada", {
        tratamiento: trat,
        origen: "agenda"
      });
      VB.openWA(NUM, texto, "agenda");
    });
  }, "la agenda");
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-agendar]");
    if (!b || !agenda) return;
    const sel = agenda.querySelector("[name=tratamiento]");
    let op = [ ...sel.options ].find(o => o.value.toLowerCase() === b.dataset.agendar.toLowerCase());
    if (!op) {
      op = new Option(b.dataset.agendar);
      sel.insertBefore(op, sel.options[sel.options.length - 1] || null);
    }
    sel.value = op.value;
    agenda.scrollIntoView({
      behavior: VB.suave,
      block: "start"
    });
    setTimeout(() => sel.focus({
      preventScroll: true
    }), VB.reduceMotion ? 0 : 400);
  });
  VB.rastrearClicsWA();
  VB.activarMenuMovil();
  VB.icons();
  document.body.classList.add("listo");
  VB.jsonld({
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: N.nombre,
    description: S.hero && S.hero.subtitulo || "",
    url: location.href.split(/[?#]/)[0],
    telephone: "+" + String(NUM || "").replace(/\D/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: N.direccion,
      addressLocality: "León",
      addressRegion: "Guanajuato",
      addressCountry: "MX"
    },
    openingHoursSpecification: VB.horarioLD(HS)
  });
  if (C.bot) {
    C.bot.variables = Object.assign({
      negocio: N.nombre,
      direccion: N.direccion,
      horario: horarioTexto,
      mapsUrl: N.mapsUrl
    }, C.bot.variables || {});
    if (HS) C.bot.fuentes = Object.assign({
      dias: () => DIAS.map(d => ({
        texto: d.etiqueta + (d.sub ? " (" + d.sub + ")" : ""),
        valor: d.texto,
        extra: {
          _dia: d.iso
        }
      })),
      turnos: v => turnosDeIso(v._dia).map(t => ({
        texto: t.nombre + (t.rango ? " (" + t.rango + ")" : ""),
        valor: VB.minus(t.nombre)
      }))
    }, C.bot.fuentes || {});
    VB.Bot(C.bot, NUM);
  }
})();
