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
    cita: "Hola{soy}, quiero agendar {servicio} para {mascota} {dia}, en la {turno}.",
    urgencia: "Hola, es una urgencia: voy en camino con mi mascota.",
    vacuna: "Hola, quiero agendar la {vacuna} de mi {especie}{nombre} (le toca cerca del {fecha})."
  }, C.contacto.mensajes || {});
  const e = VB.esc;
  const ZONA = C.zonaHoraria || VB.zona;
  const T = Object.assign({
    menu: "Menú",
    mascota: "¿Para quién?",
    servicio: "Servicio",
    dia: "Día",
    turno: "Horario",
    nombreMascota: "Nombre de tu mascota (opcional)",
    tuNombre: "Tu nombre (opcional)",
    sinDias: "No hay días disponibles para este servicio. Escríbenos y lo vemos.",
    sinTurnos: "Ese día ya no quedan horarios para este servicio. Elige otro día.",
    agendar: "Agendar",
    desde: "desde",
    aCotizar: "Precio a cotizar",
    aprox: "aprox.",
    ejemplo: "Ejemplo",
    llamar: "Llamar",
    escribir: "Escribir por WhatsApp",
    abiertoAhora: "Abierto ahora",
    cerrado: "Cerrado",
    especie: "Es un",
    nacimiento: "Fecha de nacimiento",
    yaPaso: "Fecha pasada",
    proxima: "Próxima",
    despues: "Después",
    sinFecha: "Elige su fecha de nacimiento para ver las fechas.",
    errorFecha: "Elige una fecha de nacimiento de hoy hacia atrás.",
    tamano: "Tamaño"
  }, C.textos || {});
  VB.applyColors(C.colores);
  VB.injectCSS();
  VB.analytics(C.analitica);
  const mxn = n => "$" + Number(n || 0).toLocaleString("es-MX");
  const conPrecio = n => Number(n) > 0;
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
      duracion: Number(s.duracion) || 30
    }));
  }));
  const agendaCfg = S.hero && S.hero.agenda || {};
  const MASCOTAS = (agendaCfg.mascotas || [ {
    nombre: "Perro",
    icono: "dog"
  }, {
    nombre: "Gato",
    icono: "cat"
  } ]).filter(m => m && m.nombre);
  const servsPara = esp => SERVS.filter(s => !(s.especies && s.especies.length) || s.especies.includes(esp));
  const buscarServ = nombre => SERVS.find(s => s.nombre === nombre) || null;
  const HS = N.horarioSemanal || null;
  const ahora = VB.ahora(ZONA);
  const TURNOS = agendaCfg.turnosHorario || [ {
    nombre: "Mañana",
    desde: "09:00",
    hasta: "14:00"
  }, {
    nombre: "Tarde",
    desde: "14:00",
    hasta: "20:00"
  } ];
  const turnosDelDia = (fecha, dur) => {
    if (!HS) return TURNOS.map(t => ({
      nombre: t.nombre,
      rango: ""
    }));
    dur = Math.max(15, Number(dur) || 30);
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
  const diasPara = dur => {
    const out = [];
    for (let i = 0; i < 21 && out.length < (agendaCfg.diasAMostrar || 6); i++) {
      const f = VB.sumarDias(ahora.fecha, i);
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
    return "Hoy no abrimos" + (p ? "; abrimos " + (p.enDias === 1 ? "mañana " : "el " + VB.DIAS[p.dia] + " ") + VB.aLas(p.turno.txtAbre) : "") + ".";
  })();
  const MV = window.VBM || {
    activo: false,
    completo: false,
    observar() {},
    alEntrar() {},
    barra() {}
  };
  const BTN = {
    primario: "inline-flex items-center justify-center gap-2.5 h-14 px-5 sm:px-7 rounded-2xl bg-acento text-white font-display font-medium text-[17px] sm:text-[18px] text-center leading-tight hover:brightness-110 active:scale-[.98] transition shadow-[0_6px_0_rgb(var(--c-texto)/.85)] active:shadow-none active:translate-y-[3px]",
    secundario: "inline-flex items-center justify-center gap-2.5 h-14 px-5 sm:px-7 rounded-2xl border-2 border-texto text-texto font-display font-medium text-[17px] sm:text-[18px] text-center leading-tight hover:bg-texto hover:text-fondo active:scale-[.98] transition",
    texto: "inline-flex items-center gap-1.5 min-h-11 text-acento font-bold hover:underline underline-offset-4"
  };
  const wa = (texto, mensaje, origen, estilo, icono) => '<a href="' + e(VB.waUrl(NUM, mensaje)) + '" target="_blank" rel="noopener" data-origen="' + e(origen) + '" class="' + BTN[estilo || "primario"] + '">' + '<i data-lucide="' + e(icono || "message-circle") + '" class="w-5 h-5"></i><span>' + e(texto) + "</span></a>";
  const wrap = (id, contenido, extra) => '<section id="' + id + '" class="px-5 sm:px-8 py-16 sm:py-24 ' + (extra || "") + '"><div class="mx-auto max-w-6xl">' + contenido + "</div></section>";
  const huella = clase => '<svg viewBox="0 0 64 64" class="' + clase + '" aria-hidden="true" fill="currentColor"><ellipse cx="32" cy="42" rx="14" ry="12"/><ellipse cx="14" cy="26" rx="6" ry="8"/><ellipse cx="26" cy="15" rx="6" ry="8"/><ellipse cx="38" cy="15" rx="6" ry="8"/><ellipse cx="50" cy="26" rx="6" ry="8"/></svg>';
  const OJ = 'fill="none" stroke="rgb(var(--c-texto))" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"';
  const patitas = piel => '<g fill="' + piel + '" ' + OJ.replace('fill="none" ', "") + '><ellipse cx="42" cy="80" rx="10" ry="7"/><ellipse cx="78" cy="80" rx="10" ry="7"/><path d="M38 78v4M46 78v4M74 78v4M82 78v4" stroke-width="1.6"/></g>';
  const dibujoMascota = tipo => {
    if (tipo === "dog") return "<g data-cabeza>" + '<g data-oreja style="transform-origin:38px 26px"><path d="M40 24c-12 2-18 16-14 30 2 6 9 6 11 1z" fill="#B9783A" ' + OJ.replace('fill="none" ', "") + "/></g>" + '<g data-oreja style="transform-origin:82px 26px"><path d="M80 24c12 2 18 16 14 30-2 6-9 6-11 1z" fill="#B9783A" ' + OJ.replace('fill="none" ', "") + "/></g>" + '<path d="M60 18c17 0 25 12 25 28 0 17-11 28-25 28S35 63 35 46c0-16 8-28 25-28z" fill="#E8B86B" ' + OJ.replace('fill="none" ', "") + "/>" + '<ellipse cx="60" cy="58" rx="12" ry="9" fill="#FFF4DE"/>' + '<g data-ojos style="transform-origin:60px 44px"><circle cx="50" cy="44" r="3.2" fill="rgb(var(--c-texto))"/><circle cx="70" cy="44" r="3.2" fill="rgb(var(--c-texto))"/></g>' + '<ellipse cx="60" cy="53" rx="4.5" ry="3.4" fill="rgb(var(--c-texto))"/><path d="M60 56v4M60 60c-2 3-6 3-8 1M60 60c2 3 6 3 8 1" ' + OJ + "/>" + '<path d="M57 63c0 5 6 5 6 0" fill="#E8798B" ' + OJ.replace('stroke-width="2.5"', 'stroke-width="1.6"').replace('fill="none" ', "") + "/></g>" + patitas("#E8B86B");
    if (tipo === "cat") return "<g data-cabeza>" + '<g data-oreja style="transform-origin:44px 34px"><path d="M40 36l2-24 16 13z" fill="#A7AEBF" ' + OJ.replace('fill="none" ', "") + '/><path d="M44 30l1-10 7 6z" fill="#F2B8C2"/></g>' + '<g data-oreja style="transform-origin:76px 34px"><path d="M80 36l-2-24-16 13z" fill="#A7AEBF" ' + OJ.replace('fill="none" ', "") + '/><path d="M76 30l-1-10-7 6z" fill="#F2B8C2"/></g>' + '<ellipse cx="60" cy="48" rx="26" ry="23" fill="#A7AEBF" ' + OJ.replace('fill="none" ', "") + "/>" + '<path d="M54 27l1 6M60 26v7M66 27l-1 6" ' + OJ.replace("rgb(var(--c-texto))", "#7A8295") + "/>" + '<g data-ojos style="transform-origin:60px 46px"><ellipse cx="50" cy="46" rx="3" ry="4.2" fill="rgb(var(--c-texto))"/><ellipse cx="70" cy="46" rx="3" ry="4.2" fill="rgb(var(--c-texto))"/></g>' + '<path d="M57 54h6l-3 3z" fill="#E8798B"/><path d="M60 57c-1 3-5 4-7 2M60 57c1 3 5 4 7 2M30 52l14 2M30 58l14-1M90 52l-14 2M90 58l-14-1" ' + OJ.replace('stroke-width="2.5"', 'stroke-width="1.6"') + "/></g>" + patitas("#A7AEBF");
    return "<g data-cabeza>" + '<g data-oreja style="transform-origin:50px 38px"><ellipse cx="49" cy="20" rx="7.5" ry="18" transform="rotate(-12 49 20)" fill="#EFE7DA" ' + OJ.replace('fill="none" ', "") + '/><ellipse cx="49" cy="22" rx="3.2" ry="12" transform="rotate(-12 49 22)" fill="#F2B8C2"/></g>' + '<g data-oreja style="transform-origin:70px 38px"><ellipse cx="71" cy="20" rx="7.5" ry="18" transform="rotate(12 71 20)" fill="#EFE7DA" ' + OJ.replace('fill="none" ', "") + '/><ellipse cx="71" cy="22" rx="3.2" ry="12" transform="rotate(12 71 22)" fill="#F2B8C2"/></g>' + '<ellipse cx="60" cy="53" rx="23" ry="21" fill="#EFE7DA" ' + OJ.replace('fill="none" ', "") + "/>" + '<g data-ojos style="transform-origin:60px 50px"><circle cx="51" cy="50" r="3" fill="rgb(var(--c-texto))"/><circle cx="69" cy="50" r="3" fill="rgb(var(--c-texto))"/></g>' + '<path d="M57 57h6l-3 3z" fill="#E8798B"/><path d="M60 60v3M60 63c-2 2-5 2-6 0M60 63c2 2 5 2 6 0M34 56l12 1M34 61l12-2M86 56l-12 1M86 61l-12-2" ' + OJ.replace('stroke-width="2.5"', 'stroke-width="1.6"') + "/>" + '<path d="M57.5 65h5v4h-5z" fill="#fff" ' + OJ.replace('stroke-width="2.5"', 'stroke-width="1.4"').replace('fill="none" ', "") + "/></g>" + patitas("#EFE7DA");
  };
  const iconoMascota = nombre => (MASCOTAS.find(m => m.nombre === nombre) || MASCOTAS[0] || {}).icono || "";
  const titulo = (t, sub) => '<div class="max-w-2xl">' + '<h2 class="font-display font-semibold text-[2.2rem] leading-[1.05] sm:text-[3.2rem] tracking-[-0.01em] text-balance">' + e(t) + "</h2>" + (sub ? '<p class="mt-3 text-lg text-textoSuave">' + e(sub) + "</p>" : "") + "</div>";
  const insigniaEjemplo = C.modoDemo ? '<span class="inline-flex items-center text-xs font-extrabold uppercase tracking-[0.08em] rounded-lg bg-acentoSuave text-texto px-2 py-0.5">' + e(T.ejemplo) + "</span>" : "";
  const chip = (nombre, valor, etiqueta, sub, marcado, icono) => '<label class="cursor-pointer"><input type="radio" name="' + nombre + '" value="' + e(valor) + '" class="peer sr-only"' + (marcado ? " checked" : "") + ">" + '<span class="flex items-center justify-center gap-2 min-h-11 min-w-[4.5rem] rounded-2xl border-2 border-linea bg-superficie px-3.5 py-1.5 text-[15px] font-bold leading-tight peer-checked:border-acento peer-checked:bg-acento peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-acento transition">' + (icono ? '<i data-lucide="' + e(icono) + '" class="w-5 h-5"></i>' : "") + '<span class="flex flex-col items-center">' + e(etiqueta) + (sub ? '<span class="text-xs font-semibold opacity-80">' + e(sub) + "</span>" : "") + "</span>" + "</span></label>";
  const R = {};
  R.avisoDemo = s => '<aside aria-label="Aviso de demostración" class="bg-texto text-white text-sm">' + '<div class="mx-auto max-w-6xl px-2 sm:px-6 flex items-center gap-1">' + '<a href="../../" class="inline-flex items-center justify-center gap-1.5 min-h-11 min-w-11 px-3 opacity-90 hover:opacity-100 shrink-0" aria-label="Volver a VoltBeam"><i data-lucide="arrow-left" class="w-4 h-4"></i><span class="hidden sm:inline">VoltBeam</span></a>' + '<p class="flex-1 truncate opacity-90"><span class="sm:hidden">Demo VoltBeam</span><span class="hidden sm:inline">' + e(s.texto) + "</span></p>" + '<button type="button" data-compartir class="shrink-0 inline-flex items-center gap-1.5 min-h-11 min-w-11 justify-center px-3 font-semibold" aria-label="Compartir esta demo"><i data-lucide="share-2" class="w-4 h-4"></i><span class="hidden sm:inline">Compartir</span></button>' + '<a href="' + e(VB.waUrl(s.numero, s.mensaje)) + '" target="_blank" rel="noopener" data-origen="aviso-demo" class="shrink-0 inline-flex items-center min-h-11 px-3 font-semibold underline underline-offset-4">' + e(s.enlaceTexto) + "</a>" + "</div>" + "</aside>";
  R.menu = s => {
    const links = s.links || [];
    return '<header class="sticky top-0 z-50 bg-fondo/95 backdrop-blur border-b-2 border-linea">' + '<nav class="mx-auto max-w-6xl h-16 px-2 min-[380px]:px-3 sm:px-8 flex items-center gap-1 min-[380px]:gap-2 sm:gap-7" aria-label="Principal">' + '<a href="#inicio" class="flex items-center gap-2.5 mr-auto min-w-0 min-h-11 px-1 sm:px-2"><span class="w-9 h-9 min-[380px]:w-10 min-[380px]:h-10 rounded-[14px] bg-acento text-acentoSuave grid place-items-center shrink-0 -rotate-6">' + huella("w-6 h-6") + '</span><span data-marca data-marca-min="13" class="font-display font-semibold text-[clamp(16px,5vw,20px)] leading-tight">' + e(N.nombreCorto || N.nombre) + "</span></a>" + '<div class="hidden md:flex items-center gap-7 text-[15px] font-bold text-textoSuave">' + links.map(l => '<a class="hover:text-texto" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + (links.length ? '<button type="button" data-menu-boton aria-expanded="false" aria-controls="menu-movil" class="md:hidden shrink-0 w-11 h-11 grid place-items-center rounded-xl" aria-label="' + e(T.menu) + '"><i data-lucide="menu" class="w-6 h-6"></i></button>' : "") + '<a href="#agenda" class="inline-flex items-center gap-2 h-11 px-3 min-[380px]:px-4 rounded-xl bg-acento text-white text-sm font-bold hover:brightness-110 shrink-0"><i data-lucide="calendar-check" class="w-4 h-4 hidden min-[380px]:block"></i>' + e(s.boton || "Agendar") + "</a>" + "</nav>" + '<div id="menu-movil" data-menu-panel hidden class="md:hidden border-t border-linea px-3 pb-3 bg-fondo">' + links.map(l => '<a class="flex items-center h-12 px-2 text-lg font-bold border-b border-linea last:border-0" href="' + e(l.ancla) + '">' + e(l.texto) + "</a>").join("") + "</div>" + "</header>";
  };
  R.hero = s => {
    const a = s.agenda || {};
    const st = estadoAhora();
    const urg = S.urgencias && S.urgencias.activo;
    return '<section id="inicio" class="relative overflow-hidden px-5 sm:px-8 pt-10 pb-14 sm:pt-16 sm:pb-24">' + huella("absolute -right-10 top-24 w-56 h-56 text-acentoSuave/70 rotate-12 pointer-events-none hidden lg:block") + '<div class="relative mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_.95fr] gap-[6.5rem] lg:gap-14 items-center">' + "<div>" + '<p class="flex flex-wrap items-center gap-x-3 gap-y-2 font-bold text-textoSuave">' + e(N.giro) + " en " + e(N.ciudad) + (st ? '<span class="inline-flex items-center gap-1.5 rounded-full bg-superficie border-2 border-linea px-2.5 py-0.5 text-sm text-texto"><span class="w-2 h-2 rounded-full ' + (st.abierto ? "bg-[#16A34A]" : "bg-textoSuave/60") + '"></span>' + e(st.texto) + "</span>" : "") + "</p>" + '<h1 class="mt-4 font-display font-semibold text-[2.6rem] leading-[1.02] sm:text-[4.2rem] tracking-[-0.015em] text-balance">' + e(s.titulo) + "</h1>" + '<p class="mt-5 text-lg sm:text-xl text-textoSuave max-w-xl leading-relaxed">' + e(s.subtitulo) + "</p>" + (urg ? '<a href="#urgencias" class="mt-6 inline-flex items-center gap-2 min-h-11 rounded-xl bg-[#FDE8E6] text-[#9B1C12] px-4 font-extrabold"><i data-lucide="siren" class="w-5 h-5"></i>' + e(S.urgencias.titulo || "¿Es una emergencia?") + "</a>" : "") + "</div>" + '<form id="agenda" class="relative rounded-[2rem] bg-superficie border-2 border-texto p-6 sm:p-8 shadow-[8px_8px_0_rgb(var(--c-acentoSuave))]" novalidate>' + '<div class="absolute right-5 sm:right-10 bottom-[calc(100%-5px)] w-[7.5rem] h-[5.6rem] overflow-hidden pointer-events-none" aria-hidden="true">' + '<svg id="agenda-ilustra" viewBox="0 0 120 90" class="w-full h-full">' + dibujoMascota(iconoMascota((MASCOTAS[0] || {}).nombre)) + "</svg></div>" + '<div class="flex items-center gap-3"><span class="w-11 h-11 rounded-2xl bg-acentoSuave text-texto grid place-items-center">' + huella("w-6 h-6") + '</span><h2 class="font-display font-semibold text-2xl">' + e(a.titulo || "Agenda su cita") + "</h2></div>" + '<fieldset class="mt-6"><legend class="text-sm font-bold text-textoSuave">' + e(T.mascota) + '</legend><div id="agenda-mascota" class="mt-2 flex flex-wrap gap-2">' + MASCOTAS.map((m, i) => chip("mascota", m.nombre, m.nombre, "", i === 0, m.icono || "paw-print")).join("") + '</div><p id="nota-mascota" class="hidden mt-2 text-sm text-textoSuave"></p></fieldset>' + '<label class="block mt-5"><span class="text-sm font-bold text-textoSuave">' + e(T.servicio) + "</span>" + '<div class="relative mt-2"><select name="servicio" class="w-full h-12 appearance-none rounded-2xl border-2 border-linea bg-fondo px-4 pr-10 text-[16px] font-semibold focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25"></select><i data-lucide="chevron-down" class="w-5 h-5 absolute right-3 top-3.5 text-textoSuave pointer-events-none"></i></div></label>' + '<p id="agenda-resumen" class="mt-2 text-sm text-textoSuave" aria-live="polite"></p>' + '<fieldset class="mt-5"><legend class="text-sm font-bold text-textoSuave">' + e(T.dia) + '</legend><div id="agenda-dias" class="mt-2 flex flex-wrap gap-2"></div></fieldset>' + '<fieldset class="mt-5"><legend class="text-sm font-bold text-textoSuave">' + e(T.turno) + '</legend><div id="agenda-turnos" class="mt-2 flex flex-wrap gap-2"></div></fieldset>' + '<div class="mt-5 grid sm:grid-cols-2 gap-3">' + '<label class="block"><span class="text-sm font-bold text-textoSuave">' + e(T.nombreMascota) + '</span><input name="nombreMascota" maxlength="30" placeholder="Ej. Canela" class="mt-2 w-full h-12 rounded-2xl border-2 border-linea bg-fondo px-4 text-[16px] focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25"></label>' + '<label class="block"><span class="text-sm font-bold text-textoSuave">' + e(T.tuNombre) + '</span><input name="nombre" autocomplete="given-name" maxlength="40" placeholder="Para apartar la cita" class="mt-2 w-full h-12 rounded-2xl border-2 border-linea bg-fondo px-4 text-[16px] focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25"></label>' + "</div>" + '<p id="agenda-error" class="hidden mt-4 text-sm font-bold text-[#B42318]" role="alert"></p>' + '<button type="submit" class="' + BTN.primario + ' w-full mt-6"><i data-lucide="message-circle" class="w-5 h-5"></i>' + e(a.boton || "Pedir cita por WhatsApp") + "</button>" + '<p class="mt-3 text-sm text-textoSuave text-center">' + e(a.nota || "") + "</p>" + "</form>" + "</div>" + "</section>";
  };
  R.urgencias = s => '<section id="urgencias" class="px-5 sm:px-8"><div class="mx-auto max-w-6xl rounded-[2rem] border-2 border-[#9B1C12] bg-[#FFF4F2] p-6 sm:p-10 grid lg:grid-cols-[1.1fr_.9fr] gap-8" data-mv="aparecer">' + "<div>" + '<p class="inline-flex items-center gap-2 font-extrabold text-[#9B1C12]"><i data-lucide="siren" class="w-5 h-5"></i>' + e(s.titulo || "¿Es una emergencia?") + "</p>" + '<p class="mt-3 font-display font-semibold text-2xl sm:text-3xl leading-snug">' + e(s.texto || "") + "</p>" + '<div class="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">' + (N.telefono ? '<a href="tel:' + e(N.telefono) + '" data-origen="urgencia-llamar" class="inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-2xl bg-[#B42318] text-white font-display font-medium text-[18px] hover:brightness-110"><i data-lucide="phone" class="w-5 h-5"></i>' + e(s.botonLlamar || T.llamar) + "</a>" : "") + '<a href="' + e(N.mapsUrl) + '" target="_blank" rel="noopener" class="' + BTN.secundario + '"><i data-lucide="navigation" class="w-5 h-5"></i>' + e(s.botonMaps || "Cómo llegar") + "</a>" + wa(s.botonCamino || "Avisar que voy en camino", M.urgencia, "urgencia", "secundario", "send-horizontal") + "</div>" + "</div>" + "<div>" + '<p class="font-extrabold">' + e(s.senalesTitulo || "") + "</p>" + '<ul class="mt-3 space-y-2.5" data-mv-hijos="subir" data-mv-paso="90">' + (s.senales || []).map(x => '<li class="flex gap-2.5"><i data-lucide="triangle-alert" class="w-5 h-5 mt-0.5 text-[#B42318] shrink-0"></i><span>' + e(x) + "</span></li>").join("") + "</ul>" + (s.nota ? '<p class="mt-4 text-sm text-textoSuave">' + e(s.nota) + "</p>" : "") + "</div>" + "</div></section>";
  R.servicios = s => wrap("servicios", '<div class="flex flex-wrap items-end justify-between gap-4">' + titulo(s.titulo, s.subtitulo) + (C.modoDemo ? '<p class="flex items-center gap-2 text-sm text-textoSuave">' + insigniaEjemplo + "Precios de ejemplo</p>" : "") + "</div>" + CATS.map(cat => '<h3 class="mt-12 font-display font-semibold text-2xl">' + e(cat.nombre) + "</h3>" + '<ul class="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4" data-mv-hijos="escala" data-mv-paso="70">' + SERVS.filter(x => x.categoria === cat.nombre).map(x => '<li class="flex gap-4 sm:flex-col sm:gap-0 rounded-3xl bg-superficie border-2 border-linea p-4 sm:p-5">' + '<span class="w-12 h-12 rounded-2xl bg-acentoSuave text-texto grid place-items-center shrink-0"><i data-lucide="' + e(x.icono || "paw-print") + '" class="w-6 h-6"></i></span>' + '<div class="flex-1 min-w-0 flex flex-col">' + '<h4 class="sm:mt-4 font-display font-semibold text-xl leading-tight">' + e(x.nombre) + "</h4>" + (x.descripcion ? '<p class="mt-1 text-[15px] text-textoSuave leading-snug">' + e(x.descripcion) + "</p>" : "") + '<p class="mt-3 text-sm text-textoSuave">' + e((x.especies || []).join(", ")) + " · " + e(duracionTxt(x.duracion)) + "</p>" + '<div class="mt-auto pt-3 flex items-center justify-between gap-2"><p>' + (conPrecio(x.precio) ? '<span class="text-sm text-textoSuave">' + e(T.desde) + '</span> <span class="font-extrabold text-lg">' + mxn(x.precio) + "</span>" : '<span class="font-bold">' + e(T.aCotizar) + "</span>") + "</p>" + '<button type="button" data-agendar="' + e(x.nombre) + '" class="' + BTN.texto + ' text-[15px]" aria-label="' + e(T.agendar + " " + x.nombre) + '"><i data-lucide="calendar-plus" class="w-4 h-4"></i>' + e(T.agendar) + "</button></div>" + "</div></li>").join("") + "</ul>").join(""));
  const ESQ = S.vacunacion && S.vacunacion.esquemas || {};
  const ESPECIES_VAC = Object.keys(ESQ).filter(k => (ESQ[k] || []).length);
  R.vacunacion = s => {
    if (!ESPECIES_VAC.length) return "";
    return wrap("vacunacion", '<div class="grid lg:grid-cols-[.9fr_1.1fr] gap-10 lg:gap-14 items-start">' + "<div>" + titulo(s.titulo, s.subtitulo) + '<p class="mt-6 flex gap-2.5 rounded-2xl bg-superficie border-2 border-linea p-4 text-[15px] text-textoSuave"><i data-lucide="info" class="w-5 h-5 mt-0.5 shrink-0 text-acento"></i><span>' + (C.modoDemo ? insigniaEjemplo + " " : "") + e(s.aviso || "") + "</span></p>" + "</div>" + '<form id="form-vacunas" class="rounded-[2rem] bg-superficie border-2 border-linea p-6 sm:p-8" novalidate>' + '<div class="grid sm:grid-cols-[auto_1fr] gap-5 items-end">' + '<fieldset><legend class="text-sm font-bold text-textoSuave">' + e(T.especie) + '</legend><div class="mt-2 flex gap-2">' + ESPECIES_VAC.map((k, i) => chip("vac-especie", k, k, "", i === 0, k === "Gato" ? "cat" : k === "Perro" ? "dog" : "paw-print")).join("") + "</div></fieldset>" + '<label class="block"><span class="text-sm font-bold text-textoSuave">' + e(T.nacimiento) + '</span><input id="vac-nacimiento" type="date" class="mt-2 w-full h-12 rounded-2xl border-2 border-linea bg-fondo px-4 text-[16px] font-semibold focus:border-acento focus:outline-none focus:ring-2 focus:ring-acento/25"></label>' + "</div>" + '<p id="vac-error" class="hidden mt-3 text-sm font-bold text-[#B42318]" role="alert"></p>' + '<ol id="vac-lista" class="mt-6" aria-live="polite"></ol>' + '<div id="vac-acciones" class="hidden mt-6 flex flex-col sm:flex-row gap-3">' + '<button type="button" id="vac-ics" class="' + BTN.primario + ' sm:flex-1 text-[16px] px-5"><i data-lucide="calendar-plus" class="w-5 h-5"></i>' + e(s.botonCalendario || "Guardar en mi calendario") + "</button>" + '<button type="button" id="vac-agendar" class="' + BTN.secundario + ' sm:flex-1 text-[16px] px-5"><i data-lucide="syringe" class="w-5 h-5"></i>' + e(s.botonAgendar || "Agendar esta vacuna") + "</button>" + "</div>" + "</form>" + "</div>", "bg-acento/[.04] border-y-2 border-linea");
  };
  R.esteticaCanina = s => {
    const tam = s.tamanos || [ "Chico", "Mediano", "Grande" ];
    const det = s.tamanosDetalle || [];
    return wrap("estetica-canina", '<div class="flex flex-wrap items-end justify-between gap-4">' + titulo(s.titulo, s.subtitulo) + (C.modoDemo ? '<p class="flex items-center gap-2 text-sm text-textoSuave">' + insigniaEjemplo + "Precios de ejemplo</p>" : "") + "</div>" + '<div class="mt-10 hidden md:block rounded-[2rem] border-2 border-texto overflow-hidden bg-superficie" data-mv="subir">' + '<table class="w-full text-left"><thead class="bg-acentoSuave"><tr><th scope="col" class="p-5 font-display font-semibold text-lg">Servicio</th>' + tam.map((t, i) => '<th scope="col" class="p-5 text-center"><span class="font-display font-semibold text-lg">' + e(t) + '</span><span class="block text-sm font-semibold text-textoSuave">' + e(det[i] || "") + "</span></th>").join("") + "</tr></thead><tbody>" + (s.servicios || []).map(x => '<tr class="border-t-2 border-linea"><th scope="row" class="p-5 align-top"><span class="font-display font-semibold text-xl">' + e(x.nombre) + '</span><span class="block mt-1 font-normal text-[15px] text-textoSuave">' + e(x.incluye || "") + "</span></th>" + tam.map((_, i) => '<td class="p-5 text-center font-extrabold text-xl tabular-nums">' + (x.precios && conPrecio(x.precios[i]) ? mxn(x.precios[i]) : "—") + "</td>").join("") + "</tr>").join("") + "</tbody></table>" + "</div>" + '<ul class="mt-8 md:hidden space-y-3" data-mv-hijos="subir" data-mv-paso="80">' + (s.servicios || []).map(x => '<li class="rounded-3xl bg-superficie border-2 border-linea p-5"><h3 class="font-display font-semibold text-xl">' + e(x.nombre) + '</h3><p class="mt-1 text-[15px] text-textoSuave">' + e(x.incluye || "") + "</p>" + '<dl class="mt-3 grid grid-cols-3 gap-2 text-center">' + tam.map((t, i) => '<div class="rounded-2xl bg-fondo py-2"><dt class="text-xs font-bold text-textoSuave">' + e(t) + '</dt><dd class="font-extrabold tabular-nums">' + (x.precios && conPrecio(x.precios[i]) ? mxn(x.precios[i]) : "—") + "</dd></div>").join("") + "</dl></li>").join("") + "</ul>" + '<div class="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between"><p class="text-sm text-textoSuave max-w-xl">' + e(s.nota || "") + "</p>" + '<button type="button" data-agendar="' + e((SERVS.find(x => /corte/i.test(x.nombre) && (x.especies || []).includes("Perro")) || SERVS.find(x => x.categoria === "Estética canina") || {}).nombre || "") + '" data-mascota="Perro" class="' + BTN.primario + '"><i data-lucide="scissors" class="w-5 h-5"></i>' + e(s.boton || "Agendar estética") + "</button></div>");
  };
  R.ubicacion = s => {
    const orden = [ 1, 2, 3, 4, 5, 6, 0 ];
    return wrap("ubicacion", '<div class="rounded-[2rem] bg-superficie border-2 border-linea p-6 sm:p-10 grid md:grid-cols-2 gap-8">' + "<div>" + titulo(s.titulo) + '<p class="mt-5 flex gap-3 text-lg"><i data-lucide="map-pin" class="w-5 h-5 text-acento mt-1"></i>' + e(N.direccion) + "</p>" + '<div class="mt-6 flex flex-col sm:flex-row flex-wrap gap-3">' + '<a href="' + e(N.mapsUrl) + '" target="_blank" rel="noopener" class="' + BTN.secundario + '"><i data-lucide="navigation" class="w-5 h-5"></i>' + e(s.botonMaps || "Cómo llegar") + "</a>" + wa(T.escribir, VB.fill(M.general, {
      negocio: N.nombre
    }), "ubicacion", "secundario") + (N.telefono ? '<a href="tel:' + e(N.telefono) + '" class="' + BTN.secundario + '"><i data-lucide="phone" class="w-5 h-5"></i>' + e(T.llamar) + "</a>" : "") + "</div>" + "</div>" + '<dl class="divide-y-2 divide-linea border-y-2 border-linea self-start">' + orden.map(d => {
      const r = rangoDia(d);
      return '<div class="flex justify-between gap-4 py-3 ' + (d === ahora.dia ? "font-extrabold" : "") + '"><dt><span class="capitalize">' + VB.DIAS[d] + "</span>" + (d === ahora.dia ? " (hoy)" : "") + '</dt><dd class="text-right ' + (d === ahora.dia ? "" : "text-textoSuave") + '">' + (r || "Cerrado") + "</dd></div>";
    }).join("") + "</dl>" + "</div>");
  };
  R.ctaFinal = s => '<section class="px-5 sm:px-8 pb-16 sm:pb-24"><div class="relative overflow-hidden mx-auto max-w-6xl rounded-[2rem] bg-acento text-white px-6 py-12 sm:p-16">' + huella("absolute -right-6 -bottom-8 w-48 h-48 text-white/10 -rotate-12 pointer-events-none") + '<h2 class="relative font-display font-semibold text-[2.2rem] leading-[1.05] sm:text-6xl max-w-3xl text-balance">' + e(s.titulo) + "</h2>" + '<a href="#agenda" class="relative mt-8 inline-flex items-center justify-center gap-2.5 h-14 px-8 rounded-2xl bg-acentoSuave text-texto font-display font-medium text-[18px] hover:brightness-105 active:scale-[.98] transition w-full sm:w-auto"><i data-lucide="calendar-check" class="w-5 h-5"></i>' + e(s.boton) + "</a>" + "</div></section>";
  R.footer = () => '<footer class="px-5 sm:px-8 pb-28 sm:pb-12 pt-4"><div class="mx-auto max-w-6xl border-t-2 border-linea pt-8 flex flex-col sm:flex-row gap-4 justify-between text-sm text-textoSuave">' + '<p class="font-display font-semibold text-base text-texto">' + e(N.nombre) + "</p>" + "<p>" + e(N.direccion) + "</p>" + '<p>Sitio por <a href="' + e(C.creditoUrl || "../../") + '" class="font-semibold text-texto hover:text-acento">VoltBeam</a>' + VB.enlacePrivacidad(C.avisoPrivacidad, "../../privacidad.html") + "</p>" + "</div></footer>";
  const activo = n => S[n] && S[n].activo;
  let html = C.modoDemo && S.avisoDemo ? VB.seguro(() => R.avisoDemo(S.avisoDemo), "la barra de demo") : "";
  html += activo("menu") ? VB.seguro(() => R.menu(S.menu), "el menú") : "";
  html += "<main>" + VB.secciones(C.orden, R, S) + "</main>";
  html += VB.seguro(R.footer, "el pie de página");
  if (activo("hero") && window.VBM && S.hero.barraMovil !== false) html += '<div id="barra-movil" class="mv-barra lg:hidden fixed z-[55] inset-x-0 bottom-0 px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] bg-fondo/90 backdrop-blur border-t-2 border-linea" aria-hidden="true"><a href="#agenda" class="' + BTN.primario + ' w-full"><i data-lucide="calendar-check" class="w-5 h-5"></i>' + e(S.menu && S.menu.boton || "Agendar cita") + "</a></div>";
  document.getElementById("app").innerHTML = html;
  const $ = s => document.querySelector(s);
  const agenda = $("#agenda");
  let preseleccionar = null;
  if (agenda) VB.seguro(() => {
    const sel = agenda.querySelector("[name=servicio]");
    const cajaDias = $("#agenda-dias"), cajaTurnos = $("#agenda-turnos"), err = $("#agenda-error");
    const marcado = n => {
      const i = agenda.querySelector('[name="' + n + '"]:checked');
      return i ? i.value : "";
    };
    const especie = () => marcado("mascota") || (MASCOTAS[0] || {}).nombre || "";
    const servActual = () => buscarServ(sel.value) || {
      nombre: sel.value,
      duracion: 30
    };
    let dias = [];
    const pintarServicios = () => {
      const previo = sel.value;
      const lista = servsPara(especie());
      sel.innerHTML = CATS.map(cat => {
        const xs = lista.filter(x => x.categoria === cat.nombre);
        return xs.length ? '<optgroup label="' + e(cat.nombre) + '">' + xs.map(x => "<option>" + e(x.nombre) + "</option>").join("") + "</optgroup>" : "";
      }).join("");
      if (lista.some(x => x.nombre === previo)) sel.value = previo;
      const m = MASCOTAS.find(x => x.nombre === especie());
      const nota = $("#nota-mascota");
      nota.textContent = m && m.nota || "";
      nota.classList.toggle("hidden", !(m && m.nota));
    };
    const pintarTurnos = () => {
      const iso = marcado("dia"), previo = marcado("turno");
      const lista = iso ? turnosDelDia(isoAFecha(iso), servActual().duracion) : [];
      cajaTurnos.innerHTML = lista.length ? lista.map((t, i) => chip("turno", t.nombre, t.nombre, t.rango, previo ? t.nombre === previo : i === 0)).join("") : '<p class="text-sm text-textoSuave">' + e(T.sinTurnos) + "</p>";
      if (lista.length && !marcado("turno")) cajaTurnos.querySelector("input").checked = true;
    };
    const pintarDias = () => {
      const previo = marcado("dia");
      dias = diasPara(servActual().duracion);
      cajaDias.innerHTML = dias.length ? dias.map((d, i) => chip("dia", d.iso, d.etiqueta, d.sub, previo ? d.iso === previo : i === 0)).join("") : '<p class="text-sm text-textoSuave">' + e(T.sinDias) + "</p>";
      if (dias.length && !marcado("dia")) cajaDias.querySelector("input").checked = true;
      pintarTurnos();
    };
    const pintarResumen = () => {
      const s = servActual();
      $("#agenda-resumen").textContent = [ s.duracion ? "Aprox. " + duracionTxt(s.duracion) : "", conPrecio(s.precio) ? T.desde + " " + mxn(s.precio) : s.precio != null ? T.aCotizar.toLowerCase() : "" ].filter(Boolean).join(" · ");
    };
    const todo = () => {
      pintarServicios();
      pintarResumen();
      pintarDias();
      err.classList.add("hidden");
    };
    agenda.addEventListener("change", ev => {
      const n = ev.target.name;
      if (n === "mascota" || n === "servicio") {
        if (n === "mascota") pintarServicios();
        pintarResumen();
        pintarDias();
        err.classList.add("hidden");
        VB.trackUnaVez("agenda_usada", {});
      } else if (n === "dia") pintarTurnos();
    });
    agenda.addEventListener("submit", ev => {
      ev.preventDefault();
      const iso = marcado("dia"), turno = marcado("turno");
      if (!iso || !turno) {
        err.textContent = !iso ? T.sinDias : T.sinTurnos;
        err.classList.remove("hidden");
        (cajaDias.querySelector("input") || sel).focus();
        return;
      }
      err.classList.add("hidden");
      const s = servActual();
      const d = dias.find(x => x.iso === iso);
      const t = turnosDelDia(isoAFecha(iso), s.duracion).find(x => x.nombre === turno);
      const nombre = (agenda.querySelector("[name=nombre]").value || "").trim();
      const nm = (agenda.querySelector("[name=nombreMascota]").value || "").trim();
      const esp = especie();
      const mascota = esp === "Otro" ? "mi mascota" + (nm ? " " + nm : "") : "mi " + VB.minus(esp) + (nm ? " " + nm : "");
      const texto = VB.fill(M.cita, {
        soy: nombre ? ", soy " + nombre : "",
        servicio: VB.minus(s.nombre),
        mascota: mascota,
        dia: d ? d.texto : "",
        turno: VB.minus(turno) + (t && t.rango ? " (" + t.rango + ")" : "")
      });
      VB.track("cita_enviada", {
        servicio: s.nombre,
        mascota: esp,
        origen: "agenda"
      });
      VB.openWA(NUM, texto, "agenda");
    });
    todo();
    preseleccionar = (servicio, mascota, nombreMascota) => {
      if (mascota) {
        const m = agenda.querySelector('[name=mascota][value="' + String(mascota).replace(/["\\]/g, "\\$&") + '"]');
        if (m) m.checked = true;
      } else if (servicio && !servsPara(especie()).some(x => x.nombre === servicio)) {
        const s = buscarServ(servicio), m = s && (s.especies || [])[0];
        const inp = m && agenda.querySelector('[name=mascota][value="' + m + '"]');
        if (inp) inp.checked = true;
      }
      pintarServicios();
      if (servicio && [ ...sel.options ].some(o => o.value === servicio)) sel.value = servicio;
      if (nombreMascota) agenda.querySelector("[name=nombreMascota]").value = nombreMascota;
      pintarResumen();
      pintarDias();
      err.classList.add("hidden");
      agenda.scrollIntoView({
        behavior: VB.suave,
        block: "start"
      });
      setTimeout(() => sel.focus({
        preventScroll: true
      }), VB.reduceMotion ? 0 : 400);
    };
    document.addEventListener("click", ev => {
      const b = ev.target.closest("[data-agendar]");
      if (b) preseleccionar(b.dataset.agendar, b.dataset.mascota || "");
    });
  }, "la agenda");
  const fv = $("#form-vacunas");
  if (fv) VB.seguro(() => {
    const inp = $("#vac-nacimiento"), lista = $("#vac-lista"), err = $("#vac-error"), acciones = $("#vac-acciones");
    const hoy = ahora.fecha;
    inp.max = VB.iso(hoy);
    inp.min = VB.iso(VB.sumarDias(hoy, -365 * 20));
    inp.value = VB.iso(VB.sumarDias(hoy, -49));
    let proxima = null;
    const especie = () => (fv.querySelector("[name=vac-especie]:checked") || {}).value || ESPECIES_VAC[0];
    const fechaTxt = f => VB.fechaLarga(f) + (f.getFullYear() !== hoy.getFullYear() ? " de " + f.getFullYear() : "");
    const calcular = () => {
      proxima = null;
      if (!inp.value) {
        lista.innerHTML = '<li class="text-textoSuave">' + e(T.sinFecha) + "</li>";
        acciones.classList.add("hidden");
        return;
      }
      const nac = isoAFecha(inp.value);
      if (inp.value > VB.iso(hoy)) {
        err.textContent = T.errorFecha;
        err.classList.remove("hidden");
        lista.innerHTML = "";
        acciones.classList.add("hidden");
        return;
      }
      err.classList.add("hidden");
      const filas = (ESQ[especie()] || []).map(v => {
        let f = VB.sumarDias(nac, (Number(v.semanas) || 0) * 7);
        if (v.anual) while (f < hoy) f = new Date(f.getFullYear() + 1, f.getMonth(), f.getDate());
        return {
          v: v,
          f: f,
          paso: f < hoy
        };
      });
      filas.forEach(x => {
        if (!x.paso && !proxima) proxima = x;
      });
      lista.innerHTML = filas.map((x, i) => {
        const esProx = x === proxima, ultima = i === filas.length - 1;
        return '<li class="relative flex items-start gap-3 ' + (ultima ? "" : "pb-3") + '" data-mv="subir" style="--mv-delay:' + Math.min(i * 70, 560) + 'ms">' + (ultima ? "" : '<span aria-hidden="true" class="absolute left-[1.125rem] top-10 -bottom-1 w-0.5 -ml-px rounded-full ' + (x.paso ? "bg-acento/40" : "bg-linea") + '"></span>') + '<span class="relative w-9 h-9 mt-1.5 rounded-full grid place-items-center shrink-0 ' + (esProx ? "bg-acento text-white mv-pulso" : x.paso ? "bg-acento/10 text-acento" : "bg-fondo border-2 border-linea") + '"' + (esProx ? ' style="color:rgb(var(--c-acento))"' : "") + '><i data-lucide="' + (x.paso ? "check" : "syringe") + '" class="w-4 h-4' + (esProx ? " text-white" : "") + '"></i></span>' + '<span class="flex-1 min-w-0 rounded-2xl px-4 py-2.5 ' + (esProx ? "bg-acento text-white shadow-[4px_4px_0_rgb(var(--c-acentoSuave))]" : x.paso ? "text-textoSuave" : "bg-fondo") + '"><span class="block font-bold leading-tight">' + e(x.v.nombre) + '</span><span class="block text-sm ' + (esProx ? "text-white/90" : "") + '">' + e(fechaTxt(x.f)) + ' · <span class="font-extrabold">' + e(x.paso ? T.yaPaso : esProx ? T.proxima : T.despues) + "</span></span></span>" + "</li>";
      }).join("");
      MV.observar(lista);
      acciones.classList.toggle("hidden", !proxima);
      acciones.classList.toggle("flex", !!proxima);
      VB.icons();
    };
    const descargarICS = p => {
      const f = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
      const t = x => String(x).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
      const ics = [ "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VoltBeam//Recordatorio//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT", "UID:" + Date.now() + "@voltbeam", "DTSTAMP:" + (new Date).toISOString().replace(/[-:]/g, "").replace(/\.\d+/, ""), "DTSTART;VALUE=DATE:" + f(p.f), "DTEND;VALUE=DATE:" + f(VB.sumarDias(p.f, 1)), "SUMMARY:" + t(p.v.nombre + " · " + N.nombre), "DESCRIPTION:" + t("Fecha aproximada (calendario de ejemplo; confírmala con tu veterinario). Agenda por WhatsApp: " + VB.waUrl(NUM, VB.fill(M.general, {
        negocio: N.nombre
      }))), "LOCATION:" + t(N.direccion || ""), "BEGIN:VALARM", "TRIGGER:-P2D", "ACTION:DISPLAY", "DESCRIPTION:" + t("En 2 días: " + p.v.nombre), "END:VALARM", "END:VEVENT", "END:VCALENDAR" ].join("\r\n");
      const url = URL.createObjectURL(new Blob([ ics ], {
        type: "text/calendar;charset=utf-8"
      }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "recordatorio-vacuna.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4e3);
      VB.track("recordatorio_calendario", {
        tipo: "vacuna"
      });
    };
    fv.addEventListener("change", () => {
      calcular();
      VB.trackUnaVez("vacunas_usado", {});
    });
    inp.addEventListener("input", calcular);
    $("#vac-ics").addEventListener("click", () => {
      if (proxima) descargarICS(proxima);
    });
    $("#vac-agendar").addEventListener("click", () => {
      if (!proxima) return;
      const serv = SERVS.find(x => /vacun/i.test(x.nombre));
      if (preseleccionar && serv) preseleccionar(serv.nombre, especie()); else VB.openWA(NUM, VB.fill(M.vacuna, {
        vacuna: VB.minus(proxima.v.nombre),
        especie: VB.minus(especie()),
        nombre: "",
        fecha: VB.fechaLarga(proxima.f)
      }), "vacunas");
      VB.track("vacuna_agendar", {
        especie: especie()
      });
    });
    calcular();
  }, "el calendario de vacunación");
  const ilustra = $("#agenda-ilustra");
  if (ilustra && agenda) VB.seguro(() => {
    let tipo = iconoMascota((agenda.querySelector("[name=mascota]:checked") || {}).value);
    const saludar = () => {
      if (!MV.activo || !ilustra.animate) return;
      ilustra.querySelectorAll("[data-oreja]").forEach((o, i) => o.animate([ {
        transform: "rotate(0)"
      }, {
        transform: "rotate(" + (i ? 14 : -14) + "deg)"
      }, {
        transform: "rotate(0)"
      }, {
        transform: "rotate(" + (i ? 9 : -9) + "deg)"
      }, {
        transform: "rotate(0)"
      } ], {
        duration: 700,
        delay: 120,
        easing: "ease-in-out"
      }));
      const ojos = ilustra.querySelector("[data-ojos]");
      if (ojos) ojos.animate([ {
        transform: "scaleY(1)"
      }, {
        transform: "scaleY(.1)",
        offset: .5
      }, {
        transform: "scaleY(1)"
      } ], {
        duration: 220,
        delay: 900
      });
    };
    agenda.addEventListener("change", ev => {
      if (ev.target.name !== "mascota") return;
      const nuevo = iconoMascota(ev.target.value);
      if (nuevo === tipo) return;
      tipo = nuevo;
      if (!MV.activo || !ilustra.animate) {
        ilustra.innerHTML = dibujoMascota(tipo);
        return;
      }
      ilustra.getAnimations().forEach(a => a.cancel());
      ilustra.animate([ {
        transform: "none"
      }, {
        transform: "translateY(100%)"
      } ], {
        duration: 200,
        easing: "cubic-bezier(.5,0,.75,0)"
      }).finished.then(() => {
        ilustra.innerHTML = dibujoMascota(tipo);
        ilustra.animate([ {
          transform: "translateY(100%)"
        }, {
          transform: "translateY(-6%)",
          offset: .7
        }, {
          transform: "none"
        } ], {
          duration: 460,
          easing: "cubic-bezier(.34,1.4,.64,1)"
        });
        setTimeout(saludar, 250);
      }).catch(() => {});
    });
    MV.alEntrar(ilustra.parentElement, () => {
      ilustra.classList.add("mv-in");
      setTimeout(saludar, 650);
    }, .5);
  }, "la mascota de la agenda");
  const barraMovil = document.getElementById("barra-movil");
  if (barraMovil) MV.barra(barraMovil, {
    despuesDe: document.getElementById("inicio"),
    ocultarEn: [ document.getElementById("urgencias"), document.getElementById("ubicacion"), document.querySelector("footer") ],
    alCambiar: v => document.body.classList.toggle("vb-barra-activa", v && window.innerWidth < 1024)
  });
  if (VB.ajustarMarca) VB.ajustarMarca();
  MV.observar();
  VB.rastrearClicsWA();
  VB.activarMenuMovil();
  VB.icons();
  document.body.classList.add("listo");
  VB.jsonld({
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    name: N.nombre,
    description: S.hero && S.hero.subtitulo || "",
    url: location.href.split(/[?#]/)[0],
    telephone: "+" + String(N.telefono || NUM || "").replace(/\D/g, ""),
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
    const est = S.esteticaCanina || {};
    const tam = est.tamanos || [ "Chico", "Mediano", "Grande" ];
    C.bot.variables = Object.assign({
      negocio: N.nombre,
      direccion: N.direccion,
      mapsUrl: N.mapsUrl,
      horarioHoyFrase: horarioHoyFrase,
      listaEstetica: (est.servicios || []).map(x => "• " + x.nombre + ": " + (x.precios || []).map((p, i) => VB.minus(tam[i] || "") + " " + (conPrecio(p) ? mxn(p) : "a cotizar")).join(", ")).join("\n") || "pregúntanos por los precios."
    }, C.bot.variables || {});
    C.bot.fuentes = Object.assign({
      servicios: v => servsPara(v._esp || (MASCOTAS[0] || {}).nombre).map(x => ({
        texto: x.nombre,
        valor: VB.minus(x.nombre),
        extra: {
          _serv: x.nombre
        }
      })),
      dias: v => diasPara((buscarServ(v._serv) || {}).duracion).map(d => ({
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
