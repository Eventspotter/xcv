(() => {
  "use strict";

  const canvas = document.getElementById("bouquet-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const audio = document.getElementById("bg-audio");
  const musicBtn = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");

  // Audio controls
  let isPlaying = false;
  function updateMusicUI(playing) {
    isPlaying = playing;
    musicBtn.classList.toggle("is-playing", playing);
    musicLabel.textContent = playing ? "Pause: Tu Jaane Na" : "Play: Tu Jaane Na";
  }

  function toggleMusic() {
    if (audio.paused) {
      audio.play().then(() => updateMusicUI(true)).catch(() => {});
    } else {
      audio.pause();
      updateMusicUI(false);
    }
  }

  musicBtn.addEventListener("click", toggleMusic);

  // Attempt autoplay; fall back to first user interaction
  audio.play().then(() => updateMusicUI(true)).catch(() => {
    const startOnce = () => {
      if (audio.paused) {
        audio.play().then(() => updateMusicUI(true)).catch(() => {});
      }
      window.removeEventListener("pointerdown", startOnce);
      window.removeEventListener("keydown", startOnce);
    };
    window.addEventListener("pointerdown", startOnce, { once: true });
    window.addEventListener("keydown", startOnce, { once: true });
  });

  // Constants matching the Python/Pygame bouquet script
  const TAU = Math.PI * 2;
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  const LOOP_SECONDS = 11.0;
  const INTRO_SECONDS = 4.0;
  const START_ANGLE = (30 * Math.PI) / 180;
  const CAMERA_TILT = (30 * Math.PI) / 180;
  const CAMERA_DISTANCE = 17.0;
  const VIEW_WIDTH = 6.7;
  const CENTER_HEIGHT = 1.05;
  const CLOSEUP_ZOOM = 2.15;
  const CLOSEUP_SLOWDOWN = 0.62;
  const BLOOM_START = 0.52;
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
    ["o", "o", "@"],
  ];

  const COLORS = {
    lilyWhite: [255, 242, 248],
    lilyPink: [250, 98, 168],
    lilyDeep: [214, 14, 100],
    lilyThroat: [190, 216, 84],
    stamen: [224, 226, 172],
    anther: [164, 60, 16],
    rosePink: [244, 150, 150],
    rosePinkDark: [128, 34, 52],
    roseCream: [250, 230, 188],
    roseCreamDark: [146, 98, 56],
    leafLight: [104, 158, 74],
    leafDark: [16, 46, 26],
    paperLight: [246, 164, 184],
    paperDark: [150, 62, 92],
    ribbonLight: [255, 236, 226],
    ribbonDark: [176, 120, 124],
    morphoLight: [120, 222, 255],
    morphoBlue: [26, 120, 246],
    morphoEdge: [22, 34, 84],
    dust: [150, 226, 255],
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

  // Deterministic PRNG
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

  // Build static & animated 3D point cloud for the bouquet
  const points = [];
  function addPoint(x, y, z, r, g, b, mat, arrive, lilyIdx = -1, petalS = 0, petalPhi = 0, petalAcross = 0) {
    points.push({
      x, y, z,
      r, g, b,
      mat,
      arrive,
      lilyIdx,
      petalS,
      petalPhi,
      petalAcross,
    });
  }

  // Wrapping paper cone
  for (let i = 0; i < 1600; i++) {
    const s = rng();
    const a = rng() * TAU;
    const corners = 5;
    const wedge = Math.abs(((a / TAU) * corners + 0.2) % 1 * 2 - 1);
    const q = s * (0.84 + 0.25 * Math.pow(wedge, 1.2));
    const r = 0.36 + 2.4 * q + 0.08 * Math.sin(a * corners * 3);
    const y = -4.5 + 4.7 * q;
    const tone = clamp(0.55 + 0.25 * q + 0.1 * Math.sin(a * 15), 0, 1);
    const c = mixColor(COLORS.paperDark, COLORS.paperLight, tone);
    addPoint(r * Math.sin(a), y, r * Math.cos(a), c[0], c[1], c[2], 5, 0.7 * q);
  }

  // Ribbon band & bow
  for (let i = 0; i < 320; i++) {
    const a = rng() * TAU;
    const h = (rng() - 0.5) * 0.34;
    const r = 0.46;
    const c = mixColor(COLORS.ribbonDark, COLORS.ribbonLight, 0.75 + 0.2 * Math.sin(h * 18));
    addPoint(r * Math.sin(a), -4.2 + h, r * Math.cos(a), c[0], c[1], c[2], 6, 0.15);
  }
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 180; i++) {
      const t = rng();
      const ang = t * TAU;
      const lx = sign * (0.45 + 0.45 * Math.sin(ang));
      const ly = -4.15 + 0.35 * Math.sin(ang * 2);
      const lz = 0.55 + 0.15 * Math.cos(ang);
      const c = mixColor(COLORS.ribbonDark, COLORS.ribbonLight, 0.7 + 0.3 * t);
      addPoint(lx, ly, lz, c[0], c[1], c[2], 6, 0.2);
    }
  }

  // Leaves
  for (let i = 0; i < 750; i++) {
    const az = rng() * TAU;
    const pol = (55 + rng() * 35) * (Math.PI / 180);
    const s = rng();
    const len = 1.45 + s * 1.1;
    const x = len * Math.sin(pol) * Math.sin(az);
    const y = -0.45 + len * Math.cos(pol);
    const z = len * Math.sin(pol) * Math.cos(az);
    const c = mixColor(COLORS.leafDark, COLORS.leafLight, 0.3 + 0.6 * s);
    addPoint(x, y, z, c[0], c[1], c[2], 4, 0.1 + 0.75 * s);
  }

  // Roses
  const roseSpots = [];
  for (let i = 0; i < 14; i++) {
    const pol = (25 + rng() * 55) * (Math.PI / 180);
    const az = i * GOLDEN;
    roseSpots.push([
      Math.sin(pol) * Math.sin(az),
      Math.cos(pol),
      Math.sin(pol) * Math.cos(az),
      rng() < 0.4,
    ]);
  }
  for (const [ax, ay, az, isCream] of roseSpots) {
    const ox = ax * 1.55;
    const oy = -0.45 + ay * 1.55;
    const oz = az * 1.55;
    for (let k = 0; k < 140; k++) {
      const q = k / 140;
      const rad = 0.05 + 0.36 * Math.sqrt(q);
      const ang = k * GOLDEN;
      const lx = rad * Math.cos(ang);
      const lz = rad * Math.sin(ang);
      const ly = 0.18 * (1 - q);
      const c = isCream
        ? mixColor(COLORS.roseCreamDark, COLORS.roseCream, 0.4 + 0.6 * q)
        : mixColor(COLORS.rosePinkDark, COLORS.rosePink, 0.35 + 0.65 * q);
      addPoint(ox + lx, oy + ly, oz + lz, c[0], c[1], c[2], 3, 0.25 + 0.65 * q);
    }
  }

  // Lilies (9 flowers: inner ring of 3, outer ring of 6)
  const lilyAxes = [];
  const rings = [
    [3, 27, 30],
    [6, 70, 0],
  ];
  for (const [count, polarDeg, turnDeg] of rings) {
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
      for (let i = 0; i < 95; i++) {
        const s = rng();
        const v = (rng() - 0.5) * 2;
        const shape = Math.pow(Math.max(Math.sin(Math.PI * Math.pow(0.07 + 0.93 * s, 0.95)), 0), 0.8);
        const across = v * shape * (petal % 2 ? 0.22 : 0.33);
        const blush = smoothstep(0.9, 0.3, Math.abs(v)) * (0.25 + 0.75 * smoothstep(1.0, 0.6, s));
        let c = mixColor(COLORS.lilyWhite, COLORS.lilyPink, blush);
        const heart = Math.exp(-Math.pow(v / (0.46 - 0.22 * s), 2)) * smoothstep(1.0, 0.5, s);
        c = mixColor(c, COLORS.lilyDeep, 0.75 * heart);
        if (s < 0.24) {
          c = mixColor(c, COLORS.lilyThroat, 0.65 * (1 - s / 0.24));
        }
        const mat = rng() < 0.03 ? 8 : 1;
        addPoint(ox, oy, oz, c[0], c[1], c[2], mat, 0.15 + 0.75 * s, lilyIdx, s, phi, across);
      }
    }
    // Stamens
    for (let k = 0; k < 7; k++) {
      const ang = (TAU * (k + 0.5)) / 6;
      for (let s = 0.1; s <= 1.0; s += 0.18) {
        const isTip = s > 0.85;
        const c = isTip ? COLORS.anther : COLORS.stamen;
        addPoint(
          ox + Math.cos(ang) * 0.32 * s,
          oy + 0.65 * s,
          oz + Math.sin(ang) * 0.32 * s,
          c[0], c[1], c[2],
          2,
          0.3 + 0.5 * s
        );
      }
    }
  });

  // Butterfly wing points
  const butterflyPts = [];
  for (let i = 0; i < 420; i++) {
    const x = 0.05 + rng() * 0.95;
    const z = (rng() - 0.5) * 1.4;
    const r = Math.hypot(x, z);
    if (r < 1.02) {
      const q = r / 1.02;
      let c = mixColor(COLORS.morphoLight, COLORS.morphoBlue, smoothstep(0.1, 0.62, q));
      c = mixColor(c, COLORS.morphoEdge, smoothstep(0.8, 0.92, q));
      butterflyPts.push({ x: x * 0.68, z: z * 0.68, c });
    }
  }

  // Resize handler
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
    const cellW = width < 640 ? 7 : 8;
    const cellH = width < 640 ? 10 : 11;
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
      // Rotate around Y (yaw)
      const rx = wx * cy + wz * sy;
      const rz0 = -wx * sy + wz * cy;
      // Tilt around X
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

    // Plot bouquet points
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

      // Intro glow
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

    // Plot orbiting Blue Morpho Butterfly
    const orbit = phase;
    const bx = 2.3 * Math.sin(orbit);
    const by = 2.15 + 0.28 * Math.sin(2 * phase + 0.6);
    const bz = 1.9 * Math.cos(orbit);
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

    // Clear background
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, width, height);

    ctx.font = `700 ${cellH - 1}px "JetBrains Mono", Consolas, monospace`;
    ctx.textBaseline = "top";

    let letters = 0;
    for (let row = 0; row < rows; row++) {
      const yPos = row * cellH;
      for (let col = 0; col < cols; col++) {
        const idx = row * cols + col;
        const mat = mBuf[idx];
        if (mat === 0) continue;
        letters++;
        const r = Math.min(255, Math.round(rBuf[idx] * 1.15));
        const g = Math.min(255, Math.round(gBuf[idx] * 1.15));
        const b = Math.min(255, Math.round(bBuf[idx] * 1.15));
        const lum = 0.3 * r + 0.59 * g + 0.11 * b;
        const tier = lum > 118 ? 2 : lum > 52 ? 1 : 0;
        const token = TOKENS[mat][tier];
        const ch = token[(col + 5 * row) % token.length];
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillText(ch, col * cellW, yPos);
      }
    }

    // Draw HUD
    const margin = width < 640 ? 18 : 36;
    const hudSize = width < 640 ? 12 : 14;
    ctx.font = `600 ${hudSize}px "JetBrains Mono", Consolas, monospace`;
    const deg = (((yaw * 180) / Math.PI) % 360 + 360) % 360;
    const lines = [
      ["halilcolak.dev", "#bebebe"],
      [`rotation ${deg.toFixed(2).padStart(6, "0")}°   bloom ${Math.round(bloom * 100)}%`, "#828282"],
      [`letters ${letters.toLocaleString()}`, "#828282"],
    ];
    const lineH = hudSize * 1.35;
    const top = height - margin - lineH * lines.length;
    lines.forEach(([text, color], i) => {
      ctx.fillStyle = color;
      ctx.fillText(text, margin, top + i * lineH);
    });

    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);
})();
