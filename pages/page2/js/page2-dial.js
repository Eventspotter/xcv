/**
 * Transition Dial Portal Engine
 * Faithful recreation of animation-gallery-xi.vercel.app
 * 
 * Features:
 * - Rotating mechanical cog knob with gear teeth
 * - Radial circular text layout with tick dots & horizontal pointer
 * - Active item pop-out with vibrant orange glow
 * - Mouse wheel scrolling & touch/pointer drag with smooth lerp physics
 * - Click to execute WebGL shader transitions:
 *     * Prism Light Sweep (for standard internal pages)
 *     * Digital Glitch Tear (special reserved page)
 *     * Spiral Vortex Pull (special reserved page)
 * - Easily expandable page list (add new pages one by one)
 */

// Gear SVG Path (Extracted directly from original design)
const GEAR_PATH_DATA = "M142.081 0.000118934C150.666 0.000183094 157.409 7.35129 156.671 15.9046L153.704 50.2668C152.474 64.5139 170.298 71.8968 179.503 60.9529L201.709 34.5505C207.235 27.9803 217.201 27.551 223.272 33.6217L234.525 44.8748C240.595 50.9454 240.166 60.912 233.596 66.4379L207.078 88.7405C196.134 97.945 203.517 115.769 217.764 114.539L252.096 111.575C260.649 110.837 268 117.581 268 126.166L268 142.08C268 150.665 260.649 157.409 252.095 156.67L217.733 153.704C203.486 152.474 196.103 170.297 207.047 179.502L233.449 201.708C240.02 207.234 240.449 217.201 234.378 223.272L223.126 234.524C217.055 240.595 207.088 240.165 201.562 233.595L179.533 207.403C170.328 196.459 152.505 203.842 153.735 218.089L156.671 252.096C157.409 260.649 150.665 268 142.08 268H126.166C117.581 268 110.837 260.649 111.575 252.096L114.537 217.794C115.767 203.547 97.9428 196.164 88.7384 207.108L66.5833 233.45C61.0574 240.02 51.0907 240.45 45.0201 234.379L33.7671 223.126C27.6965 217.055 28.1259 207.089 34.6961 201.563L60.9228 179.504C71.8666 170.3 64.4837 152.476 50.2367 153.706L15.9044 156.67C7.35111 157.409 0 150.665 0 142.08V126.165C0 117.58 7.35108 110.837 15.9044 111.575L50.2062 114.536C64.4532 115.766 71.836 97.9424 60.8921 88.7379L34.5503 66.5828C27.98 61.0569 27.5506 51.0903 33.6212 45.0197L44.8743 33.7667C50.9449 27.6961 60.9115 28.1255 66.4374 34.6957L88.7693 61.2478C97.9738 72.1917 115.797 64.809 114.568 50.5619L111.576 15.9043C110.837 7.35101 117.581 -6.41602e-05 126.166 4.18228e-10L142.081 0.000118934Z";

// Shaders for Full-Screen Transitions
const VS_SOURCE = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = (a_position + 1.0) * 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAG_COMMON = `
  precision highp float;
  uniform sampler2D u_from;
  uniform sampler2D u_to;
  uniform vec2 u_resolution;
  uniform vec2 u_origin;
  uniform float u_progress;
  uniform float u_time;
  varying vec2 v_uv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  vec4 sampleChromatic(sampler2D tex, vec2 uv, vec2 dir, float amount) {
    vec4 color;
    color.r = texture2D(tex, clamp(uv + dir * amount, 0.0, 1.0)).r;
    color.g = texture2D(tex, clamp(uv, 0.0, 1.0)).g;
    color.b = texture2D(tex, clamp(uv - dir * amount, 0.0, 1.0)).b;
    color.a = 1.0;
    return color;
  }
`;

