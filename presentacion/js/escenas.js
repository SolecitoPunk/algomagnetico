/* =========================================================================
   Escenas animadas. Cada escena: { steps, setup(S), draw(S) }
   S.step = paso actual de la diapositiva, S.st = segundos desde que empezó
   el paso, S.t = segundos desde que se abrió la diapositiva.
   ========================================================================= */
(function () {
  "use strict";
  const { C, clamp, lerp, smooth, ease, gauss, hexA, mixColor, line, arrow, circle, glowDot, text, rich, Axes, F } = M;
  const SC = M.Deck.scenes;
  const TAU = Math.PI * 2;

  // Ayudante: progreso de un paso k (0 antes, 0→1 al entrar, 1 después)
  const P = (S, k, delay = 0, dur = 1) => (S.step > k ? 1 : S.step < k ? 0 : ease(S.st, delay, dur));

  // -----------------------------------------------------------------------
  // Portada: red de espines que se ordenan en una onda
  // -----------------------------------------------------------------------
  SC.portada = {
    setup(S) {
      S.data.sp = [];
      for (let i = 0; i < 17; i++)
        for (let j = 0; j < 10; j++)
          S.data.sp.push({ x: 60 + i * 115, y: 60 + j * 108, a: Math.random() * TAU, w: 0.4 + Math.random() * 0.8, ph: Math.random() * TAU });
    },
    draw(S) {
      const { ctx, t } = S;
      for (const s of S.data.sp) {
        const wave = smooth(0.5 + 0.5 * Math.sin(0.35 * t - s.x / 380 + s.y / 900));
        const free = s.a + s.w * t + 0.8 * Math.sin(t * 0.7 + s.ph);
        const ang = lerp(free, -Math.PI / 2 + 0.25 * Math.sin(t + s.ph), wave);
        const L = 34;
        const col = mixColor(C.blue, C.yellow, wave);
        arrow(ctx, s.x - L * Math.cos(ang), s.y - L * Math.sin(ang), s.x + L * Math.cos(ang), s.y + L * Math.sin(ang), col, 3, 0.22 + 0.25 * wave, 12);
      }
    },
  };

  // -----------------------------------------------------------------------
  // Rana que levita sobre un solenoide de 16 T
  // -----------------------------------------------------------------------
  SC.rana = {
    steps: 2,
    draw(S) {
      const { ctx, w, h, t } = S;
      const cx = w / 2, coilTop = h * 0.62, coilBot = h * 0.98;
      const pLines = ease(t, 0, 2.2);
      // Líneas de campo de un dipolo centrado en la boca del imán: r = L sin²θ
      const dy0 = coilTop + 40;
      for (const L of [120, 200, 300, 430, 600, 820]) {
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.strokeStyle = hexA(C.blue, 0.55);
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          const N = 160;
          let started = false;
          for (let i = 0; i <= N * pLines; i++) {
            const th = 0.02 + (Math.PI - 0.04) * (i / N);
            const r = L * Math.sin(th) ** 2;
            const x = cx + side * r * Math.sin(th);
            const y = dy0 - r * Math.cos(th);
            if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
        }
      }
      // Eje central (línea de campo recta)
      line(ctx, cx, dy0, cx, lerp(dy0, 10, pLines), hexA(C.blue, 0.7), 2.2);
      // Flechas de dirección de B a lo largo del eje
      for (const yy of [140, 300]) if (pLines > 0.6) arrow(ctx, cx + 0, yy + 18, cx, yy - 18, C.blue, 3, 0.8, 14);
      // Bobina
      ctx.save();
      ctx.fillStyle = "#1b2130";
      ctx.strokeStyle = C.grey;
      ctx.lineWidth = 2;
      for (const sx of [-1, 1]) {
        const x0 = cx + sx * 70, wC = sx * 150;
        ctx.beginPath();
        ctx.rect(Math.min(x0, x0 + wC), coilTop, Math.abs(wC), coilBot - coilTop);
        ctx.fill();
        ctx.stroke();
        for (let k = 0; k < 9; k++) {
          const yy = coilTop + 14 + k * ((coilBot - coilTop - 20) / 9);
          const xx = x0 + wC / 2;
          circle(ctx, xx, yy + 8, 9, { stroke: sx < 0 ? C.gold : C.gold, w: 2 });
          if (sx < 0) circle(ctx, xx, yy + 8, 2.5, { fill: C.gold });
          else { line(ctx, xx - 5, yy + 3, xx + 5, yy + 13, C.gold, 2); line(ctx, xx + 5, yy + 3, xx - 5, yy + 13, C.gold, 2); }
        }
      }
      ctx.restore();
      text(ctx, "B ≈ 16 T", cx + 235, coilTop - 30, { size: 30, color: C.blue, italic: true, align: "left" });
      // Rana: cae y se estabiliza (oscilación amortiguada)
      const yEq = h * 0.36;
      const tf = Math.max(0, t - 0.8);
      const yFrog = yEq - 380 * Math.exp(-1.3 * tf) * Math.cos(3.2 * tf) + 5 * Math.sin(2 * t);
      ctx.save();
      ctx.globalAlpha = clamp((t - 0.5) * 3);
      ctx.font = "120px 'Noto Color Emoji','Apple Color Emoji','Segoe UI Emoji',sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🐸", cx, yFrog);
      ctx.restore();
      // Fuerzas
      const p1 = P(S, 1, 0, 1);
      if (p1 > 0) {
        arrow(ctx, cx + 120, yFrog, cx + 120, yFrog + 150 * p1, C.red, 6, 1, 22);
        rich(ctx, "mg", cx + 160, yFrog + 120, { size: 34, color: C.red, italic: true, align: "left", alpha: p1 });
        arrow(ctx, cx - 120, yFrog, cx - 120, yFrog - 150 * p1, C.teal, 6, 1, 22);
        rich(ctx, "F_{mag}", cx - 160, yFrog - 120, { size: 34, color: C.teal, italic: true, align: "right", alpha: p1 });
      }
      const p2 = P(S, 2, 0, 1);
      if (p2 > 0) {
        arrow(ctx, cx, yFrog - 40, cx, yFrog - 40 + 80 * p2, C.yellow, 5, 1, 18);
        rich(ctx, "m inducido", cx + 40, yFrog - 70, { size: 26, color: C.yellow, align: "left", alpha: p2 });
        rich(ctx, "(opuesto a B)", cx + 40, yFrog - 40, { size: 22, color: C.yellow, align: "left", alpha: p2 });
      }
    },
  };

  // -----------------------------------------------------------------------
  // Clasificación: M vs H
  // -----------------------------------------------------------------------
  SC.clasificacion = {
    steps: 3,
    draw(S) {
      const { ctx } = S;
      const ax = new Axes({ x: 70, y: 50, w: 640, h: 380, xr: [-1, 1], yr: [-1, 1], xlabel: "H", ylabel: "M" });
      ax.draw(ctx, ease(S.t, 0, 1));
      const p1 = P(S, 1, 0, 1.2), p2 = P(S, 2, 0, 1.2), p3 = P(S, 3, 0, 1.2);
      ax.plot(ctx, (x) => 0.55 * x, { a: -1, b: 1, p: p1, color: C.yellow, w: 5 });
      if (p1 > 0.8) rich(ctx, "paramagneto  χ > 0", ax.X(0.92), ax.Y(0.68), { size: 26, color: C.yellow, align: "right" });
      ax.plot(ctx, (x) => -0.22 * x, { a: -1, b: 1, p: p2, color: C.blue, w: 5 });
      if (p2 > 0.8) rich(ctx, "diamagneto  χ < 0", ax.X(0.95), ax.Y(-0.32), { size: 26, color: C.blue, align: "right" });
      ax.plot(ctx, (x) => -x, { a: -0.95, b: 0.95, p: p3, color: C.grey, w: 3, dash: [10, 8] });
      if (p3 > 0.8) rich(ctx, "superconductor  χ = −1", ax.X(-0.05), ax.Y(0.92), { size: 24, color: C.grey, align: "right" });
      if (p1 > 0.5) rich(ctx, "(pendientes exageradas: |χ| real ~ 10^{-5})", 390, 460, { size: 20, color: C.grey, alpha: p1 });
    },
  };

  // Fuerza en un campo no uniforme: dia sale, para entra
  SC.fuerza = {
    steps: 4,
    draw(S) {
      const { ctx, w, h } = S;
      const p = P(S, 4, 0, 1);
      // Polo magnético a la izquierda; campo intenso cerca de x=0
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.75 * p;
      const g = ctx.createLinearGradient(80, 0, w, 0);
      g.addColorStop(0, hexA(C.blue, 0.35));
      g.addColorStop(1, hexA(C.blue, 0));
      ctx.fillStyle = g;
      ctx.fillRect(80, 30, w - 80, h - 60);
      ctx.fillStyle = "#2b3346";
      ctx.fillRect(10, 40, 70, h - 80);
      text(ctx, "N", 45, h / 2, { size: 40, color: C.red, bold: true });
      for (let k = 0; k < 7; k++) {
        const yy = 60 + k * ((h - 120) / 6);
        ctx.strokeStyle = hexA(C.blue, 0.5);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(80, h / 2 + (yy - h / 2) * 0.35);
        ctx.quadraticCurveTo(300, h / 2 + (yy - h / 2) * 0.6, w - 20, yy);
        ctx.stroke();
      }
      ctx.restore();
      text(ctx, "|B| grande", 150, 22, { size: 22, color: C.blue, alpha: p });
      text(ctx, "|B| pequeño", w - 110, 22, { size: 22, color: C.blue, alpha: p });
      // Muestras
      const tt = S.step >= 4 ? S.st : 0;
      const sh = 120 * smooth(clamp(tt / 2.5));
      const xd = 360 + sh, xp = 470 - sh;
      circle(ctx, xd, h * 0.33, 30, { fill: hexA(C.blue, 0.85), alpha: p });
      text(ctx, "dia", xd, h * 0.33, { size: 22, color: C.bg, alpha: p, bold: true });
      circle(ctx, xp, h * 0.7, 30, { fill: hexA(C.yellow, 0.9), alpha: p });
      text(ctx, "para", xp, h * 0.7, { size: 20, color: C.bg, alpha: p, bold: true });
      if (p > 0.5) {
        arrow(ctx, xd + 40, h * 0.33, xd + 120, h * 0.33, C.blue, 5, p);
        arrow(ctx, xp - 40, h * 0.7, xp - 120, h * 0.7, C.yellow, 5, p);
      }
    },
  };

  // -----------------------------------------------------------------------
  // Órbita electrónica: corriente y momento magnético
  // -----------------------------------------------------------------------
  function orbitDraw(ctx, cx, cy, R, ry, phi, { orbitColor = C.grey, eColor = C.blue, alpha = 1, nucleus = true } = {}) {
    // mitad trasera
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = orbitColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, R, ry, 0, Math.PI, TAU);
    ctx.stroke();
    ctx.restore();
    const ex = cx + R * Math.cos(phi), ey = cy + ry * Math.sin(phi);
    const behind = Math.sin(phi) < 0;
    if (behind) glowDot(ctx, ex, ey, 11, eColor, alpha * 0.85);
    if (nucleus) glowDot(ctx, cx, cy, 16, C.red, alpha);
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.strokeStyle = orbitColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, R, ry, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();
    if (!behind) glowDot(ctx, ex, ey, 11, eColor, alpha);
    return { ex, ey };
  }

  SC.orbita = {
    steps: 2,
    draw(S) {
      const { ctx, w, h, t } = S;
      const cx = w / 2, cy = h * 0.55, R = 260, ry = 85;
      const phi = -2.2 * t; // φ decreciente = antihorario visto desde arriba (L ↑)
      const a0 = ease(t, 0, 1);
      orbitDraw(ctx, cx, cy, R, ry, phi, { alpha: a0 });
      text(ctx, "−e", cx + R * Math.cos(phi), cy + ry * Math.sin(phi) - 32, { size: 26, color: C.blue, italic: true, alpha: a0 });
      text(ctx, "+Ze", cx + 34, cy + 30, { size: 24, color: C.red, italic: true, alpha: a0 });
      // velocidad del electrón
      const vx = Math.sin(phi), vy = -(ry / R) * Math.cos(phi);
      const ex = cx + R * Math.cos(phi), ey = cy + ry * Math.sin(phi);
      arrow(ctx, ex, ey, ex + 70 * vx, ey + 70 * vy * 2.2, C.blue, 3, a0 * 0.9, 14);
      const p1 = P(S, 1, 0, 1);
      if (p1 > 0) {
        // Corriente convencional: opuesta al movimiento del electrón
        for (const s of [0.5, 2.6, 4.4]) {
          const ph = 0.5 * t + s;
          const x = cx + R * Math.cos(ph), y = cy + ry * Math.sin(ph);
          const tx = -Math.sin(ph), ty = (ry / R) * Math.cos(ph);
          arrow(ctx, x - 25 * tx, y - 25 * ty * 2.2, x + 25 * tx, y + 25 * ty * 2.2, C.gold, 4, p1, 14);
        }
        text(ctx, "I", cx - R - 30, cy, { size: 32, color: C.gold, italic: true, alpha: p1 });
        arrow(ctx, cx - 18, cy, cx - 18, cy - 240 * p1, C.teal, 6, 1, 22);
        rich(ctx, "L", cx - 40, cy - 230, { size: 36, color: C.teal, italic: true, alpha: p1, align: "right" });
      }
      const p2 = P(S, 2, 0, 1);
      if (p2 > 0) {
        arrow(ctx, cx + 18, cy, cx + 18, cy + 220 * p2, C.yellow, 6, 1, 22);
        rich(ctx, "m = −(e/2m_e) L", cx + 40, cy + 200, { size: 32, color: C.yellow, italic: true, alpha: p2, align: "left" });
      }
    },
  };

  // -----------------------------------------------------------------------
  // Ley de Lenz: dos órbitas opuestas; al encender B ambas ganan Δm ∥ −B
  // -----------------------------------------------------------------------
  SC.lenz = {
    steps: 3,
    setup(S) { S.data.ph = [0, 1.3]; },
    draw(S) {
      const { ctx, w, h, dt } = S;
      const ramp = S.step >= 1 ? (S.step > 1 ? 1 : ease(S.st, 0, 2.5)) : 0;
      const dramp = S.step === 1 && S.st < 2.5 ? 1 : 0;
      const w0 = 2.4, wl = 1.0 * ramp;
      // izquierda: antihorario (desde arriba) => L ↑, m ↓ ; derecha: horario => L ↓, m ↑
      // φ decreciente = antihorario desde arriba
      const om = [-(w0 + wl), w0 - wl];
      S.data.ph[0] += om[0] * dt;
      S.data.ph[1] += om[1] * dt;
      // Campo B de fondo
      for (let i = 0; i < 9; i++) {
        const x = 60 + i * ((w - 120) / 8);
        arrow(ctx, x, h - 30, x, 40, C.blue, 2.5, 0.15 + 0.45 * ramp, 14);
      }
      if (ramp > 0.05) rich(ctx, `B = ${(16 * ramp).toFixed(1)} T`, w - 30, 40, { size: 28, color: C.blue, italic: true, align: "right", alpha: ramp });
      const centers = [w * 0.27, w * 0.73];
      const R = 170, ry = 55, cy = h * 0.52;
      for (let k = 0; k < 2; k++) {
        const cx = centers[k];
        const a = ease(S.t, 0.2 * k, 1);
        orbitDraw(ctx, cx, cy, R, ry, S.data.ph[k], { alpha: a });
        // campo eléctrico inducido (solo mientras B cambia)
        if (dramp > 0) {
          for (let s = 0; s < 4; s++) {
            // E circula en sentido horario visto desde arriba (φ creciente)
            const ph = s * (TAU / 4) + 1.2 * S.st;
            const x = cx + (R + 45) * Math.cos(ph), y = cy + (ry + 18) * Math.sin(ph);
            const tx = -Math.sin(ph), ty = ((ry + 18) / (R + 45)) * Math.cos(ph);
            arrow(ctx, x - 20 * tx, y - 20 * ty * 2, x + 20 * tx, y + 20 * ty * 2, C.green, 4, 0.9, 13);
          }
          if (k === 0) rich(ctx, "E inducido (Faraday)", w / 2, h - 30, { size: 26, color: C.green, alpha: clamp(2.5 - S.st) });
        }
        const mag = Math.abs(om[k]) / w0;
        const dir = k === 0 ? 1 : -1; // m apunta abajo (izq) / arriba (der)
        arrow(ctx, cx, cy, cx, cy + dir * 120 * mag, C.yellow, 6, a, 20);
        rich(ctx, k === 0 ? "m" : "m", cx + 22, cy + dir * 110 * mag, { size: 30, color: C.yellow, italic: true, align: "left", alpha: a });
        rich(ctx, `ω = ${(Math.abs(om[k])).toFixed(2)}`, cx, cy - 140, { size: 24, color: C.grey, alpha: a });
        const p3 = P(S, 2, 0, 1);
        if (p3 > 0) {
          const L = 70 * p3;
          arrow(ctx, cx - 130, cy - 20, cx - 130, cy - 20 + L, C.red, 6, 1, 20);
          rich(ctx, "Δm", cx - 150, cy + 50, { size: 30, color: C.red, italic: true, align: "right", alpha: p3 });
        }
      }
      const p4 = P(S, 3, 0, 1);
      if (p4 > 0) rich(ctx, "En ambas: Δm opuesto a B, por lo tanto χ < 0", w / 2, h - 70, { size: 32, color: C.red, alpha: p4 });
    },
  };

  // -----------------------------------------------------------------------
  // Precesión de Larmor (proyección 3D)
  // -----------------------------------------------------------------------
  SC.larmor = {
    steps: 1,
    setup(S) { S.data.phi = 0; S.data.trail = []; },
    draw(S) {
      const { ctx, w, h, t, dt } = S;
      const on = S.step >= 1 ? ease(S.st, 0, 1) : 0;
      S.data.phi += 0.9 * on * dt;
      const el = 0.32, sc = 1;
      const cx = w / 2, cy = h * 0.6;
      // y apunta "hacia el fondo": sistema dextrógiro, φ creciente = antihorario desde arriba
      const proj = (x, y, z) => [cx + sc * x, cy - sc * (z * Math.cos(el) + y * Math.sin(el))];
      const al = 0.55, ph = S.data.phi;
      const n = [Math.sin(al) * Math.cos(ph), Math.sin(al) * Math.sin(ph), Math.cos(al)];
      // base ortonormal ⟂ n
      let u = [-Math.sin(ph), Math.cos(ph), 0];
      const v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
      const R = 170;
      // B
      const [bx0, by0] = proj(0, 0, -200), [bx1, by1] = proj(0, 0, 330);
      arrow(ctx, bx0, by0, bx1, by1, C.blue, 3, 0.25 + 0.75 * on, 18);
      rich(ctx, "B", bx1 + 26, by1 + 10, { size: 32, color: C.blue, italic: true, alpha: 0.25 + 0.75 * on });
      // órbita
      const s0 = 3.0 * t;
      ctx.save();
      ctx.strokeStyle = C.grey;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const s = (i / 100) * TAU;
        const p = [R * (Math.cos(s) * u[0] + Math.sin(s) * v[0]), R * (Math.cos(s) * u[1] + Math.sin(s) * v[1]), R * (Math.cos(s) * u[2] + Math.sin(s) * v[2])];
        const [X, Y] = proj(...p);
        i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
      }
      ctx.stroke();
      ctx.restore();
      glowDot(ctx, cx, cy, 13, C.red);
      const pe = [R * (Math.cos(s0) * u[0] + Math.sin(s0) * v[0]), R * (Math.cos(s0) * u[1] + Math.sin(s0) * v[1]), R * (Math.cos(s0) * u[2] + Math.sin(s0) * v[2])];
      const [ex, ey] = proj(...pe);
      glowDot(ctx, ex, ey, 9, C.blue);
      // L y su traza
      const [lx, ly] = proj(260 * n[0], 260 * n[1], 260 * n[2]);
      if (on > 0) {
        S.data.trail.push([n[0], n[1], n[2]]);
        if (S.data.trail.length > 600) S.data.trail.shift();
        ctx.save();
        ctx.strokeStyle = hexA(C.teal, 0.5);
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        S.data.trail.forEach((q, i) => {
          const [X, Y] = proj(260 * q[0], 260 * q[1], 260 * q[2]);
          i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
        });
        ctx.stroke();
        ctx.restore();
      }
      arrow(ctx, cx, cy, lx, ly, C.teal, 6, 1, 20);
      rich(ctx, "L", lx + 24, ly, { size: 32, color: C.teal, italic: true, align: "left" });
      if (on > 0.5) {
        rich(ctx, "ω_L = eB / 2m_e", w - 30, 60, { size: 32, color: C.yellow, italic: true, align: "right", alpha: on });
        rich(ctx, "τ = m × B", w - 30, 110, { size: 28, color: C.white, italic: true, align: "right", alpha: on });
      }
    },
  };

  // -----------------------------------------------------------------------
  // Gases nobles: χ molar (SI, 10^-11 m^3/mol) creciendo con Z⟨r²⟩
  // -----------------------------------------------------------------------
  SC.gasesnobles = {
    steps: 2,
    draw(S) {
      const { ctx, w, h } = S;
      const data = [["He", 2.39, 0.31], ["Ne", 9.05, 0.38], ["Ar", 24.4, 0.71], ["Kr", 35.2, 0.88], ["Xe", 54.0, 1.08]];
      const x0 = 120, top = 150, H = 330, bw = 80, gap = (w - x0 - 60) / data.length;
      line(ctx, x0 - 30, top, w - 30, top, C.grey, 2.5, ease(S.t, 0, 0.6));
      text(ctx, "0", x0 - 50, top, { size: 22, color: C.grey });
      rich(ctx, "−χ_{mol}  (10^{-11} m^3/mol)", x0 - 40, 30, { size: 24, color: C.white, align: "left", alpha: ease(S.t, 0, 1) });
      data.forEach(([n, v, r], i) => {
        const x = x0 + i * gap + gap / 2;
        const p = P(S, 1, 0.25 * i, 0.8);
        circle(ctx, x, top - 60, 25 + 30 * r * ease(S.t, 0.1 * i, 0.8), { fill: hexA(C.purple, 0.35), stroke: C.purple, w: 2 });
        text(ctx, n, x, top - 60, { size: 26, color: C.white, bold: true });
        const bh = (v / 54) * H * p;
        ctx.fillStyle = hexA(C.blue, 0.75);
        ctx.fillRect(x - bw / 2, top, bw, bh);
        if (p > 0.95) text(ctx, v.toFixed(1), x, top + bh + 22, { size: 22, color: C.blue });
      });
      const p2 = P(S, 2, 0, 0.8);
      if (p2 > 0) {
        const x = x0 + gap / 2;
        const yt = top + (2.37 / 54) * H;
        line(ctx, x - 70, yt, x + 70, yt, C.yellow, 4, p2);
        rich(ctx, "teoría: 2.37", x + 80, yt + 30, { size: 22, color: C.yellow, align: "left", alpha: p2 });
      }
    },
  };

  // -----------------------------------------------------------------------
  // Bohr–van Leeuwen: órbitas internas vs órbitas de borde que "saltan"
  // -----------------------------------------------------------------------
  SC.bvl = {
    steps: 2,
    setup(S) {
      const box = { x: 70, y: 60, w: S.w - 140, h: S.h - 150 };
      S.data.box = box;
      S.data.ps = [];
      const v = 140, wc = 1.6; // radio = v/wc ≈ 87
      for (let i = 0; i < 46; i++) {
        const a = Math.random() * TAU;
        S.data.ps.push({ x: box.x + Math.random() * box.w, y: box.y + Math.random() * box.h, vx: v * Math.cos(a), vy: v * Math.sin(a), hit: -99, trail: [] });
      }
      S.data.wc = wc;
      S.data.time = 0;
    },
    draw(S) {
      const { ctx, dt } = S;
      const { box, ps, wc } = S.data;
      S.data.time += dt;
      const T = S.data.time;
      ctx.save();
      ctx.strokeStyle = C.grey;
      ctx.lineWidth = 3;
      ctx.strokeRect(box.x, box.y, box.w, box.h);
      ctx.restore();
      // B saliendo de la pantalla
      for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) {
        const x = box.x + 40 + i * (box.w - 80) / 7, y = box.y + 30 + j * (box.h - 60) / 4;
        circle(ctx, x, y, 6, { stroke: hexA(C.blue, 0.35), w: 1.5 });
        circle(ctx, x, y, 1.8, { fill: hexA(C.blue, 0.5) });
      }
      const sub = 4;
      for (const p of ps) {
        for (let k = 0; k < sub; k++) {
          const h = dt / sub;
          // Fuerza de Lorentz sobre electrón con B fuera de pantalla: giro antihorario (pantalla con y hacia abajo → horario en coords)
          const c = Math.cos(-wc * h), s = Math.sin(-wc * h);
          const vx = p.vx * c - p.vy * s, vy = p.vx * s + p.vy * c;
          p.vx = vx; p.vy = vy;
          p.x += p.vx * h; p.y += p.vy * h;
          if (p.x < box.x) { p.x = 2 * box.x - p.x; p.vx *= -1; p.hit = T; }
          if (p.x > box.x + box.w) { p.x = 2 * (box.x + box.w) - p.x; p.vx *= -1; p.hit = T; }
          if (p.y < box.y) { p.y = 2 * box.y - p.y; p.vy *= -1; p.hit = T; }
          if (p.y > box.y + box.h) { p.y = 2 * (box.y + box.h) - p.y; p.vy *= -1; p.hit = T; }
        }
        p.trail.push([p.x, p.y]);
        if (p.trail.length > 40) p.trail.shift();
        const edge = T - p.hit < 2.0;
        const show = S.step === 0 ? !edge : S.step === 1 ? edge : true;
        const col = edge ? C.red : C.blue;
        const al = show ? 1 : 0.12;
        ctx.save();
        ctx.globalAlpha = al * 0.6;
        ctx.strokeStyle = col;
        ctx.lineWidth = 2;
        ctx.beginPath();
        p.trail.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
        ctx.stroke();
        ctx.restore();
        glowDot(ctx, p.x, p.y, 5, col, al);
      }
      const yb = box.y + box.h + 40;
      if (S.step === 0) rich(ctx, "órbitas internas: corriente diamagnética", S.w / 2, yb, { size: 28, color: C.blue });
      if (S.step === 1) rich(ctx, "órbitas de borde: corriente paramagnética en sentido opuesto", S.w / 2, yb, { size: 28, color: C.red });
      if (S.step === 2) rich(ctx, "en equilibrio térmico se cancelan exactamente:  M = 0", S.w / 2, yb, { size: 30, color: C.yellow, alpha: ease(S.st, 0, 1) });
    },
  };

  // -----------------------------------------------------------------------
  // Brújulas (momentos clásicos) en baño térmico: difusión rotacional 3D
  // -----------------------------------------------------------------------
  SC.brujulas = {
    steps: 2,
    setup(S) {
      S.data.n = [];
      for (let i = 0; i < 60; i++) {
        let v = [gauss(), gauss(), gauss()];
        const L = Math.hypot(...v);
        S.data.n.push(v.map((c) => c / L));
      }
      S.data.x = 0;
      S.data.avg = 0;
    },
    draw(S) {
      const { ctx, w, h, dt } = S;
      const target = [0, 2, 8][S.step];
      S.data.x += (target - S.data.x) * clamp(dt * 1.5);
      const x = S.data.x;
      // integración (Euler–Maruyama sobre la esfera), D = 1
      const sub = 6, hh = 0.004;
      let sum = 0;
      for (const n of S.data.n) {
        for (let k = 0; k < sub; k++) {
          const nz = n[2];
          const d = [x * (0 - nz * n[0]), x * (0 - nz * n[1]), x * (1 - nz * nz)];
          const g = [gauss(), gauss(), gauss()];
          const gd = g[0] * n[0] + g[1] * n[1] + g[2] * n[2];
          const s = Math.sqrt(2 * hh);
          for (let c = 0; c < 3; c++) n[c] += d[c] * hh + s * (g[c] - gd * n[c]);
          const L = Math.hypot(n[0], n[1], n[2]);
          for (let c = 0; c < 3; c++) n[c] /= L;
        }
        sum += n[2];
      }
      S.data.avg += (sum / S.data.n.length - S.data.avg) * clamp(dt * 1.2);
      // rejilla de flechas (proyección x–z, la profundidad y atenúa)
      const cols = 10, rows = 6, gx = 64, gy = 88, ox = 60, oy = 120;
      S.data.n.forEach((n, i) => {
        const cx = ox + (i % cols) * gx, cy = oy + Math.floor(i / cols) * gy;
        const L = 30;
        const col = mixColor(C.blue, C.yellow, (n[2] + 1) / 2);
        const depth = 0.45 + 0.55 * (1 - Math.abs(n[1]));
        arrow(ctx, cx - L * n[0], cy + L * n[2], cx + L * n[0], cy - L * n[2], col, 3.5, depth, 12);
      });
      // B
      const pb = clamp(x / 2);
      arrow(ctx, 20, oy + 5 * gy - 40, 20, oy + 5 * gy - 40 - 380 * pb, C.blue, 5, 0.3 + 0.7 * pb, 18);
      rich(ctx, "B", 20, oy - 50, { size: 30, color: C.blue, italic: true, alpha: pb });
      // panel derecho: L(x)
      const ax = new Axes({ x: 730, y: 120, w: 215, h: 300, xr: [0, 10], yr: [0, 1], xlabel: "x", ylabel: "⟨cos θ⟩", xticks: [0, 5, 10], yticks: [0.5, 1] });
      ax.draw(ctx, ease(S.t, 0, 1));
      ax.plot(ctx, F.L, { a: 0.001, b: 10, color: C.yellow, w: 3, p: ease(S.t, 0.5, 1.2) });
      glowDot(ctx, ax.X(Math.min(10, x)), ax.Y(clamp(S.data.avg)), 8, C.red);
      rich(ctx, `x = μB/k_BT = ${x.toFixed(2)}`, 845, 500, { size: 26, color: C.white });
      rich(ctx, `⟨cos θ⟩_{sim} = ${S.data.avg.toFixed(2)}`, 845, 545, { size: 26, color: C.red });
      rich(ctx, `L(x) = ${F.L(Math.max(1e-6, x)).toFixed(2)}`, 845, 590, { size: 26, color: C.yellow });
      const lab = ["B = 0 : orientaciones al azar", "B encendido : orden parcial", "T baja : casi saturado"][S.step];
      rich(ctx, lab, 350, 40, { size: 30, color: C.white });
    },
  };

  // -----------------------------------------------------------------------
  // Función de Langevin y sus asíntotas
  // -----------------------------------------------------------------------
  SC.langevin = {
    steps: 3,
    draw(S) {
      const { ctx } = S;
      const ax = new Axes({ x: 80, y: 60, w: 680, h: 420, xr: [0, 10], yr: [0, 1.15], xlabel: "x = μB/k_BT", ylabel: "L(x)", xticks: [2, 4, 6, 8, 10], yticks: [0.5, 1] });
      ax.draw(ctx, ease(S.t, 0, 1));
      ax.plot(ctx, F.L, { a: 0.0001, b: 10, color: C.yellow, w: 5, p: P(S, 1, 0, 1.6) });
      const p2 = P(S, 2, 0, 1);
      ax.plot(ctx, (x) => x / 3, { a: 0, b: 3.4, color: C.teal, w: 3, dash: [10, 8], p: p2 });
      if (p2 > 0.7) rich(ctx, "x/3", ax.X(1.55), ax.Y(0.80), { size: 30, color: C.teal, italic: true, alpha: p2 });
      const p3 = P(S, 3, 0, 1);
      ax.plot(ctx, () => 1, { a: 0, b: 10, color: C.red, w: 3, dash: [10, 8], p: p3 });
      if (p3 > 0.7) rich(ctx, "saturación: L → 1", ax.X(9.8), ax.Y(1.075), { size: 26, color: C.red, align: "right", alpha: p3 });
    },
  };

  // -----------------------------------------------------------------------
  // Ley de Curie: χ ∝ 1/T y 1/χ ∝ T
  // -----------------------------------------------------------------------
  SC.curie = {
    steps: 2,
    draw(S) {
      const { ctx, t } = S;
      const a1 = new Axes({ x: 60, y: 70, w: 330, h: 360, xr: [0, 10], yr: [0, 10], xlabel: "T", ylabel: "χ" });
      const a2 = new Axes({ x: 510, y: 70, w: 330, h: 360, xr: [0, 10], yr: [0, 10], xlabel: "T", ylabel: "1/χ" });
      a1.draw(ctx, ease(t, 0, 1));
      a1.plot(ctx, (T) => 6 / T, { a: 0.6, b: 10, color: C.yellow, w: 5, p: ease(t, 0.6, 1.6) });
      if (t > 2) rich(ctx, "χ = C/T", a1.X(6), a1.Y(4), { size: 32, color: C.yellow, italic: true, alpha: ease(t, 2, 0.6) });
      const p1 = P(S, 1, 0, 1.4);
      a2.draw(ctx, p1);
      a2.plot(ctx, (T) => T, { a: 0, b: 9.6, color: C.teal, w: 5, p: p1 });
      if (p1 > 0.8) rich(ctx, "pendiente 1/C", a2.X(7.5), a2.Y(4.2), { size: 28, color: C.teal, alpha: p1 });
      if (p1 > 0.8) rich(ctx, "pasa por el origen", a2.X(4.5), a2.Y(0.8), { size: 22, color: C.grey, alpha: p1 });
      const p2 = S.step >= 2 ? 1 : 0;
      if (p2) {
        const T = 1 + 8.6 * (0.5 - 0.5 * Math.cos(0.8 * S.st));
        glowDot(ctx, a1.X(T), a1.Y(6 / T), 9, C.red);
        glowDot(ctx, a2.X(T), a2.Y(T), 9, C.red);
        line(ctx, a1.X(T), a1.Y(0), a1.X(T), a1.Y(6 / T), C.red, 2, 0.5, [5, 5]);
        line(ctx, a2.X(T), a2.Y(0), a2.X(T), a2.Y(T), C.red, 2, 0.5, [5, 5]);
      }
    },
  };

  // -----------------------------------------------------------------------
  // Stern–Gerlach: clásico (mancha continua) vs cuántico (dos manchas)
  // -----------------------------------------------------------------------
  SC.sterngerlach = {
    steps: 1,
    setup(S) { S.data.ps = []; S.data.hist = new Array(60).fill(0); S.data.acc = 0; S.data.lastStep = -1; },
    draw(S) {
      const { ctx, w, h, dt } = S;
      const d = S.data;
      if (d.lastStep !== S.step) { d.ps = []; d.hist.fill(0); d.lastStep = S.step; }
      const cy = h / 2, ovenX = 70, m0 = 300, m1 = 640, scrX = w - 200;
      // horno
      ctx.fillStyle = "#3a2a22";
      ctx.fillRect(ovenX - 50, cy - 45, 70, 90);
      text(ctx, "horno Ag", ovenX - 15, cy + 75, { size: 22, color: C.gold });
      // imán (polo N en cuña arriba, S plano abajo)
      ctx.fillStyle = "#32394d";
      ctx.beginPath();
      ctx.moveTo(m0, cy - 170); ctx.lineTo(m1, cy - 170); ctx.lineTo(m1, cy - 55); ctx.lineTo((m0 + m1) / 2, cy - 25); ctx.lineTo(m0, cy - 55);
      ctx.closePath(); ctx.fill();
      ctx.fillRect(m0, cy + 55, m1 - m0, 115);
      text(ctx, "N", (m0 + m1) / 2, cy - 120, { size: 34, color: C.red, bold: true });
      text(ctx, "S", (m0 + m1) / 2, cy + 115, { size: 34, color: C.blue, bold: true });
      // pantalla
      ctx.fillStyle = "#20242e";
      ctx.fillRect(scrX, cy - 220, 16, 440);
      // emitir partículas
      d.acc += dt * 45;
      while (d.acc > 1) {
        d.acc -= 1;
        const mz = S.step === 0 ? 2 * Math.random() - 1 : Math.random() < 0.5 ? 1 : -1;
        d.ps.push({ x: ovenX + 20, y0: cy + gauss() * 3, mz });
      }
      const v = 420;
      const k = 160 / ((m1 - m0) * (m1 - m0) / 2 + (m1 - m0) * (scrX - m1)); // deflexión máx 160 px
      d.ps = d.ps.filter((p) => {
        p.x += v * dt;
        const s = p.x - m0;
        let y;
        if (s <= 0) y = 0;
        else if (p.x <= m1) y = (k * s * s) / 2;
        else y = (k * (m1 - m0) ** 2) / 2 + k * (m1 - m0) * (p.x - m1);
        const py = p.y0 - p.mz * y;
        if (p.x >= scrX) {
          const b = Math.round(((py - (cy - 220)) / 440) * 59);
          if (b >= 0 && b < 60) d.hist[b]++;
          return false;
        }
        glowDot(ctx, p.x, py, 3.5, C.blue, 0.9);
        return true;
      });
      // histograma en la pantalla
      const mx = Math.max(8, ...d.hist);
      d.hist.forEach((c, i) => {
        const y = cy - 220 + (i / 59) * 440;
        ctx.fillStyle = hexA(C.yellow, 0.85);
        ctx.fillRect(scrX + 20, y - 3.5, (c / mx) * 150, 7);
      });
      const lab = S.step === 0 ? "Predicción clásica: μ_z continuo → franja continua" : "Experimento (1922): dos manchas → μ_z cuantizado";
      rich(ctx, lab, w / 2 - 60, 40, { size: 30, color: S.step === 0 ? C.grey : C.yellow });
    },
  };

  // -----------------------------------------------------------------------
  // Niveles Zeeman (J = 3/2) y poblaciones de Boltzmann
  // -----------------------------------------------------------------------
  SC.zeeman = {
    steps: 2,
    setup(S) { S.data.x = 0; },
    draw(S) {
      const { ctx, dt } = S;
      const J = 1.5, ms = [1.5, 0.5, -0.5, -1.5];
      const Bfrac = S.step === 0 ? 0 : S.step === 1 ? ease(S.st, 0, 2.5) : 1;
      const ax = new Axes({ x: 80, y: 60, w: 460, h: 440, xr: [0, 1], yr: [-1.6, 1.6], xlabel: "B", ylabel: "E" });
      ax.draw(ctx, ease(S.t, 0, 1));
      const cols = [C.red, C.gold, C.teal, C.blue];
      ms.forEach((m, i) => {
        ax.plot(ctx, (b) => m * b, { a: 0, b: Bfrac + 1e-4, color: cols[i], w: 4, p: 1 });
        rich(ctx, `m_J = ${m > 0 ? "+" : "−"}${Math.abs(m) * 2}/2`, ax.X(Bfrac) + 16, ax.Y(m * Bfrac), { size: 22, color: cols[i], align: "left", alpha: Bfrac > 0.3 ? 1 : 0 });
      });
      line(ctx, ax.X(Bfrac), ax.Y(-1.6), ax.X(Bfrac), ax.Y(1.6), C.grey, 2, 0.5, [6, 6]);
      rich(ctx, "ΔE = g_J μ_B B", ax.X(0.45), ax.Y(-1.45), { size: 26, color: C.white, alpha: Bfrac });
      // y = g μB B / kT
      const yTarget = S.step === 2 ? 3.0 * 1 : 1.0 * Bfrac;
      S.data.x += (yTarget - S.data.x) * clamp(dt * 2);
      const y = S.data.x;
      const ws = ms.map((m) => Math.exp(-m * y));
      const Z = ws.reduce((a, b) => a + b, 0);
      const bx = 800;
      rich(ctx, "poblaciones (Boltzmann)", bx + 100, 40, { size: 26, color: C.white });
      ms.forEach((m, i) => {
        const yy = 130 + i * 95;
        const p = ws[i] / Z;
        ctx.fillStyle = hexA(cols[i], 0.8);
        ctx.fillRect(bx, yy - 25, 190 * p, 50);
        rich(ctx, `${(100 * p).toFixed(0)}%`, bx + 190 * p + 12, yy, { size: 24, color: cols[i], align: "left" });
        rich(ctx, `${m > 0 ? "+" : "−"}${Math.abs(m) * 2}/2`, bx - 14, yy, { size: 22, color: cols[i], align: "right" });
      });
      const mean = -ms.reduce((a, m, i) => a + m * ws[i], 0) / Z;
      rich(ctx, `⟨μ_z⟩ / g_J μ_B = ${mean.toFixed(2)}`, bx + 80, 530, { size: 26, color: C.yellow });
      rich(ctx, `(máximo ${J})${S.step === 2 ? " · T más baja" : ""}`, bx + 80, 572, { size: 22, color: C.grey });
    },
  };

  // -----------------------------------------------------------------------
  // Familia de Brillouin: J = 1/2 → ∞ (morfismo continuo)
  // -----------------------------------------------------------------------
  SC.brillouin = {
    steps: 2,
    draw(S) {
      const { ctx } = S;
      const ax = new Axes({ x: 80, y: 60, w: 700, h: 430, xr: [0, 8], yr: [0, 1.1], xlabel: "x = g_J J μ_B B / k_BT", ylabel: "B_J(x)", xticks: [2, 4, 6, 8], yticks: [0.5, 1] });
      ax.draw(ctx, ease(S.t, 0, 1));
      const fam = [[0.5, C.red], [1, C.gold], [1.5, C.yellow], [2.5, C.green], [3.5, C.teal], [7.5, C.blue]];
      let J = 0.5;
      if (S.step >= 1) {
        const tt = S.step > 1 ? 99 : S.st;
        J = 0.5 * Math.exp(0.9 * tt);
      }
      // estelas
      if (S.step >= 1) for (const [j, c] of fam) if (J >= j) {
        ax.plot(ctx, (x) => F.B(j, x), { a: 1e-4, b: 8, color: c, w: 2.5, alpha: 0.6 });
      }
      if (S.step === 0) ax.plot(ctx, (x) => Math.tanh(x), { a: 0, b: 8, color: C.red, w: 5, p: ease(S.st, 0.3, 1.5) });
      else if (J < 400) ax.plot(ctx, (x) => F.B(J, x), { a: 1e-4, b: 8, color: C.white, w: 5 });
      const lab = S.step === 0 ? "J = 1/2 :  B_{1/2}(x) = tanh x" : J < 400 ? `J = ${J < 10 ? J.toFixed(2) : J.toFixed(0)}` : "J → ∞";
      rich(ctx, lab, ax.X(4.8), ax.Y(0.35), { size: 34, color: S.step === 0 ? C.red : C.white, italic: true });
      const p2 = P(S, 2, 0, 1.2);
      ax.plot(ctx, F.L, { a: 1e-4, b: 8, color: C.white, w: 3, dash: [10, 8], p: p2 });
      if (p2 > 0.8) rich(ctx, "Langevin (clásico)", ax.X(4.8), ax.Y(0.2), { size: 28, color: C.white, alpha: p2 });
    },
  };

  // -----------------------------------------------------------------------
  // Henry (1952): μ por ion vs B/T para Cr³⁺, Fe³⁺, Gd³⁺ (g = 2)
  // -----------------------------------------------------------------------
  SC.henry = {
    steps: 4,
    draw(S) {
      const { ctx } = S;
      const ax = new Axes({ x: 90, y: 60, w: 640, h: 440, xr: [0, 4], yr: [0, 8.4], xlabel: "B/T (T/K)", ylabel: "μ / μ_B", xticks: [1, 2, 3, 4], yticks: [1, 3, 5, 7] });
      ax.draw(ctx, ease(S.t, 0, 1));
      const ions = [[1.5, C.blue, "Cr^{3+}  (J = 3/2)"], [2.5, C.green, "Fe^{3+}  (J = 5/2)"], [3.5, C.yellow, "Gd^{3+}  (J = 7/2)"]];
      ions.forEach(([J, c, n], i) => {
        const p = P(S, i + 1, 0, 1.4);
        const f = (bt) => 2 * J * F.B(J, (2 * J * F.muB_k * bt));
        ax.plot(ctx, f, { a: 1e-4, b: 4, color: c, w: 5, p });
        ax.plot(ctx, () => 2 * J, { a: 0, b: 4, color: c, w: 1.5, dash: [5, 7], p, alpha: 0.6 });
        if (p > 0.8) rich(ctx, n, ax.X(3.95), ax.Y(2 * J) + 22, { size: 24, color: c, align: "right", alpha: p });
      });
      const p4 = P(S, 4, 0, 1.4);
      if (p4 > 0) {
        const mu = 2 * Math.sqrt(3.5 * 4.5); // 7.94
        ax.plot(ctx, (bt) => mu * F.L(mu * F.muB_k * bt), { a: 1e-4, b: 4, color: C.red, w: 3, dash: [10, 8], p: p4 });
        if (p4 > 0.8) rich(ctx, "clásico con μ = 7.94 μ_B", ax.X(1.2), ax.Y(8.2), { size: 24, color: C.red, alpha: p4 });
      }
    },
  };

  // -----------------------------------------------------------------------
  // Capas: 4f apantallada vs 3d expuesta (densidades radiales esquemáticas)
  // -----------------------------------------------------------------------
  SC.capas = {
    steps: 0,
    draw(S) {
      const { ctx, t } = S;
      const f = (r, n, a) => Math.pow(r, n) * Math.exp(-r / a);
      const norm = (n, a) => f(n * a, n, a);
      const panels = [
        { y: 30, title: "Tierras raras (4f)", curves: [[(r) => f(r, 4, 0.08) / norm(4, 0.08), C.yellow, "4f"], [(r) => 0.8 * f(r, 6, 0.13) / norm(6, 0.13), C.grey, "5s 5p"]] },
        { y: 300, title: "Grupo del hierro (3d)", curves: [[(r) => f(r, 4, 0.16) / norm(4, 0.16), C.yellow, "3d"], [(r) => 0.55 * f(r, 3, 0.1) / norm(3, 0.1), C.grey, "3s 3p"]] },
      ];
      panels.forEach((pn, k) => {
        const ax = new Axes({ x: 50, y: pn.y + 40, w: 450, h: 170, xr: [0, 2], yr: [0, 1.15], xlabel: "r", ylabel: "" });
        ax.draw(ctx, ease(t, 0.3 * k, 1));
        rich(ctx, pn.title, 290, pn.y + 15, { size: 28, color: C.white });
        pn.curves.forEach(([fn, c, lab], i) => {
          const p = ease(t, 0.8 + 0.4 * i + 0.6 * k, 1.2);
          ax.plot(ctx, fn, { a: 0, b: 2, color: c, w: 4, p });
          // etiqueta en el máximo
          let best = 0, rb = 0;
          for (let r = 0.01; r < 2; r += 0.01) { const v = fn(r); if (v > best) { best = v; rb = r; } }
          if (p > 0.9) rich(ctx, lab, ax.X(rb), ax.Y(best) - 18, { size: 22, color: c });
        });
        // ligandos / campo cristalino
        const pl = ease(t, 2.5 + 0.3 * k, 1);
        glowDot(ctx, ax.X(1.75), ax.Y(0.3), 12, C.red, pl);
        rich(ctx, "ligando", ax.X(1.75), ax.Y(0.3) - 30, { size: 20, color: C.red, alpha: pl });
      });
    },
  };

  // -----------------------------------------------------------------------
  // Ejemplo resuelto Gd³⁺
  // -----------------------------------------------------------------------
  SC.ejemploGd = {
    steps: 2,
    draw(S) {
      const { ctx } = S;
      const ax = new Axes({ x: 70, y: 50, w: 560, h: 380, xr: [0, 8], yr: [0, 1.1], xlabel: "x", ylabel: "B_{7/2}(x)", xticks: [2, 4, 6, 8], yticks: [0.5, 1] });
      ax.draw(ctx, ease(S.t, 0, 1));
      ax.plot(ctx, (x) => F.B(3.5, x), { a: 1e-4, b: 8, color: C.yellow, w: 4, p: ease(S.t, 0.4, 1.4) });
      const p1 = P(S, 1, 0, 0.8);
      if (p1 > 0) {
        glowDot(ctx, ax.X(0.0157), ax.Y(0.0067), 9, C.teal, p1);
        rich(ctx, "300 K, 1 T: 0.7 %", ax.X(0.3), ax.Y(0.08), { size: 22, color: C.teal, align: "left", alpha: p1 });
      }
      const p2 = P(S, 2, 0, 0.8);
      if (p2 > 0) {
        glowDot(ctx, ax.X(4.70), ax.Y(0.899), 9, C.red, p2);
        line(ctx, ax.X(4.70), ax.Y(0), ax.X(4.70), ax.Y(0.899), C.red, 2, p2 * 0.6, [5, 5]);
        rich(ctx, "2 K, 2 T: 90 %", ax.X(4.8), ax.Y(0.78), { size: 22, color: C.red, align: "left", alpha: p2 });
      }
    },
  };

  // -----------------------------------------------------------------------
  // El enigma de los metales: Curie (esperado) vs Pauli (medido)
  // -----------------------------------------------------------------------
  SC.enigma = {
    steps: 1,
    draw(S) {
      const { ctx } = S;
      const ax = new Axes({ x: 90, y: 60, w: 640, h: 380, xr: [0, 600], yr: [0, 25], xlabel: "T (K)", ylabel: "χ  (10^{-4})", xticks: [100, 300, 500], yticks: [5, 10, 20] });
      ax.draw(ctx, ease(S.t, 0, 1));
      ax.plot(ctx, (T) => 6.9 * 300 / T, { a: 60, b: 600, color: C.red, w: 4, dash: [12, 8], p: ease(S.t, 0.6, 1.6) });
      if (S.t > 2) rich(ctx, "Curie para electrones libres de Na", ax.X(330), ax.Y(14), { size: 24, color: C.red, alpha: ease(S.t, 2, 0.6), align: "left" });
      const p1 = P(S, 1, 0, 1.2);
      ax.plot(ctx, () => 0.083, { a: 0, b: 600, color: C.yellow, w: 6, p: p1 });
      if (p1 > 0.8) {
        rich(ctx, "medido: ~10^{-5}, casi independiente de T", ax.X(300), ax.Y(2.4), { size: 24, color: C.yellow, alpha: p1, align: "left" });
        glowDot(ctx, ax.X(300), ax.Y(6.9), 8, C.red, p1);
        rich(ctx, "×1/80 a 300 K", ax.X(300) + 14, ax.Y(6.9) - 26, { size: 22, color: C.white, align: "left", alpha: p1 });
      }
    },
  };

  // -----------------------------------------------------------------------
  // Paramagnetismo de Pauli: densidades de estados por espín
  // -----------------------------------------------------------------------
  SC.pauli = {
    steps: 3,
    draw(S) {
      const { ctx, w } = S;
      const cx = w / 2, yb = 520, Hs = 430; // E=0 en yb; E_F en yb − 0.75 Hs
      const EF = 0.75;
      const Y = (E) => yb - E * Hs;
      const A = 300; // anchura de g(E) en E = 1
      const shift = 0.11 * (S.step >= 1 ? (S.step > 1 ? 1 : ease(S.st, 0, 1.5)) : 0);
      const flow = S.step >= 2 ? (S.step > 2 ? 1 : ease(S.st, 0.2, 1.8)) : 0;
      // nivel de llenado de cada lado
      const fillL = EF - shift + flow * shift; // lado μ ∥ B (baja energía)
      const fillR = EF + shift - flow * shift; // lado μ antiparalelo
      const sides = [
        { s: -1, off: -shift, fill: fillL, col: C.blue, lab: "μ ∥ B" },
        { s: 1, off: +shift, fill: fillR, col: C.yellow, lab: "μ antiparalelo a B" },
      ];
      for (const sd of sides) {
        const g = (E) => (E > sd.off ? A * Math.sqrt(E - sd.off) : 0);
        // relleno
        ctx.save();
        ctx.fillStyle = hexA(sd.col, 0.45);
        ctx.beginPath();
        ctx.moveTo(cx, Y(sd.off));
        for (let E = sd.off; E <= sd.fill; E += 0.004) ctx.lineTo(cx + sd.s * g(E), Y(E));
        ctx.lineTo(cx, Y(sd.fill));
        ctx.closePath();
        ctx.fill();
        // curva
        ctx.strokeStyle = sd.col;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(cx, Y(sd.off));
        for (let E = sd.off; E <= 1.05; E += 0.004) ctx.lineTo(cx + sd.s * g(E), Y(E));
        ctx.stroke();
        ctx.restore();
        rich(ctx, sd.lab, cx + sd.s * 270, 40, { size: 26, color: sd.col });
        rich(ctx, "½ D(E)", cx + sd.s * 330, Y(0.25), { size: 24, color: sd.col });
      }
      // franja transferida (resaltada durante el flujo)
      if (S.step >= 2) {
        const gR = (E) => A * Math.sqrt(Math.max(0, E - shift));
        const gL = (E) => A * Math.sqrt(Math.max(0, E + shift));
        ctx.save();
        ctx.fillStyle = hexA(C.red, 0.8 * (1 - 0.6 * flow));
        ctx.beginPath();
        ctx.moveTo(cx, Y(EF));
        for (let E = EF; E <= EF + shift * (1 - flow) + 1e-6; E += 0.002) ctx.lineTo(cx + gR(E), Y(E));
        ctx.lineTo(cx, Y(EF + shift * (1 - flow)));
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = hexA(C.red, 0.8 * flow);
        ctx.beginPath();
        ctx.moveTo(cx, Y(EF - shift));
        for (let E = EF - shift; E <= EF - shift + flow * shift; E += 0.002) ctx.lineTo(cx - gL(E), Y(E));
        ctx.lineTo(cx, Y(EF - shift + flow * shift));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        if (flow > 0.1 && flow < 0.98) {
          ctx.save();
          ctx.strokeStyle = C.red; ctx.lineWidth = 4; ctx.setLineDash([8, 6]);
          ctx.beginPath();
          ctx.moveTo(cx + 180, Y(EF + 0.06));
          ctx.quadraticCurveTo(cx, Y(EF + 0.32), cx - 180, Y(EF - 0.03));
          ctx.stroke();
          ctx.restore();
          arrow(ctx, cx - 160, Y(EF + 0.0), cx - 185, Y(EF - 0.04), C.red, 4, 1, 16);
        }
      }
      // eje y nivel de Fermi
      line(ctx, cx, yb + 10, cx, 70, C.grey, 2.5);
      rich(ctx, "E", cx + 18, 80, { size: 30, color: C.white, italic: true, align: "left" });
      line(ctx, cx - 420, Y(EF), cx + 420, Y(EF), C.white, 2, 0.8, [10, 8]);
      rich(ctx, "E_F", cx + 430, Y(EF), { size: 28, color: C.white, italic: true, align: "left" });
      if (shift > 0.02) {
        arrow(ctx, cx - 380, Y(0), cx - 380, Y(-shift) + 2, C.blue, 3, 1, 10);
        rich(ctx, "−μ_B B", cx - 395, Y(-shift / 2), { size: 22, color: C.blue, align: "right" });
        arrow(ctx, cx + 380, Y(0), cx + 380, Y(shift) - 2, C.yellow, 3, 1, 10);
        rich(ctx, "+μ_B B", cx + 395, Y(shift / 2), { size: 22, color: C.yellow, align: "left" });
      }
      if (S.step >= 3) rich(ctx, "solo los electrones a ~μ_B B de E_F pueden voltearse", cx, yb + 105, { size: 28, color: C.red, alpha: ease(S.st, 0, 1) });
      if (S.step >= 1) rich(ctx, "(desplazamiento exagerado: μ_B B ≈ 6×10^{-5} eV a 1 T)", cx, yb + 145, { size: 20, color: C.grey });
    },
  };

  // -----------------------------------------------------------------------
  // Diamagnetismo de Landau: el continuo se condensa en niveles de Landau
  // -----------------------------------------------------------------------
  SC.landau = {
    steps: 2,
    setup(S) { S.data.ph = 0; },
    draw(S) {
      const { ctx, dt } = S;
      const s = S.step === 0 ? 0 : S.step === 1 ? ease(S.st, 0, 2) : 1;
      const wc = S.step === 2 ? 0.1 + 0.12 * (0.5 - 0.5 * Math.cos(0.7 * S.st)) : 0.1; // ħω_c (unid. de E_F)
      const x0 = 120, yb = 560, Hs = 470, D2 = 230; // DOS 2D constante
      const Y = (E) => yb - E * Hs;
      const EF = 0.62;
      line(ctx, x0, yb + 10, x0, 60, C.grey, 2.5);
      rich(ctx, "E", x0 - 25, 70, { size: 30, color: C.white, italic: true });
      line(ctx, x0, yb, x0 + 420, yb, C.grey, 2.5);
      rich(ctx, "D(E)", x0 + 440, yb, { size: 26, color: C.white, italic: true, align: "left" });
      // bandas de anchura ħω_c que se comprimen a sus centros (n + ½)ħω_c
      for (let n = 0; (n + 0.5) * wc < 1.05; n++) {
        const Ec = (n + 0.5) * wc;
        const half = (wc / 2) * (1 - 0.93 * s);
        const height = D2 * (wc / (2 * half));
        const occ = Ec < EF;
        ctx.fillStyle = hexA(occ ? C.teal : C.grey, occ ? 0.7 : 0.35);
        const hh = Math.min(height, 400);
        ctx.fillRect(x0, Y(Ec + half), hh, Math.max(1.5, (2 * half) * Hs));
        if (s > 0.8 && n < 4) rich(ctx, `n = ${n}`, x0 + hh + 14, Y(Ec), { size: 20, color: C.grey, align: "left" });
      }
      line(ctx, x0 - 20, Y(EF), x0 + 430, Y(EF), C.white, 2, 0.8, [10, 8]);
      rich(ctx, "E_F", x0 - 30, Y(EF), { size: 26, color: C.white, italic: true, align: "right" });
      // órbitas ciclotrónicas cuantizadas a la derecha
      S.data.ph += dt * 2.2 * (0.3 + s);
      const ox = 760, oy = 300;
      for (let n = 0; n < 4; n++) {
        const r = 45 * Math.sqrt(2 * n + 1) * Math.sqrt(0.1 / wc);
        circle(ctx, ox, oy, r, { stroke: hexA(C.teal, 0.25 + 0.6 * s), w: 2 });
        const a = S.data.ph * (1 + 0 * n) + n * 1.3;
        glowDot(ctx, ox + r * Math.cos(a), oy - r * Math.sin(a), 6, C.blue, s);
      }
      rich(ctx, s > 0.5 ? "B ⊙  órbitas cuantizadas" : "B = 0", ox, 520, { size: 26, color: C.white });
      if (S.step >= 1) rich(ctx, "E_n = (n + ½) ħω_c ,   ω_c = eB/m^*", 560, 40, { size: 30, color: C.yellow, italic: true, alpha: s });
    },
  };

  // -----------------------------------------------------------------------
  // Panorama: χ(T) de los cuatro mecanismos (esquemático)
  // -----------------------------------------------------------------------
  SC.panorama = {
    steps: 4,
    draw(S) {
      const { ctx } = S;
      const ax = new Axes({ x: 90, y: 40, w: 720, h: 460, xr: [0, 10], yr: [-4, 8], xlabel: "T", ylabel: "χ" });
      ax.draw(ctx, ease(S.t, 0, 1));
      const items = [
        [(T) => 7 / T, C.yellow, "Curie (Langevin–Brillouin) ∝ 1/T", 1.0, 7.4],
        [() => 1.5, C.green, "Pauli: ≈ constante, > 0", 6.3, 1.95],
        [() => -0.5, C.teal, "Landau: −χ_P/3", 6.3, -0.95],
        [() => -2.4, C.blue, "Langevin (núcleos): constante, < 0", 6.3, -2.85],
      ];
      items.forEach(([f, c, lab, lx, ly], i) => {
        const p = P(S, i + 1, 0, 1.2);
        ax.plot(ctx, f, { a: 0.9, b: 10, color: c, w: 5, p });
        if (p > 0.7) rich(ctx, lab, ax.X(lx), ax.Y(ly), { size: 24, color: c, alpha: p, align: i === 0 ? "left" : "center" });
      });
      rich(ctx, "(esquemático, escalas no reales)", ax.X(5), ax.Y(-3.8), { size: 20, color: C.grey });
    },
  };

  // -----------------------------------------------------------------------
  // Respaldo: desmagnetización adiabática (S/Nk vs T a dos campos)
  // -----------------------------------------------------------------------
  SC.desmag = {
    steps: 2,
    draw(S) {
      const { ctx } = S;
      const J = 3.5, g = 2;
      const Sx = (B, T) => {
        const y = (g * F.muB_k * B) / T;
        const x = J * y;
        const lnZ = y < 1e-6 ? Math.log(2 * J + 1) : Math.log(Math.sinh(((2 * J + 1) * y) / 2) / Math.sinh(y / 2));
        return lnZ - x * F.B(J, x);
      };
      const Smax = Math.log(8);
      const ax = new Axes({ x: 90, y: 50, w: 640, h: 400, xr: [0, 10], yr: [0, 2.3], xlabel: "T (K)", ylabel: "S / Nk_B", xticks: [2, 4, 6, 8, 10], yticks: [{ v: Smax, l: "ln 8" }] });
      ax.draw(ctx, ease(S.t, 0, 1));
      ax.plot(ctx, (T) => Sx(0.5, T), { a: 0.02, b: 10, color: C.blue, w: 4, p: ease(S.t, 0.4, 1.4) });
      ax.plot(ctx, (T) => Sx(5, T), { a: 0.05, b: 10, color: C.yellow, w: 4, p: ease(S.t, 0.8, 1.4) });
      if (S.t > 2) {
        rich(ctx, "B = 0.5 T", ax.X(1.1), ax.Y(2.15), { size: 22, color: C.blue });
        rich(ctx, "B = 5 T", ax.X(8.6), ax.Y(1.25), { size: 22, color: C.yellow });
      }
      const Ti = 6, Si = Sx(0.5, Ti), Sf = Sx(5, Ti);
      const p1 = P(S, 1, 0, 1);
      if (p1 > 0) {
        arrow(ctx, ax.X(Ti), ax.Y(Si), ax.X(Ti), ax.Y(lerp(Si, Sf, p1)), C.red, 5, 1, 16);
        rich(ctx, "1. magnetizar a T constante (calor → baño)", ax.X(Ti) + 14, ax.Y((Si + Sf) / 2), { size: 20, color: C.red, align: "left", alpha: p1 });
      }
      const p2 = P(S, 2, 0, 1.4);
      if (p2 > 0) {
        const Tf = Ti * 0.5 / 5; // S depende solo de B/T
        arrow(ctx, ax.X(Ti), ax.Y(Sf), ax.X(lerp(Ti, Tf, p2)), ax.Y(Sf), C.green, 5, 1, 16);
        if (p2 > 0.9) rich(ctx, "2. desmagnetizar aislado: T_f = T_i B_f/B_i", ax.X(4), ax.Y(Sf) + 30, { size: 20, color: C.green, alpha: p2 });
      }
    },
  };
})();
