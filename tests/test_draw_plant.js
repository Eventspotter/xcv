
  initDewDrops() {
    // Dew drops positioned on the petals of the botanical rose matching the image
    this.dewDrops = [
      { x: 280, y: 55, r: 4.5 },
      { x: 165, y: 115, r: 4.0 },
      { x: 375, y: 125, r: 4.2 },
      { x: 135, y: 215, r: 3.8 },
      { x: 395, y: 215, r: 4.0 },
      { x: 210, y: 245, r: 4.6 },
      { x: 325, y: 245, r: 3.9 }
    ];
  }

  drawPlant(ctx, stemProg, leafProg, budProg, bloomProg, elapsed, isLiving = false) {
    if (!this.rosePath) return;

    ctx.save();

    // Responsive plant scaling so the full flower + stem fits gracefully above the soil
    const plantBaseScale = Math.min(this.width / 800, this.height / 750) * 0.95;

    // Living breathing expansion
    let breathing = 1.0;
    if (isLiving) {
      breathing = 1.0 + Math.sin(elapsed * 1.5) * 0.016;
    }

    // Anchor plant base at (this.centerX, this.groundY)
    ctx.translate(this.centerX, this.groundY);
    ctx.rotate(this.windAngle * 0.35);
    ctx.scale(plantBaseScale * breathing, plantBaseScale * breathing);
    ctx.translate(-271, -517); // (271, 517) is bottom center of the stem

    // 1. Ambient Rose Glow Aura
    const auraAlpha = 0.15 + budProg * 0.15 + bloomProg * 0.25;
    const auraR = 120 + budProg * 40 + bloomProg * 100;
    const aura = ctx.createRadialGradient(265, 175, 15, 265, 175, auraR);
    aura.addColorStop(0, `rgba(255, 30, 80, ${auraAlpha})`);
    aura.addColorStop(0.55, `rgba(200, 10, 50, ${auraAlpha * 0.35})`);
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(265, 175, auraR, 0, Math.PI * 2);
    ctx.fill();

    // 2. Velvet Crimson Gradient matching the iconic graphic
    const roseGrad = ctx.createLinearGradient(100, 36, 450, 517);
    roseGrad.addColorStop(0, '#ff2a5f');
    roseGrad.addColorStop(0.28, '#e60039');
    roseGrad.addColorStop(0.65, '#b3002a');
    roseGrad.addColorStop(1, '#660015');

    // 3. Growth Masking & Stage Rendering
    ctx.save();

    if (stemProg < 1.0) {
      // Phase 4: Stem climbing upwards from 517 towards 315
      const growthY = 517 - stemProg * (517 - 315);
      ctx.beginPath();
      ctx.rect(0, growthY, 554, 517 - growthY + 10);
      ctx.clip();

      ctx.fillStyle = roseGrad;
      ctx.shadowColor = 'rgba(255, 30, 75, 0.45)';
      ctx.shadowBlur = 12;
      ctx.fill(this.rosePath, 'evenodd');

      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#ff668f';
      ctx.lineWidth = 1.0;
      ctx.stroke(this.rosePath);

    } else if (bloomProg <= 0.001) {
      // Phase 5: Stem fully grown, tight bud swelling at top of stem
      // Draw stem and foliage completely
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 310, 554, 210); // stem and leaves
      ctx.clip();

      ctx.fillStyle = roseGrad;
      ctx.shadowColor = 'rgba(255, 30, 75, 0.45)';
      ctx.shadowBlur = 12;
      ctx.fill(this.rosePath, 'evenodd');

      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#ff668f';
      ctx.lineWidth = 1.0;
      ctx.stroke(this.rosePath);
      ctx.restore();

      // Swelling bud at stem apex (271, 315)
      const budScale = 0.20 + budProg * 0.18;
      ctx.save();
      ctx.translate(271, 315);
      ctx.scale(budScale, budScale);
      ctx.translate(-271, -315);

      ctx.beginPath();
      ctx.arc(265, 230, 95, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = roseGrad;
      ctx.fill(this.rosePath, 'evenodd');
      ctx.strokeStyle = '#ff668f';
      ctx.lineWidth = 1.2;
      ctx.stroke(this.rosePath);
      ctx.restore();

    } else {
      // Phase 6 & 7: The Grand Bloom & Living Idle State
      if (bloomProg < 1.0) {
        // Draw stem and foliage
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 310, 554, 210);
        ctx.clip();
        ctx.fillStyle = roseGrad;
        ctx.shadowColor = 'rgba(255, 30, 75, 0.45)';
        ctx.shadowBlur = 12;
        ctx.fill(this.rosePath, 'evenodd');
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ff668f';
        ctx.lineWidth = 1.0;
        ctx.stroke(this.rosePath);
        ctx.restore();

        // Bloom flower head with continuous radial opening
        const flowerScale = 0.38 + bloomProg * 0.62;
        ctx.save();
        ctx.translate(271, 315);
        ctx.scale(flowerScale, flowerScale);
        ctx.translate(-271, -315);

        // Circular radial expansion revealing spiral whorls from center (265, 175)
        const bloomR = 40 + bloomProg * 240;
        ctx.beginPath();
        ctx.arc(265, 175, bloomR, 0, Math.PI * 2);
        ctx.clip();

        ctx.fillStyle = roseGrad;
        ctx.shadowColor = 'rgba(255, 30, 75, 0.55)';
        ctx.shadowBlur = 16;
        ctx.fill(this.rosePath, 'evenodd');

        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ff668f';
        ctx.lineWidth = 1.1;
        ctx.stroke(this.rosePath);
        ctx.restore();

      } else {
        // Full, magnificent, pristine blossom
        ctx.fillStyle = roseGrad;
        ctx.shadowColor = 'rgba(255, 30, 75, 0.55)';
        ctx.shadowBlur = 18;
        ctx.fill(this.rosePath, 'evenodd');

        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#ff668f';
        ctx.lineWidth = 1.1;
        ctx.stroke(this.rosePath);
      }
    }

    ctx.restore();

    // 4. Crystalline Dew Drops on blooming petals
    if (bloomProg > 0.5) {
      this.drawDewDropsOnGraphic(ctx, bloomProg, elapsed);
    }

    ctx.restore();
  }

  drawDewDropsOnGraphic(ctx, bloomProg, elapsed) {
    const dewAlpha = this.smoothstep(0.5, 0.95, bloomProg);
    ctx.save();
    ctx.globalAlpha = dewAlpha;

    this.dewDrops.forEach((drop, idx) => {
      const dx = drop.x;
      const dy = drop.y;
      const r = drop.r;

      // Drop shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.beginPath();
      ctx.arc(dx + 1.2, dy + 1.2, r, 0, Math.PI * 2);
      ctx.fill();

      // Refractive lens gradient
      const dGrad = ctx.createRadialGradient(dx - r * 0.3, dy - r * 0.3, 0.5, dx, dy, r);
      dGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      dGrad.addColorStop(0.4, 'rgba(255, 120, 160, 0.35)');
      dGrad.addColorStop(0.85, 'rgba(150, 0, 40, 0.6)');
      dGrad.addColorStop(1, 'rgba(80, 0, 20, 0.85)');
      ctx.fillStyle = dGrad;
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fill();

      // Specular glint
      const twinkle = Math.sin(elapsed * 3 + idx * 2.1) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.7 + twinkle * 0.3})`;
      ctx.beginPath();
      ctx.arc(dx - r * 0.35, dy - r * 0.35, r * 0.32, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }
