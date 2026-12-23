(function() {
  "use strict";
  const VB = {};
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  VB.reduceMotion = reduceMotion;
  VB.suave = reduceMotion ? "auto" : "smooth";
  VB.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
  VB.fill = (tpl, vars) => String(tpl ?? "").replace(/\{(\w+)\}/g, (_, k) => vars && vars[k] != null ? vars[k] : "").replace(/(^|[^.])\.\.(?!\.)/g, "$1.");
  VB.minus = t => {
    t = String(t || "");
    return /^[A-ZÁÉÍÓÚÑ]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
  };
  VB.waUrl = (numero, mensaje) => "https://wa.me/" + String(numero || "").replace(/\D/g, "") + (mensaje ? "?text=" + encodeURIComponent(String(mensaje).replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim()) : "");
  VB.abrirEnlace = url => {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("data-vb-interno", "");
    a.style.display = "none";
    if (esWA(url)) a.addEventListener("click", sinRastro);
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
  const esWA = url => /^https:\/\/wa\.me\//.test(url);
  const sinRastro = ev => ev.stopPropagation();
  VB.openWA = (numero, mensaje, origen) => {
    const url = VB.waUrl(numero, mensaje);
    VB.track("whatsapp_click", {
      origen: origen || "general"
    });
    VB.abrirEnlace(url);
    VB.avisoWA(url, mensaje);
  };
  VB.copiar = texto => {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texto).then(() => true, () => false);
    try {
      const t = document.createElement("textarea");
      t.value = texto;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      const ok = document.execCommand("copy");
      t.remove();
      return Promise.resolve(ok);
    } catch (e) {
      return Promise.resolve(false);
    }
  };
  let avisoTimer = null;
  VB.avisoWA = (url, mensaje) => {
    injectCSS();
    let el = document.getElementById("vb-aviso");
    if (!el) {
      el = document.createElement("div");
      el.id = "vb-aviso";
      el.setAttribute("role", "status");
      el.className = "vb-aviso fixed z-[95] left-3 right-3 bottom-3 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[380px] rounded-2xl bg-[#111B21] text-white shadow-2xl p-4";
      document.body.appendChild(el);
    }
    el.innerHTML = '<div class="flex items-start gap-3">' + '<span class="w-9 h-9 rounded-full bg-[#25D366] text-[#06331a] grid place-items-center shrink-0"><i data-lucide="check" class="w-5 h-5"></i></span>' + '<div class="flex-1 min-w-0"><p class="font-semibold leading-snug">Te abrimos WhatsApp con tu mensaje.</p>' + '<p class="text-sm text-white/75 mt-0.5">¿No se abrió? Usa uno de estos botones.</p></div>' + '<button type="button" data-vb-cerrar-aviso class="w-11 h-11 -mt-2 -mr-2 grid place-items-center rounded-full hover:bg-white/10" aria-label="Cerrar aviso"><i data-lucide="x" class="w-5 h-5"></i></button>' + "</div>" + '<div class="mt-3 grid grid-cols-2 gap-2">' + '<a href="' + VB.esc(url) + '" target="_blank" rel="noopener" data-vb-interno class="h-11 rounded-full bg-[#25D366] text-[#06331a] font-semibold text-sm grid place-items-center">Abrir WhatsApp</a>' + (mensaje ? '<button type="button" data-vb-copiar class="h-11 rounded-full border border-white/30 font-semibold text-sm">Copiar mensaje</button>' : "") + "</div>";
    const ponerAviso = v => {
      el.dataset.open = String(v);
      document.body.classList.toggle("vb-aviso-abierto", v);
    };
    ponerAviso(true);
    el.querySelector("a[data-vb-interno]").addEventListener("click", sinRastro);
    el.querySelector("[data-vb-cerrar-aviso]").addEventListener("click", () => ponerAviso(false));
    const cp = el.querySelector("[data-vb-copiar]");
    if (cp) cp.addEventListener("click", () => VB.copiar(String(mensaje)).then(ok => {
      cp.textContent = ok ? "¡Copiado!" : "No se pudo copiar";
    }));
    VB.icons();
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => ponerAviso(false), 15e3);
  };
  let rastreando = false;
  VB.rastrearClicsWA = () => {
    if (rastreando) return;
    rastreando = true;
    document.addEventListener("click", ev => {
      const a = ev.target.closest && ev.target.closest('a[href^="https://wa.me"]');
      if (a && !a.hasAttribute("data-vb-interno")) VB.track("whatsapp_click", {
        origen: a.dataset.origen || "enlace"
      });
      const barra = ev.target.closest && ev.target.closest("aside");
      const enBarra = barra && barra.querySelector('[data-origen="aviso-demo"]') && !ev.target.closest('a:not([data-origen="aviso-demo"]), button');
      const boton = a && /^demo-/.test(a.dataset.origen || "") ? a.dataset.origen : "";
      if (enBarra || boton) VB.track("quiero_una_asi", {
        origen: boton || "aviso-demo"
      });
    });
  };
  VB.activarMenuMovil = () => {
    const b = document.querySelector("[data-menu-boton]"), p = document.querySelector("[data-menu-panel]");
    if (!b || !p) return;
    const poner = abierto => {
      p.hidden = !abierto;
      b.setAttribute("aria-expanded", String(abierto));
    };
    b.addEventListener("click", () => poner(p.hidden));
    p.addEventListener("click", e => {
      if (e.target.closest("a")) poner(false);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !p.hidden) {
        poner(false);
        b.focus();
      }
    });
  };
  let marcaLista = false;
  VB.ajustarMarca = () => {
    document.querySelectorAll("[data-marca]").forEach(el => {
      el.style.fontSize = "";
      const min = Number(el.getAttribute("data-marca-min")) || 12;
      let f = parseFloat(getComputedStyle(el).fontSize) || 16;
      const cabe = () => {
        const lh = parseFloat(getComputedStyle(el).lineHeight) || f * 1.1;
        return el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().height <= lh * 2 + 2;
      };
      while (f - .5 >= min && !cabe()) {
        f -= .5;
        el.style.fontSize = f + "px";
      }
    });
    if (marcaLista) return;
    marcaLista = true;
    let t = 0;
    addEventListener("resize", () => {
      clearTimeout(t);
      t = setTimeout(VB.ajustarMarca, 120);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(VB.ajustarMarca);
  };
  const LUCIDE_CDN = "https://unpkg.com/lucide@1.75.0/dist/umd/lucide.min.js";
  const NS = "http://www.w3.org/2000/svg";
  const svgDe = (nombre, i) => {
    const nodo = window.VB_ICONOS && window.VB_ICONOS[nombre];
    if (!nodo) return null;
    const svg = document.createElementNS(NS, "svg");
    const base = {
      xmlns: NS,
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    };
    Object.entries(base).forEach(([k, v]) => svg.setAttribute(k, v));
    [ ...i.attributes ].forEach(a => {
      if (a.name !== "data-lucide") svg.setAttribute(a.name, a.value);
    });
    svg.setAttribute("class", ("lucide lucide-" + nombre + " " + (i.getAttribute("class") || "")).trim());
    svg.setAttribute("aria-hidden", "true");
    nodo.forEach(([tag, attrs]) => {
      const el = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      svg.appendChild(el);
    });
    return svg;
  };
  let cargandoLucide = false;
  let iconosEstado = "";
  VB.icons = () => {
    let faltan = 0;
    document.querySelectorAll("i[data-lucide]").forEach(i => {
      const s = svgDe(i.dataset.lucide, i);
      if (s) i.replaceWith(s); else faltan++;
    });
    if (!faltan) return;
    if (!window.VB_ICONOS && iconosEstado !== "fallo") {
      if (iconosEstado === "pidiendo") return;
      iconosEstado = "pidiendo";
      if (!document.querySelector('script[src*="iconos.js"]')) {
        const si = document.createElement("script");
        si.src = "./iconos.js";
        si.async = true;
        si.onerror = () => {
          iconosEstado = "fallo";
          VB.icons();
        };
        document.head.appendChild(si);
        return;
      }
      if (document.readyState !== "complete") {
        window.addEventListener("load", () => {
          iconosEstado = window.VB_ICONOS ? "" : "fallo";
          VB.icons();
        }, {
          once: true
        });
        return;
      }
      iconosEstado = "fallo";
    }
    if (window.lucide && window.lucide.createIcons) {
      window.lucide.createIcons();
      return;
    }
    if (cargandoLucide) return;
    cargandoLucide = true;
    const sc = document.createElement("script");
    sc.src = LUCIDE_CDN;
    sc.async = true;
    sc.onload = () => VB.icons();
    document.head.appendChild(sc);
  };
  VB.compartir = (datos, boton) => {
    datos = Object.assign({
      title: document.title,
      url: location.href.split("#")[0]
    }, datos || {});
    VB.track("compartir", {
      pagina: location.pathname
    });
    if (navigator.share) return navigator.share(datos).catch(() => {});
    return VB.copiar((datos.text ? datos.text + "\n" : "") + datos.url).then(ok => {
      if (!boton) return;
      const antes = boton.innerHTML;
      boton.textContent = ok ? "¡Link copiado!" : "No se pudo copiar";
      setTimeout(() => {
        boton.innerHTML = antes;
        VB.icons();
      }, 2200);
    });
  };
  document.addEventListener("click", ev => {
    const b = ev.target.closest && ev.target.closest("[data-compartir]");
    if (b) VB.compartir({
      text: b.dataset.compartir || "Mira esta demo:"
    }, b);
  });
  VB.hexOk = v => /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(v ?? "").trim());
  const hexToRgbArr = hex => {
    let h = String(hex).trim().replace("#", "");
    if (h.length === 3) h = h.split("").map(c => c + c).join("");
    const n = parseInt(h, 16);
    return [ n >> 16 & 255, n >> 8 & 255, n & 255 ];
  };
  VB.hexToRgb = hexToRgbArr;
  VB.luminancia = hex => {
    const f = c => {
      c /= 255;
      return c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4);
    };
    const [r, g, b] = hexToRgbArr(hex);
    return .2126 * f(r) + .7152 * f(g) + .0722 * f(b);
  };
  VB.contraste = (a, b) => {
    const x = VB.luminancia(a), y = VB.luminancia(b);
    return (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
  };
  VB.applyColors = colores => {
    const root = document.documentElement;
    Object.entries(colores || {}).forEach(([k, v]) => {
      if (VB.hexOk(v)) root.style.setProperty("--c-" + k, hexToRgbArr(v).join(" ")); else console.warn("[VoltBeam] Color inválido en config.js: " + k + ' = "' + v + '". Usa el formato #RRGGBB.');
    });
  };
  VB.zona = "America/Mexico_City";
  VB.DIAS = [ "domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado" ];
  VB.DIAS_CORTOS = [ "Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb" ];
  VB.MESES = [ "enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre" ];
  VB.ahora = zona => {
    const d = new Date;
    try {
      const p = new Intl.DateTimeFormat("en-US", {
        timeZone: zona || VB.zona,
        weekday: "short",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).formatToParts(d);
      const g = t => (p.find(x => x.type === t) || {}).value;
      const dias = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6
      };
      const h = Number(g("hour")) % 24;
      return {
        dia: dias[g("weekday")],
        min: h * 60 + Number(g("minute")),
        fecha: new Date(Number(g("year")), Number(g("month")) - 1, Number(g("day")))
      };
    } catch (e) {
      return {
        dia: d.getDay(),
        min: d.getHours() * 60 + d.getMinutes(),
        fecha: new Date(d.getFullYear(), d.getMonth(), d.getDate())
      };
    }
  };
  VB.iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  VB.sumarDias = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  VB.fechaLarga = d => VB.DIAS[d.getDay()] + " " + d.getDate() + " de " + VB.MESES[d.getMonth()];
  VB.aMin = hhmm => {
    const [h, m] = String(hhmm || "0:0").split(":").map(Number);
    return (h || 0) * 60 + (m || 0);
  };
  VB.aHHMM = min => {
    min = (min % 1440 + 1440) % 1440;
    return String(Math.floor(min / 60)).padStart(2, "0") + ":" + String(min % 60).padStart(2, "0");
  };
  VB.hora12 = hhmm => {
    let [h, m] = String(hhmm).split(":").map(Number);
    m = m || 0;
    if (h === 23 && m === 59 || (h === 0 || h === 24) && m === 0) return "medianoche";
    if (h === 12 && m === 0) return "12 p.m.";
    const suf = h >= 12 && h < 24 ? "p.m." : "a.m.";
    h = h % 12 || 12;
    return h + (m ? ":" + String(m).padStart(2, "0") : "") + " " + suf;
  };
  VB.aLas = hhmm => {
    const t = VB.hora12(hhmm);
    return (t === "medianoche" || /^1(:| )/.test(t) ? "a la " : "a las ") + t;
  };
  VB.turnosDe = (horario, dia) => (horario || []).filter(h => h && h.dia === dia).map(h => {
    const a = VB.aMin(h.abre);
    let c = VB.aMin(h.cierra);
    if (c <= a) c += 1440;
    return {
      abre: a,
      cierra: c,
      txtAbre: h.abre,
      txtCierra: h.cierra
    };
  });
  VB.turnoActivo = (horario, dia, min) => {
    const hoy = VB.turnosDe(horario, dia).find(t => min >= t.abre && min < t.cierra);
    if (hoy) return hoy;
    const ayer = VB.turnosDe(horario, (dia + 6) % 7).find(t => t.cierra > 1440 && min + 1440 < t.cierra);
    return ayer || null;
  };
  VB.proximaApertura = (horario, dia, min) => {
    for (let i = 0; i <= 7; i++) {
      const d = (dia + i) % 7;
      const t = VB.turnosDe(horario, d).sort((x, y) => x.abre - y.abre).find(x => i > 0 || x.abre > min);
      if (t) return {
        enDias: i,
        dia: d,
        turno: t
      };
    }
    return null;
  };
  const oscurecer = (hex, f) => "#" + hexToRgbArr(hex).map(c => Math.round(c * f).toString(16).padStart(2, "0")).join("");
  const aclarar = (hex, f) => "#" + hexToRgbArr(hex).map(c => Math.round(c + (255 - c) * f).toString(16).padStart(2, "0")).join("");
  VB.colorLegible = hex => {
    let c = hex.length === 4 ? "#" + hex.slice(1).split("").map(x => x + x).join("") : hex;
    for (let i = 0; i < 30 && VB.contraste(c, "#FFFFFF") < 4.5; i++) c = oscurecer(c, .93);
    return c;
  };
  const limpio = (v, max) => String(v || "").replace(/[\u0000-\u001f\u007f<>{}]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
  const parametro = n => {
    try {
      return new URLSearchParams(location.search).get(n);
    } catch (e) {
      return null;
    }
  };
  VB.prospecto = (C, opciones) => {
    opciones = opciones || {};
    if (C.modoDemo) {
      const m = location.pathname.match(/\/demos\/([^/]+)/);
      VB.demoActual = m ? m[1] : C.negocio && C.negocio.nombre || "demo";
    }
    const permitido = C.permitirPersonalizacionURL !== undefined ? !!C.permitirPersonalizacionURL : !!C.modoDemo;
    if (!permitido) return null;
    let q;
    try {
      q = new URLSearchParams(location.search);
    } catch (e) {
      return null;
    }
    const out = {};
    const negocio = limpio(q.get("negocio"), 40);
    if (negocio) out.negocio = negocio;
    let color = String(q.get("color") || "").trim();
    if (color && color.charAt(0) !== "#") color = "#" + color;
    if (VB.hexOk(color)) out.color = VB.colorLegible(color);
    const wa = String(q.get("wa") || "").replace(/\D/g, "");
    if (/^52\d{10}$/.test(wa)) out.wa = wa;
    if (!Object.keys(out).length) return null;
    C.negocio = C.negocio || {};
    if (out.negocio) {
      C.negocio.nombre = out.negocio;
      C.negocio.nombreCorto = out.negocio;
      if (C.bot) C.bot.nombre = out.negocio;
      const sufijo = document.title.split("|").slice(1).join("|").trim();
      document.title = out.negocio + (sufijo ? " | " + sufijo : "");
      const av = C.secciones && C.secciones.avisoDemo;
      if (av) av.texto = "Demo creada por VoltBeam para " + out.negocio + ".";
    }
    if (out.color) {
      C.colores = Object.assign({}, C.colores || {}, {
        acento: out.color
      });
      if (opciones.suave) C.colores.acentoSuave = aclarar(out.color, .88);
      const m = document.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute("content", out.color);
    }
    if (out.wa) {
      C.contacto = C.contacto || {};
      C.contacto.whatsapp = out.wa;
    }
    VB.track("demo_personalizada", {
      negocio: out.negocio || "",
      color: out.color || ""
    });
    VB.prospectoActivo = out;
    return out;
  };
  VB.errores = [];
  VB.seguro = (fn, etiqueta) => {
    try {
      return fn();
    } catch (e) {
      const m = "Error en " + (etiqueta || "la página") + ": " + (e && e.message ? e.message : e);
      console.error("[VoltBeam] " + m, e);
      VB.errores.push(m);
      if (window.__vbErr) window.__vbErr.push(m);
      return "";
    }
  };
  VB.secciones = (orden, R, S) => (orden || []).filter(n => S[n] && S[n].activo && R[n]).map(n => VB.seguro(() => R[n](S[n]), 'la sección "' + n + '"')).join("");
  VB.jsonld = obj => {
    try {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.textContent = JSON.stringify(obj);
      document.head.appendChild(s);
    } catch (e) {}
  };
  VB.horarioLD = horario => {
    const nombres = [ "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday" ];
    return (horario || []).map(h => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "https://schema.org/" + nombres[h.dia],
      opens: h.abre,
      closes: h.cierra === "23:59" ? "23:59" : h.cierra
    }));
  };
  const ENFOCABLES = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  VB.dialogo = (panel, opciones) => {
    opciones = opciones || {};
    let origen = null;
    const fondo = () => {
      const excl = opciones.excluir || [], out = [];
      for (let n = panel; n && n !== document.body; n = n.parentElement) {
        [ ...n.parentElement.children ].forEach(c => {
          if (c !== n && c.tagName !== "SCRIPT" && !excl.some(x => x && (c === x || c.contains(x)))) out.push(c);
        });
      }
      return out;
    };
    const visibles = () => [ ...panel.querySelectorAll(ENFOCABLES) ].filter(el => el.offsetParent !== null || el === document.activeElement);
    const alTeclear = e => {
      if (e.key === "Escape") {
        e.preventDefault();
        api.cerrar();
        return;
      }
      if (e.key !== "Tab") return;
      const f = visibles();
      if (!f.length) return;
      const primero = f[0], ultimo = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === primero || !panel.contains(document.activeElement))) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && (document.activeElement === ultimo || !panel.contains(document.activeElement))) {
        e.preventDefault();
        primero.focus();
      }
    };
    const api = {
      abierto: false,
      abrir: enfocar => {
        if (api.abierto) return;
        api.abierto = true;
        origen = document.activeElement;
        panel.setAttribute("aria-modal", "true");
        if (opciones.inertFondo === undefined || opciones.inertFondo()) fondo().forEach(el => {
          el.setAttribute("inert", "");
          el.dataset.vbInert = "1";
        });
        document.addEventListener("keydown", alTeclear);
        setTimeout(() => {
          const el = enfocar || visibles()[0];
          if (el) el.focus({
            preventScroll: true
          });
        }, 60);
      },
      cerrar: () => {
        if (!api.abierto) return;
        api.abierto = false;
        document.querySelectorAll("[data-vb-inert]").forEach(el => {
          el.removeAttribute("inert");
          delete el.dataset.vbInert;
        });
        document.removeEventListener("keydown", alTeclear);
        if (opciones.alCerrar) opciones.alCerrar();
        const volver = opciones.volverA ? opciones.volverA() : origen;
        if (volver && volver.focus) volver.focus({
          preventScroll: true
        });
      }
    };
    return api;
  };
  VB.enlacePrivacidad = (url, porDefecto, separador) => {
    const u = url === undefined ? porDefecto : url;
    if (!u) return "";
    return "<span data-privacidad>" + (separador === undefined ? " · " : separador) + '<a href="' + VB.esc(u) + '" style="text-decoration:underline;text-underline-offset:3px">Aviso de privacidad</a></span>';
  };
  let analiticaLista = false;
  const esDeCasa = () => {
    const v = parametro("yo"), K = "vb_yo";
    try {
      if (v === "1") localStorage.setItem(K, "1");
      if (v === "0") localStorage.removeItem(K);
      const marcado = localStorage.getItem(K) === "1";
      if (v === "1" || v === "0") {
        const u = new URL(location.href);
        u.searchParams.delete("yo");
        history.replaceState(history.state, "", u.href);
      }
      return marcado;
    } catch (e) {
      return v === "1";
    }
  };
  VB.analytics = cfg => {
    cfg = cfg || {};
    if (analiticaLista || window.self !== window.top) return;
    if (location.protocol === "file:" || /^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname)) return;
    if (esDeCasa()) return;
    analiticaLista = true;
    ctx = contexto();
    if (cfg.metaPixelId) {
      !function(f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function() {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", cfg.metaPixelId);
      window.fbq("track", "PageView");
    }
    if (cfg.googleAnalyticsId) {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.googleAnalyticsId);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function() {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date);
      window.gtag("config", cfg.googleAnalyticsId);
    }
    if (VB.demoActual && (cfg.metaPixelId || cfg.googleAnalyticsId)) {
      let desdePrincipal = false;
      try {
        const r = new URL(document.referrer);
        desdePrincipal = r.origin === location.origin && !/\/demos\//.test(r.pathname);
      } catch (e) {}
      if (nuevaEnSesion("demo_abierta")) VB.track("demo_abierta", {
        demo: VB.demoActual,
        personalizada: VB.prospectoActivo ? "si" : "no"
      }, desdePrincipal);
      let seg = 0;
      const reloj = setInterval(() => {
        if (document.hidden || ++seg < 30) return;
        clearInterval(reloj);
        demoUso("30s");
      }, 1e3);
    }
  };
  let ctx = null;
  const contexto = () => ({
    demo: VB.demoActual || "principal",
    negocio: limpio(parametro("negocio"), 40),
    origen: limpio(parametro("o"), 40).toLowerCase() || "directo"
  });
  const nuevaEnSesion = evento => {
    const k = "vb_" + evento + ":" + ctx.demo + ":" + ctx.negocio;
    try {
      const antes = Number(sessionStorage.getItem(k)) || 0;
      sessionStorage.setItem(k, String(Date.now()));
      return Date.now() - antes > 30 * 6e4;
    } catch (e) {
      return true;
    }
  };
  const PASOS = [ "agenda_usada", "cita_enviada", "necesidad_usada", "msi_usado", "recomendador_usado", "vacunas_usado", "agregar_platillo", "agregar_modelo", "apartar_modelo", "pedido_enviado", "reserva_enviada", "cotizador_usado", "cotizacion_impresa", "cotizacion_enviada", "sintoma", "revision_pedida", "mantenimiento_usado", "seguimiento" ];
  let usoMedido = false;
  const demoUso = motivo => {
    if (usoMedido || !ctx || !VB.demoActual) return;
    usoMedido = true;
    if (nuevaEnSesion("demo_uso")) VB.track("demo_uso", {
      motivo: motivo
    });
  };
  const paraGA = datos => {
    const d = Object.assign({}, datos);
    if (d.origen !== undefined) d.boton = d.origen;
    if (d.demo !== undefined && d.demo !== ctx.demo) d.demo_destino = d.demo;
    return Object.assign(d, ctx);
  };
  VB.track = (evento, datos, soloGA) => {
    try {
      if (window.fbq && !soloGA) {
        const d = datos || {};
        const demo = evento === "ver_demo" || evento === "demo_abierta" ? d.demo : evento === "bot_link" && /(^|\/)demos\/[^/]+/.test(d.url || "") ? d.url.match(/demos\/([^/?#]+)/)[1] : "";
        if (evento === "whatsapp_click") window.fbq("track", "Lead", {
          origen: d.origen || "general"
        }); else if (demo) window.fbq("track", "ViewContent", Object.assign({
          content_name: demo,
          content_category: "demo"
        }, d)); else window.fbq("trackCustom", evento, d);
      }
      if (window.gtag && ctx) window.gtag("event", evento, paraGA(datos));
      if (PASOS.includes(evento)) demoUso("herramienta");
    } catch (e) {}
  };
  const yaRegistrados = {};
  VB.trackUnaVez = (evento, datos) => {
    if (yaRegistrados[evento]) return;
    yaRegistrados[evento] = true;
    VB.track(evento, datos);
  };
  const css = `\n  i[data-lucide]{display:inline-block;flex-shrink:0}\n  svg.lucide{flex-shrink:0}\n  .vbchat{--wa-bg:#0B141A;--wa-head:#1F2C34;--wa-in:#1F2C34;--wa-out:#005C4B;--wa-text:#E9EDEF;--wa-sub:#8696A0;--wa-sub-out:#C5D6D1;--wa-chip:#0B141A;--wa-chip-b:#2A3942;--wa-chip-t:#53BDEB;--wa-doodle:rgba(255,255,255,.035)}\n  .vbchat.vb-claro{--wa-bg:#EFEAE2;--wa-head:#008069;--wa-in:#FFFFFF;--wa-out:#D9FDD3;--wa-text:#111B21;--wa-sub:#5E6E78;--wa-sub-out:#4A5A63;--wa-chip:#FFFFFF;--wa-chip-b:#C3CBD0;--wa-chip-t:#00715D;--wa-doodle:rgba(0,0,0,.035)}\n  .vbchat .vb-body{background-color:var(--wa-bg);background-image:radial-gradient(var(--wa-doodle) 1.2px,transparent 1.2px);background-size:18px 18px}\n  .vbchat .vb-b{max-width:82%;padding:6px 9px 8px;border-radius:8px;font-size:14.5px;line-height:1.38;color:var(--wa-text);box-shadow:0 1px .5px rgba(0,0,0,.13);position:relative;word-wrap:break-word;white-space:pre-line}\n  .vbchat .vb-in{background:var(--wa-in);align-self:flex-start;border-top-left-radius:0}\n  .vbchat .vb-out{background:var(--wa-out);align-self:flex-end;border-top-right-radius:0}\n  .vbchat .vb-t{display:block;text-align:right;font-size:11px;color:var(--wa-sub);margin-top:2px;margin-bottom:-3px}\n  .vbchat .vb-out .vb-t{color:var(--wa-sub-out)}\n  .vbchat .vb-head{background:var(--wa-head);color:#fff}\n  .vbchat .vb-head .vb-sub{color:rgba(255,255,255,.8)}\n  .vbchat .vb-chip{background:var(--wa-chip);border:1px solid var(--wa-chip-b);color:var(--wa-chip-t);border-radius:999px;padding:0 16px;min-height:44px;font-size:14.5px;font-weight:600;transition:background .15s,transform .1s}\n  .vbchat .vb-chip:hover{filter:brightness(1.12)}\n  .vbchat .vb-chip:active{transform:scale(.93);filter:brightness(1.2)}\n  .vbchat .vb-foot{background:var(--wa-head)}\n  .vbchat.vb-claro .vb-foot{background:#F0F2F5}\n  .vbchat .vb-input{background:var(--wa-chip);color:var(--wa-text);border:1px solid var(--wa-chip-b)}\n  .vbchat .vb-typing{display:inline-flex;gap:4px;padding:12px 12px}\n  .vbchat .vb-typing i{width:7px;height:7px;border-radius:50%;background:var(--wa-sub);animation:vbdot 1.1s infinite}\n  .vbchat .vb-typing i:nth-child(2){animation-delay:.15s}.vbchat .vb-typing i:nth-child(3){animation-delay:.3s}\n  @keyframes vbdot{0%,60%,100%{opacity:.35;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}\n  .vb-launcher{transition:translate .3s cubic-bezier(.16,1,.3,1),filter .15s,transform .2s,opacity .2s}\n  .vb-launcher[data-oculto="true"]{opacity:0;transform:translateY(16px) scale(.9);pointer-events:none}\n  body.vb-barra-activa .vb-launcher{translate:0 -5rem}\n  .vbchat .vb-check{letter-spacing:-3px;margin-left:2px;transition:color .3s}\n  .vbchat .vb-leido{color:#53BDEB}\n  .vbchat .vb-fila{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 82%,transparent);mask-image:linear-gradient(90deg,#000 82%,transparent);padding-right:24px}\n  .vbchat .vb-fila::-webkit-scrollbar{display:none}\n  .vbchat .vb-fila>*{flex:0 0 auto}\n  .vb-pop{animation:vbpop .22s ease-out both}\n  @keyframes vbpop{from{opacity:0;transform:translateY(6px) scale(.98)}to{opacity:1;transform:none}}\n  .vbchat .vb-in.vb-pop{animation:vbin .34s cubic-bezier(.2,.9,.3,1.15) both;transform-origin:0 0}\n  .vbchat .vb-out.vb-pop{animation:vbout .3s cubic-bezier(.2,.9,.3,1.15) both;transform-origin:100% 0}\n  @keyframes vbin{from{opacity:0;transform:translate3d(-12px,4px,0) scale(.9)}to{opacity:1;transform:none}}\n  @keyframes vbout{from{opacity:0;transform:translate3d(12px,4px,0) scale(.9)}to{opacity:1;transform:none}}\n  .vbchat .vb-chip.vb-pop:nth-child(2){animation-delay:.05s}.vbchat .vb-chip.vb-pop:nth-child(3){animation-delay:.1s}.vbchat .vb-chip.vb-pop:nth-child(4){animation-delay:.15s}.vbchat .vb-chip.vb-pop:nth-child(n+5){animation-delay:.2s}\n  .vb-launcher[data-oculto="false"]{animation:vbllega .55s cubic-bezier(.34,1.56,.64,1) both}\n  @keyframes vbllega{from{opacity:0;transform:translateY(18px) scale(.6)}to{opacity:1;transform:none}}\n  .vb-launcher::after{content:"";position:absolute;inset:0;border-radius:999px;border:2px solid #25D366;opacity:0;pointer-events:none}\n  .vb-launcher[data-oculto="false"]::after{animation:vbllama 1.6s ease-out .5s 2}\n  @keyframes vbllama{0%{opacity:.7;transform:scale(1)}100%{opacity:0;transform:scale(1.45)}}\n  html[data-mov="ninguno"] .vb-pop,html[data-mov="ninguno"] .vb-launcher,html[data-mov="ninguno"] .vb-launcher::after{animation:none!important}\n  .vb-panel{transform-origin:bottom right;transition:opacity .2s ease,transform .2s ease}\n  .vb-panel[data-open="false"]{opacity:0;transform:translateY(12px) scale(.98);pointer-events:none;visibility:hidden}\n  .vb-panel[data-open="true"]{opacity:1;transform:none;visibility:visible}\n  [data-marca]{min-width:0;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;overflow-wrap:break-word;line-height:1.08;text-wrap:balance}\n  body.vb-aviso-abierto .mv-barra{transform:translateY(130%)!important;visibility:hidden!important}\n  .vb-aviso{transition:opacity .2s ease,transform .2s ease}\n  .vb-aviso[data-open="false"]{opacity:0;transform:translateY(12px);pointer-events:none;visibility:hidden}\n  @media (prefers-reduced-motion: reduce){.vb-pop,.vbchat .vb-in.vb-pop,.vbchat .vb-out.vb-pop,.vbchat .vb-typing i,.vb-launcher,.vb-launcher::after{animation:none!important}.vb-panel,.vb-aviso,.vb-launcher{transition:none}}\n  `;
  const injectCSS = () => {
    if (document.getElementById("vb-chat-css")) return;
    const st = document.createElement("style");
    st.id = "vb-chat-css";
    st.textContent = css;
    document.head.appendChild(st);
  };
  const now = () => {
    const d = new Date;
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, "0");
    const suf = h >= 12 ? "p.m." : "a.m.";
    h = h % 12 || 12;
    return h + ":" + m + " " + suf;
  };
  const wait = ms => new Promise(r => setTimeout(r, reduceMotion ? 0 : ms));
  const bubble = (texto, de, hora, leido) => {
    const el = document.createElement("div");
    el.className = "vb-b vb-pop " + (de === "bot" ? "vb-in" : "vb-out");
    el.innerHTML = VB.esc(texto) + '<span class="vb-t">' + VB.esc(hora || now()) + (de === "bot" ? "" : '<span class="vb-check' + (leido ? " vb-leido" : "") + '" aria-hidden="true"> ✓✓</span>') + "</span>";
    return el;
  };
  const typingEl = () => {
    const el = document.createElement("div");
    el.className = "vb-b vb-in vb-pop";
    el.style.padding = "0";
    el.innerHTML = '<span class="vb-typing" role="img" aria-label="escribiendo"><i></i><i></i><i></i></span>';
    return el;
  };
  VB.playChat = async (contenedor, mensajes, opciones) => {
    injectCSS();
    opciones = opciones || {};
    const estado = opciones.estadoEl;
    const cancelado = opciones.cancelado || (() => false);
    const reservar = !!opciones.reservar;
    const lugares = reservar ? (mensajes || []).map(m => {
      const b = bubble(m.texto, m.de, m.hora);
      b.classList.remove("vb-pop");
      b.style.visibility = "hidden";
      contenedor.appendChild(b);
      return b;
    }) : [];
    const mostrar = (i, m, leido) => {
      if (!reservar) {
        contenedor.appendChild(bubble(m.texto, m.de, m.hora, leido));
        contenedor.scrollTop = contenedor.scrollHeight;
        return;
      }
      const b = lugares[i];
      b.style.visibility = "";
      if (!leido) b.classList.add("vb-pop"); else {
        const c = b.querySelector(".vb-check");
        if (c) c.classList.add("vb-leido");
      }
    };
    let n = 0;
    for (const m of mensajes || []) {
      const i = n;
      if (cancelado()) return;
      if (n++ < (opciones.inmediatos || 0)) {
        mostrar(i, m, true);
        continue;
      }
      if (m.de === "bot") {
        if (estado) estado.textContent = "escribiendo…";
        const t = typingEl();
        if (reservar) {
          t.style.cssText = "position:absolute;left:0;top:0;padding:0;visibility:visible";
          lugares[i].appendChild(t);
        } else contenedor.appendChild(t);
        const visibles = [ ...contenedor.querySelectorAll(".vb-out") ].filter(x => x.style.visibility !== "hidden");
        const ultimo = visibles.length && visibles[visibles.length - 1].querySelector(".vb-check");
        if (ultimo) ultimo.classList.add("vb-leido");
        await wait(Math.min(1700, 500 + String(m.texto).length * 18));
        t.remove();
        if (cancelado()) return;
        if (estado) estado.textContent = opciones.estadoTexto || "en línea";
      } else {
        await wait(900);
        if (cancelado()) return;
      }
      mostrar(i, m, false);
    }
    if (opciones.alTerminar && !cancelado()) opciones.alTerminar();
  };
  VB.Bot = function(cfg, numeroWA) {
    if (!cfg || !cfg.activo) return null;
    injectCSS();
    const tema = cfg.tema === "claro" ? "vb-claro" : "";
    const base = Object.assign({}, cfg.variables || {});
    const vars = Object.assign({}, base);
    let ocupado = false;
    const iaReal = cfg.iaReal && cfg.iaReal.url ? cfg.iaReal : null;
    let modoIA = !!iaReal;
    const etiqueta = iaReal ? "IA real (demo)" : "simulación";
    const launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = "vb-launcher fixed z-[60] bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-[#06331a] font-semibold shadow-[0_10px_30px_-8px_rgba(37,211,102,.6)] w-14 sm:w-auto sm:pl-4 sm:pr-5 h-14 hover:brightness-105 active:scale-[.98] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40";
    launcher.setAttribute("aria-haspopup", "dialog");
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-label", (cfg.textoBoton || "Probar asistente") + " (" + etiqueta + ")");
    launcher.innerHTML = '<i data-lucide="message-circle" class="w-6 h-6"></i><span class="hidden sm:inline text-[15px]">' + VB.esc(cfg.textoBoton || "Probar asistente") + "</span>";
    const panel = document.createElement("section");
    panel.className = "vb-panel vbchat " + tema + " fixed z-[70] inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[380px] sm:h-[620px] sm:max-h-[calc(100dvh-8rem)] flex flex-col sm:rounded-2xl overflow-hidden shadow-2xl";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", (cfg.nombre || "Asistente") + " (" + etiqueta + ")");
    panel.dataset.open = "false";
    panel.innerHTML = '<header class="vb-head flex items-center gap-2 px-2 py-1.5 pt-[max(.375rem,env(safe-area-inset-top))]">' + '<button type="button" data-vb="cerrar" class="w-11 h-11 grid place-items-center rounded-full hover:bg-white/10" aria-label="Cerrar"><i data-lucide="arrow-left" class="w-5 h-5"></i></button>' + (cfg.avatar ? '<img src="' + VB.esc(cfg.avatar) + '" alt="" class="w-9 h-9 rounded-full object-contain p-1.5" style="background:' + VB.esc(cfg.avatarFondo || "#000") + '">' : '<div class="w-9 h-9 rounded-full grid place-items-center bg-white/20"><i data-lucide="' + VB.esc(cfg.avatarIcono || "bot") + '" class="w-5 h-5"></i></div>') + '<div class="flex-1 min-w-0 pl-1"><p class="font-semibold text-[15px] leading-tight truncate">' + VB.esc(cfg.nombre) + '</p><p class="vb-sub text-xs leading-tight" data-vb="estado">' + VB.esc(cfg.estado || "en línea") + "</p></div>" + '<button type="button" data-vb="reiniciar" class="w-11 h-11 grid place-items-center rounded-full hover:bg-white/10" aria-label="Reiniciar conversación"><i data-lucide="rotate-ccw" class="w-[18px] h-[18px]"></i></button>' + "</header>" + '<div class="vb-body flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-1.5" data-vb="body" aria-live="polite"></div>' + '<div class="vb-foot px-3 pt-2.5 pb-[max(.75rem,env(safe-area-inset-bottom))]">' + '<div data-vb="acciones" class="flex flex-wrap gap-2 justify-end min-h-[2.75rem]"></div>' + '<p class="text-[11px] mt-2 text-center" style="color:var(--wa-sub)" data-vb="aviso">' + VB.esc(cfg.aviso || "Simulación de demostración") + "</p>" + "</div>";
    document.body.appendChild(launcher);
    document.body.appendChild(panel);
    const $ = sel => panel.querySelector('[data-vb="' + sel + '"]');
    const body = $("body"), acciones = $("acciones"), estado = $("estado");
    const scroll = () => {
      body.scrollTop = body.scrollHeight;
    };
    const movil = () => window.innerWidth < 640;
    const limpiarAcciones = () => {
      acciones.innerHTML = "";
    };
    const CLAVE = "vb-chat:" + location.pathname;
    let hist = [];
    const guardar = paso => {
      try {
        sessionStorage.setItem(CLAVE, JSON.stringify({
          vars: vars,
          hist: hist,
          paso: paso
        }));
      } catch (e) {}
    };
    const leer = () => {
      try {
        return JSON.parse(sessionStorage.getItem(CLAVE) || "null");
      } catch (e) {
        return null;
      }
    };
    const borrar = () => {
      try {
        sessionStorage.removeItem(CLAVE);
      } catch (e) {}
    };
    let audio = null;
    const sonar = () => {
      if (!cfg.sonido || reduceMotion) return;
      try {
        audio = audio || new (window.AudioContext || window.webkitAudioContext);
        const o = audio.createOscillator(), g = audio.createGain();
        o.frequency.value = 880;
        g.gain.setValueAtTime(1e-4, audio.currentTime);
        g.gain.exponentialRampToValueAtTime(.06, audio.currentTime + .01);
        g.gain.exponentialRampToValueAtTime(1e-4, audio.currentTime + .18);
        o.connect(g);
        g.connect(audio.destination);
        o.start();
        o.stop(audio.currentTime + .2);
      } catch (e) {}
    };
    const decir = async texto => {
      body.querySelectorAll(".vb-check:not(.vb-leido)").forEach(c => c.classList.add("vb-leido"));
      await wait(250);
      estado.textContent = "escribiendo…";
      const t = typingEl();
      body.appendChild(t);
      scroll();
      await wait(Math.min(1800, 500 + texto.length * 16) * (.8 + Math.random() * .4));
      t.remove();
      estado.textContent = cfg.estado || "en línea";
      const hora = now();
      body.appendChild(bubble(texto, "bot", hora));
      scroll();
      hist.push({
        de: "bot",
        texto: texto,
        hora: hora
      });
      sonar();
    };
    const responder = texto => {
      const hora = now();
      body.appendChild(bubble(texto, "cliente", hora));
      hist.push({
        de: "cliente",
        texto: texto,
        hora: hora
      });
      scroll();
    };
    const ir = async id => {
      const paso = cfg.pasos && cfg.pasos[id];
      if (!paso) {
        console.warn('[VoltBeam] El guion del bot no tiene el paso "' + id + '". Revisa los "ir" en config.js (mayúsculas incluidas).');
        limpiarAcciones();
        acciones.appendChild(chip("Empezar de nuevo", reiniciar));
        return;
      }
      ocupado = true;
      limpiarAcciones();
      for (const m of paso.mensajes || []) await decir(VB.fill(m, vars));
      ocupado = false;
      mostrarAcciones(paso);
      guardar(id);
    };
    const chip = (texto, onClick, extra) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "vb-chip vb-pop " + (extra || "");
      b.textContent = texto;
      b.addEventListener("click", onClick);
      return b;
    };
    const opcionesDe = paso => {
      if (paso.fuente && cfg.fuentes && typeof cfg.fuentes[paso.fuente.de] === "function") {
        const f = paso.fuente;
        return (VB.seguro(() => cfg.fuentes[f.de](vars), "las opciones del bot") || []).map(o => Object.assign({
          ir: f.ir,
          guardar: f.guardar
        }, o));
      }
      return paso.opciones || [];
    };
    const mostrarAcciones = paso => {
      limpiarAcciones();
      opcionesDe(paso).forEach(op => {
        acciones.appendChild(chip(op.texto, () => {
          if (ocupado) return;
          if (op.url) {
            const url = VB.fill(op.url, vars);
            VB.track("bot_link", {
              url: url
            });
            if (/^https?:/i.test(url)) VB.abrirEnlace(url); else if (url.charAt(0) === "#") {
              cerrar();
              setTimeout(() => {
                const d = document.querySelector(url);
                if (d) d.scrollIntoView({
                  behavior: VB.suave
                });
              }, 50);
            } else window.location.href = url;
            return;
          }
          responder(op.texto);
          if (op.guardar) vars[op.guardar] = op.valor || op.texto;
          if (op.extra) Object.assign(vars, op.extra);
          VB.track("bot_opcion", {
            opcion: op.texto
          });
          ir(op.ir);
        }));
      });
      if (paso.entrada) {
        const f = document.createElement("form");
        f.className = "flex w-full gap-2 vb-pop";
        f.innerHTML = '<input class="vb-input flex-1 rounded-full px-4 h-11 text-[16px] outline-none focus:ring-2 focus:ring-[#25D366]/50" maxlength="80" required placeholder="' + VB.esc(paso.entrada.placeholder || "Escribe aquí") + '" aria-label="' + VB.esc(paso.entrada.placeholder || "Tu respuesta") + '">' + '<button class="w-11 h-11 rounded-full bg-[#00A884] text-white grid place-items-center shrink-0" aria-label="Enviar"><i data-lucide="send-horizontal" class="w-5 h-5"></i></button>';
        f.addEventListener("submit", e => {
          e.preventDefault();
          const v = f.querySelector("input").value.trim();
          if (!v || ocupado) return;
          vars[paso.entrada.guardar] = v;
          responder(v);
          ir(paso.entrada.ir);
        });
        acciones.appendChild(f);
        setTimeout(() => f.querySelector("input").focus({
          preventScroll: true
        }), 50);
      }
      if (paso.final) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "vb-pop w-full h-12 rounded-full bg-[#25D366] text-[#06331a] font-semibold flex items-center justify-center gap-2";
        b.innerHTML = '<i data-lucide="message-circle" class="w-5 h-5"></i>' + VB.esc(paso.final.boton || "Continuar en WhatsApp");
        b.addEventListener("click", () => VB.openWA(numeroWA, VB.fill(paso.final.mensaje, vars), "bot"));
        acciones.appendChild(b);
        acciones.appendChild(chip("Empezar de nuevo", reiniciar, "mx-auto"));
      }
      acciones.classList.toggle("vb-fila", movil() && !paso.entrada && !paso.final && acciones.children.length > 3);
      VB.icons();
      const primero = acciones.querySelector("button, input");
      if (primero && primero.tagName === "BUTTON" && panel.dataset.open === "true" && !paso.entrada) primero.focus({
        preventScroll: true
      });
      scroll();
    };
    const MAX_TURNOS_IA = 12;
    let histIA = [];
    const nota = texto => {
      const p = document.createElement("p");
      p.className = "text-[11px] mt-2 text-center";
      p.style.color = "var(--wa-sub)";
      p.textContent = texto;
      body.appendChild(p);
      scroll();
    };
    const avisoEl = () => $("aviso");
    const ponerAviso = () => {
      avisoEl().textContent = modoIA ? "IA real (demo): responde una IA de verdad; nada se registra ni se envía." : cfg.aviso || "Simulación de demostración";
    };
    const alSimulador = motivo => {
      modoIA = false;
      ocupado = false;
      ponerAviso();
      nota(motivo);
      VB.track("bot_ia_fallo", {
        motivo: motivo
      });
      ir(cfg.pasoInicial || "inicio");
    };
    const finalIA = () => {
      limpiarAcciones();
      const b = document.createElement("button");
      b.type = "button";
      b.className = "vb-pop w-full h-12 rounded-full bg-[#25D366] text-[#06331a] font-semibold flex items-center justify-center gap-2";
      b.innerHTML = '<i data-lucide="message-circle" class="w-5 h-5"></i>' + VB.esc(cfg.iaReal && cfg.iaReal.botonFinal || "Continuar en WhatsApp");
      b.addEventListener("click", () => VB.openWA(numeroWA, cfg.iaReal && cfg.iaReal.mensajeFinal || "Hola, probé el asistente con IA de la demo y quiero uno así.", "bot"));
      acciones.appendChild(b);
      acciones.appendChild(chip("Empezar de nuevo", reiniciar, "mx-auto"));
      VB.icons();
    };
    const entradaIA = () => {
      limpiarAcciones();
      if (histIA.filter(m => m.rol === "cliente").length >= MAX_TURNOS_IA) {
        nota("Fin de la demo con IA real. Si quieres uno así para tu negocio, escríbenos.");
        return finalIA();
      }
      const f = document.createElement("form");
      f.className = "flex w-full gap-2 vb-pop";
      f.innerHTML = '<input class="vb-input flex-1 rounded-full px-4 h-11 text-[16px] outline-none focus:ring-2 focus:ring-[#25D366]/50" maxlength="300" required placeholder="Escribe un mensaje" aria-label="Tu mensaje">' + '<button class="w-11 h-11 rounded-full bg-[#00A884] text-white grid place-items-center shrink-0" aria-label="Enviar"><i data-lucide="send-horizontal" class="w-5 h-5"></i></button>';
      f.addEventListener("submit", e => {
        e.preventDefault();
        const v = f.querySelector("input").value.trim();
        if (!v || ocupado) return;
        f.querySelector("input").value = "";
        preguntarIA(v);
      });
      acciones.appendChild(f);
      VB.icons();
      if (panel.dataset.open === "true") setTimeout(() => f.querySelector("input").focus({
        preventScroll: true
      }), 50);
    };
    const preguntarIA = async texto => {
      ocupado = true;
      responder(texto);
      histIA.push({
        rol: "cliente",
        texto: texto
      });
      VB.track("bot_ia_mensaje", {});
      body.querySelectorAll(".vb-check:not(.vb-leido)").forEach(c => c.classList.add("vb-leido"));
      estado.textContent = "escribiendo…";
      const t = typingEl();
      body.appendChild(t);
      scroll();
      let r = null, codigo = 0;
      try {
        const ctl = new AbortController;
        const reloj = setTimeout(() => ctl.abort(), 2e4);
        const resp = await fetch(String(iaReal.url).replace(/\/+$/, "") + "/demo-chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            negocioId: iaReal.negocioId,
            historial: histIA
          }),
          signal: ctl.signal
        });
        clearTimeout(reloj);
        codigo = resp.status;
        if (resp.ok) r = await resp.json();
      } catch (e) {}
      t.remove();
      estado.textContent = cfg.estado || "en línea";
      if (!r || !r.respuesta) {
        histIA.pop();
        return alSimulador(codigo === 429 ? "Se llegó al límite de la demo con IA real por ahora. Seguimos con la simulación." : "El asistente con IA no respondió. Seguimos con la simulación.");
      }
      const hora = now();
      body.appendChild(bubble(r.respuesta, "bot", hora));
      scroll();
      hist.push({
        de: "bot",
        texto: r.respuesta,
        hora: hora
      });
      histIA.push({
        rol: "asistente",
        texto: r.respuesta
      });
      sonar();
      const ACC = {
        registrar_prospecto: "registraría tus datos como prospecto y avisaría al negocio",
        solicitar_cita: "registraría tu solicitud y avisaría al negocio para confirmarla",
        escalar: "pasaría la conversación a una persona del equipo"
      };
      if (ACC[r.accion]) nota("En un negocio real, aquí el asistente " + ACC[r.accion] + ". En esta demo no se guarda ni se envía nada.");
      ocupado = false;
      entradaIA();
    };
    const iniciarIA = async () => {
      ocupado = true;
      limpiarAcciones();
      ponerAviso();
      const inicio = cfg.pasos && cfg.pasos[cfg.pasoInicial || "inicio"];
      const saludos = iaReal.saludo ? [ iaReal.saludo ] : (inicio && inicio.mensajes || []).slice(0, 1);
      for (const m of saludos) {
        const txt = VB.fill(m, vars);
        await decir(txt);
        histIA.push({
          rol: "asistente",
          texto: txt
        });
      }
      ocupado = false;
      entradaIA();
    };
    let iniciado = false;
    const reiniciar = () => {
      if (ocupado) return;
      Object.keys(vars).forEach(k => delete vars[k]);
      Object.assign(vars, base);
      body.innerHTML = "";
      hist = [];
      borrar();
      VB.track("bot_reiniciado", {});
      if (iaReal) {
        modoIA = true;
        histIA = [];
        return iniciarIA();
      }
      ir(cfg.pasoInicial || "inicio");
    };
    const retomar = () => {
      const g = leer();
      if (!g || !g.hist || !g.hist.length || !cfg.pasos || !cfg.pasos[g.paso]) return false;
      Object.assign(vars, g.vars || {});
      hist = g.hist;
      hist.forEach(m => body.appendChild(bubble(m.texto, m.de, m.hora, true)));
      body.querySelectorAll(".vb-pop").forEach(el => el.classList.remove("vb-pop"));
      mostrarAcciones(cfg.pasos[g.paso]);
      return true;
    };
    const dlg = VB.dialogo(panel, {
      excluir: [ launcher ],
      inertFondo: movil,
      volverA: () => launcher,
      alCerrar: () => {
        panel.dataset.open = "false";
        launcher.setAttribute("aria-expanded", "false");
        launcher.classList.remove("max-sm:hidden");
        document.documentElement.style.overflow = "";
      }
    });
    const abrir = () => {
      panel.dataset.open = "true";
      launcher.setAttribute("aria-expanded", "true");
      launcher.classList.add("max-sm:hidden");
      if (movil()) document.documentElement.style.overflow = "hidden";
      VB.track("bot_abierto", {});
      if (!iniciado) {
        iniciado = true;
        if (modoIA) iniciarIA(); else if (!retomar()) ir(cfg.pasoInicial || "inicio");
      }
      dlg.abrir($("cerrar"));
    };
    const cerrar = () => dlg.cerrar();
    const alternar = () => panel.dataset.open === "true" ? cerrar() : abrir();
    launcher.addEventListener("click", alternar);
    $("cerrar").addEventListener("click", cerrar);
    $("reiniciar").addEventListener("click", reiniciar);
    document.addEventListener("click", e => {
      const t = e.target.closest("[data-abrir-bot]");
      if (t) {
        e.preventDefault();
        abrir();
      }
    });
    let escribiendo = false;
    const ponerVisibilidad = () => {
      launcher.dataset.oculto = String(movil() && (escribiendo || window.scrollY < 240));
    };
    document.addEventListener("focusin", e => {
      escribiendo = e.target.matches('input:not([type="radio"]):not([type="checkbox"]):not([type="range"]), textarea') && !panel.contains(e.target);
      ponerVisibilidad();
    });
    document.addEventListener("focusout", () => {
      escribiendo = false;
      ponerVisibilidad();
    });
    window.addEventListener("scroll", ponerVisibilidad, {
      passive: true
    });
    window.addEventListener("resize", ponerVisibilidad);
    ponerVisibilidad();
    VB.icons();
    let abrirYa = false;
    try {
      abrirYa = new URLSearchParams(location.search).get("bot") === "1";
    } catch (e) {}
    if (abrirYa) setTimeout(abrir, 500); else if (cfg.abrirSolo) setTimeout(abrir, 1200);
    return {
      abrir: abrir,
      cerrar: cerrar
    };
  };
  VB.injectCSS = injectCSS;
  window.VB = VB;
})();
