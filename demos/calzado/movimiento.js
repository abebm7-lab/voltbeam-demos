(function() {
  "use strict";
  const C = window.SITE_CONFIG || {};
  const raiz = document.documentElement;
  const reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const valido = v => /^(completo|suave|ninguno)$/.test(String(v || ""));
  let nivel = valido(C.movimiento) ? C.movimiento : "completo";
  try {
    const q = new URLSearchParams(location.search).get("movimiento");
    if (valido(q)) nivel = q;
  } catch (e) {}
  if (reduce) nivel = "ninguno";
  raiz.dataset.mov = nivel;
  const M = window.VBM = {
    nivel: nivel,
    activo: nivel !== "ninguno",
    completo: nivel === "completo"
  };
  const css = `\n  html.mv-listo [data-mv]{transition:opacity var(--mv-dur,.7s) ease var(--mv-delay,0ms),transform var(--mv-dur,.7s) var(--mv-ease,cubic-bezier(.16,1,.3,1)) var(--mv-delay,0ms)}\n  html.mv-listo [data-mv]:not(.mv-in){opacity:0;transform:var(--mv-t,translate3d(0,24px,0))}\n  html.mv-listo [data-mv="escala"]:not(.mv-in){--mv-t:translate3d(0,18px,0) scale(.93)}\n  html.mv-listo [data-mv="izq"]:not(.mv-in){--mv-t:translate3d(-36px,0,0)}\n  html.mv-listo [data-mv="caer"]:not(.mv-in){--mv-t:translate3d(0,-22px,0) rotate(-4deg)}\n  html.mv-listo [data-mv="voltear"]:not(.mv-in){--mv-t:perspective(700px) rotateY(75deg)}\n  html.mv-listo [data-mv="aparecer"]:not(.mv-in){--mv-t:none}\n  html[data-mov="suave"].mv-listo [data-mv]{--mv-dur:.45s;--mv-delay:0ms!important}\n  html[data-mov="suave"].mv-listo [data-mv]:not(.mv-in){transform:translate3d(0,8px,0)}\n  html.mv-listo [data-trazo]{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset var(--mv-trazo,1.2s) cubic-bezier(.65,0,.35,1) var(--mv-delay,0ms)}\n  html.mv-listo .mv-in [data-trazo],html.mv-listo [data-trazo].mv-in{stroke-dashoffset:0}\n  html:not([data-mov="ninguno"]) :is(button,a,label,summary,[role="button"]):active{scale:.97}\n  html.mv-listo input:checked+span{animation:mv-sel .3s var(--mv-ease-sel,cubic-bezier(.34,1.56,.64,1))}\n  @keyframes mv-sel{from{transform:scale(.9)}to{transform:none}}\n  .mv-pulso{position:relative}\n  html:not([data-mov="ninguno"]) .mv-pulso::after{content:"";position:absolute;inset:-5px;border-radius:999px;border:2px solid currentColor;opacity:0;animation:mv-pulso 2.4s ease-out infinite;pointer-events:none}\n  html[data-mov="suave"] .mv-pulso::after{animation-iteration-count:2}\n  @keyframes mv-pulso{0%{opacity:.55;transform:scale(.6)}80%,100%{opacity:0;transform:scale(1.6)}}\n  .mv-barra{transform:translateY(130%);visibility:hidden;transition:transform .35s cubic-bezier(.16,1,.3,1),visibility 0s linear .35s}\n  .mv-barra[data-visible="true"]{transform:none;visibility:visible;transition:transform .35s cubic-bezier(.16,1,.3,1),visibility 0s}\n  html[data-mov="ninguno"] .mv-barra{transition:none}\n  .mv-ruido{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='r'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23r)'/%3E%3C/svg%3E");background-size:160px}\n  .mv-vuela{position:fixed;left:0;top:0;z-index:120;pointer-events:none;will-change:transform}\n  `;
  const st = document.createElement("style");
  st.id = "vb-movimiento-css";
  st.textContent = css;
  document.head.appendChild(st);
  let io = null;
  const alVerse = en => en.forEach(x => {
    if (!x.isIntersecting) return;
    const el = x.target;
    io.unobserve(el);
    if (el.hasAttribute("data-mv-hijos")) [ ...el.children ].forEach(h => h.classList.add("mv-in")); else el.classList.add("mv-in");
    if (typeof el.__mvAlEntrar === "function") {
      try {
        el.__mvAlEntrar(el);
      } catch (e) {
        console.error(e);
      }
    }
  });
  M.observar = ambito => {
    const base = ambito || document;
    const grupos = [ ...base.querySelectorAll("[data-mv-hijos]") ];
    grupos.forEach(cont => {
      const paso = Number(cont.getAttribute("data-mv-paso")) || 70;
      [ ...cont.children ].forEach((h, i) => {
        if (!h.hasAttribute("data-mv")) h.setAttribute("data-mv", cont.getAttribute("data-mv-hijos") || "");
        if (M.completo) h.style.setProperty("--mv-delay", Math.min(i * paso, 600) + "ms");
      });
    });
    const sueltos = [ ...base.querySelectorAll("[data-mv]:not(.mv-in)") ].filter(el => !(el.parentElement && el.parentElement.hasAttribute("data-mv-hijos")));
    if (!M.activo || !("IntersectionObserver" in window)) {
      base.querySelectorAll("[data-mv]").forEach(el => el.classList.add("mv-in"));
      return;
    }
    raiz.classList.add("mv-listo");
    if (!io) io = new IntersectionObserver(alVerse, {
      rootMargin: "0px 0px -6% 0px",
      threshold: .01
    });
    sueltos.concat(grupos.filter(g => [ ...g.children ].some(h => !h.classList.contains("mv-in")))).forEach(el => io.observe(el));
  };
  M.alEntrar = (el, fn, umbral) => {
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      fn(el);
      return;
    }
    const o = new IntersectionObserver(en => en.forEach(x => {
      if (x.isIntersecting) {
        o.disconnect();
        fn(el);
      }
    }), {
      threshold: umbral == null ? .3 : umbral
    });
    o.observe(el);
  };
  const fmtNum = n => Math.round(n).toLocaleString("es-MX");
  M.contar = (el, hasta, op) => {
    if (!el) return;
    op = op || {};
    const formato = op.formato || fmtNum;
    const desde = op.desde != null ? op.desde : el.__mvValor != null ? el.__mvValor : 0;
    el.__mvValor = hasta;
    cancelAnimationFrame(el.__mvRaf);
    if (!M.activo || desde === hasta) {
      el.textContent = formato(hasta);
      return;
    }
    const ms = op.ms || (M.completo ? 700 : 350), t0 = performance.now();
    const paso = t => {
      const p = Math.min(1, (t - t0) / ms), k = 1 - Math.pow(1 - p, 3);
      el.textContent = formato(desde + (hasta - desde) * k);
      if (p < 1) el.__mvRaf = requestAnimationFrame(paso);
    };
    el.__mvRaf = requestAnimationFrame(paso);
  };
  M.vuela = (origen, destino, op) => {
    op = op || {};
    if (!M.activo || !origen || !destino || !origen.getBoundingClientRect || !document.body.animate) return Promise.resolve();
    const a = origen.getBoundingClientRect(), b = destino.getBoundingClientRect();
    if (!b.width || b.bottom < 0 || b.top > innerHeight) return Promise.resolve();
    const el = document.createElement("div");
    el.className = "mv-vuela " + (op.clase || "");
    el.innerHTML = op.html || "";
    el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);
    const w = el.offsetWidth || 32, h = el.offsetHeight || 32;
    const x0 = a.left + a.width / 2 - w / 2, y0 = a.top + a.height / 2 - h / 2;
    const x1 = b.left + b.width / 2 - w / 2, y1 = b.top + b.height / 2 - h / 2;
    const alto = Math.min(y0, y1) - (M.completo ? 90 : 30);
    const anim = el.animate([ {
      transform: "translate(" + x0 + "px," + y0 + "px) scale(1)",
      opacity: 1
    }, {
      transform: "translate(" + (x0 + (x1 - x0) * .45) + "px," + alto + "px) scale(1.15)",
      opacity: 1,
      offset: .45
    }, {
      transform: "translate(" + x1 + "px," + y1 + "px) scale(.35)",
      opacity: .85
    } ], {
      duration: M.completo ? 620 : 380,
      easing: "cubic-bezier(.45,0,.55,1)"
    });
    return anim.finished.catch(() => {}).then(() => el.remove());
  };
  M.barra = (el, op) => {
    if (!el || !("IntersectionObserver" in window)) return;
    op = op || {};
    el.classList.add("mv-barra");
    let pasado = false, tapado = new Set;
    const poner = () => {
      const v = pasado && !tapado.size;
      el.dataset.visible = String(v);
      el.setAttribute("aria-hidden", String(!v));
      if (op.alCambiar) op.alCambiar(v);
    };
    if (op.despuesDe) new IntersectionObserver(en => en.forEach(x => {
      pasado = !x.isIntersecting && x.boundingClientRect.top < 0;
      poner();
    })).observe(op.despuesDe);
    (op.ocultarEn || []).filter(Boolean).forEach(z => new IntersectionObserver(en => en.forEach(x => {
      if (x.isIntersecting) tapado.add(z); else tapado.delete(z);
      poner();
    })).observe(z));
    poner();
  };
  M.inclinar = (el, grados) => {
    if (!el || !M.completo || !(window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches)) return;
    const g = grados || 5;
    el.style.transition = "transform .35s cubic-bezier(.16,1,.3,1)";
    el.addEventListener("pointermove", ev => {
      const r = el.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
      el.style.transform = "perspective(900px) rotateX(" + (-y * g).toFixed(2) + "deg) rotateY(" + (x * g).toFixed(2) + "deg)";
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  };
})();