// 1. Prism Light Sweep (Default for standard internal pages)
const FS_PRISM_SWEEP = FRAG_COMMON + `
  vec3 cosinePalette(float t) {
    vec3 a = vec3(0.48, 0.42, 0.62);
    vec3 b = vec3(0.52, 0.45, 0.38);
    vec3 c = vec3(1.00, 0.86, 0.72);
    vec3 d = vec3(0.02, 0.23, 0.48);
    return a + b * cos(6.2831853 * (c * t + d));
  }

  void main() {
    vec2 px = v_uv * u_resolution;
    vec2 axis = normalize(vec2(1.0, -0.16));
    vec2 normal = vec2(-axis.y, axis.x);
    float travel = u_progress * (u_resolution.x + 360.0) - 180.0;
    float coord = dot(px, axis);
    float bandCoord = coord - travel;
    float wave = sin(dot(px, normal) * 0.027 + u_time * 5.6) * 18.0;
    wave += sin(dot(px, normal) * 0.061 - u_time * 4.2) * 7.0;
    float signedBand = bandCoord + wave;
    float band = exp(-signedBand * signedBand * 0.00042);
    float core = exp(-signedBand * signedBand * 0.0018);
    float reveal = smoothstep(-64.0, 46.0, -signedBand);
    float ripple = sin(dot(px, normal) * 0.16 + u_time * 8.0) * band;
    vec2 offset = normal * ripple * 20.0 / u_resolution + axis * core * 10.0 / u_resolution;
    float chroma = band * 5.4 / min(u_resolution.x, u_resolution.y);
    vec4 fromColor = sampleChromatic(u_from, v_uv + offset, normal, chroma);
    vec4 toColor = sampleChromatic(u_to, v_uv - offset * 0.45, -normal, chroma * 0.7);
    vec4 color = mix(fromColor, toColor, reveal);
    vec3 glow = cosinePalette(coord * 0.004 + u_time * 0.22);
    color.rgb = mix(color.rgb, glow, band * 0.55);
    color.rgb += core * vec3(0.55, 0.50, 0.62);
    color.rgb *= 1.0 + band * 0.18;
    gl_FragColor = color;
  }
`;

// 2. Digital Glitch Tear (Special Reserved Page)
const FS_GLITCH_TEAR = FRAG_COMMON + `
  void main() {
    float life = sin(3.14159265 * u_progress);
    float band = floor(v_uv.y * 26.0);
    float seed = hash21(vec2(band, floor(u_time * 18.0)));
    float seed2 = hash21(vec2(band + 7.0, floor(u_time * 24.0)));
    float slice = (seed - 0.5) * 0.22 * life;
    float blockShift = step(0.82, seed2) * (seed2 - 0.91) * 0.6 * life;
    vec2 tornUv = vec2(v_uv.x + slice + blockShift, v_uv.y);

    float threshold = hash21(vec2(band, 3.0));
    float reveal = smoothstep(threshold - 0.15, threshold + 0.15, u_progress);

    float ca = (0.006 + seed * 0.02) * life;
    vec4 fromColor;
    fromColor.r = texture2D(u_from, clamp(tornUv + vec2(ca, 0.0), 0.0, 1.0)).r;
    fromColor.g = texture2D(u_from, clamp(tornUv, 0.0, 1.0)).g;
    fromColor.b = texture2D(u_from, clamp(tornUv - vec2(ca, 0.0), 0.0, 1.0)).b;
    fromColor.a = 1.0;

    vec4 toColor;
    toColor.r = texture2D(u_to, clamp(vec2(v_uv.x + blockShift, v_uv.y) + vec2(ca, 0.0), 0.0, 1.0)).r;
    toColor.g = texture2D(u_to, clamp(vec2(v_uv.x + blockShift, v_uv.y), 0.0, 1.0)).g;
    toColor.b = texture2D(u_to, clamp(vec2(v_uv.x + blockShift, v_uv.y) - vec2(ca, 0.0), 0.0, 1.0)).b;
    toColor.a = 1.0;

    vec4 color = mix(fromColor, toColor, reveal);
    float scan = 0.92 + 0.08 * sin(v_uv.y * u_resolution.y * 1.6);
    float sparkle = step(0.97, hash21(v_uv * u_resolution + u_time)) * life;
    color.rgb *= scan;
    color.rgb += sparkle * 0.4;
    color.rgb += step(0.86, seed2) * life * vec3(0.0, 0.18, 0.22);
    gl_FragColor = color;
  }
`;

// 3. Spiral Vortex Pull (Special Reserved Page)
const FS_SPIRAL_VORTEX = FRAG_COMMON + `
  void main() {
    vec2 center = u_origin / u_resolution;
    vec2 rel = v_uv - center;
    float aspect = u_resolution.x / u_resolution.y;
    vec2 arel = vec2(rel.x * aspect, rel.y);
    float r = length(arel);
    float a = atan(arel.y, arel.x);
    float life = sin(3.14159265 * u_progress);

    float twist = (2.6 / (r + 0.18)) * life;
    float swirlA = a + twist;
    vec2 swirled = center + vec2(cos(swirlA), sin(swirlA)) * r / vec2(aspect, 1.0);

    float reveal = smoothstep(0.0, 1.0, u_progress * 1.5 - r * 1.0);
    float spokes = 0.5 + 0.5 * sin(swirlA * 6.0 - u_time * 4.0);
    float chroma = life * (1.0 - r) * 5.0 / min(u_resolution.x, u_resolution.y);
    vec2 tangent = vec2(-arel.y, arel.x) / (r + 0.001);

    vec4 fromColor = sampleChromatic(u_from, clamp(swirled, 0.0, 1.0), tangent, chroma);
    vec4 toColor = sampleChromatic(u_to, clamp(mix(swirled, v_uv, reveal), 0.0, 1.0), tangent, chroma * 0.5);
    vec4 color = mix(fromColor, toColor, reveal);

    color.rgb += spokes * life * (1.0 - reveal) * vec3(0.14, 0.16, 0.26);
    color.rgb += exp(-r * 5.0) * life * vec3(0.3, 0.34, 0.5);
    gl_FragColor = color;
  }
`;

