/* =========================================================================
   Traductor mínimo LaTeX → MathML (sin dependencias, sin internet).
   Cubre el subconjunto de LaTeX que usa esta presentación. Al cargar la
   página reemplaza cada \( … \) y \[ … \] del documento por <math>, que el
   navegador dibuja de forma nativa (Chrome ≥ 109, Edge, Firefox, Safari).
   ========================================================================= */
(function () {
  "use strict";

  const MACROS = [
    [/\\muB(?![A-Za-z])/g, "\\mu_{B}"],
    [/\\kB(?![A-Za-z])/g, "k_{B}"],
  ];
  const GREEK = {
    alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ϵ", varepsilon: "ε", zeta: "ζ", eta: "η",
    theta: "θ", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", rho: "ρ", sigma: "σ",
    tau: "τ", phi: "ϕ", varphi: "φ", chi: "χ", psi: "ψ", omega: "ω",
    Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Pi: "Π", Sigma: "Σ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
  };
  const IDENT = { infty: "∞", partial: "∂", nabla: "∇", hbar: "ℏ", ell: "ℓ" };
  const OPS = {
    Rightarrow: "⇒", rightarrow: "→", to: "→", leftarrow: "←", approx: "≈", times: "×", cdot: "⋅",
    propto: "∝", sim: "∼", simeq: "≃", equiv: "≡", neq: "≠", ne: "≠", gg: "≫", ll: "≪", mp: "∓",
    pm: "±", parallel: "∥", perp: "⊥", dots: "…", ldots: "…", cdots: "⋯", lt: "<", gt: ">",
    le: "≤", leq: "≤", ge: "≥", geq: "≥", in: "∈", "%": "%",
  };
  const FENCES = { langle: "⟨", rangle: "⟩", "{": "{", "}": "}", "|": "‖", lbrace: "{", rbrace: "}" };
  const FUNCS = new Set(["sin", "cos", "tan", "ln", "log", "exp", "coth", "sinh", "cosh", "tanh", "max", "min", "lim"]);
  const BIGOPS = { sum: "∑", prod: "∏", int: "∫", oint: "∮" };
  const SPACES = { ",": "0.1667em", ":": "0.2222em", ";": "0.2778em", " ": "0.25em", quad: "1em", qquad: "2em", "!": null };
  const VARIANTS = { mathbf: "bf", boldsymbol: "bi", mathrm: "rm", mathit: null };

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  function tokenize(s) {
    const t = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === "\\") {
        const m = /^\\([A-Za-z]+|[\s\S])/.exec(s.slice(i));
        i += m[0].length;
        if (m[1] === "text" || m[1] === "mbox") {
          // capturar el texto literal (con espacios) hasta la llave que cierra
          while (s[i] === " ") i++;
          if (s[i] === "{") {
            let depth = 1, j = i + 1;
            while (j < s.length && depth) { if (s[j] === "{") depth++; else if (s[j] === "}") depth--; j++; }
            t.push({ k: "text", v: s.slice(i + 1, j - 1) });
            i = j;
            continue;
          }
        }
        t.push({ k: "cmd", v: m[1] });
        continue;
      }
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9]/.test(c)) { const m = /^[0-9]+(\.[0-9]+)?/.exec(s.slice(i)); t.push({ k: "num", v: m[0] }); i += m[0].length; continue; }
      if (/[A-Za-z]/.test(c)) { t.push({ k: "let", v: c }); i++; continue; }
      if ("{}^_".includes(c)) { t.push({ k: c }); i++; continue; }
      t.push({ k: "chr", v: c });
      i++;
    }
    return t;
  }

  class Parser {
    constructor(src) {
      this.t = tokenize(src);
      this.i = 0;
      this.variant = null;
      this.errors = [];
    }
    peek() { return this.t[this.i]; }
    next() { return this.t[this.i++]; }
    done() { return this.i >= this.t.length; }

    list(stop) {
      const out = [];
      while (!this.done()) {
        const tk = this.peek();
        if (stop(tk)) break;
        if (tk.k === "cmd" && (tk.v === "displaystyle" || tk.v === "textstyle")) {
          this.next();
          const rest = this.list(stop);
          out.push(`<mstyle displaystyle="${tk.v === "displaystyle"}">${rest}</mstyle>`);
          break;
        }
        if (tk.k === "}") { this.next(); this.errors.push("llave } sobrante"); continue; }
        out.push(this.scripted());
      }
      return out.join("");
    }

    group() { // ya se consumió "{"
      const r = this.list((tk) => tk.k === "}");
      if (this.peek() && this.peek().k === "}") this.next(); else this.errors.push("falta }");
      return `<mrow>${r}</mrow>`;
    }

    arg() {
      const tk = this.peek();
      if (!tk) { this.errors.push("falta argumento"); return "<mrow></mrow>"; }
      if (tk.k === "{") { this.next(); return this.group(); }
      if (tk.k === "num" && tk.v.length > 1) { // \frac12 → 1 y 2
        const d = tk.v[0];
        tk.v = tk.v.slice(1);
        return `<mn>${d}</mn>`;
      }
      return this.atom().m;
    }

    scripted() {
      const base = this.atom();
      let sub = null, sup = null;
      for (;;) {
        const tk = this.peek();
        if (!tk) break;
        if (tk.k === "_" && sub === null) { this.next(); sub = this.arg(); }
        else if (tk.k === "^" && sup === null) { this.next(); sup = this.arg(); }
        else if (tk.k === "chr" && tk.v === "'") { this.next(); sup = (sup || "") + "<mo>′</mo>"; }
        else break;
      }
      if (sub === null && sup === null) return base.m;
      if (sup !== null && !sup.startsWith("<mrow>")) sup = `<mrow>${sup}</mrow>`;
      const under = base.big === "sum" || base.big === "prod";
      if (sub !== null && sup !== null) return under ? `<munderover>${base.m}${sub}${sup}</munderover>` : `<msubsup>${base.m}${sub}${sup}</msubsup>`;
      if (sub !== null) return under ? `<munder>${base.m}${sub}</munder>` : `<msub>${base.m}${sub}</msub>`;
      return under ? `<mover>${base.m}${sup}</mover>` : `<msup>${base.m}${sup}</msup>`;
    }

    // Siempre mathvariant="normal": así el navegador no cambia la letra por su versión
    // "matemática itálica" Unicode (U+1D400…), que muchas fuentes no tienen. La cursiva y la
    // negrita se aplican con CSS sobre los glifos normales, que existen en cualquier fuente.
    mi(v, upright) {
      const cls = [];
      const italic = !upright && this.variant !== "bf" && this.variant !== "rm";
      if (italic) cls.push("it");
      if (this.variant === "bf" || this.variant === "bi") cls.push("mb");
      return `<mi mathvariant="normal"${cls.length ? ` class="${cls.join(" ")}"` : ""}>${esc(v)}</mi>`;
    }

    chr(c) {
      if (c === "-") return "<mo>−</mo>";
      if (c === "/" || c === ".") return `<mo lspace="0" rspace="0">${c}</mo>`;
      if ("()[]|".includes(c)) return `<mo stretchy="false">${c}</mo>`;
      if (c === "'") return "<mo>′</mo>";
      return `<mo>${esc(c)}</mo>`;
    }

    delim() {
      const tk = this.next();
      if (!tk) return "";
      if (tk.k === "chr") return tk.v === "." ? "" : tk.v;
      if (tk.k === "cmd") return FENCES[tk.v] || OPS[tk.v] || "";
      return "";
    }

    rawGroup() { // texto crudo de {…} (para \htmlClass)
      let s = "";
      if (this.peek() && this.peek().k === "{") {
        this.next();
        while (!this.done() && this.peek().k !== "}") { const tk = this.next(); s += tk.v || tk.k; }
        this.next();
      }
      return s.replace(/[^\w\- ]/g, "");
    }

    atom() {
      const tk = this.next();
      switch (tk.k) {
        case "{": return { m: this.group() };
        case "num": return { m: `<mn>${tk.v}</mn>` };
        case "let": return { m: this.mi(tk.v) };
        case "text": return { m: `<mtext>${esc(tk.v).replace(/^ +| +$/g, "\u00a0")}</mtext>` };
        case "chr": return { m: this.chr(tk.v) };
        case "^": case "_": this.i--; return { m: "<mrow></mrow>" };
        case "cmd": return this.cmd(tk.v);
      }
      return { m: "" };
    }

    cmd(name) {
      if (name in GREEK) return { m: this.mi(GREEK[name], /^[A-Z]/.test(name)) };
      if (name in IDENT) return { m: this.mi(IDENT[name], name !== "ell" && name !== "hbar") };
      if (name in FENCES && name !== "|") return { m: `<mo stretchy="false">${FENCES[name]}</mo>` };
      if (name in OPS) return { m: `<mo>${esc(OPS[name])}</mo>` };
      if (name in SPACES) return { m: SPACES[name] ? `<mspace width="${SPACES[name]}"></mspace>` : "" };
      if (FUNCS.has(name)) return { m: `<mi mathvariant="normal">${name}</mi><mspace width="0.1667em"></mspace>` };
      if (name in BIGOPS) {
        const lim = name === "sum" || name === "prod" ? ' movablelimits="true"' : "";
        return { m: `<mo largeop="true"${lim}>${BIGOPS[name]}</mo>`, big: name };
      }
      if (name in VARIANTS) {
        const old = this.variant;
        this.variant = VARIANTS[name];
        const a = this.arg();
        this.variant = old;
        return { m: a };
      }
      switch (name) {
        case "frac": case "dfrac": case "tfrac": {
          const a = this.arg(), b = this.arg();
          const f = `<mfrac>${a}${b}</mfrac>`;
          if (name === "dfrac") return { m: `<mstyle displaystyle="true">${f}</mstyle>` };
          if (name === "tfrac") return { m: `<mstyle displaystyle="false">${f}</mstyle>` };
          return { m: f };
        }
        case "sqrt": return { m: `<msqrt>${this.arg()}</msqrt>` };
        case "hat": return { m: `<mover accent="true">${this.arg()}<mo stretchy="false">^</mo></mover>` };
        case "bar": return { m: `<mover accent="true">${this.arg()}<mo stretchy="false">¯</mo></mover>` };
        case "vec": return { m: `<mover accent="true">${this.arg()}<mo stretchy="false">→</mo></mover>` };
        case "htmlClass": {
          const cls = this.rawGroup();
          return { m: `<mrow class="${cls}">${this.arg()}</mrow>` };
        }
        case "left": {
          const dl = this.delim();
          const inner = this.list((tk) => tk.k === "cmd" && tk.v === "right");
          if (this.peek()) this.next(); else this.errors.push("falta \\right");
          const dr = this.delim();
          const fo = (d) => (d ? `<mo fence="true" stretchy="true" symmetric="true">${esc(d)}</mo>` : "");
          return { m: `<mrow>${fo(dl)}${inner}${fo(dr)}</mrow>` };
        }
        case "right": return { m: "" };
        case "big": case "Big": case "bigl": case "bigr": case "Bigl": case "Bigr": {
          const d = this.delim();
          const sz = name.startsWith("B") ? "1.6em" : "1.2em";
          return { m: `<mo stretchy="true" symmetric="true" minsize="${sz}" maxsize="${sz}">${esc(d)}</mo>` };
        }
        case "xrightarrow": {
          const label = this.arg();
          return { m: `<mover><mo stretchy="true">⟶</mo>${label}</mover>` };
        }
        case "displaystyle": case "textstyle": return { m: "" };
      }
      this.errors.push("comando desconocido \\" + name);
      return { m: `<mtext class="tex-err">\\${esc(name)}</mtext>` };
    }
  }

  function tex2mml(src, display) {
    for (const [re, rep] of MACROS) src = src.replace(re, rep);
    const p = new Parser(src);
    const body = p.list(() => false);
    return {
      mml: `<math${display ? ' display="block"' : ""}><mrow>${body}</mrow></math>`,
      errors: p.errors,
    };
  }

  // Reemplaza \( … \) y \[ … \] en los nodos de texto del documento
  function renderMath(root) {
    const RE = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g;
    const HAS = /\\\(|\\\[/;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentNode.closest("script, style, math") ? NodeFilter.FILTER_REJECT : HAS.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP),
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let nerr = 0;
    for (const n of nodes) {
      const s = n.data;
      let html = "", last = 0;
      RE.lastIndex = 0;
      let m;
      while ((m = RE.exec(s))) {
        html += esc(s.slice(last, m.index));
        const r = tex2mml(m[1] ?? m[2], m[2] !== undefined);
        if (r.errors.length) { nerr++; console.warn("LaTeX:", r.errors.join("; "), "→", m[0]); }
        html += r.mml;
        last = RE.lastIndex;
      }
      html += esc(s.slice(last));
      const tpl = document.createElement("template");
      tpl.innerHTML = html;
      n.replaceWith(tpl.content);
    }
    return nerr;
  }

  if (typeof window !== "undefined") {
    window.tex2mml = tex2mml;
    window.renderMath = renderMath;
    document.addEventListener("DOMContentLoaded", () => renderMath(document.body));
  }
  if (typeof module !== "undefined") module.exports = { tex2mml };
})();
