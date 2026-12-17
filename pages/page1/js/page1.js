(() => {
  "use strict";

  const canvas = document.getElementById("bouquet-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const audio = document.getElementById("bg-audio");

  // Attempt autoplay; fall back to first user interaction
  audio.play().catch(() => {
    const startOnce = () => {
      if (audio.paused) {
        audio.play().catch(() => {});
      }
      window.removeEventListener("pointerdown", startOnce);
      window.removeEventListener("keydown", startOnce);
    };
    window.addEventListener("pointerdown", startOnce, { once: true });
    window.addEventListener("keydown", startOnce, { once: true });
  });

  const TAU = Math.PI * 2;
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  const LOOP_SECONDS = 14.0;
  const CAMERA_TILT = 0.42;
  const CAMERA_DISTANCE = 14.5;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function smoothstep(lo, hi, x) {
    const t = clamp((x - lo) / (hi - lo), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const rng = mulberry32(1901);

  // Build distinct bouquet elements
  // 1. Lilies (9 distinct lilies: 3 inner, 6 outer)
  const lilies = [];
  for (const [count, polarDeg, turnDeg, scale] of [
    [3, 24, 30, 1.08],
    [6, 56, 0, 0.96],
  ]) {
    for (let k = 0; k < count; k++) {
      const pol = (polarDeg * Math.PI) / 180;
      const az = (TAU * k) / count + (turnDeg * Math.PI) / 180;
      const dist = 1.65;
      lilies.push({
        x: dist * Math.sin(pol) * Math.sin(az),
        y: 0.45 + dist * Math.cos(pol),
        z: dist * Math.sin(pol) * Math.cos(az),
        ax: Math.sin(pol) * Math.sin(az),
        ay: Math.cos(pol),
        az: Math.sin(pol) * Math.cos(az),
        spin: rng() * TAU,
        scale,
        freckles: Array.from({ length: 14 }, () => ({
          s: 0.22 + rng() * 0.48,
          v: (rng() - 0.5) * 0.55,
          r: 1.1 + rng() * 1.3,
        })),
      });
    }
  }

  // 2. Roses (15 distinct layered roses nestled between lilies)
  const roses = [];
  for (let i = 0; i < 15; i++) {
    const pol = (30 + (i % 3) * 18 + rng() * 8) * (Math.PI / 180);
    const az = i * GOLDEN + 0.4;
    const dist = 1.48;
    roses.push({
      x: dist * Math.sin(pol) * Math.sin(az),
      y: 0.35 + dist * Math.cos(pol),
      z: dist * Math.sin(pol) * Math.cos(az),
      isCream: i % 3 === 0,
      scale: 0.85 + rng() * 0.25,
      spin: rng() * TAU,
    });
  }

  // 3. Leaves (22 crisp veined leaves framing the bouquet)
  const leaves = [];
  for (let i = 0; i < 22; i++) {
    const az = (TAU * i) / 22 + (rng() - 0.5) * 0.15;
    const pol = (66 + rng() * 18) * (Math.PI / 180);
    leaves.push({
      x: 1.45 * Math.sin(pol) * Math.sin(az),
      y: 0.25 + 1.45 * Math.cos(pol),
      z: 1.45 * Math.sin(pol) * Math.cos(az),
      az,
      pol,
      len: 1.15 + rng() * 0.35,
      wid: 0.32 + rng() * 0.1,
    });
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function project(wx, wy, wz, cy, sy, cx, sx, focal, halfW, halfH) {
    const rx = wx * cy + wz * sy;
    const rz0 = -wx * sy + wz * cy;
    const ry = wy * cx - rz0 * sx + 0.55;
    const rz = wy * sx + rz0 * cx;
    const depth = CAMERA_DISTANCE - rz;
    if (depth <= 1.0) return null;
    const scale = focal / depth;
    return {
      x: halfW + scale * rx,
      y: halfH - scale * ry,
      scale,
      depth,
    };
  }

  function drawWrappingCone(cy, sy, cx, sx, focal, halfW, halfH) {
    const topPts = [];
    const botPts = [];
    const segs = 28;
    for (let i = 0; i <= segs; i++) {
      const a = (TAU * i) / segs;
      const fold = 1 + 0.06 * Math.sin(a * 5) + 0.03 * Math.cos(a * 10);
      const rTop = 2.35 * fold;
      const rBot = 0.38;
      const ptTop = project(rTop * Math.sin(a), 0.15, rTop * Math.cos(a), cy, sy, cx, sx, focal, halfW, halfH);
      const ptBot = project(rBot * Math.sin(a), -3.6, rBot * Math.cos(a), cy, sy, cx, sx, focal, halfW, halfH);
      if (ptTop && ptBot) {
        topPts.push({ ...ptTop, a });
        botPts.push({ ...ptBot, a });
      }
    }
    if (topPts.length < 3) return;

    // Back inner cone shadow
    ctx.save();
    ctx.beginPath();
    topPts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.closePath();
    const innerGrad = ctx.createRadialGradient(halfW, halfH - 20, 10, halfW, halfH, 240);
    innerGrad.addColorStop(0, "#3a1222");
    innerGrad.addColorStop(1, "#7d2948");
    ctx.fillStyle = innerGrad;
    ctx.fill();
    ctx.restore();

    // Front folded paper panels
    for (let i = 0; i < topPts.length - 1; i++) {
      const t1 = topPts[i];
      const t2 = topPts[i + 1];
      const b1 = botPts[i];
      const b2 = botPts[i + 1];
      if (Math.cos(t1.a) * cy + Math.sin(t1.a) * sy < -0.2) continue;

      const shade = 0.5 + 0.5 * Math.sin(t1.a * 5 + 0.8);
      const grad = ctx.createLinearGradient(t1.x, t1.y, b1.x, b1.y);
      grad.addColorStop(0, shade > 0.5 ? "#f8b4c8" : "#e28aa6");
      grad.addColorStop(0.65, shade > 0.5 ? "#d16286" : "#a83e62");
      grad.addColorStop(1, "#6e223d");

      ctx.beginPath();
      ctx.moveTo(t1.x, t1.y);
      ctx.lineTo(t2.x, t2.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.lineTo(b1.x, b1.y);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 224, 234, 0.25)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // Satin ribbon & bow at waist
    const waist = project(0, -2.95, 0.45, cy, sy, cx, sx, focal, halfW, halfH);
    if (waist) {
      ctx.save();
      ctx.translate(waist.x, waist.y);
      const s = waist.scale * 0.045;
      ctx.scale(s, s);

      // Ribbon tails
      for (const sign of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(sign * 14, 22, sign * 24, 48);
        ctx.lineTo(sign * 15, 50);
        ctx.quadraticCurveTo(sign * 8, 25, 0, 4);
        ctx.closePath();
        ctx.fillStyle = "#f2c6c2";
        ctx.fill();
        ctx.strokeStyle = "#b07276";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Bow loops
      for (const sign of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(sign * 26, -22, sign * 34, 14, 0, 4);
        ctx.closePath();
        const bowGrad = ctx.createLinearGradient(0, -12, sign * 28, 10);
        bowGrad.addColorStop(0, "#fff0ea");
        bowGrad.addColorStop(1, "#d4969a");
        ctx.fillStyle = bowGrad;
        ctx.fill();
        ctx.strokeStyle = "#a6686e";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Center knot
      ctx.beginPath();
      ctx.ellipse(0, 2, 5.5, 4.5, 0, 0, TAU);
      ctx.fillStyle = "#fff5f0";
      ctx.fill();
      ctx.strokeStyle = "#b07276";
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawLeaf(p, leaf) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(leaf.az * 0.4);
    const len = leaf.len * p.scale * 0.55;
    const wid = leaf.wid * p.scale * 0.55;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-wid, -len * 0.5, 0, -len);
    ctx.quadraticCurveTo(wid, -len * 0.5, 0, 0);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, 0, 0, -len);
    grad.addColorStop(0, "#143820");
    grad.addColorStop(0.6, "#2e6b3a");
    grad.addColorStop(1, "#6da84e");
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = "rgba(180, 230, 140, 0.35)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Center vein
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(0, -len * 0.88);
    ctx.strokeStyle = "rgba(190, 235, 150, 0.4)";
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  }

  function drawRose(p, rose) {
    ctx.save();
    ctx.translate(p.x, p.y);
    const r = rose.scale * p.scale * 0.38;

    // Soft drop shadow behind rose
    ctx.beginPath();
    ctx.arc(0, 2, r * 1.06, 0, TAU);
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.fill();

    // Layered spiral petals from outside in
    const layers = 14;
    for (let k = layers; k >= 0; k--) {
      const q = k / layers;
      const rad = r * (0.22 + 0.78 * q);
      const ang = rose.spin + k * GOLDEN;
      const ox = Math.cos(ang) * rad * 0.16;
      const oy = Math.sin(ang) * rad * 0.16;

      ctx.beginPath();
      ctx.ellipse(ox, oy, rad * 0.72, rad * 0.56, ang, 0, TAU);

      if (rose.isCream) {
        const g = ctx.createRadialGradient(ox, oy, rad * 0.1, ox, oy, rad * 0.75);
        g.addColorStop(0, "#fff6df");
        g.addColorStop(0.7, "#f0cfa0");
        g.addColorStop(1, "#9c683c");
        ctx.fillStyle = g;
        ctx.strokeStyle = "rgba(140, 88, 46, 0.55)";
      } else {
        const g = ctx.createRadialGradient(ox, oy, rad * 0.1, ox, oy, rad * 0.75);
        g.addColorStop(0, "#ffd0d6");
        g.addColorStop(0.65, "#eb7c8c");
        g.addColorStop(1, "#7a1c32");
        ctx.fillStyle = g;
        ctx.strokeStyle = "rgba(110, 20, 42, 0.55)";
      }
      ctx.fill();
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawLily(p, lily, bloom) {
    ctx.save();
    ctx.translate(p.x, p.y);
    const size = lily.scale * p.scale * (0.62 + 0.25 * bloom);

    // Subtle shadow for depth separation
    ctx.beginPath();
    ctx.arc(0, 3, size * 0.85, 0, TAU);
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.fill();

    // 6 distinct pointed petals (3 outer sepals, 3 inner petals)
    for (let k = 0; k < 6; k++) {
      const ang = lily.spin + (TAU * k) / 6;
      const isSepal = k % 2 === 1;
      const pLen = size * (isSepal ? 0.95 : 1.05);
      const pWid = size * (isSepal ? 0.24 : 0.34);

      ctx.save();
      ctx.rotate(ang);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-pWid, -pLen * 0.35, -pWid * 0.7, -pLen * 0.82, 0, -pLen);
      ctx.bezierCurveTo(pWid * 0.7, -pLen * 0.82, pWid, -pLen * 0.35, 0, 0);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, 0, 0, -pLen);
      grad.addColorStop(0, "#bed854"); // lime throat
      grad.addColorStop(0.18, "#d60e64"); // deep magenta heart
      grad.addColorStop(0.62, "#fa62a8"); // vibrant pink
      grad.addColorStop(1, "#fff2f8"); // crisp white tip
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 240, 248, 0.65)";
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Center rib
      ctx.beginPath();
      ctx.moveTo(0, -pLen * 0.12);
      ctx.lineTo(0, -pLen * 0.88);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Crimson freckles
      ctx.fillStyle = "#6e0028";
      for (const f of lily.freckles) {
        const fy = -f.s * pLen;
        const fx = f.v * pWid * 0.55;
        ctx.beginPath();
        ctx.arc(fx, fy, f.r, 0, TAU);
        ctx.fill();
      }

      ctx.restore();
    }

    // 6 Stamens + central pistil
    for (let k = 0; k < 6; k++) {
      const ang = lily.spin + (TAU * (k + 0.5)) / 6;
      const len = size * 0.44;
      const ex = Math.cos(ang) * len;
      const ey = Math.sin(ang) * len;

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = "#e0e2ac";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(ex, ey, 3.2, 1.8, ang + 0.6, 0, TAU);
      ctx.fillStyle = "#b84414";
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 3.2, 0, TAU);
    ctx.fillStyle = "#96466e";
    ctx.fill();

    ctx.restore();
  }

  function drawButterfly(p, flapAngle) {
    ctx.save();
    ctx.translate(p.x, p.y);
    const s = p.scale * 0.055;
    ctx.scale(s, s);
    const wingScaleX = Math.max(0.25, Math.cos(flapAngle));

    for (const sign of [-1, 1]) {
      ctx.save();
      ctx.scale(sign * wingScaleX, 1);

      // Forewing + Hindwing
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(18, -28, 38, -22, 32, -2);
      ctx.bezierCurveTo(36, 12, 22, 26, 0, 10);
      ctx.closePath();

      const grad = ctx.createRadialGradient(8, -2, 2, 16, 0, 34);
      grad.addColorStop(0, "#78deff");
      grad.addColorStop(0.55, "#1a78f6");
      grad.addColorStop(0.88, "#162254");
      grad.addColorStop(1, "#0b1026");
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "rgba(180, 235, 255, 0.5)";
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.restore();
    }

    // Body
    ctx.beginPath();
    ctx.ellipse(0, 2, 2.4, 11, 0, 0, TAU);
    ctx.fillStyle = "#2b201c";
    ctx.fill();
    ctx.restore();
  }

  const startTime = performance.now();

  function renderFrame(now) {
    const seconds = (now - startTime) / 1000;
    const phase = TAU * ((seconds / LOOP_SECONDS) % 1);
    const yaw = phase + 0.5;
    const bloom = 0.75 + 0.25 * Math.sin(phase * 2);

    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cx = Math.cos(CAMERA_TILT);
    const sx = Math.sin(CAMERA_TILT);

    const halfW = width * 0.5;
    const halfH = height * 0.5;
    const focal = Math.min(width, height * 0.75) * 2.25;

    // Rich dark studio background
    const bg = ctx.createRadialGradient(halfW, halfH * 0.9, 20, halfW, halfH, Math.max(width, height) * 0.75);
    bg.addColorStop(0, "#140b12");
    bg.addColorStop(1, "#050505");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Draw wrapping paper cone & ribbon
    drawWrappingCone(cy, sy, cx, sx, focal, halfW, halfH);

    // Collect & depth-sort all flowers, leaves, and butterfly
    const drawList = [];

    for (const leaf of leaves) {
      const p = project(leaf.x, leaf.y, leaf.z, cy, sy, cx, sx, focal, halfW, halfH);
      if (p) drawList.push({ depth: p.depth, fn: () => drawLeaf(p, leaf) });
    }
    for (const rose of roses) {
      const p = project(rose.x, rose.y, rose.z, cy, sy, cx, sx, focal, halfW, halfH);
      if (p) drawList.push({ depth: p.depth, fn: () => drawRose(p, rose) });
    }
    for (const lily of lilies) {
      const p = project(lily.x, lily.y, lily.z, cy, sy, cx, sx, focal, halfW, halfH);
      if (p) drawList.push({ depth: p.depth, fn: () => drawLily(p, lily, bloom) });
    }

    // Orbiting Blue Morpho Butterfly
    const bx = 2.25 * Math.sin(phase);
    const by = 2.35 + 0.25 * Math.sin(phase * 2);
    const bz = 1.95 * Math.cos(phase);
    const bp = project(bx, by, bz, cy, sy, cx, sx, focal, halfW, halfH);
    if (bp) {
      const flap = (24 + 40 * Math.sin(phase * 28)) * (Math.PI / 180);
      drawList.push({ depth: bp.depth, fn: () => drawButterfly(bp, flap) });
    }

    // Painter's algorithm: farthest first, closest last
    drawList.sort((a, b) => b.depth - a.depth);
    for (const item of drawList) {
      item.fn();
    }

    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);
})();
