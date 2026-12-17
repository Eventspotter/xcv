/**
 * Page 1 — Lily & Rose Bouquet
 * A clean, vector-style illustrated bouquet rendered on <canvas>.
 *
 * Structure:
 *   1. Audio bootstrap
 *   2. Utilities (math, seeded RNG, easing)
 *   3. Scene definition (flowers, leaves, filler, bokeh) — built once
 *   4. Draw routines (background, wrap, ribbon, leaf, rose, lily, butterfly)
 *   5. Render loop (fit-to-viewport, sway, staggered bloom-in)
 *
 * All drawing happens in a fixed "design space" (about 700 x 1100 units,
 * origin at the centre of the flower dome) that is scaled to always fit
 * inside the viewport, so nothing is ever cropped.
 */
(() => {
  "use strict";

  /* ------------------------------------------------------------------ */
  /* 1. Audio                                                            */
  /* ------------------------------------------------------------------ */
  const audio = document.getElementById("bg-audio");
  if (audio) {
    audio.play().catch(() => {
      const start = () => audio.play().catch(() => {});
      window.addEventListener("pointerdown", start, { once: true });
      window.addEventListener("keydown", start, { once: true });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 2. Utilities                                                        */
  /* ------------------------------------------------------------------ */
  const TAU = Math.PI * 2;
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const easeOutBack = (x) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry32(1901);

  /* ------------------------------------------------------------------ */
  /* 3. Scene definition                                                 */
  /* ------------------------------------------------------------------ */
  const DESIGN_W = 700;
  const DESIGN_H = 1120;
  const DESIGN_CENTER_Y = 40; // vertical centre of the artwork in design space

  const DOME = { cx: 0, cy: -170, rx: 235, ry: 150 };
  const PIVOT = { x: 0, y: 430 }; // bouquet sways around the cone tip

  const LILY_PALETTES = [
    { deep: "#c2185b", mid: "#f06292", tip: "#fff0f6" },
    { deep: "#d81b60", mid: "#ff7eb3", tip: "#ffeaf3" },
    { deep: "#ad1457", mid: "#ec5f9a", tip: "#fff4f8" },
  ];
  const ROSE_PALETTES = [
    { dark: "#7d1128", mid: "#d6334f", light: "#ff8fa0" }, // crimson
    { dark: "#b0526a", mid: "#f08ea4", light: "#ffd1db" }, // blush
    { dark: "#b9783f", mid: "#f3c28f", light: "#fff1d6" }, // peach cream
  ];

  /** Flowers sit on a dome; sorted so outer ones are painted first. */
  const flowers = [];

  function domePosition(i, n, radiusScale, angleOffset) {
    const r = Math.sqrt((i + 0.5) / n) * radiusScale;
    const a = i * GOLDEN + angleOffset;
    return {
      x: DOME.cx + Math.cos(a) * r * DOME.rx,
      y: DOME.cy + Math.sin(a) * r * DOME.ry * 0.82 - (1 - r) * 40,
      r,
      a,
    };
  }

  // 9 lilies — the hero flowers
  for (let i = 0; i < 9; i++) {
    const p = domePosition(i, 9, 0.9, 0.35);
    flowers.push({
      type: "lily",
      ...p,
      size: 112 - p.r * 22,
      spin: rand() * TAU,
      palette: LILY_PALETTES[i % LILY_PALETTES.length],
      phase: rand() * TAU,
      freckles: Array.from({ length: 11 }, () => ({
        s: 0.2 + rand() * 0.5,
        v: (rand() - 0.5) * 0.5,
        r: 1.4 + rand() * 1.4,
      })),
    });
  }

  // 14 roses — nestle in the gaps
  for (let i = 0; i < 14; i++) {
    const p = domePosition(i, 14, 1.0, 1.6);
    flowers.push({
      type: "rose",
      ...p,
      size: 54 - p.r * 8,
      spin: rand() * TAU,
      palette: ROSE_PALETTES[i % ROSE_PALETTES.length],
      phase: rand() * TAU,
    });
  }

  flowers.sort((a, b) => b.r - a.r);
  flowers.forEach((f, i) => {
    f.delay = 0.25 + i * 0.07;
  });

  // Leaves fanning from the rim
  const leaves = Array.from({ length: 14 }, (_, i) => {
    const a = -Math.PI + (Math.PI * (i + 0.5)) / 14;
    return {
      x: Math.cos(a) * 190,
      y: -20 + Math.sin(a) * 40,
      angle: a + (rand() - 0.5) * 0.25,
      len: 170 + rand() * 60,
      wid: 38 + rand() * 12,
      phase: rand() * TAU,
    };
  });

  // Baby's-breath style filler dots around the dome
  const filler = Array.from({ length: 70 }, () => {
    const a = rand() * TAU;
    const r = 0.88 + rand() * 0.28;
    return {
      x: DOME.cx + Math.cos(a) * r * DOME.rx,
      y: DOME.cy + Math.sin(a) * r * DOME.ry * 0.85,
      r: 2.2 + rand() * 2.4,
      phase: rand() * TAU,
    };
  });

  // Soft background bokeh
  const bokeh = Array.from({ length: 22 }, () => ({
    x: rand(),
    y: rand(),
    r: 12 + rand() * 46,
    speed: 0.01 + rand() * 0.02,
    alpha: 0.04 + rand() * 0.07,
    phase: rand() * TAU,
    hue: rand() < 0.5 ? "255,150,190" : "255,214,230",
  }));

  /* ------------------------------------------------------------------ */
  /* 4. Draw routines                                                    */
  /* ------------------------------------------------------------------ */
  const canvas = document.getElementById("bouquet-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });

  let viewW = 0;
  let viewH = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function drawBackground(t) {
    const g = ctx.createRadialGradient(
      viewW / 2, viewH * 0.45, 0,
      viewW / 2, viewH * 0.45, Math.max(viewW, viewH) * 0.75
    );
    g.addColorStop(0, "#2a1020");
    g.addColorStop(0.55, "#120810");
    g.addColorStop(1, "#050306");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, viewW, viewH);

    for (const b of bokeh) {
      const x = ((b.x + t * b.speed * 0.2) % 1) * viewW;
      const y = (b.y + Math.sin(t * 0.3 + b.phase) * 0.02) * viewH;
      const rg = ctx.createRadialGradient(x, y, 0, x, y, b.r);
      rg.addColorStop(0, `rgba(${b.hue},${b.alpha})`);
      rg.addColorStop(1, `rgba(${b.hue},0)`);
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(x, y, b.r, 0, TAU);
      ctx.fill();
    }
  }

  function drawGlow() {
    const g = ctx.createRadialGradient(0, DOME.cy, 20, 0, DOME.cy, 380);
    g.addColorStop(0, "rgba(255,120,170,0.22)");
    g.addColorStop(1, "rgba(255,120,170,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, DOME.cy, 380, 0, TAU);
    ctx.fill();
  }

  /* ---- Wrapping paper cone ---------------------------------------- */
  const RIM = { cx: 0, cy: -30, rx: 255, ry: 56 };
  const TIP_Y = 430;

  function conePath() {
    ctx.beginPath();
    ctx.moveTo(-RIM.rx, RIM.cy);
    ctx.bezierCurveTo(-250, 120, -70, 340, -20, TIP_Y);
    ctx.lineTo(20, TIP_Y);
    ctx.bezierCurveTo(70, 340, 250, 120, RIM.rx, RIM.cy);
    ctx.ellipse(RIM.cx, RIM.cy, RIM.rx, RIM.ry, 0, 0, Math.PI, false);
    ctx.closePath();
  }

  function drawConeBack() {
    // Inside of the paper, visible behind the flowers
    ctx.beginPath();
    ctx.ellipse(RIM.cx, RIM.cy, RIM.rx, RIM.ry, 0, 0, TAU);
    const g = ctx.createLinearGradient(-RIM.rx, 0, RIM.rx, 0);
    g.addColorStop(0, "#5c1a35");
    g.addColorStop(0.5, "#8d3157");
    g.addColorStop(1, "#4d142c");
    ctx.fillStyle = g;
    ctx.fill();
  }

  function drawConeFront() {
    ctx.save();
    conePath();
    const g = ctx.createLinearGradient(-RIM.rx, 0, RIM.rx, 0);
    g.addColorStop(0, "#b84268");
    g.addColorStop(0.28, "#f4a1bd");
    g.addColorStop(0.46, "#ffd6e3");
    g.addColorStop(0.68, "#ee86a9");
    g.addColorStop(1, "#9c3459");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.clip();

    // Pleats running rim -> tip
    const pleats = 16;
    for (let i = 0; i <= pleats; i++) {
      const u = -1 + (2 * i) / pleats;
      const topX = u * RIM.rx;
      const topY = RIM.cy + RIM.ry * Math.sqrt(Math.max(0, 1 - u * u));
      const botX = u * 18;
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(u * 110, 190, botX, TIP_Y);
      ctx.strokeStyle = i % 2 ? "rgba(255,255,255,0.22)" : "rgba(110,20,55,0.22)";
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    // Soft vertical shading toward the tip
    const v = ctx.createLinearGradient(0, RIM.cy, 0, TIP_Y);
    v.addColorStop(0, "rgba(255,255,255,0.14)");
    v.addColorStop(1, "rgba(60,0,30,0.35)");
    ctx.fillStyle = v;
    ctx.fillRect(-RIM.rx, RIM.cy, RIM.rx * 2, TIP_Y - RIM.cy);
    ctx.restore();

    // Crisp front rim highlight
    ctx.beginPath();
    ctx.ellipse(RIM.cx, RIM.cy, RIM.rx, RIM.ry, 0, 0.02, Math.PI - 0.02, false);
    ctx.strokeStyle = "rgba(255,238,245,0.85)";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  function drawRibbon(t) {
    const by = 285;
    // Band across the cone (clipped to the paper)
    ctx.save();
    conePath();
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(-140, by - 12);
    ctx.quadraticCurveTo(0, by + 22, 140, by - 12);
    ctx.lineTo(140, by + 14);
    ctx.quadraticCurveTo(0, by + 48, -140, by + 14);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, by - 12, 0, by + 48);
    g.addColorStop(0, "#fff1ee");
    g.addColorStop(1, "#d79aa2");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(0, by + 18);
    const flutter = Math.sin(t * 1.4) * 0.03;

    // Tails
    for (const s of [-1, 1]) {
      ctx.save();
      ctx.rotate(s * flutter);
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.quadraticCurveTo(s * 40, 70, s * 62, 150);
      ctx.lineTo(s * 36, 154);
      ctx.quadraticCurveTo(s * 20, 80, 0, 18);
      ctx.closePath();
      const tg = ctx.createLinearGradient(0, 0, s * 60, 150);
      tg.addColorStop(0, "#fff1ee");
      tg.addColorStop(1, "#e6aeb4");
      ctx.fillStyle = tg;
      ctx.fill();
      ctx.strokeStyle = "#b9777f";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // Loops
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.bezierCurveTo(s * 40, -44, s * 92, -26, s * 80, 6);
      ctx.bezierCurveTo(s * 90, 38, s * 40, 44, 0, 10);
      ctx.closePath();
      const lg = ctx.createLinearGradient(0, -30, s * 90, 30);
      lg.addColorStop(0, "#fff7f3");
      lg.addColorStop(1, "#dba3a9");
      ctx.fillStyle = lg;
      ctx.fill();
      ctx.strokeStyle = "#b9777f";
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Knot
    ctx.beginPath();
    ctx.ellipse(0, 8, 15, 13, 0, 0, TAU);
    ctx.fillStyle = "#fff4f0";
    ctx.fill();
    ctx.strokeStyle = "#b9777f";
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();
  }

  /* ---- Foliage ------------------------------------------------------ */
  function drawLeaf(l, t) {
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.rotate(l.angle + Math.PI / 2 + Math.sin(t * 0.8 + l.phase) * 0.03);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-l.wid, -l.len * 0.3, -l.wid * 0.8, -l.len * 0.8, 0, -l.len);
    ctx.bezierCurveTo(l.wid * 0.8, -l.len * 0.8, l.wid, -l.len * 0.3, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, -l.len);
    g.addColorStop(0, "#0e3320");
    g.addColorStop(0.55, "#23683a");
    g.addColorStop(1, "#5fa349");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(190,235,150,0.35)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Midrib and side veins
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(0, -l.len * 0.9);
    for (let k = 1; k <= 5; k++) {
      const y = -l.len * (0.12 + k * 0.15);
      ctx.moveTo(0, y);
      ctx.lineTo(-l.wid * 0.55, y - l.len * 0.07);
      ctx.moveTo(0, y);
      ctx.lineTo(l.wid * 0.55, y - l.len * 0.07);
    }
    ctx.strokeStyle = "rgba(200,240,160,0.28)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  /* ---- Roses -------------------------------------------------------- */
  function drawRose(f, scale, t) {
    const s = f.size * scale;
    const p = f.palette;
    ctx.save();
    ctx.translate(f.x, f.y + Math.sin(t * 1.2 + f.phase) * 2);
    ctx.rotate(f.spin);

    // Contact shadow
    const sh = ctx.createRadialGradient(0, 4, s * 0.4, 0, 4, s * 1.25);
    sh.addColorStop(0, "rgba(0,0,0,0.38)");
    sh.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(0, 4, s * 1.25, 0, TAU);
    ctx.fill();

    // Outer guard petals
    for (let k = 0; k < 6; k++) {
      const a = (TAU * k) / 6;
      const px = Math.cos(a) * s * 0.52;
      const py = Math.sin(a) * s * 0.52;
      const g = ctx.createRadialGradient(px * 0.6, py * 0.6, 2, px, py, s * 0.6);
      g.addColorStop(0, p.mid);
      g.addColorStop(1, p.dark);
      ctx.beginPath();
      ctx.arc(px, py, s * 0.5, 0, TAU);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Mid layer
    for (let k = 0; k < 5; k++) {
      const a = (TAU * k) / 5 + 0.5;
      const px = Math.cos(a) * s * 0.3;
      const py = Math.sin(a) * s * 0.3;
      const g = ctx.createRadialGradient(px * 0.5, py * 0.5, 1, px, py, s * 0.42);
      g.addColorStop(0, p.light);
      g.addColorStop(1, p.mid);
      ctx.beginPath();
      ctx.arc(px, py, s * 0.36, 0, TAU);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.18)";
      ctx.stroke();
    }

    // Spiral heart
    const hg = ctx.createRadialGradient(0, 0, 1, 0, 0, s * 0.3);
    hg.addColorStop(0, p.mid);
    hg.addColorStop(1, p.light);
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.26, 0, TAU);
    ctx.fillStyle = hg;
    ctx.fill();

    ctx.beginPath();
    for (let a = 0; a < TAU * 2.2; a += 0.15) {
      const r = (a / (TAU * 2.2)) * s * 0.24;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = p.dark;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  /* ---- Lilies ------------------------------------------------------- */
  function petalPath(len, wid) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-wid, -len * 0.28, -wid * 0.95, -len * 0.78, 0, -len);
    ctx.bezierCurveTo(wid * 0.95, -len * 0.78, wid, -len * 0.28, 0, 0);
    ctx.closePath();
  }

  function drawLily(f, scale, t) {
    const s = f.size * scale;
    const p = f.palette;
    const breathe = 1 + Math.sin(t * 1.1 + f.phase) * 0.02;

    ctx.save();
    ctx.translate(f.x, f.y + Math.sin(t * 1.0 + f.phase) * 3);

    // Foreshorten flowers that face outward from the dome centre
    ctx.rotate(f.a);
    ctx.scale(1 - f.r * 0.28, 1);
    ctx.rotate(-f.a);

    // Contact shadow
    const sh = ctx.createRadialGradient(0, 5, s * 0.2, 0, 5, s * 1.1);
    sh.addColorStop(0, "rgba(0,0,0,0.4)");
    sh.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(0, 5, s * 1.1, 0, TAU);
    ctx.fill();

    ctx.rotate(f.spin);
    ctx.scale(breathe, breathe);

    // Six tepals: 3 broad inner petals + 3 narrower outer sepals
    for (let layer = 0; layer < 2; layer++) {
      for (let k = 0; k < 3; k++) {
        const outer = layer === 0;
        const ang = (TAU * k) / 3 + (outer ? 0 : Math.PI / 3);
        const len = s * (outer ? 0.98 : 1.06);
        const wid = s * (outer ? 0.26 : 0.34);

        ctx.save();
        ctx.rotate(ang);
        petalPath(len, wid);
        const g = ctx.createLinearGradient(0, 0, 0, -len);
        g.addColorStop(0, "#c8d95a");
        g.addColorStop(0.1, p.deep);
        g.addColorStop(0.5, p.mid);
        g.addColorStop(1, p.tip);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.strokeStyle = "rgba(255,236,246,0.7)";
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Midrib
        ctx.beginPath();
        ctx.moveTo(0, -len * 0.08);
        ctx.lineTo(0, -len * 0.86);
        ctx.strokeStyle = "rgba(255,255,255,0.4)";
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Freckles
        ctx.fillStyle = "#5f0a2d";
        for (const fr of f.freckles) {
          ctx.beginPath();
          ctx.arc(fr.v * wid, -fr.s * len, fr.r * (s / 100), 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // Stamens
    for (let k = 0; k < 6; k++) {
      const a = (TAU * (k + 0.5)) / 6;
      const len = s * 0.46;
      const ex = Math.cos(a) * len;
      const ey = Math.sin(a) * len;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = "#e9eab4";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(ex, ey, s * 0.055, s * 0.03, a, 0, TAU);
      ctx.fillStyle = "#b8461a";
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.05, 0, TAU);
    ctx.fillStyle = "#8f3f66";
    ctx.fill();
    ctx.restore();
  }

  /* ---- Butterfly ---------------------------------------------------- */
  function drawButterfly(x, y, tilt, flap, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);

    for (const s of [-1, 1]) {
      ctx.save();
      ctx.scale(s * flap, 1);

      // Hindwing
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.bezierCurveTo(46, 4, 72, 26, 54, 48);
      ctx.bezierCurveTo(36, 60, 8, 42, 0, 14);
      ctx.closePath();
      let g = ctx.createRadialGradient(10, 14, 2, 24, 22, 50);
      g.addColorStop(0, "#8be6ff");
      g.addColorStop(0.55, "#1d7df2");
      g.addColorStop(1, "#102060");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "#0a1030";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Forewing
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(12, -50, 68, -56, 78, -24);
      ctx.bezierCurveTo(82, -6, 42, 8, 0, 6);
      ctx.closePath();
      g = ctx.createRadialGradient(12, -8, 2, 30, -16, 60);
      g.addColorStop(0, "#9aeaff");
      g.addColorStop(0.5, "#1f86ff");
      g.addColorStop(1, "#0d1a55");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "#0a1030";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Edge spots
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        ctx.arc(58 + k * 5, -40 + k * 9, 1.8, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    // Body & antennae
    ctx.beginPath();
    ctx.ellipse(0, 4, 3.2, 16, 0, 0, TAU);
    ctx.fillStyle = "#2a1f1a";
    ctx.fill();
    ctx.strokeStyle = "#2a1f1a";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-1, -12);
    ctx.quadraticCurveTo(-10, -30, -16, -34);
    ctx.moveTo(1, -12);
    ctx.quadraticCurveTo(10, -30, 16, -34);
    ctx.stroke();
    ctx.restore();
  }

  /* ------------------------------------------------------------------ */
  /* 5. Render loop                                                      */
  /* ------------------------------------------------------------------ */
  const t0 = performance.now();

  function frame(now) {
    const t = (now - t0) / 1000;
    drawBackground(t);

    // Fit design space inside viewport, never cropping
    const k = Math.min((viewW * 0.96) / DESIGN_W, (viewH * 0.96) / DESIGN_H);
    ctx.save();
    ctx.translate(viewW / 2, viewH / 2 - DESIGN_CENTER_Y * k);
    ctx.scale(k, k);

    drawGlow();

    // Gentle sway around the cone tip
    ctx.save();
    ctx.translate(PIVOT.x, PIVOT.y);
    ctx.rotate(Math.sin(t * 0.8) * 0.028);
    ctx.translate(-PIVOT.x, -PIVOT.y);

    drawConeBack();
    for (const l of leaves) drawLeaf(l, t);

    for (const d of filler) {
      const a = 0.65 + 0.35 * Math.sin(t * 1.5 + d.phase);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, TAU);
      ctx.fillStyle = `rgba(255,248,250,${a})`;
      ctx.fill();
    }

    for (const f of flowers) {
      const prog = clamp((t - f.delay) / 0.9, 0, 1);
      if (prog <= 0) continue;
      const scale = easeOutBack(prog);
      if (f.type === "lily") drawLily(f, scale, t);
      else drawRose(f, scale, t);
    }

    drawConeFront();
    drawRibbon(t);
    ctx.restore();

    // Butterfly drifts in a loose figure-eight above the dome
    const bx = Math.sin(t * 0.55) * 250;
    const by = -430 + Math.sin(t * 1.1) * 55 + Math.cos(t * 0.55) * 20;
    const tilt = Math.cos(t * 0.55) * 0.35;
    const flap = 0.3 + 0.7 * Math.abs(Math.cos(t * 9));
    drawButterfly(bx, by, tilt, flap, 0.95);

    ctx.restore();
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
