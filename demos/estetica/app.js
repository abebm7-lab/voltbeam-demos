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
    general: "Hola, quiero información de {negocio}.",
    cita: "Hola{soy}, quiero agendar {servicio} con {estilista} {dia}, en la {turno}.",
    paquete: "Hola, me interesa el paquete {paquete} ({precio}).",
    reagendar: "Hola, necesito reagendar o cancelar mi cita."
  }, C.contacto.mensajes || {});
  const e = VB.esc;
  const ZONA = C.zonaHoraria || VB.zona;
  const T = Object.assign({
    menu: "Menú",
    servicio: "Servicio",
    conQuien: "Con quién",
    dia: "Día",
    turno: "Horario",
    tuNombre: "Tu nombre (opcional)",
    sinDias: "No hay días disponibles con esa combinación. Prueba con otra persona o sin preferencia.",
    sinTurnos: "Ese día ya no quedan horarios para este servicio. Elige otro día.",
    agendar: "Agendar",
    agendarCon: "Agendar con {nombre}",
    desde: "desde",
    aprox: "aprox.",
    paquetes: "Paquetes",
    ejemplo: "Ejemplo",
    equipoEjemplo: "Perfiles de ejemplo",
    sumarSello: "Sumar una visita",
    reiniciarSellos: "Empezar de nuevo",
    premioListo: "¡Premio listo!",
    escribir: "Escribir por WhatsApp",
    llamar: "Llamar",
    abiertoAhora: "Abierto ahora",
    cerrado: "Cerrado",
    trabaja: "Trabaja"
  }, C.textos || {});
  VB.applyColors(C.colores);
  VB.injectCSS();
  VB.analytics(C.analitica);
  const mxn = n => "$" + Number(n || 0).toLocaleString("es-MX");
  const duracionTxt = min => {
    min = Number(min) || 0;
    if (!min) return "";
    const h = Math.floor(min / 60), m = min % 60;
    return (h ? h + " h" : "") + (h && m ? " " : "") + (m ? m + " min" : "");
  };
  const CATS = (S.servicios && S.servicios.categorias || []).filter(c => c && c.nombre);
  const SERVS = [];
  CATS.forEach(cat => (cat.lista || []).forEach(s => {
    if (s && s.nombre) SERVS.push(Object.assign({}, s, {
      categoria: cat.nombre,
      duracion: Number(s.duracion) || 60
    }));
  }));
  const PAQS = (S.paquetes && S.paquetes.activo && S.paquetes.lista || []).filter(p => p && p.nombre).map(p => Object.assign({}, p, {
    categoria: "Paquetes",
    duracion: Number(p.duracion) || 120,
    esPaquete: true
  }));
  const OPCIONES = SERVS.concat(PAQS);
  const buscarServ = nombre => OPCIONES.find(s => s.nombre === nombre) || null;
  const EQUIPO = (S.equipo && S.equipo.activo && S.equipo.lista || []).filter(p => p && p.nombre);
  const iniciales = n => String(n || "").split(/\s+/).filter(Boolean).slice(0, 2).map(x => x.charAt(0).toUpperCase()).join("");
  const equipoPara = serv => EQUIPO.filter(p => !serv || serv.esPaquete || !(p.categorias && p.categorias.length) || p.categorias.includes(serv.categoria));
  const diasTxt = dias => {
    const orden = [ 1, 2, 3, 4, 5, 6, 0 ].filter(d => (dias || []).includes(d));
    if (!orden.length) return "";
    const idx = orden.map(d => [ 1, 2, 3, 4, 5, 6, 0 ].indexOf(d));
    const seguidos = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
    return seguidos && orden.length > 2 ? VB.DIAS_CORTOS[orden[0]] + " a " + VB.DIAS_CORTOS[orden[orden.length - 1]].toLowerCase() : orden.map(d => VB.DIAS_CORTOS[d]).join(", ");
  };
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
  const SIN_PREF = agendaCfg.sinPreferencia || "Sin preferencia";
  const turnosDelDia = (fecha, dur) => {
    if (!HS) return TURNOS.map(t => ({
      nombre: t.nombre,
      rango: ""
    }));
    dur = Math.max(30, Number(dur) || 60);
    const esHoy = VB.iso(fecha) === VB.iso(ahora.fecha);
    const out = [];
    TURNOS.forEach(t => {
      VB.turnosDe(HS, fecha.getDay()).some(a => {
        let ini = Math.max(a.abre, VB.aMin(t.desde));
        const fin = Math.min(a.cierra, VB.aMin(t.hasta));
        if (esHoy) ini = Math.max(ini, Math.ceil((ahora.min + 60) / 30) * 30);
        if (fin - ini < 30 || a.cierra - ini < dur) return false;
        out.push({
          nombre: t.nombre,
          rango: VB.hora12(VB.aHHMM(ini)).replace(/ [ap]\.m\./, "") + " a " + VB.hora12(VB.aHHMM(fin))
        });
        return true;
      });
    });
    return out;
  };
  const diasPara = (persona, dur) => {
    const out = [];
    for (let i = 0; i < 28 && out.length < (agendaCfg.diasAMostrar || 6); i++) {
      const f = VB.sumarDias(ahora.fecha, i);
      if (persona && persona.dias && !persona.dias.includes(f.getDay())) continue;
      if (HS && !turnosDelDia(f, dur).length) continue;
      out.push({
        iso: VB.iso(f),
        fecha: f,
        etiqueta: i === 0 ? "Hoy" : i === 1 ? "Mañana" : VB.DIAS_CORTOS[f.getDay()] + " " + f.getDate(),
        sub: i <= 1 ? VB.DIAS_CORTOS[f.getDay()] + " " + f.getDate() : "",
        texto: (i === 0 ? "hoy " : i === 1 ? "mañana " : "el ") + VB.fechaLarga(f)
      });
    }
    return out;
  };
  const isoAFecha = iso => {
    const [y, m, d] = String(iso).split("-").map(Number);
    return new Date(y, m - 1, d);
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
  const rangoDia = d => HS ? VB.turnosDe(HS, d).map(t => VB.hora12(t.txtAbre) + " a " + VB.hora12(t.txtCierra)).join(" y ") : "";
  const horarioHoyFrase = (() => {
    const r = rangoDia(ahora.dia);
    if (r) return "Hoy abrimos de " + r + (/\.$/.test(r) ? "" : ".");
    const p = HS && VB.proximaApertura(HS, ahora.dia, ahora.min);
    return "Hoy no abrimos" + (p ? "; te esperamos " + (p.enDias === 1 ? "mañana " : "el " + VB.DIAS[p.dia] + " ") + VB.aLas(p.turno.txtAbre) : "") + ".";
  })();
  const BTN = {
    primario: "inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-full bg-acento text-white font-medium text-[17px] tracking-wide hover:brightness-110 active:scale-[.98] transition",
    secundario: "inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-full border border-texto/70 text-texto font-medium text-[17px] hover:bg-texto hover:text-fondo active:scale-[.98] transition",
    texto: "inline-flex items-center gap-1.5 min-h-11 text-acento font-medium hover:underline underline-offset-4"
  };
  const wa = (texto, mensaje, origen, estilo, icono) => '<a href="' + e(VB.waUrl(NUM, mensaje)) + '" target="_blank" rel="noopener" data-origen="' + e(origen) + '" class="' + BTN[estilo || "primario"] + '">' + '<i data-lucide="' + e(icono || "message-circle") + '" class="w-5 h-5"></i><span>' + e(texto) + "</span></a>";
  const wrap = (id, contenido, extra) => '<section id="' + id + '" class="px-5 sm:px-8 py-16 sm:py-24 ' + (extra || "") + '"><div class="mx-auto max-w-6xl">' + contenido + "</div></section>";
  const titulo = (t, sub, centrado) => '<div class="' + (centrado ? "text-center mx-auto" : "") + ' max-w-2xl">' + '<span class="block w-12 h-px bg-acento ' + (centrado ? "mx-auto" : "") + '"></span>' + '<h2 class="mt-5 font-display text-[2.2rem] leading-[1.08] sm:text-[3.2rem] text-balance">' + e(t) + "</h2>" + (sub ? '<p class="mt-3 text-lg text-textoSuave">' + e(sub) + "</p>" : "") + "</div>";
  const insigniaEjemplo = C.modoDemo ? '<span class="inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.12em] rounded-full border border-acento/40 text-acento px-2.5 py-0.5">' + e(T.ejemplo) + "</span>" : "";
  const arco = (p, tam) => p.foto ? '<img src="' + e(p.foto) + '" alt="' + e(p.nombre) + '" class="' + tam + ' object-cover rounded-t-full rounded-b-xl">' : '<span class="' + tam + ' rounded-t-full rounded-b-xl bg-acentoSuave text-acento grid place-items-center font-display" aria-hidden="true">' + e(iniciales(p.nombre)) + "</span>";
  const chip = (nombre, valor, etiqueta, sub, marcado, avatar) => '<label class="cursor-pointer"><input type="radio" name="' + nombre + '" value="' + e(valor) + '" class="peer sr-only"' + (marcado ? " checked" : "") + ">" + '<span class="flex items-center justify-center gap-2 min-h-11 min-w-[4.5rem] rounded-full border border-textoSuave/45 bg-superficie ' + (avatar ? "pl-1.5 pr-4" : "px-4") + ' py-1.5 text-[15px] font-medium leading-tight peer-checked:border-acento peer-checked:bg-acento peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-acento transition">' + (avatar || "") + '<span class="flex flex-col items-center">' + e(etiqueta) + (sub ? '<span class="text-xs font-normal opacity-80">' + e(sub) + "</span>" : "") + "</span>" + "</span></label>";
  const MV = window.VBM || {
    activo: false,
    completo: false,
    observar() {},
    alEntrar() {},
    barra() {}
  };
  const R = {};
  R.avisoDemo = s => '<aside aria-label="Aviso de demostración" class="bg-texto text-white text-sm">' + '<div class="mx-auto max-w-6xl px-2 sm:px-6 flex items-center gap-1">' + '<a href="../../" class="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-3 opacity-90 hover:opacity-100 shrink-0" aria-label="Volver a VoltBeam"><i data-lucide="arrow-left" class="w-4 h-4"></i><span class="hidden sm:inline">VoltBeam</span></a>' + '<p class="flex-1 truncate opacity-90"><span class="sm:hidden">Demo VoltBeam</span><span class="hidden sm:inline">' + e(s.texto) + "</span></p>" + '<button type="button" data-compartir class="shrink-0 inline-flex items-center gap-1.5 min-h-11 min-w-11 justify-center px-3 font-semibold" aria-label="Compartir esta demo"><i data-lucide="share-2" class="w-4 h-4"></i><span class="hidden sm:inline">Compartir</span></button>' + '<a href="' + e(VB.waUrl(s.numero, s.mensaje)) + '" target="_blank" rel="noopener" data-origen="aviso-demo" class="shrink-0 inline-flex items-center min-h-11 px-3 font-semibold underline underline-offset-4">' + e(s.enlaceTexto) + "</a>" + "</div>" + "</aside>";
  R.menu = s => {
    const links = s.links || [];
    return '<header class="sticky top-0 z-50 bg-fondo/95 backdrop-blur border-b border-linea">' + '<nav class="mx-auto max-w-6xl h-16 px-3 sm:px-8 flex items-center gap-2 sm:gap-7" aria-label="Principal">' + '<a href="#inicio" class="flex items-center gap-2.5 mr-auto min-w-0 min-h-11 px-1 sm:px-2"><span class="w-8 h-10 rounded-t-full rounded-b-md bg-acento text-white grid place-items-center font-display text-sm shrink-0" aria-hidden="true">' + e(iniciales(N.nombre)) + '</span><span class="font-display text-[15px] sm:text-xl uppercase tracking-[0.06em] sm:tracking-[0.14em] truncate">' + e(N.nombre) + "</span></a>" + '<div class="hidden md:flex items-center gap-7 text-[15px] text-textoSuave">' + links.map(l => '<a class="hover:text-texto" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + (links.length ? '<button type="button" data-menu-boton aria-expanded="false" aria-controls="menu-movil" class="md:hidden w-11 h-11 grid place-items-center rounded-full" aria-label="' + e(T.menu) + '"><i data-lucide="menu" class="w-6 h-6"></i></button>' : "") + '<a href="#agenda" class="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-acento text-white text-sm font-medium hover:brightness-110 shrink-0"><i data-lucide="calendar-check" class="w-4 h-4"></i>' + e(s.boton || "Agendar") + "</a>" + "</nav>" + '<div id="menu-movil" data-menu-panel hidden class="md:hidden border-t border-linea px-3 pb-3 bg-fondo">' + links.map(l => '<a class="flex items-center h-12 px-2 text-lg border-b border-linea last:border-0" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + "</header>";
  };
  const paso = (n, clave, tituloPaso, cuerpo) => '<div class="border-b border-linea" data-paso="' + clave + '">' + '<button type="button" data-abrir-paso="' + clave + '" aria-expanded="false" aria-controls="paso-' + clave + '" class="w-full flex items-center gap-3 min-h-[3.5rem] py-2 text-left">' + '<span data-num class="w-7 h-7 rounded-full border border-acento/50 text-acento grid place-items-center text-sm font-medium shrink-0 transition-colors">' + n + "</span>" + '<span class="flex-1 min-w-0"><span class="block text-xs uppercase tracking-[0.14em] text-textoSuave">' + e(tituloPaso) + '</span><span class="block truncate font-medium" data-valor="' + clave + '"></span></span>' + '<i data-lucide="chevron-down" class="w-5 h-5 text-textoSuave transition-transform" data-flecha></i>' + "</button>" + '<div id="paso-' + clave + '" class="pb-4" hidden>' + cuerpo + "</div>" + "</div>";
  R.hero = s => {
    const a = s.agenda || {};
    const st = estadoAhora();
    const grupos = CATS.map(cat => '<optgroup label="' + e(cat.nombre) + '">' + SERVS.filter(x => x.categoria === cat.nombre).map(x => "<option>" + e(x.nombre) + "</option>").join("") + "</optgroup>").join("") + (PAQS.length ? '<optgroup label="' + e(T.paquetes) + '">' + PAQS.map(p => "<option>" + e(p.nombre) + "</option>").join("") + "</optgroup>" : "");
    return '<section id="inicio" class="px-5 sm:px-8 pt-7 pb-16 sm:pt-16 sm:pb-24">' + '<div class="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_.95fr] gap-8 lg:gap-16 items-center">' + "<div>" + '<p class="flex flex-wrap items-center gap-x-3 gap-y-2 text-textoSuave"><span class="uppercase tracking-[0.18em] text-sm">' + e(N.giro) + " · " + e(N.ciudad) + "</span>" + (st ? '<span class="inline-flex items-center gap-1.5 rounded-full border border-linea bg-superficie px-2.5 py-0.5 text-sm text-texto"><span class="w-2 h-2 rounded-full ' + (st.abierto ? "bg-[#16A34A]" : "bg-textoSuave/60") + '"></span>' + e(st.texto) + "</span>" : "") + "</p>" + '<h1 class="mt-4 sm:mt-5 font-display text-[2.6rem] leading-[1.02] sm:text-[4.6rem] tracking-[-0.01em] text-balance">' + e(s.titulo) + "</h1>" + '<p class="mt-3 sm:mt-5 text-base sm:text-xl text-textoSuave max-w-xl leading-relaxed">' + e(s.subtitulo) + "</p>" + (EQUIPO.length ? '<div class="mt-5 sm:mt-8 flex items-center gap-3"><div class="flex -space-x-2">' + EQUIPO.slice(0, 5).map(p => arco(p, "w-9 h-11 text-sm ring-2 ring-fondo")).join("") + '</div><p class="text-sm text-textoSuave">' + EQUIPO.length + " estilistas y barberos" + (C.modoDemo ? " (de ejemplo)" : "") + "</p></div>" : "") + "</div>" + '<form id="agenda" class="relative min-w-0 rounded-t-[11rem] rounded-b-[2rem] bg-superficie border border-linea px-6 pt-10 pb-7 sm:px-9 sm:pt-12 sm:pb-9 shadow-[0_40px_70px_-40px_rgb(var(--c-acento)/.45)]" novalidate>' + '<div class="flex justify-center" data-mv="aparecer" aria-hidden="true"><svg viewBox="0 0 124 48" class="w-28 h-auto text-acento" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' + '<circle cx="14" cy="14" r="8.5" pathLength="1" data-trazo/><circle cx="14" cy="34" r="8.5" pathLength="1" data-trazo/>' + '<path d="M21 30L68 10M21 18L68 38" pathLength="1" data-trazo style="--mv-delay:.25s"/><circle cx="40" cy="24" r="1.8" fill="currentColor" stroke="none"/>' + '<path d="M80 12h36v8H80zM84 20v15M89 20v15M94 20v15M99 20v15M104 20v15M109 20v15M114 20v15" pathLength="1" data-trazo style="--mv-delay:.5s"/>' + "</svg></div>" + '<h2 class="mt-2 text-center font-display text-[1.9rem] leading-tight">' + e(a.titulo || "Agenda tu cita") + "</h2>" + '<div class="mt-5 border-t border-linea">' + paso(1, "servicio", T.servicio, '<label class="block"><span class="sr-only">' + e(T.servicio) + '</span><div class="relative"><select name="servicio" class="w-full h-12 appearance-none rounded-2xl border border-textoSuave/45 bg-fondo px-4 pr-10 text-[16px] focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25">' + grupos + '</select><i data-lucide="chevron-down" class="w-5 h-5 absolute right-3 top-3.5 text-textoSuave pointer-events-none"></i></div></label>' + '<p id="agenda-resumen" class="mt-2 text-sm text-textoSuave" aria-live="polite"></p>') + (EQUIPO.length ? paso(2, "estilista", T.conQuien, '<fieldset class="min-w-0"><legend class="sr-only">' + e(T.conQuien) + '</legend><div id="agenda-equipo" class="flex flex-wrap gap-2"></div></fieldset>') : "") + paso(EQUIPO.length ? 3 : 2, "dia", T.dia, '<fieldset class="min-w-0"><legend class="sr-only">' + e(T.dia) + '</legend><div id="agenda-dias" class="flex flex-wrap gap-2"></div></fieldset>') + paso(EQUIPO.length ? 4 : 3, "turno", T.turno, '<fieldset class="min-w-0"><legend class="sr-only">' + e(T.turno) + '</legend><div id="agenda-turnos" class="flex flex-wrap gap-2"></div></fieldset>') + "</div>" + '<p id="agenda-frase" class="mt-5 rounded-2xl bg-acentoSuave/60 px-4 py-3 text-center font-display text-lg leading-snug" aria-live="polite"></p>' + '<label class="block mt-5"><span class="text-sm font-medium text-textoSuave">' + e(T.tuNombre) + '</span><input name="nombre" autocomplete="given-name" maxlength="40" placeholder="Para apartar a tu nombre" class="mt-2 w-full h-12 rounded-2xl border border-textoSuave/45 bg-fondo px-4 text-[16px] focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25"></label>' + '<p id="agenda-error" class="hidden mt-4 text-sm font-semibold text-[#B42318]" role="alert"></p>' + '<button type="submit" class="' + BTN.primario + ' w-full mt-6"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(a.boton || "Pedir cita por WhatsApp") + "</button>" + '<p class="mt-3 text-sm text-textoSuave text-center">' + e(a.nota || "") + "</p>" + "</form>" + "</div>" + "</section>";
  };
  R.servicios = s => wrap("servicios", titulo(s.titulo, s.subtitulo) + (C.modoDemo ? '<p class="mt-4">' + insigniaEjemplo + ' <span class="text-sm text-textoSuave">Precios de ejemplo.</span></p>' : "") + '<div class="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12" data-mv-hijos="subir" data-mv-paso="160">' + CATS.map(cat => "<div>" + '<h3 class="font-display text-2xl pb-3 border-b border-texto/80">' + e(cat.nombre) + "</h3>" + "<ul>" + SERVS.filter(x => x.categoria === cat.nombre).map(x => '<li class="py-4 border-b border-linea">' + '<div class="flex items-baseline gap-2"><span class="font-medium text-[17px]">' + e(x.nombre) + '</span><span class="flex-1 border-b border-dotted border-textoSuave/50 translate-y-[-4px]" aria-hidden="true"></span><span class="text-sm text-textoSuave">' + e(T.desde) + '</span> <span class="font-semibold tabular-nums">' + mxn(x.precio) + "</span></div>" + '<div class="mt-1 flex items-center justify-between gap-3"><p class="text-sm text-textoSuave">' + e(duracionTxt(x.duracion)) + (x.descripcion ? " · " + e(x.descripcion) : "") + "</p>" + '<button type="button" data-agendar="' + e(x.nombre) + '" class="' + BTN.texto + ' text-sm shrink-0" aria-label="' + e(T.agendar + " " + x.nombre) + '"><i data-lucide="calendar-plus" class="w-4 h-4"></i>' + e(T.agendar) + "</button></div>" + "</li>").join("") + "</ul>" + "</div>").join("") + "</div>");
  R.equipo = s => wrap("equipo", '<div class="flex flex-wrap items-end justify-between gap-4">' + titulo(s.titulo, s.subtitulo) + (C.modoDemo ? '<p class="flex items-center gap-2 text-sm text-textoSuave">' + insigniaEjemplo + e(T.equipoEjemplo) + "</p>" : "") + "</div>" + '<ul class="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-10" data-mv-hijos="voltear" data-mv-paso="110">' + EQUIPO.map(p => '<li class="flex flex-col items-center text-center">' + arco(p, "w-28 h-36 sm:w-32 sm:h-40 text-4xl") + '<h3 class="mt-4 font-display text-2xl">' + e(p.nombre) + "</h3>" + '<p class="text-sm text-acento font-medium">' + e(p.rol || "") + "</p>" + (p.dias && p.dias.length ? '<p class="mt-1 text-xs uppercase tracking-[0.12em] text-textoSuave">' + e(diasTxt(p.dias)) + "</p>" : "") + (p.texto ? '<p class="mt-2 text-[15px] text-textoSuave leading-snug">' + e(p.texto) + "</p>" : "") + '<button type="button" data-estilista="' + e(p.nombre) + '" class="' + BTN.texto + ' text-[15px] mt-1"><i data-lucide="calendar-plus" class="w-4 h-4"></i>' + e(VB.fill(T.agendarCon, {
    nombre: p.nombre
  })) + "</button>" + "</li>").join("") + "</ul>", "bg-superficie border-y border-linea");
  R.paquetes = s => wrap("paquetes", titulo(s.titulo, s.subtitulo, true) + '<div class="mt-12 grid md:grid-cols-3 gap-5 items-stretch" data-mv-hijos="escala" data-mv-paso="140">' + PAQS.map(p => '<article class="flex flex-col rounded-t-[7rem] rounded-b-3xl px-6 pt-12 pb-7 text-center ' + (p.destacado ? "bg-acento text-white" : "bg-superficie border border-linea") + '">' + '<h3 class="font-display text-[1.75rem] leading-tight">' + e(p.nombre) + "</h3>" + '<p class="mt-2 text-2xl font-semibold tabular-nums">' + e(p.precio || "") + "</p>" + (p.duracion ? '<p class="text-sm ' + (p.destacado ? "text-white/85" : "text-textoSuave") + '">' + e(T.aprox) + " " + e(duracionTxt(p.duracion)) + "</p>" : "") + '<ul class="mt-6 space-y-2.5 text-left flex-1">' + (p.incluye || []).map(x => '<li class="flex gap-2.5"><i data-lucide="check" class="w-5 h-5 shrink-0 ' + (p.destacado ? "text-acentoSuave" : "text-acento") + '"></i><span>' + e(x) + "</span></li>").join("") + "</ul>" + (p.nota ? '<p class="mt-4 text-sm ' + (p.destacado ? "text-white/85" : "text-textoSuave") + '">' + e(p.nota) + "</p>" : "") + '<button type="button" data-agendar="' + e(p.nombre) + '" class="mt-6 inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full font-medium transition ' + (p.destacado ? "bg-white text-acento hover:bg-white/90" : "border border-acento text-acento hover:bg-acento hover:text-white") + '"><i data-lucide="calendar-plus" class="w-5 h-5"></i>' + e(s.boton || "Agendar este paquete") + "</button>" + "</article>").join("") + "</div>" + (C.modoDemo ? '<p class="mt-6 text-center text-sm text-textoSuave">' + insigniaEjemplo + " Paquetes y precios de ejemplo.</p>" : ""));
  R.lealtad = s => {
    const n = Math.min(12, Math.max(3, Number(s.visitas) || 6));
    return wrap("lealtad", '<div class="grid lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-16 items-center">' + "<div>" + titulo(s.titulo, s.texto) + (s.nota ? '<p class="mt-5 flex flex-wrap items-center gap-2 text-sm text-textoSuave">' + insigniaEjemplo + e(s.nota) + "</p>" : "") + "</div>" + '<div id="tarjeta-lealtad" data-visitas="' + n + '" class="relative rounded-[1.75rem] bg-acento text-white p-6 sm:p-8 shadow-[0_30px_60px_-30px_rgb(var(--c-acento)/.8)] overflow-hidden">' + '<div class="absolute -right-10 -top-24 w-44 h-56 rounded-t-full border border-b-0 border-white/15 pointer-events-none" aria-hidden="true"></div>' + '<div class="relative flex items-start justify-between gap-4"><p class="font-display text-2xl uppercase tracking-[0.14em]">' + e(N.nombre) + '</p><span class="text-[11px] uppercase tracking-[0.14em] rounded-full border border-white/40 px-2.5 py-0.5">' + e(T.ejemplo) + "</span></div>" + '<ol class="relative mt-7 grid grid-cols-6 gap-2 sm:gap-3" aria-label="Sellos de la tarjeta">' + Array.from({
      length: n
    }, (_, i) => '<li data-sello="' + i + '" class="aspect-square rounded-full border-2 border-dashed border-white/50 grid place-items-center transition" aria-label="Visita ' + (i + 1) + '"><i data-lucide="' + (i === n - 1 ? "gift" : "scissors") + '" class="w-4 h-4 sm:w-5 sm:h-5 opacity-60"></i></li>').join("") + "</ol>" + '<p class="relative mt-5 text-white/90" data-premio aria-live="polite">' + e(s.premio || "") + "</p>" + '<button type="button" data-sellar class="relative mt-5 inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white text-acento font-medium"><i data-lucide="plus" class="w-4 h-4"></i><span>' + e(T.sumarSello) + "</span></button>" + "</div>" + "</div>");
  };
  R.politicas = s => wrap("politicas", titulo(s.titulo) + '<div class="mt-10 grid md:grid-cols-3 gap-6" data-mv-hijos="subir" data-mv-paso="120">' + (s.lista || []).map(p => '<div class="rounded-3xl bg-superficie border border-linea p-6">' + '<span class="w-11 h-11 rounded-full bg-acentoSuave text-acento grid place-items-center"><i data-lucide="' + e(p.icono || "info") + '" class="w-5 h-5"></i></span>' + '<h3 class="mt-4 font-display text-xl">' + e(p.titulo) + "</h3>" + '<p class="mt-2 text-textoSuave leading-relaxed">' + e(p.texto) + "</p>" + "</div>").join("") + "</div>" + (s.boton ? '<div class="mt-8">' + wa(s.boton, M.reagendar, "reagendar", "secundario", "calendar-days") + "</div>" : ""), "border-t border-linea");
  R.ubicacion = s => {
    const orden = [ 1, 2, 3, 4, 5, 6, 0 ];
    return wrap("ubicacion", '<div class="rounded-[2rem] bg-superficie border border-linea p-6 sm:p-10 grid md:grid-cols-2 gap-8">' + "<div>" + titulo(s.titulo) + '<p class="mt-5 flex gap-3 text-lg"><i data-lucide="map-pin" class="w-5 h-5 text-acento mt-1"></i>' + e(N.direccion) + "</p>" + '<div class="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">' + '<a href="' + e(N.mapsUrl) + '" target="_blank" rel="noopener" class="' + BTN.secundario + '"><i data-lucide="navigation" class="w-5 h-5"></i>' + e(s.botonMaps || "Cómo llegar") + "</a>" + wa(T.escribir, VB.fill(M.general, {
      negocio: N.nombre
    }), "ubicacion", "secundario") + (N.telefono ? '<a href="tel:' + e(N.telefono) + '" class="' + BTN.secundario + '"><i data-lucide="phone" class="w-5 h-5"></i>' + e(T.llamar) + "</a>" : "") + "</div>" + "</div>" + '<dl class="divide-y divide-linea border-y border-linea self-start">' + orden.map(d => {
      const r = rangoDia(d);
      return '<div class="flex justify-between gap-4 py-3 ' + (d === ahora.dia ? "font-semibold" : "") + '"><dt><span class="capitalize">' + VB.DIAS[d] + "</span>" + (d === ahora.dia ? " (hoy)" : "") + '</dt><dd class="text-right ' + (d === ahora.dia ? "" : "text-textoSuave") + '">' + (r || "Cerrado") + "</dd></div>";
    }).join("") + "</dl>" + "</div>");
  };
  R.ctaFinal = s => '<section class="px-5 sm:px-8 pb-16 sm:pb-24"><div class="mx-auto max-w-6xl rounded-t-[12rem] sm:rounded-t-[20rem] rounded-b-[2rem] bg-acento text-white px-6 pt-20 pb-12 sm:px-16 sm:pt-28 sm:pb-16 text-center">' + '<h2 class="font-display text-[2.2rem] leading-[1.08] sm:text-6xl max-w-3xl mx-auto text-balance">' + e(s.titulo) + "</h2>" + '<a href="#agenda" class="mt-8 inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-full bg-white text-acento font-medium text-[17px] hover:bg-white/90 active:scale-[.98] transition w-full sm:w-auto"><i data-lucide="calendar-check" class="w-5 h-5"></i>' + e(s.boton) + "</a>" + "</div></section>";
  R.footer = () => '<footer class="px-5 sm:px-8 pb-28 sm:pb-12 pt-4"><div class="mx-auto max-w-6xl border-t border-linea pt-8 flex flex-col sm:flex-row gap-4 justify-between text-sm text-textoSuave">' + '<p class="font-display text-base uppercase tracking-[0.14em] text-texto">' + e(N.nombre) + "</p>" + "<p>" + e(N.direccion) + "</p>" + '<p>Sitio por <a href="../../" class="font-semibold text-texto hover:text-acento">VoltBeam</a></p>' + "</div></footer>";
  const activo = n => S[n] && S[n].activo;
  let html = C.modoDemo && S.avisoDemo ? VB.seguro(() => R.avisoDemo(S.avisoDemo), "la barra de demo") : "";
  html += activo("menu") ? VB.seguro(() => R.menu(S.menu), "el menú") : "";
  html += "<main>" + VB.secciones(C.orden, R, S) + "</main>";
  html += VB.seguro(R.footer, "el pie de página");
  if (activo("hero") && window.VBM && S.hero.barraMovil !== false) html += '<div id="barra-movil" class="mv-barra lg:hidden fixed z-[55] inset-x-0 bottom-0 px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] bg-fondo/90 backdrop-blur border-t border-linea" aria-hidden="true"><a href="#agenda" class="' + BTN.primario + ' w-full"><i data-lucide="calendar-check" class="w-5 h-5"></i>' + e(S.menu && S.menu.boton || "Agendar") + "</a></div>";
  document.getElementById("app").innerHTML = html;
  const agenda = document.getElementById("agenda");
  if (agenda) VB.seguro(() => {
    const sel = agenda.querySelector("[name=servicio]");
    const cajaEq = document.getElementById("agenda-equipo");
    const cajaDias = document.getElementById("agenda-dias");
    const cajaTurnos = document.getElementById("agenda-turnos");
    const err = document.getElementById("agenda-error");
    const marcado = n => {
      const i = agenda.querySelector('[name="' + n + '"]:checked');
      return i ? i.value : "";
    };
    const servActual = () => buscarServ(sel.value) || OPCIONES[0] || {
      nombre: sel.value,
      duracion: 60
    };
    const personaActual = () => EQUIPO.find(p => p.nombre === marcado("estilista")) || null;
    let dias = [];
    const pintarTurnos = () => {
      const iso = marcado("dia"), previo = marcado("turno");
      const lista = iso ? turnosDelDia(isoAFecha(iso), servActual().duracion) : [];
      cajaTurnos.innerHTML = lista.length ? lista.map((t, i) => chip("turno", t.nombre, t.nombre, t.rango, previo ? t.nombre === previo : i === 0)).join("") : '<p class="text-sm text-textoSuave">' + e(T.sinTurnos) + "</p>";
      if (previo && !lista.some(t => t.nombre === previo) && lista.length) cajaTurnos.querySelector("input").checked = true;
    };
    const pintarDias = () => {
      const previo = marcado("dia");
      dias = diasPara(personaActual(), servActual().duracion);
      cajaDias.innerHTML = dias.length ? dias.map((d, i) => chip("dia", d.iso, d.etiqueta, d.sub, previo ? d.iso === previo : i === 0)).join("") : '<p class="text-sm text-textoSuave">' + e(T.sinDias) + "</p>";
      if (dias.length && !marcado("dia")) cajaDias.querySelector("input").checked = true;
      pintarTurnos();
    };
    const pintarEquipo = () => {
      if (!cajaEq) return;
      const previo = marcado("estilista");
      const lista = equipoPara(servActual());
      cajaEq.innerHTML = chip("estilista", "", SIN_PREF, "", !previo || !lista.some(p => p.nombre === previo)) + lista.map(p => chip("estilista", p.nombre, p.nombre, "", p.nombre === previo, arco(p, "w-7 h-8 text-xs"))).join("");
    };
    const pintarResumen = () => {
      const s = servActual();
      document.getElementById("agenda-resumen").textContent = [ s.duracion ? T.aprox.charAt(0).toUpperCase() + T.aprox.slice(1) + " " + duracionTxt(s.duracion) : "", s.esPaquete ? s.precio : s.precio ? T.desde + " " + mxn(s.precio) : "" ].filter(Boolean).join(" · ");
    };
    const pasos = [ ...agenda.querySelectorAll("[data-paso]") ];
    const frase = document.getElementById("agenda-frase");
    let abierto = null, puntero = 0;
    const abrir = (clave, enfocar) => {
      abierto = clave;
      pasos.forEach(p => {
        const on = p.dataset.paso === clave, cuerpo = p.querySelector("[id^='paso-']"), cab = p.querySelector("[data-abrir-paso]");
        cuerpo.hidden = !on;
        cab.setAttribute("aria-expanded", String(on));
        cab.lastElementChild.style.transform = on ? "rotate(180deg)" : "";
        const num = cab.querySelector("[data-num]");
        num.classList.toggle("bg-acento", on);
        num.classList.toggle("text-white", on);
        if (on && MV.activo && cuerpo.animate) cuerpo.animate([ {
          opacity: 0,
          transform: "translateY(8px)"
        }, {
          opacity: 1,
          transform: "none"
        } ], {
          duration: 450,
          easing: "cubic-bezier(.22,1,.36,1)"
        });
        if (on && enfocar) {
          const f = cuerpo.querySelector("select, input:checked, input");
          if (f) f.focus({
            preventScroll: true
          });
        }
      });
    };
    const pintarValores = () => {
      const s = servActual(), p = personaActual(), iso = marcado("dia"), turno = marcado("turno");
      const d = dias.find(x => x.iso === iso), t = iso ? turnosDelDia(isoAFecha(iso), s.duracion).find(x => x.nombre === turno) : null;
      const pon = (k, v) => {
        const el = agenda.querySelector('[data-valor="' + k + '"]');
        if (el) el.textContent = v;
      };
      pon("servicio", s.nombre + (s.duracion ? " · " + duracionTxt(s.duracion) : ""));
      pon("estilista", p ? p.nombre : SIN_PREF);
      pon("dia", d ? d.texto.charAt(0).toUpperCase() + d.texto.slice(1) : "—");
      pon("turno", t ? t.nombre + (t.rango ? " (" + t.rango + ")" : "") : "—");
      const texto = [ s.esPaquete ? "Paquete " + s.nombre : s.nombre, "con " + (p ? p.nombre : "quien tenga lugar"), d ? d.texto : "", t ? "en la " + VB.minus(t.nombre) : "" ].filter(Boolean).join(" · ");
      if (frase.textContent !== texto) {
        frase.textContent = texto;
        if (MV.activo && frase.animate) frase.animate([ {
          opacity: .35,
          transform: "scale(.98)"
        }, {
          opacity: 1,
          transform: "none"
        } ], {
          duration: 420,
          easing: "cubic-bezier(.22,1,.36,1)"
        });
      }
    };
    const todo = () => {
      pintarResumen();
      pintarEquipo();
      pintarDias();
      pintarValores();
      err.classList.add("hidden");
    };
    agenda.addEventListener("pointerdown", ev => {
      puntero = ev.target.closest("[id^='paso-']") ? Date.now() : 0;
    });
    const siguiente = (desde, ventana) => {
      if (Date.now() - puntero > ventana) return;
      const i = pasos.findIndex(p => p.dataset.paso === desde);
      setTimeout(() => abrir(pasos[i + 1] ? pasos[i + 1].dataset.paso : null, false), 260);
    };
    pasos.forEach(p => p.querySelector("[data-abrir-paso]").addEventListener("click", () => abrir(abierto === p.dataset.paso ? null : p.dataset.paso, true)));
    agenda.addEventListener("change", ev => {
      const n = ev.target.name;
      if (n === "servicio") {
        todo();
        VB.trackUnaVez("agenda_usada", {});
        siguiente("servicio", 15e3);
      } else if (n === "estilista") {
        pintarDias();
        pintarValores();
        err.classList.add("hidden");
        siguiente("estilista", 1500);
      } else if (n === "dia") {
        pintarTurnos();
        pintarValores();
        siguiente("dia", 1500);
      } else if (n === "turno") {
        pintarValores();
        siguiente("turno", 1500);
      }
    });
    agenda.addEventListener("submit", ev => {
      ev.preventDefault();
      const iso = marcado("dia"), turno = marcado("turno");
      if (!iso || !turno) {
        err.textContent = !iso ? T.sinDias : T.sinTurnos;
        err.classList.remove("hidden");
        abrir(!iso ? "dia" : "turno", true);
        return;
      }
      err.classList.add("hidden");
      const s = servActual(), p = personaActual();
      const d = dias.find(x => x.iso === iso);
      const t = turnosDelDia(isoAFecha(iso), s.duracion).find(x => x.nombre === turno);
      const nombre = (agenda.querySelector("[name=nombre]").value || "").trim();
      const texto = VB.fill(M.cita, {
        soy: nombre ? ", soy " + nombre : "",
        servicio: (s.esPaquete ? "el paquete " + s.nombre : VB.minus(s.nombre)) + (s.duracion ? " (" + T.aprox + " " + duracionTxt(s.duracion) + ")" : ""),
        estilista: p ? p.nombre : "quien tenga lugar",
        dia: d ? d.texto : "",
        turno: VB.minus(turno) + (t && t.rango ? " (" + t.rango + ")" : "")
      });
      VB.track("cita_enviada", {
        servicio: s.nombre,
        estilista: p ? p.nombre : "",
        origen: "agenda"
      });
      VB.openWA(NUM, texto, "agenda");
    });
    todo();
    abrir("servicio", false);
    const irAgenda = foco => {
      agenda.scrollIntoView({
        behavior: VB.suave,
        block: "start"
      });
      setTimeout(() => foco.focus({
        preventScroll: true
      }), VB.reduceMotion ? 0 : 400);
    };
    document.addEventListener("click", ev => {
      const b = ev.target.closest("[data-agendar]"), est = ev.target.closest("[data-estilista]");
      if (b) {
        const op = [ ...sel.options ].find(o => o.value === b.dataset.agendar);
        if (op) {
          sel.value = op.value;
          todo();
        }
        abrir(cajaEq ? "estilista" : "dia", false);
        irAgenda(agenda.querySelector("#paso-" + (cajaEq ? "estilista" : "dia") + " input:checked") || sel);
      } else if (est && cajaEq) {
        const p = EQUIPO.find(x => x.nombre === est.dataset.estilista);
        if (p && !equipoPara(servActual()).includes(p)) {
          const s = SERVS.find(x => equipoPara(x).includes(p));
          if (s) {
            sel.value = s.nombre;
            todo();
          }
        }
        const inp = cajaEq.querySelector('[name=estilista][value="' + String(est.dataset.estilista).replace(/["\\]/g, "\\$&") + '"]');
        if (inp) {
          inp.checked = true;
          pintarDias();
          pintarValores();
          abrir("dia", false);
          irAgenda(agenda.querySelector("#paso-dia input:checked") || inp);
        }
      }
    });
  }, "la agenda");
  const tarjeta = document.getElementById("tarjeta-lealtad");
  if (tarjeta) VB.seguro(() => {
    const total = Number(tarjeta.dataset.visitas) || 6;
    let sellos = Math.min(total - 1, 3);
    const btn = tarjeta.querySelector("[data-sellar]");
    const premio = tarjeta.querySelector("[data-premio]");
    const textoPremio = premio.textContent;
    const pintar = () => {
      tarjeta.querySelectorAll("[data-sello]").forEach((li, i) => {
        const on = i < sellos;
        li.classList.toggle("bg-acentoSuave", on);
        li.classList.toggle("text-acento", on);
        li.classList.toggle("border-dashed", !on);
        li.classList.toggle("border-acentoSuave", on);
        li.setAttribute("aria-label", "Visita " + (i + 1) + (on ? ", sellada" : ""));
      });
      const listo = sellos >= total;
      premio.textContent = listo ? T.premioListo + " " + textoPremio : textoPremio;
      premio.classList.toggle("font-semibold", listo);
      btn.querySelector("span").textContent = listo ? T.reiniciarSellos : T.sumarSello;
    };
    const estampar = (i, retraso) => {
      const li = tarjeta.querySelectorAll("[data-sello]")[i];
      if (li && MV.activo && li.animate) li.animate([ {
        opacity: 0,
        transform: "scale(1.9) rotate(-18deg)"
      }, {
        opacity: 1,
        transform: "scale(.92) rotate(-4deg)",
        offset: .7
      }, {
        opacity: 1,
        transform: "none"
      } ], {
        duration: 520,
        delay: retraso || 0,
        easing: "cubic-bezier(.22,1,.36,1)",
        fill: "backwards"
      });
    };
    btn.addEventListener("click", () => {
      sellos = sellos >= total ? 0 : sellos + 1;
      pintar();
      if (sellos) estampar(sellos - 1);
      VB.trackUnaVez("lealtad_probada", {});
    });
    pintar();
    MV.alEntrar(tarjeta, () => {
      for (let i = 0; i < sellos; i++) estampar(i, 200 + i * 260);
    }, .5);
  }, "la tarjeta de lealtad");
  const barraMovil = document.getElementById("barra-movil");
  if (barraMovil) MV.barra(barraMovil, {
    despuesDe: document.getElementById("inicio"),
    ocultarEn: [ document.getElementById("ubicacion"), document.querySelector("footer") ],
    alCambiar: v => document.body.classList.toggle("vb-barra-activa", v && window.innerWidth < 1024)
  });
  MV.observar();
  VB.rastrearClicsWA();
  VB.activarMenuMovil();
  VB.icons();
  document.body.classList.add("listo");
  VB.jsonld({
    "@context": "https://schema.org",
    "@type": "BeautySalon",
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
    const pol = S.politicas && S.politicas.lista || [];
    C.bot.variables = Object.assign({
      negocio: N.nombre,
      direccion: N.direccion,
      mapsUrl: N.mapsUrl,
      horarioHoyFrase: horarioHoyFrase,
      listaPrecios: CATS.map(cat => SERVS.filter(x => x.categoria === cat.nombre).slice(0, 2).map(x => "• " + x.nombre + " " + T.desde + " " + mxn(x.precio)).join("\n")).filter(Boolean).join("\n"),
      listaPaquetes: PAQS.map(p => "• " + p.nombre + ": " + (p.precio || "") + ((p.incluye || []).length ? " (" + p.incluye.join(", ").toLowerCase() + ")" : "")).join("\n") || "por ahora no tenemos paquetes.",
      politicaCambio: pol[0] && pol[0].texto || "Avísanos con tiempo y te movemos la cita."
    }, C.bot.variables || {});
    C.bot.fuentes = Object.assign({
      servicios: () => CATS.map(cat => SERVS.filter(x => x.categoria === cat.nombre).slice(0, 2)).flat().map(x => ({
        texto: x.nombre,
        valor: VB.minus(x.nombre),
        extra: {
          _serv: x.nombre
        }
      })).concat([ {
        texto: "Otro servicio",
        valor: "un servicio (te platico por aquí)",
        extra: {
          _serv: ""
        }
      } ]),
      estilistas: v => [ {
        texto: SIN_PREF,
        valor: "quien tenga lugar",
        extra: {
          _est: ""
        }
      } ].concat(equipoPara(buscarServ(v._serv)).map(p => ({
        texto: p.nombre + (p.rol ? " · " + p.rol.split("·")[0].trim() : ""),
        valor: p.nombre,
        extra: {
          _est: p.nombre
        }
      }))),
      dias: v => diasPara(EQUIPO.find(p => p.nombre === v._est) || null, (buscarServ(v._serv) || {}).duracion).map(d => ({
        texto: d.etiqueta + (d.sub ? " (" + d.sub + ")" : ""),
        valor: d.texto,
        extra: {
          _dia: d.iso
        }
      })),
      turnos: v => (v._dia ? turnosDelDia(isoAFecha(v._dia), (buscarServ(v._serv) || {}).duracion) : []).map(t => ({
        texto: t.nombre + (t.rango ? " (" + t.rango + ")" : ""),
        valor: VB.minus(t.nombre)
      }))
    }, C.bot.fuentes || {});
    VB.Bot(C.bot, NUM);
  }
})();