class TransitionDialApp {
  constructor() {
    // Easily expandable page list (add new pages here one after another)
    this.pages = [
      { id: 'heart', title: 'Heart of Languages', subtitle: 'I Love You in 170 Languages (22 Official Indian + Regional + Global)', transition: 'prism', type: 'standard', isHeart: true },
      { id: 'rose', title: 'Bloom of the Rose', subtitle: 'A Seed Sinks into Soil, Climbs & Blossoms into Life', transition: 'prism', type: 'standard', isRose: true },
      { id: 'glitch', title: 'Whispering Garden of Dreams', subtitle: 'An Enchanted Valley of Blooms, Fireflies & Alfaaz', transition: 'glitch', type: 'special', url: '../page5/index.html', bg: '#070a0d', hasMusic: true },
      { id: 'vortex', title: 'Bouquet Test', subtitle: 'Illustrated Lily & Rose Bouquet with Tu Jaane Na', transition: 'vortex', type: 'special', url: '../page1/page1.html', bg: '#050505', hasMusic: true },
      { id: 'starlight', title: 'Celestial Starlight', subtitle: 'Interactive Night Sky & Shooting Stars', transition: 'prism', type: 'standard', url: '../page3/page3.html', bg: '#04060e' },
      { id: 'bouquet-test', title: 'Bouquet of Lilies', subtitle: '3D ASCII Lily Bouquet & Morpho with Tu Jaane Na', transition: 'prism', type: 'standard', url: '../page4/page4.html', bg: '#050505', hasMusic: true },
      { id: 'code-sakura', title: 'Code Sakura', subtitle: 'A Cherry Blossom Tree Growing from Code', transition: 'prism', type: 'standard', url: '../page6/index.html', bg: '#000000' },
      { id: 'love-heart-td', title: 'Heart of Devotion', subtitle: '3D Particle Heart of Love Phrases', transition: 'prism', type: 'standard', url: '../page7/index.html', bg: '#050508' },
      { id: 'love-words-flower', title: 'Petals of Love', subtitle: 'A Blooming Flower Woven from Words', transition: 'prism', type: 'standard', url: '../page8/index.html', bg: '#050505' },
      { id: 'particle-rose-bouquet', title: 'Stardust Rose Bouquet', subtitle: 'Glowing 3D Particle Rose Bouquet', transition: 'prism', type: 'standard', url: '../page9/index.html', bg: '#050505' },
      { id: 'moonlit-jasmine', title: 'Moonlit Jasmine', subtitle: 'Delicate Jasmine Blossoms in Code', transition: 'prism', type: 'standard', url: '../page3/jasmine.html', bg: '#050505' },
      { id: 'golden-lily', title: 'Golden Lily', subtitle: 'Luminous Lily Bloom Study', transition: 'prism', type: 'standard', url: '../page3/lily.html', bg: '#050505' },
      { id: 'flower-garden-test', title: 'Flower Garden Test', subtitle: 'True 3D Procedural Flower Meadow & Butterflies', transition: 'prism', type: 'standard', url: '../page10/index.html', bg: '#0a1410', hasMusic: true }
    ];

    // Math & Geometry Constants matching the original website
    this.radius = 640;             // Arc radius (yi)
    this.stepAngle = 0.088;        // Angle per item in radians (Ka)
    this.sensitivity = this.radius * this.stepAngle; // f1
    this.popOut = 92;              // Active item pop-out displacement (mv)
    this.dotRadius = 6;            // Indicator red dot radius (vv)
    this.horizontalOffset = 52;    // (hv)
    this.fontSize = 38;            // Font size (gv)
    this.knobRadius = 150;         // Gear knob radius (ql)
    this.dotsArcRadius = this.radius - 56; // Gf
    this.gearPath = new Path2D(GEAR_PATH_DATA);

    // Dynamic State
    this.targetPos = 0;
    this.currentPos = 0;
    this.isDragging = false;
    this.dragStartY = 0;
    this.dragStartPos = 0;
    this.isTransitioning = false;
    this.activeCardIndex = 0;

    this.initDOM();
    this.initWebGL();
    this.initAudio();
    this.bindEvents();
    this.renderLoop();
  }

