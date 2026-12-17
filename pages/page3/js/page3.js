(() => {
  "use strict";

  const canvas = document.getElementById("starlight-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const TAU = Math.PI * 2;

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

  const stars = Array.from({ length: 180 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.7 + Math.random() * 1.9,
    speed: 0.6 + Math.random() * 1.8,
    phase: Math.random() * TAU,
    hue: Math.random() < 0.2 ? "#b8dcff" : Math.random() < 0.15 ? "#ffd9ec" : "#ffffff",
  }));

  const shootingStars = [];
  function spawnShootingStar(startX, startY) {
    shootingStars.push({
      x: startX ?? Math.random() * viewW * 0.8,
      y: startY ?? Math.random() * viewH * 0.4,
      vx: 7 + Math.random() * 6,
      vy: 3.5 + Math.random() * 3.5,
      life: 1.0,
    });
  }

  const pointer = { x: -9999, y: -9999 };
  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });
  window.addEventListener("pointerdown", (e) => {
    spawnShootingStar(e.clientX, e.clientY);
  });

  const t0 = performance.now();
  let nextAuto = 2.0;

  function frame(now) {
    const t = (now - t0) / 1000;
    if (t > nextAuto) {
      spawnShootingStar();
      nextAuto = t + 2.5 + Math.random() * 4.0;
    }

    // Night sky gradient
    const sky = ctx.createRadialGradient(viewW * 0.5, viewH * 0.35, 20, viewW * 0.5, viewH * 0.5, Math.max(viewW, viewH) * 0.8);
    sky.addColorStop(0, "#101a38");
    sky.addColorStop(0.55, "#070b1a");
    sky.addColorStop(1, "#03050b");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, viewW, viewH);

    // Subtle aurora ribbon
    const aurora = ctx.createLinearGradient(0, viewH * 0.15, viewW, viewH * 0.55);
    aurora.addColorStop(0, "rgba(70, 210, 190, 0)");
    aurora.addColorStop(0.5, `rgba(90, 165, 255, ${0.06 + 0.03 * Math.sin(t * 0.6)})`);
    aurora.addColorStop(1, "rgba(180, 110, 255, 0)");
    ctx.fillStyle = aurora;
    ctx.fillRect(0, 0, viewW, viewH);

    // Stars & constellation lines near pointer
    const near = [];
    for (const s of stars) {
      const x = s.x * viewW;
      const y = s.y * viewH;
      const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));

      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.hue;
      ctx.beginPath();
      ctx.arc(x, y, s.r, 0, TAU);
      ctx.fill();

      const dist = Math.hypot(x - pointer.x, y - pointer.y);
      if (dist < 140) near.push({ x, y, dist });
    }
    ctx.globalAlpha = 1;

    for (let i = 0; i < near.length; i++) {
      for (let j = i + 1; j < near.length; j++) {
        const d = Math.hypot(near[i].x - near[j].x, near[i].y - near[j].y);
        if (d < 110) {
          ctx.strokeStyle = `rgba(140, 200, 255, ${(1 - d / 110) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(near[i].x, near[i].y);
          ctx.lineTo(near[j].x, near[j].y);
          ctx.stroke();
        }
      }
    }

    // Shooting stars
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.022;
      if (st.life <= 0) {
        shootingStars.splice(i, 1);
        continue;
      }
      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 8, st.y - st.vy * 8);
      grad.addColorStop(0, `rgba(255, 255, 255, ${st.life})`);
      grad.addColorStop(1, "rgba(130, 200, 255, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
      ctx.stroke();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
