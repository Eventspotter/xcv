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
  const LOOP_SECONDS = 12.0;
  const INTRO_SECONDS = 3.2;
  const START_ANGLE = (30 * Math.PI) / 180;
  const CAMERA_TILT = (28 * Math.PI) / 180;
  const CAMERA_DISTANCE = 16.5;
  const VIEW_WIDTH = 6.4;
  const CENTER_HEIGHT = 1.1;
  const CLOSEUP_ZOOM = 1.65;
  const CLOSEUP_SLOWDOWN = 0.55;
  const BLOOM_START = 0.45;
  const BLOOM_END = 1.0;

  const TOKENS = [
    [" ", " ", " "],
    ["~;", "lily()", "bloom{}lily()"],
    ["i;", "ij", "01"],
    ["(;)", "rose()", "rose(){}"],
    [";,", "leaf;", "leaf()"],
    [":;", "wrap=", "paper[]="],
    ["=-", "bow()", "ribbon[]"],
    ["\\/", "fly()", "morpho{}"],
    ["o", "*", "@"],
  ];

  const COLORS = {
    lilyWhite: [255, 242, 248],
    lilyPink: [250, 98, 168],
    lilyDeep: [214, 14, 100],
    lilyThroat: [190, 216, 84],
    stamen: [224, 226, 172],
    anther: [184, 72, 24],
    rosePink: [248, 156, 162],
    rosePinkDark: [132, 32, 54],
    roseCream: [255, 234, 194],
    roseCreamDark: [150, 100, 58],
    leafLight: [112, 172, 80],
    leafDark: [18, 52, 28],
    paperLight: [248, 168, 190],
    paperDark: [154, 62, 94],
    paperRim: [255, 230, 238],
    ribbonLight: [255, 238, 228],
    ribbonDark: [182, 122, 128],
    morphoLight: [120, 222, 255],
    morphoBlue: [26, 120, 246],
    morphoEdge: [22, 34, 84],
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function smoothstep(lo, hi, x) {
    const t = clamp((x - lo) / (hi - lo), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function mixColor(a, b, t) {
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
    ];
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

  const rng = mulberry32(4);
  const points = [];

  function addPoint(x, y, z, r, g, b, mat, arrive, lilyIdx = -1, petalS = 0, petalPhi = 0, petalAcross = 0) {
    points.push({ x, y, z, r, g, b, mat, arrive, lilyIdx, petalS, petalPhi, petalAcross });
  }

  // 1. Wrapping paper cone (dense, layered with crisp rim)
  for (let layer = 0; layer < 2; layer++) {
    const corners = layer === 0 ? 5 : 6;
    const turn = layer === 0 ? 0.2 : 0.75;
    for (let i = 0; i < 2400; i++) {
      const s = rng();
      const a = rng() * TAU;
      const wedge = Math.abs(((a / TAU) * corners + turn) % 1 * 2 - 1);
      const q = s * (0.85 + 0.24 * Math.pow(wedge, 1.2));
      const fold = Math.sin(a * corners * 3 + 1.4 * layer);
      const r = (0.35 + 2.45 * q + (layer * 0.08)) * (1 + 0.035 * fold);
      const y = -4.65 + 4.85 * q - layer * 0.08 * q;
      const tone = clamp(0.55 + 0.28 * q + 0.1 * fold, 0, 1);
      let c = mixColor(COLORS.paperDark, COLORS.paperLight, tone);
      if (s > 0.96) {
        c = mixColor(c, COLORS.paperRim, 0.75);
      }
      addPoint(r * Math.sin(a), y, r * Math.cos(a), c[0], c[1], c[2], 5, 0.65 * q);
    }
  }

  // 2. Satin ribbon band, bow loops, and flowing tails
  for (let i = 0; i < 520; i++) {
    const a = rng() * TAU;
    const h = (rng() - 0.5) * 0.36;
    const r = 0.46;
    const c = mixColor(COLORS.ribbonDark, COLORS.ribbonLight, 0.75 + 0.2 * Math.sin(h * 18));
    addPoint(r * Math.sin(a), -4.22 + h, r * Math.cos(a), c[0], c[1], c[2], 6, 0.12);
  }
  for (const sign of [-1, 1]) {
    // Bow loops
    for (let i = 0; i < 280; i++) {
      const t = rng();
      const ang = t * TAU;
      const lx = sign * (0.48 + 0.52 * Math.sin(ang));
      const ly = -4.15 + 0.38 * Math.sin(ang * 2);
      const lz = 0.55 + 0.16 * Math.cos(ang);
      const c = mixColor(COLORS.ribbonDark, COLORS.ribbonLight, 0.68 + 0.32 * t);
      addPoint(lx, ly, lz, c[0], c[1], c[2], 6, 0.18);
    }
    // Flowing tails
    for (let i = 0; i < 160; i++) {
      const t = rng();
      const lx = sign * (0.12 + 0.52 * t);
      const ly = -4.25 - 1.15 * t;
      const lz = 0.58 + 0.22 * t;
      const c = mixColor(COLORS.ribbonDark, COLORS.ribbonLight, 0.6 + 0.35 * (1 - t));
      addPoint(lx, ly, lz, c[0], c[1], c[2], 6, 0.22);
    }
  }

  // 3. Lush foliage & framing leaves
  for (let i = 0; i < 1600; i++) {
    const az = rng() * TAU;
    const pol = (50 + rng() * 38) * (Math.PI / 180);
    const s = rng();
    const len = 1.42 + s * 1.18;
    const x = len * Math.sin(pol) * Math.sin(az);
    const y = -0.45 + len * Math.cos(pol);
    const z = len * Math.sin(pol) * Math.cos(az);
    const c = mixColor(COLORS.leafDark, COLORS.leafLight, 0.25 + 0.7 * s);
    addPoint(x, y, z, c[0], c[1], c[2], 4, 0.1 + 0.7 * s);
  }

  // 4. Layered Roses (pink & cream)
  const roseSpots = [];
  for (let i = 0; i < 16; i++) {
    const pol = (22 + rng() * 58) * (Math.PI / 180);
    const az = i * GOLDEN;
    roseSpots.push([
      Math.sin(pol) * Math.sin(az),
      Math.cos(pol),
      Math.sin(pol) * Math.cos(az),
      rng() < 0.4,
    ]);
  }
  for (const [ax, ay, az, isCream] of roseSpots) {
    const ox = ax * 1.56;
    const oy = -0.45 + ay * 1.56;
    const oz = az * 1.56;
    for (let k = 0; k < 240; k++) {
      const q = k / 240;
      const rad = 0.04 + 0.38 * Math.sqrt(q);
      const ang = k * GOLDEN;
      const lx = rad * Math.cos(ang);
      const lz = rad * Math.sin(ang);
      const ly = 0.2 * (1 - q);
      const c = isCream
        ? mixColor(COLORS.roseCreamDark, COLORS.roseCream, 0.35 + 0.65 * q)
        : mixColor(COLORS.rosePinkDark, COLORS.rosePink, 0.3 + 0.7 * q);
      addPoint(ox + lx, oy + ly, oz + lz, c[0], c[1], c[2], 3, 0.2 + 0.65 * q);
    }
  }

  // 5. Lilies (9 flowers: inner ring of 3, outer ring of 6)
  const lilyAxes = [];
  for (const [count, polarDeg, turnDeg] of [[3, 27, 30], [6, 70, 0]]) {
    for (let k = 0; k < count; k++) {
      const pol = (polarDeg * Math.PI) / 180;
      const az = (TAU * k) / count + (turnDeg * Math.PI) / 180;
      lilyAxes.push([
        Math.sin(pol) * Math.sin(az),
        Math.cos(pol),
        Math.sin(pol) * Math.cos(az),
      ]);
    }
  }

  lilyAxes.forEach((axis, lilyIdx) => {
    const ox = axis[0] * 1.78;
    const oy = -0.45 + axis[1] * 1.78;
    const oz = axis[2] * 1.78;
    for (let petal = 0; petal < 6; petal++) {
      const phi = (TAU * petal) / 6;
      for (let i = 0; i < 165; i++) {
        const s = rng();
        const v = (rng() - 0.5) * 2;
        const shape = Math.pow(Math.max(Math.sin(Math.PI * Math.pow(0.07 + 0.93 * s, 0.95)), 0), 0.8);
        const across = v * shape * (petal % 2 ? 0.23 : 0.34);
        const blush = smoothstep(0.9, 0.3, Math.abs(v)) * (0.25 + 0.75 * smoothstep(1.0, 0.6, s));
        let c = mixColor(COLORS.lilyWhite, COLORS.lilyPink, blush);
        const heart = Math.exp(-Math.pow(v / (0.46 - 0.22 * s), 2)) * smoothstep(1.0, 0.5, s);
        c = mixColor(c, COLORS.lilyDeep, 0.78 * heart);
        if (s < 0.24) {
          c = mixColor(c, COLORS.lilyThroat, 0.65 * (1 - s / 0.24));
        }
        const mat = rng() < 0.03 ? 8 : 1;
        addPoint(ox, oy, oz, c[0], c[1], c[2], mat, 0.15 + 0.72 * s, lilyIdx, s, phi, across);
      }
    }
    // Stamens
    for (let k = 0; k < 7; k++) {
      const ang = (TAU * (k + 0.5)) / 6;
      for (let s = 0.08; s <= 1.0; s += 0.12) {
        const isTip = s > 0.86;
        const c = isTip ? COLORS.anther : COLORS.stamen;
        addPoint(
          ox + Math.cos(ang) * 0.34 * s,
          oy + 0.68 * s,
          oz + Math.sin(ang) * 0.34 * s,
          c[0], c[1], c[2],
          2,
          0.25 + 0.5 * s
        );
      }
    }
  });

  // 6. Blue Morpho Butterfly
  const butterflyPts = [];
  for (let i = 0; i < 650; i++) {
    const x = 0.04 + rng() * 0.96;
    const z = (rng() - 0.5) * 1.4;
    const r = Math.hypot(x, z);
    if (r < 1.02) {
      const q = r / 1.02;
      let c = mixColor(COLORS.morphoLight, COLORS.morphoBlue, smoothstep(0.1, 0.62, q));
      c = mixColor(c, COLORS.morphoEdge, smoothstep(0.8, 0.92, q));
      butterflyPts.push({ x: x * 0.68, z: z * 0.68, c });
    }
  }

  let width = 0;
  let height = 0;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  const startTime = performance.now();

  function renderFrame(now) {
    const seconds = (now - startTime) / 1000;
    const t = INTRO_SECONDS > 0 ? Math.min(1, seconds / INTRO_SECONDS) : 1;
    const phase = TAU * (((seconds - INTRO_SECONDS) / LOOP_SECONDS) % 1);
    const yaw = phase + CLOSEUP_SLOWDOWN * Math.sin(phase) + START_ANGLE;

    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cx = Math.cos(CAMERA_TILT);
    const sx = Math.sin(CAMERA_TILT);

    const bloom = smoothstep(0, 1, (t - BLOOM_START) / (BLOOM_END - BLOOM_START)) *
      (1 - 0.05 * (0.5 + 0.5 * Math.sin(2 * phase)));
    const close = t < 1 ? 0 : smoothstep(0.16, 0.42, phase / TAU) * smoothstep(0.88, 0.62, phase / TAU);
    const zoom = Math.pow(CLOSEUP_ZOOM, close);

    const focal = (Math.min(width, height * 0.65) * CAMERA_DISTANCE) / VIEW_WIDTH;
    const cellW = width < 640 ? 4 : 5;
    const cellH = width < 640 ? 6 : 7;
    const cols = Math.ceil(width / cellW);
    const rows = Math.ceil(height / cellH);
    const totalCells = cols * rows;

    const zBuf = new Float32Array(totalCells).fill(Infinity);
    const rBuf = new Float32Array(totalCells);
    const gBuf = new Float32Array(totalCells);
    const bBuf = new Float32Array(totalCells);
    const mBuf = new Uint8Array(totalCells);

    const halfW = width * 0.5;
    const halfH = height * 0.5;

    function projectAndPlot(wx, wy, wz, r, g, b, mat) {
      const rx = wx * cy + wz * sy;
      const rz0 = -wx * sy + wz * cy;
      const ry = wy * cx - rz0 * sx + CENTER_HEIGHT;
      const rz = wy * sx + rz0 * cx;

      const depth = CAMERA_DISTANCE - rz;
      if (depth <= 0.5) return;
      const scale = (focal * zoom) / depth;
      const sxPos = halfW + scale * rx;
      const syPos = halfH - scale * ry;
      const col = Math.floor(sxPos / cellW);
      const row = Math.floor(syPos / cellH);
      if (col < 0 || col >= cols || row < 0 || row >= rows) return;
      const idx = row * cols + col;
      if (depth < zBuf[idx]) {
        zBuf[idx] = depth;
        rBuf[idx] = r;
        gBuf[idx] = g;
        bBuf[idx] = b;
        mBuf[idx] = mat;
      }
    }

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      if (t < p.arrive) continue;

      let wx = p.x;
      let wy = p.y;
      let wz = p.z;

      if (p.lilyIdx >= 0) {
        const axis = lilyAxes[p.lilyIdx];
        const openAngle = (0.35 + 1.45 * bloom) * p.petalS;
        const radial = 0.05 + Math.sin(openAngle) * p.petalS * 1.15;
        const heightOffset = Math.cos(openAngle) * p.petalS * 1.15;
        const cPhi = Math.cos(p.petalPhi);
        const sPhi = Math.sin(p.petalPhi);
        const lx = radial * cPhi - p.petalAcross * sPhi;
        const lz = radial * sPhi + p.petalAcross * cPhi;
        wx += lx + axis[0] * heightOffset * 0.4;
        wy += heightOffset;
        wz += lz + axis[2] * heightOffset * 0.4;
      }

      let r = p.r;
      let g = p.g;
      let b = p.b;
      if (t < 1) {
        const age = (t - p.arrive) * INTRO_SECONDS;
        const glow = Math.exp(-age / 0.18);
        r = r + (255 - r) * glow * 0.7;
        g = g + (244 - g) * glow * 0.7;
        b = b + (248 - b) * glow * 0.7;
      }

      projectAndPlot(wx, wy, wz, r, g, b, p.mat);
    }

    // Orbiting Blue Morpho Butterfly
    const orbit = phase;
    const bx = 2.25 * Math.sin(orbit);
    const by = 2.15 + 0.28 * Math.sin(2 * phase + 0.6);
    const bz = 1.85 * Math.cos(orbit);
    const flap = ((24 + 40 * Math.sin(30 * phase)) * Math.PI) / 180;
    const cf = Math.cos(flap);
    const sf = Math.sin(flap);

    for (let i = 0; i < butterflyPts.length; i++) {
      const bp = butterflyPts[i];
      const wxR = bx + bp.x * cf;
      const wyR = by + bp.x * sf;
      const wzR = bz + bp.z;
      projectAndPlot(wxR, wyR, wzR, bp.c[0], bp.c[1], bp.c[2], 7);

      const wxL = bx - bp.x * cf;
      projectAndPlot(wxL, wyR, wzR, bp.c[0], bp.c[1], bp.c[2], 7);
    }

    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, width, height);

    ctx.font = `700 ${cellH}px "JetBrains Mono", Consolas, monospace`;
    ctx.textBaseline = "top";

    for (let row = 0; row < rows; row++) {
      const yPos = row * cellH;
      for (let col = 0; col < cols; col++) {
        const idx = row * cols + col;
        const mat = mBuf[idx];
        if (mat === 0) continue;
        const r = Math.min(255, Math.round(rBuf[idx] * 1.18));
        const g = Math.min(255, Math.round(gBuf[idx] * 1.18));
        const b = Math.min(255, Math.round(bBuf[idx] * 1.18));
        const lum = 0.3 * r + 0.59 * g + 0.11 * b;
        const tier = lum > 118 ? 2 : lum > 52 ? 1 : 0;
        const token = TOKENS[mat][tier];
        const ch = token[(col + 5 * row) % token.length];
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillText(ch, col * cellW, yPos);
      }
    }

    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);
})();