  initDOM() {
    this.stageCanvas = document.getElementById('stage-canvas');
    this.stageCtx = this.stageCanvas.getContext('2d');

    this.transitionCanvas = document.getElementById('transition-canvas');
    this.cursorRing = document.getElementById('cursor-ring');
    this.clickHint = document.getElementById('click-hint');

    this.cardOverlay = document.getElementById('page-card-overlay');
    this.cardTitle = document.getElementById('overlay-card-title');
    this.cardSubtitle = document.getElementById('overlay-card-subtitle');
    this.cardBadge = document.getElementById('overlay-card-badge');
    this.closeCardBtn = document.getElementById('close-card-btn');

    this.handleResize();
  }

  initWebGL() {
    this.gl = this.transitionCanvas.getContext('webgl', { alpha: true, antialias: true }) ||
              this.transitionCanvas.getContext('experimental-webgl');
    if (!this.gl) return;

    const gl = this.gl;
    this.programs = {
      prism: this.compileProgram(gl, VS_SOURCE, FS_PRISM_SWEEP),
      glitch: this.compileProgram(gl, VS_SOURCE, FS_GLITCH_TEAR),
      vortex: this.compileProgram(gl, VS_SOURCE, FS_SPIRAL_VORTEX)
    };

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1
    ]), gl.STATIC_DRAW);
    this.quadBuffer = quadBuffer;
  }

  compileProgram(gl, vsSource, fsSource) {
    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, vsSource);
    gl.compileShader(vs);

    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, fsSource);
    gl.compileShader(fs);

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    return prog;
  }

  handleResize() {
    this.dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.stageCanvas.width = Math.round(this.width * this.dpr);
    this.stageCanvas.height = Math.round(this.height * this.dpr);
    this.stageCanvas.style.width = `${this.width}px`;
    this.stageCanvas.style.height = `${this.height}px`;

    this.transitionCanvas.width = this.stageCanvas.width;
    this.transitionCanvas.height = this.stageCanvas.height;
    if (this.gl) {
      this.gl.viewport(0, 0, this.transitionCanvas.width, this.transitionCanvas.height);
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.handleResize());

    // Wheel Scroll (smooth scrolling between internal pages)
    window.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY;
      this.targetPos += delta / this.sensitivity;
      this.targetPos = Math.max(0, Math.min(this.pages.length - 1, this.targetPos));
      this.playTick();
    }, { passive: false });

    // Pointer / Touch Drag on Screen
    window.addEventListener('pointerdown', (e) => {
      // Don't drag if clicking buttons
      if (e.target.closest('.interactive-control')) return;
      this.isDragging = true;
      this.dragStartY = e.clientY;
      this.dragStartPos = this.targetPos;
      if (this.cursorRing) this.cursorRing.classList.add('cursor-ring--press');
    });

    window.addEventListener('pointermove', (e) => {
      // Cursor Ring Follow
      if (this.cursorRing) {
        this.cursorRing.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
        this.cursorRing.style.opacity = '1';
      }

      if (!this.isDragging) return;
      const deltaY = e.clientY - this.dragStartY;
      this.targetPos = this.dragStartPos - (deltaY / this.sensitivity);
      this.targetPos = Math.max(0, Math.min(this.pages.length - 1, this.targetPos));
      this.playTick();
    });

    window.addEventListener('pointerup', (e) => {
      if (this.cursorRing) this.cursorRing.classList.remove('cursor-ring--press');
      if (!this.isDragging) return;
      this.isDragging = false;

      // Click detection if barely moved
      const moveDistance = Math.abs(e.clientY - this.dragStartY);
      if (moveDistance < 6) {
        this.triggerPageSelection(Math.round(this.targetPos));
      } else {
        // Snap to nearest page
        this.targetPos = Math.round(this.targetPos);
      }
    });

    // Arrow keys support
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        this.targetPos = Math.min(this.pages.length - 1, Math.round(this.targetPos) + 1);
        this.playTick();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        this.targetPos = Math.max(0, Math.round(this.targetPos) - 1);
        this.playTick();
      } else if (e.key === 'Enter' || e.key === ' ') {
        this.triggerPageSelection(Math.round(this.targetPos));
      }
    });

    if (this.closeCardBtn) {
      this.closeCardBtn.addEventListener('click', () => {
        this.cardOverlay.classList.remove('overlay-visible');
      });
    }

    const heartBackBtn = document.getElementById('heart-back-to-dial');
    if (heartBackBtn) {
      heartBackBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.returnToDialFromHeart();
      });
    }

    const roseBackBtn = document.getElementById('rose-back-to-dial');
    if (roseBackBtn) {
      roseBackBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.returnToDialFromRose();
      });
    }
  }

  // Draw the stage (Rotary Dial, Arc, Cogwheel knob, and text labels)
  drawStage() {
    const ctx = this.stageCtx;
    const dpr = this.dpr;
    const w = this.width;
    const h = this.height;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Center coordinates for the radial dial curve (offset to the left)
    const dialCenterX = w / 2 + this.horizontalOffset;
    const centerY = h / 2;
    const originX = dialCenterX - this.radius;

    // 1. Draw Plate Circle Arc
    ctx.fillStyle = '#0a0b0d';
    ctx.beginPath();
    ctx.arc(originX, centerY, this.radius - 24, 0, Math.PI * 2);
    ctx.fill();

    // 2. Draw Dots along the circular arc
    ctx.fillStyle = 'rgba(244, 246, 248, 0.28)';
    for (let i = 0; i < this.pages.length; i++) {
      const angle = (i - this.currentPos) * this.stepAngle;
      if (Math.abs(angle) > 1.35 || Math.abs(angle) < this.stepAngle * 0.45) continue;
      const dotX = originX + Math.cos(angle) * this.dotsArcRadius;
      const dotY = centerY + Math.sin(angle) * this.dotsArcRadius;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Horizontal Indicator Notch (White Bar pointing to active item)
    const pointerX = originX + this.dotsArcRadius;
    ctx.strokeStyle = '#f4f6f8';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pointerX - 75, centerY);
    ctx.lineTo(pointerX - 32, centerY);
    ctx.stroke();

    // 4. Glowing Red Indicator Dot at the tip
    ctx.fillStyle = '#ff3b30';
    ctx.shadowColor = '#ff3b30';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(pointerX, centerY, this.dotRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0; // Reset blur

    // 5. Draw Radial Page Titles along the circular arc
    const activeIndex = Math.round(this.currentPos);
    const visibleRange = Math.ceil(1.35 / this.stepAngle);
    ctx.font = `600 ${this.fontSize}px Geist, "Inter", "Segoe UI", sans-serif`;
    ctx.textBaseline = 'middle';

    for (let i = activeIndex - visibleRange; i <= activeIndex + visibleRange; i++) {
      if (i < 0 || i >= this.pages.length) continue;
      const angle = (i - this.currentPos) * this.stepAngle;
      if (Math.abs(angle) > 1.35) continue;

      const page = this.pages[i];
      const proximity = Math.max(0, 1 - Math.abs(i - this.currentPos));
      // Ease function for smooth pop-out
      const popOutDist = this.popOut * (proximity * proximity * (3 - 2 * proximity));

      ctx.save();
      ctx.translate(originX, centerY);
      ctx.rotate(angle);
      ctx.translate(this.radius + popOutDist, 0);

      const isActive = (i === activeIndex);
      if (page.hasMusic) {
        const textWidth = ctx.measureText(page.title).width;
        const padX = 14;
        const boxH = this.fontSize + 6;
        const boxW = textWidth + padX * 2;
        const auraGrad = ctx.createLinearGradient(-padX, -boxH / 2, boxW - padX, boxH / 2);
        auraGrad.addColorStop(0, isActive ? 'rgba(255, 215, 102, 0.28)' : 'rgba(255, 215, 102, 0.16)');
        auraGrad.addColorStop(0.5, isActive ? 'rgba(130, 195, 255, 0.22)' : 'rgba(90, 175, 255, 0.12)');
        auraGrad.addColorStop(1, isActive ? 'rgba(76, 184, 255, 0.28)' : 'rgba(76, 184, 255, 0.16)');

        ctx.save();
        ctx.beginPath();
        ctx.roundRect(-padX, -boxH / 2, boxW, boxH, boxH / 2);
        ctx.fillStyle = auraGrad;
        ctx.shadowColor = isActive ? 'rgba(255, 205, 85, 0.65)' : 'rgba(86, 180, 255, 0.45)';
        ctx.shadowBlur = isActive ? 24 : 14;
        ctx.fill();

        const borderGrad = ctx.createLinearGradient(-padX, 0, boxW - padX, 0);
        borderGrad.addColorStop(0, 'rgba(255, 215, 102, 0.85)');
        borderGrad.addColorStop(1, 'rgba(76, 184, 255, 0.85)');
        ctx.strokeStyle = borderGrad;
        ctx.lineWidth = isActive ? 1.8 : 1.1;
        ctx.stroke();
        ctx.restore();
      }

      if (isActive) {
        if (page.hasMusic) {
          const textGrad = ctx.createLinearGradient(0, -10, ctx.measureText(page.title).width, 10);
          textGrad.addColorStop(0, '#ffe07d');
          textGrad.addColorStop(1, '#78c8ff');
          ctx.fillStyle = textGrad;
          ctx.shadowColor = 'rgba(255, 215, 102, 0.7)';
          ctx.shadowBlur = 18;
        } else {
          ctx.fillStyle = '#ff7a1a'; // Signature glowing orange
          ctx.shadowColor = 'rgba(255, 122, 26, 0.6)';
          ctx.shadowBlur = 16;
        }
      } else {
        ctx.fillStyle = page.hasMusic ? 'rgba(248, 245, 232, 0.94)' : 'rgba(244, 246, 248, 0.85)';
        ctx.shadowBlur = 0;
      }

      ctx.fillText(page.title, 0, 0);
      ctx.restore();
    }

    // 6. Draw Rotating Mechanical Cogwheel Knob on the left
    this.drawKnob(ctx, originX, centerY, this.currentPos);
  }

  drawKnob(ctx, cx, cy, dialPos) {
    const ql = this.knobRadius;

    ctx.save();
    // Outer Bezel Ring
    ctx.beginPath();
    ctx.arc(cx, cy, ql + 12, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 10;
    ctx.stroke();

    // Knob Body Gradient
    const grad = ctx.createRadialGradient(cx, cy - ql * 0.5, ql * 0.2, cx, cy, ql);
    grad.addColorStop(0, '#1a1c22');
    grad.addColorStop(1, '#050608');
    ctx.beginPath();
    ctx.arc(cx, cy, ql, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Tick Marks at 12, 4, and 8 o'clock
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#f5f6f8';
    ctx.lineWidth = ql * 0.05;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const ticks = [-Math.PI / 2, Math.PI / 4, (3 * Math.PI) / 4];
    for (const t of ticks) {
      ctx.moveTo(Math.cos(t) * ql * 0.86, Math.sin(t) * ql * 0.86);
      ctx.lineTo(Math.cos(t) * ql * 0.965, Math.sin(t) * ql * 0.965);
    }
    ctx.stroke();

    // Rotating Cogwheel Teeth (Rotates with dial scroll!)
    const cogAngle = (dialPos * this.stepAngle * 0.6);
    ctx.rotate(cogAngle);

    const scale = (ql * 1.42) / 268; // 268 is SVG viewBox width
    ctx.translate(-268 * scale / 2, -268 * scale / 2);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#f5f6f8';
    ctx.fill(this.gearPath);
    ctx.restore();

    ctx.restore();
  }

  // Trigger page transition when clicked or entered
  triggerPageSelection(index) {
    if (this.isTransitioning || index < 0 || index >= this.pages.length) return;
    this.isTransitioning = true;
    this.activeCardIndex = index;
    const page = this.pages[index];

    // Select Shader Transition
    let shaderKey = 'prism'; // Default for standard pages
    if (page.transition === 'glitch') shaderKey = 'glitch';
    if (page.transition === 'vortex') shaderKey = 'vortex';

    this.playTransitionAudio(shaderKey);

    // Snapshot outbound view from stage canvas
    const fromSnapshot = this.captureSnapshot();

    if (page.isHeart) {
      // Seamless fullscreen transition to Heart of Languages
      const heartView = document.getElementById('heart-page-view');
      const topHud = document.querySelector('.top-hud-bar');
      const clickHint = document.getElementById('click-hint');

      // Create pure black snapshot for incoming heart screen
      const toSnapshot = document.createElement('canvas');
      toSnapshot.width = this.stageCanvas.width;
      toSnapshot.height = this.stageCanvas.height;
      const tCtx = toSnapshot.getContext('2d');
      tCtx.fillStyle = '#000000';
      tCtx.fillRect(0, 0, toSnapshot.width, toSnapshot.height);

      // Execute WebGL Shader Wipe
      this.runShaderTransition(shaderKey, fromSnapshot, toSnapshot, () => {
        if (heartView) heartView.classList.add('heart-view-active');
        if (topHud) topHud.style.display = 'none';
        if (clickHint) clickHint.style.display = 'none';

        if (!window.heartInstance) {
          window.heartInstance = new window.HeartEngine('heart-canvas');
        }
        window.heartInstance.start();
        this.isTransitioning = false;
      });
    } else if (page.isRose) {
      // Seamless fullscreen transition to Bloom of the Rose
      const roseView = document.getElementById('rose-page-view');
      const topHud = document.querySelector('.top-hud-bar');
      const clickHint = document.getElementById('click-hint');

      // Create dark atmosphere snapshot for incoming rose screen
      const toSnapshot = document.createElement('canvas');
      toSnapshot.width = this.stageCanvas.width;
      toSnapshot.height = this.stageCanvas.height;
      const tCtx = toSnapshot.getContext('2d');
      tCtx.fillStyle = '#050608';
      tCtx.fillRect(0, 0, toSnapshot.width, toSnapshot.height);

      // Execute WebGL Shader Wipe
      this.runShaderTransition(shaderKey, fromSnapshot, toSnapshot, () => {
        if (roseView) roseView.classList.add('rose-view-active');
        if (topHud) topHud.style.display = 'none';
        if (clickHint) clickHint.style.display = 'none';

        if (!window.roseInstance) {
          window.roseInstance = new window.RoseEngine('rose-canvas');
        }
        window.roseInstance.start();
        this.isTransitioning = false;
      });
    } else if (page.url) {
      const toSnapshot = document.createElement('canvas');
      toSnapshot.width = this.stageCanvas.width;
      toSnapshot.height = this.stageCanvas.height;
      const tCtx = toSnapshot.getContext('2d');
      tCtx.fillStyle = page.bg || '#050505';
      tCtx.fillRect(0, 0, toSnapshot.width, toSnapshot.height);

      this.runShaderTransition(shaderKey, fromSnapshot, toSnapshot, () => {
        window.location.href = page.url;
      });
    } else {
      // Standard metric overlay card for other pages
      this.populateCardData(page);
      this.cardOverlay.classList.add('overlay-visible');
      const toSnapshot = this.captureCardSnapshot();

      this.runShaderTransition(shaderKey, fromSnapshot, toSnapshot, () => {
        this.isTransitioning = false;
      });
    }
  }

  returnToDialFromHeart() {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    this.playTransitionAudio('prism');

    const heartView = document.getElementById('heart-page-view');
    const topHud = document.querySelector('.top-hud-bar');
    const clickHint = document.getElementById('click-hint');
    const heartCanvas = document.getElementById('heart-canvas');

    const fromSnapshot = document.createElement('canvas');
    fromSnapshot.width = this.stageCanvas.width;
    fromSnapshot.height = this.stageCanvas.height;
    const fCtx = fromSnapshot.getContext('2d');
    if (heartCanvas) {
      fCtx.drawImage(heartCanvas, 0, 0, fromSnapshot.width, fromSnapshot.height);
    } else {
      fCtx.fillStyle = '#000000';
      fCtx.fillRect(0, 0, fromSnapshot.width, fromSnapshot.height);
    }

    const toSnapshot = this.captureSnapshot();

    this.runShaderTransition('prism', fromSnapshot, toSnapshot, () => {
      if (heartView) heartView.classList.remove('heart-view-active');
      if (window.heartInstance) window.heartInstance.stop();
      if (topHud) topHud.style.display = 'flex';
      if (clickHint) clickHint.style.display = 'flex';
      this.isTransitioning = false;
    });
  }

  returnToDialFromRose() {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    this.playTransitionAudio('prism');

    const roseView = document.getElementById('rose-page-view');
    const topHud = document.querySelector('.top-hud-bar');
    const clickHint = document.getElementById('click-hint');
    const roseCanvas = document.getElementById('rose-canvas');

    const fromSnapshot = document.createElement('canvas');
    fromSnapshot.width = this.stageCanvas.width;
    fromSnapshot.height = this.stageCanvas.height;
    const fCtx = fromSnapshot.getContext('2d');
    if (roseCanvas) {
      fCtx.drawImage(roseCanvas, 0, 0, fromSnapshot.width, fromSnapshot.height);
    } else {
      fCtx.fillStyle = '#050608';
      fCtx.fillRect(0, 0, fromSnapshot.width, fromSnapshot.height);
    }

    const toSnapshot = this.captureSnapshot();

    this.runShaderTransition('prism', fromSnapshot, toSnapshot, () => {
      if (roseView) roseView.classList.remove('rose-view-active');
      if (window.roseInstance) window.roseInstance.stop();
      if (topHud) topHud.style.display = 'flex';
      if (clickHint) clickHint.style.display = 'flex';
      this.isTransitioning = false;
    });
  }

  populateCardData(page) {
    if (this.cardTitle) this.cardTitle.textContent = page.title;
    if (this.cardSubtitle) this.cardSubtitle.textContent = page.subtitle;
    if (this.cardBadge) {
      this.cardBadge.textContent = page.type === 'special' ? `SPECIAL: ${page.transition.toUpperCase()}` : 'PRISM LIGHT SWEEP';
      this.cardBadge.className = 'card-transition-badge ' + (
        page.transition === 'glitch' ? 'badge-glitch' :
        page.transition === 'vortex' ? 'badge-vortex' : 'badge-prism'
      );
    }
  }

  captureSnapshot() {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = this.stageCanvas.width;
    tempCanvas.height = this.stageCanvas.height;
    const tCtx = tempCanvas.getContext('2d');
    tCtx.drawImage(this.stageCanvas, 0, 0);
    return tempCanvas;
  }

  captureCardSnapshot() {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = this.stageCanvas.width;
    tempCanvas.height = this.stageCanvas.height;
    const tCtx = tempCanvas.getContext('2d');

    // Fill styled background matching card
    tCtx.fillStyle = '#090b0e';
    tCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    tCtx.fillStyle = '#ff7a1a';
    tCtx.font = `700 56px Geist, "Inter", sans-serif`;
    tCtx.textAlign = 'center';
    tCtx.fillText(this.pages[this.activeCardIndex].title, tempCanvas.width / 2, tempCanvas.height / 2);
    return tempCanvas;
  }

  runShaderTransition(shaderKey, fromCanvas, toCanvas, onComplete) {
    if (!this.gl || !this.programs[shaderKey]) {
      setTimeout(onComplete, 400);
      return;
    }

    const gl = this.gl;
    const prog = this.programs[shaderKey];
    this.transitionCanvas.classList.add('transition-active');

    const fromTex = this.createGLTexture(fromCanvas);
    const toTex = this.createGLTexture(toCanvas);

    gl.useProgram(prog);

    const aPos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(aPos);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uFrom = gl.getUniformLocation(prog, 'u_from');
    const uTo = gl.getUniformLocation(prog, 'u_to');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uOrigin = gl.getUniformLocation(prog, 'u_origin');
    const uProg = gl.getUniformLocation(prog, 'u_progress');
    const uTime = gl.getUniformLocation(prog, 'u_time');

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fromTex);
    gl.uniform1i(uFrom, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, toTex);
    gl.uniform1i(uTo, 1);

    gl.uniform2f(uRes, this.transitionCanvas.width, this.transitionCanvas.height);
    gl.uniform2f(uOrigin, this.transitionCanvas.width / 2, this.transitionCanvas.height / 2);

    const duration = shaderKey === 'vortex' ? 1200 : (shaderKey === 'glitch' ? 950 : 860);
    const start = performance.now();

    const frame = (now) => {
      const elapsed = now - start;
      const p = Math.min(1.0, elapsed / duration);
      // Smooth cubic easing
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

      gl.uniform1f(uProg, eased);
      gl.uniform1f(uTime, now * 0.001);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (p < 1.0) {
        requestAnimationFrame(frame);
      } else {
        this.transitionCanvas.classList.remove('transition-active');
        gl.deleteTexture(fromTex);
        gl.deleteTexture(toTex);
        onComplete();
      }
    };

    requestAnimationFrame(frame);
  }

  createGLTexture(source) {
    const gl = this.gl;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
  }

  // Audio Synthesizer (Mechanical Clicks & Transition Chimes)
  initAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) this.audioCtx = new AudioCtx();
  }

  playTick() {
    if (!this.audioCtx) return;
    try {
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, this.audioCtx.currentTime + 0.035);
      gain.gain.setValueAtTime(0.04, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.035);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.035);
    } catch (_) {}
  }

  playTransitionAudio(type) {
    if (!this.audioCtx) return;
    try {
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      if (type === 'glitch') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, this.audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(50, this.audioCtx.currentTime + 0.28);
        gain.gain.setValueAtTime(0.09, this.audioCtx.currentTime);
      } else if (type === 'vortex') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(90, this.audioCtx.currentTime + 0.45);
        gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
      } else {
        // Prism Light Sweep Chime
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1040, this.audioCtx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.07, this.audioCtx.currentTime);
      }
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.45);
    } catch (_) {}
  }

  // Animation Loop (Smooth Lerp for Dial Scrolling)
  renderLoop() {
    // Spring-like lerp to smoothly follow scroll wheel / drag
    this.currentPos += (this.targetPos - this.currentPos) * 0.14;

    this.drawStage();
    requestAnimationFrame(() => this.renderLoop());
  }
}

// Global accessor so user can easily add new pages dynamically
window.TransitionDial = {
  addPage(pageConfig) {
    if (window.dialAppInstance) {
      window.dialAppInstance.pages.push({
        id: pageConfig.id || `page-${Date.now()}`,
        title: pageConfig.title || 'Untitled Page',
        subtitle: pageConfig.subtitle || '',
        transition: pageConfig.transition || 'prism',
        type: pageConfig.type || 'standard'
      });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.dialAppInstance = new TransitionDialApp();
});
