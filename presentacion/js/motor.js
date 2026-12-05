/* =========================================================================
   Motor de presentación y animación (estilo Manim / 3Blue1Brown)
   - Diapositivas con "pasos" (fragmentos que aparecen con → / espacio / clic)
   - Escenas en <canvas> redibujadas en cada cuadro (modo inmediato)
   Grupo 7 · Estado Sólido · Universidad Distrital
   ========================================================================= */
(function () {
  "use strict";

  // ---------- Paleta Manim ----------
  const C = {
    bg: "#0c0d12",
    white: "#ece9e2",
    grey: "#8a8f98",
    dark: "#2a2e38",
    blue: "#58C4DD",
    teal: "#5CD0B3",
    green: "#83C167",
    yellow: "#F7D96F",
    gold: "#F0AC5F",
    red: "#FC6255",
    maroon: "#C55F73",
    purple: "#9A72AC",
    pink: "#D147BD",
  };

  // ---------- Utilidades numéricas ----------
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  // "smooth" de Manim: curva en S suave
  const smooth = (t) => {
    t = clamp(t);
    return t * t * t * (t * (6 * t - 15) + 10);
  };
  const ease = (st, delay = 0, dur = 1) => smooth((st - delay) / dur);
  const there_and_back = (t) => (t < 0.5 ? smooth(2 * t) : smooth(2 - 2 * t));
  function gauss() {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  function mixColor(h1, h2, t) {
    const a = parseInt(h1.slice(1), 16), b = parseInt(h2.slice(1), 16);
    const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
    const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
    const bl = Math.round(lerp(a & 255, b & 255, t));
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
  }

  const FALLBACK = '"Cambria Math", "STIX Two Math", "Segoe UI Symbol", "DejaVu Sans", serif';
  const FONT = `"KaTeX_Main", "CMU Serif", "Latin Modern Roman", Georgia, ${FALLBACK}`;
  const FONT_I = `"KaTeX_Math", "KaTeX_Main", "CMU Serif", Georgia, ${FALLBACK}`;

  // ---------- Primitivas de dibujo ----------
  function line(ctx, x1, y1, x2, y2, color, w = 3, alpha = 1, dash = null) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = "round";
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function arrow(ctx, x1, y1, x2, y2, color, w = 4, alpha = 1, head = null) {
    const dx = x2 - x1, dy = y2 - y1;
    const L = Math.hypot(dx, dy);
    if (L < 0.5) return;
    const h = head || Math.min(22, 0.35 * L + 6);
    const ux = dx / L, uy = dy / L;
    const bx = x2 - ux * h, by = y2 - uy * h;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(bx + ux * 2, by + uy * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(bx - uy * h * 0.45, by + ux * h * 0.45);
    ctx.lineTo(bx + uy * h * 0.45, by - ux * h * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function circle(ctx, x, y, r, { fill = null, stroke = null, w = 2, alpha = 1 } = {}) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r), 0, 2 * Math.PI);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.stroke(); }
    ctx.restore();
  }

  function glowDot(ctx, x, y, r, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
    g.addColorStop(0, hexA(color, 0.55));
    g.addColorStop(1, hexA(color, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
  }

  function text(ctx, str, x, y, { size = 28, color = C.white, align = "center", base = "middle", alpha = 1, italic = false, bold = false, font = null } = {}) {
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = base;
    ctx.font = `${italic ? "italic " : ""}${bold ? "bold " : ""}${size}px ${font || (italic ? FONT_I : FONT)}`;
    ctx.fillText(str, x, y);
    ctx.restore();
  }

  // Texto con subíndices/superíndices sencillos: "μ_B", "x^2", "χ_P"
  function rich(ctx, str, x, y, opts = {}) {
    const size = opts.size || 28;
    const parts = [];
    const re = /([_^])\{([^}]*)\}|([_^])(.)|([^_^]+)/g;
    let m;
    while ((m = re.exec(str))) {
      if (m[1]) parts.push({ t: m[2], k: m[1] });
      else if (m[3]) parts.push({ t: m[4], k: m[3] });
      else parts.push({ t: m[5], k: "" });
    }
    ctx.save();
    const fontOf = (p) => `${opts.italic ? "italic " : ""}${p.k ? Math.round(size * 0.65) : size}px ${opts.italic ? FONT_I : FONT}`;
    let W = 0;
    for (const p of parts) { ctx.font = fontOf(p); p.w = ctx.measureText(p.t).width; W += p.w; }
    let cx = opts.align === "left" ? x : opts.align === "right" ? x - W : x - W / 2;
    ctx.globalAlpha *= opts.alpha ?? 1;
    ctx.fillStyle = opts.color || C.white;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    for (const p of parts) {
      ctx.font = fontOf(p);
      const dy = p.k === "_" ? size * 0.28 : p.k === "^" ? -size * 0.38 : 0;
      ctx.fillText(p.t, cx, y + dy);
      cx += p.w;
    }
    ctx.restore();
    return W;
  }

  // ---------- Ejes cartesianos ----------
  class Axes {
    constructor({ x, y, w, h, xr, yr, xlabel = "", ylabel = "", xticks = [], yticks = [], color = C.grey }) {
      Object.assign(this, { x, y, w, h, xr, yr, xlabel, ylabel, xticks, yticks, color });
    }
    X(v) { return this.x + ((v - this.xr[0]) / (this.xr[1] - this.xr[0])) * this.w; }
    Y(v) { return this.y + this.h - ((v - this.yr[0]) / (this.yr[1] - this.yr[0])) * this.h; }
    draw(ctx, p = 1, alpha = 1) {
      if (p <= 0) return;
      const y0 = this.Y(clamp(0, this.yr[0], this.yr[1]));
      const x0 = this.X(clamp(0, this.xr[0], this.xr[1]));
      const e = smooth(p);
      arrow(ctx, this.x, y0, lerp(this.x, this.x + this.w + 18, e), y0, this.color, 2.5, alpha, 14);
      arrow(ctx, x0, this.y + this.h, x0, lerp(this.y + this.h, this.y - 18, e), this.color, 2.5, alpha, 14);
      const a = alpha * clamp((p - 0.5) * 2);
      for (const t of this.xticks) {
        const tx = this.X(t.v ?? t);
        line(ctx, tx, y0 - 6, tx, y0 + 6, this.color, 2, a);
        rich(ctx, String(t.l ?? t), tx, y0 + 26, { size: 22, color: this.color, alpha: a });
      }
      for (const t of this.yticks) {
        const ty = this.Y(t.v ?? t);
        line(ctx, x0 - 6, ty, x0 + 6, ty, this.color, 2, a);
        rich(ctx, String(t.l ?? t), x0 - 14, ty, { size: 22, color: this.color, alpha: a, align: "right" });
      }
      if (this.xlabel) {
        // Si el rótulo no cabe a la derecha del eje, se pasa a la esquina inferior derecha del lienzo
        const cw = ctx.canvas.width / (ctx.getTransform().a || 1);
        const W = rich(ctx, this.xlabel, 0, 0, { size: 30, alpha: 0, italic: true, align: "left" });
        const lx = this.x + this.w + 30;
        if (lx + W <= cw - 6) rich(ctx, this.xlabel, lx, y0 + 4, { size: 30, color: C.white, alpha: a, align: "left", italic: true });
        else rich(ctx, this.xlabel, cw - 8, y0 + 58, { size: 30, color: C.white, alpha: a, align: "right", italic: true });
      }
      if (this.ylabel) rich(ctx, this.ylabel, x0, this.y - 40, { size: 30, color: C.white, alpha: a, italic: true });
    }
    // Traza f desde a hasta b con progreso p (efecto "Create")
    plot(ctx, f, { color = C.blue, w = 4, a = null, b = null, p = 1, alpha = 1, dash = null, n = 300, clip = true } = {}) {
      if (p <= 0) return;
      a = a ?? this.xr[0];
      b = b ?? this.xr[1];
      const end = lerp(a, b, clamp(p));
      ctx.save();
      if (clip) {
        ctx.beginPath();
        ctx.rect(this.x - 4, this.y - 30, this.w + 40, this.h + 34);
        ctx.clip();
      }
      ctx.globalAlpha *= alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      let first = true;
      for (let i = 0; i <= n; i++) {
        const xv = lerp(a, end, i / n);
        const yv = f(xv);
        if (!isFinite(yv)) { first = true; continue; }
        const px = this.X(xv), py = this.Y(yv);
        if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  // ---------- Física compartida ----------
  const F = {
    coth: (x) => 1 / Math.tanh(x),
    // Función de Langevin L(x) = coth x − 1/x (serie para x pequeño)
    L(x) {
      if (Math.abs(x) < 1e-3) return x / 3 - (x * x * x) / 45;
      return 1 / Math.tanh(x) - 1 / x;
    },
    // Función de Brillouin B_J(x)
    B(J, x) {
      if (!isFinite(J) || J > 1e6) return F.L(x);
      if (Math.abs(x) < 1e-4) return ((J + 1) / (3 * J)) * x;
      const a = (2 * J + 1) / (2 * J), b = 1 / (2 * J);
      return a / Math.tanh(a * x) - b / Math.tanh(b * x);
    },
    muB_k: 0.6717, // μB/kB en K/T
  };

  // =======================================================================
  //   Controlador de diapositivas
  // =======================================================================
  const Deck = {
    slides: [],
    idx: 0,
    step: 0,
    stepStart: 0,
    slideStart: 0,
    scenes: {},
    active: [],
  };

  function stepsOf(slide) {
    let n = 0;
    slide.querySelectorAll("[data-step]").forEach((el) => { n = Math.max(n, +el.dataset.step); });
    slide.querySelectorAll("[data-until]").forEach((el) => { n = Math.max(n, +el.dataset.until); });
    slide.querySelectorAll("canvas[data-scene]").forEach((cv) => {
      const sc = Deck.scenes[cv.dataset.scene];
      if (sc && sc.steps) n = Math.max(n, sc.steps);
    });
    return n;
  }

  function applyFragments() {
    const s = Deck.slides[Deck.idx];
    s.querySelectorAll("[data-step], [data-until]").forEach((el) => {
      const from = el.dataset.step ? +el.dataset.step : 0;
      const until = el.dataset.until ? +el.dataset.until : Infinity;
      const on = Deck.step >= from && Deck.step < until;
      el.classList.toggle("visible", on);
      el.classList.toggle("hidden-frag", !on);
    });
    // data-hl="para:2;dia:3" → añade la clase hl-para en el paso 2, hl-dia en el 3
    s.querySelectorAll("[data-hl]").forEach((el) => {
      el.dataset.hl.split(";").forEach((spec) => {
        const [name, steps] = spec.split(":");
        el.classList.toggle("hl-" + name.trim(), steps.split(",").map(Number).includes(Deck.step));
      });
    });
  }

  function setupCanvases() {
    Deck.active = [];
    const s = Deck.slides[Deck.idx];
    s.querySelectorAll("canvas[data-scene]").forEach((cv) => {
      const sc = Deck.scenes[cv.dataset.scene];
      if (!sc) return;
      const w = +cv.dataset.w || 900, h = +cv.dataset.h || 600;
      const dpr = Deck.printing ? 2 : Math.min(2, (window.devicePixelRatio || 1) * Deck.scale);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = w + "px";
      cv.style.height = h + "px";
      const ctx = cv.getContext("2d");
      const S = { ctx, w, h, dpr, data: {}, step: Deck.step, st: 0, t: 0, dt: 0, C, cv };
      if (sc.setup) sc.setup(S);
      Deck.active.push({ sc, S, cv });
    });
  }

  function go(idx, step = 0, instant = false) {
    idx = clamp(idx, 0, Deck.slides.length - 1);
    const changed = idx !== Deck.idx || Deck.active.length === 0;
    Deck.slides[Deck.idx].classList.remove("active");
    Deck.idx = idx;
    Deck.slides[idx].classList.add("active");
    Deck.step = step;
    const now = performance.now();
    Deck.stepStart = instant ? now - 60000 : now;
    if (changed) { Deck.slideStart = now; setupCanvases(); }
    applyFragments();
    document.getElementById("progreso").style.width = (100 * idx) / (Deck.slides.length - 1) + "%";
    const num = document.getElementById("numero");
    num.textContent = Deck.slides[idx].classList.contains("respaldo") ? "R" : String(idx + 1);
    if (location.hash !== "#" + (idx + 1)) history.replaceState(null, "", "#" + (idx + 1));
  }

  function next() {
    const n = stepsOf(Deck.slides[Deck.idx]);
    if (Deck.step < n) { Deck.step++; Deck.stepStart = performance.now(); applyFragments(); }
    else if (Deck.idx < Deck.slides.length - 1) go(Deck.idx + 1, 0);
  }
  function prev() {
    if (Deck.step > 0) { Deck.step--; Deck.stepStart = performance.now() - 60000; applyFragments(); }
    else if (Deck.idx > 0) { const p = Deck.idx - 1; go(p, stepsOf(Deck.slides[p]), true); }
  }

  // ---------- Exportar a PDF (Ctrl+P o tecla P) ----------
  // Antes de imprimir, cada diapositiva se dibuja en su estado final (todos los pasos visibles,
  // animaciones ya asentadas). El CSS @media print pone una diapositiva por página de 1920×1080.
  function prepararImpresion() {
    if (Deck.printing) return;
    Deck.printing = true;
    Deck.saved = { idx: Deck.idx, step: Deck.step };
    const dt = 0.05;
    Deck.slides.forEach((s, i) => {
      Deck.idx = i;
      Deck.step = stepsOf(s);
      setupCanvases();
      for (let k = 0; k < 100; k++) {
        for (const a of Deck.active) {
          const { S, sc } = a;
          S.step = Deck.step; S.st = 20; S.t = 20 + k * dt; S.dt = dt;
          S.ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
          S.ctx.clearRect(0, 0, S.w, S.h);
          try { sc.draw(S); } catch (e) { console.error(e); }
        }
      }
      // las diapositivas reducidas con zoom se agrandan para que ocupen la página completa
      const z = parseFloat(s.style.zoom) || 1;
      if (z !== 1) { s.style.width = 1920 / z + "px"; s.style.height = 1080 / z + "px"; }
    });
    document.body.classList.add("imprimiendo");
  }

  function terminarImpresion() {
    if (!Deck.printing) return;
    document.body.classList.remove("imprimiendo");
    Deck.slides.forEach((s) => { s.style.width = ""; s.style.height = ""; s.classList.remove("active"); });
    const { idx, step } = Deck.saved;
    Deck.printing = false;
    Deck.idx = idx;
    Deck.step = step;
    Deck.slides[idx].classList.add("active");
    Deck.slideStart = Deck.stepStart = performance.now();
    setupCanvases();
    applyFragments();
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (Deck.printing) { requestAnimationFrame(frame); return; }
    for (const a of Deck.active) {
      const { S, sc } = a;
      S.step = Deck.step;
      S.st = (now - Deck.stepStart) / 1000;
      S.t = (now - Deck.slideStart) / 1000;
      S.dt = dt;
      const ctx = S.ctx;
      ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
      ctx.clearRect(0, 0, S.w, S.h);
      try { sc.draw(S); } catch (e) { console.error(e); }
    }
    requestAnimationFrame(frame);
  }

  function fit() {
    const W = 1920, H = 1080;
    const s = Math.min(window.innerWidth / W, window.innerHeight / H);
    Deck.scale = s;
    const stage = document.getElementById("escenario");
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  // Si el contenido de una diapositiva excede 1080 px (p. ej. tras renderizar KaTeX), se reduce con zoom.
  function fitSlides() {
    for (const s of Deck.slides) {
      s.style.zoom = "";
      const H = s.scrollHeight;
      if (H > 1082) s.style.zoom = String(Math.max(0.7, 1075 / H));
    }
  }

  function init() {
    Deck.slides = Array.from(document.querySelectorAll(".slide"));
    fit();
    fitSlides();
    window.addEventListener("resize", () => { if (Deck.printing) return; fit(); setupCanvases(); });
    window.addEventListener("beforeprint", prepararImpresion);
    window.addEventListener("afterprint", terminarImpresion);
    document.addEventListener("keydown", (e) => {
      if (["ArrowRight", "PageDown", " ", "Enter", "ArrowDown"].includes(e.key)) { e.preventDefault(); next(); }
      else if (["ArrowLeft", "PageUp", "Backspace", "ArrowUp"].includes(e.key)) { e.preventDefault(); prev(); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(Deck.slides.length - 1);
      else if (e.key === "f" || e.key === "F") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        else document.exitFullscreen?.();
      } else if (e.key === "p" || e.key === "P") window.print(); // exportar a PDF
      else if (e.key === "r" || e.key === "R") go(Deck.idx, Deck.step); // repetir animación del paso
      else if (e.key === "g" || e.key === "G") {
        const n = parseInt(prompt("Ir a diapositiva número:"), 10);
        if (n) go(n - 1);
      }
    });
    document.getElementById("escenario").addEventListener("click", (e) => {
      if (e.target.closest("a, input, button")) return;
      if (e.clientX < window.innerWidth * 0.2) prev(); else next();
    });
    const h = parseInt(location.hash.slice(1), 10);
    Deck.slides[0].classList.add("active");
    go(h ? h - 1 : 0);
    requestAnimationFrame(frame);
  }

  window.M = { fitSlides, C, clamp, lerp, smooth, ease, there_and_back, gauss, hexA, mixColor, line, arrow, circle, glowDot, text, rich, Axes, F, FONT, Deck, go, stepsOf };
  window.addEventListener("load", init);
})();
