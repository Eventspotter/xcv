/**
 * Rotary Dial OTP System
 * Target Password: 1901
 * Multi-page ready for GitHub Pages
 */

class RotaryDialApp {
  constructor() {
    this.TARGET_CODE = '1901';
    this.currentCode = '';
    this.currentAngle = 0;
    this.soundEnabled = true;
    this.isUnlocked = false;
    this.audioCtx = null;

    // Angle map: digit -> native angle on dial (degrees clockwise from 12 o'clock)
    // 1 is at 0° (top), 2 at 36°, ..., 0 at 324°
    this.digitAngles = {
      1: 0,
      2: 36,
      3: 72,
      4: 108,
      5: 144,
      6: 180,
      7: 216,
      8: 252,
      9: 288,
      0: 324
    };

    // DOM Elements
    this.wheelEl = document.getElementById('dial-wheel');
    this.centerNumEl = document.getElementById('dial-center-number');
    this.dialSectionEl = document.getElementById('dial-section');
    this.slots = [
      document.getElementById('slot-0'),
      document.getElementById('slot-1'),
      document.getElementById('slot-2'),
      document.getElementById('slot-3')
    ];
    this.terminalBodyEl = document.getElementById('terminal-body');
    this.unlockModalEl = document.getElementById('unlock-modal');
    this.soundToggleBtn = document.getElementById('sound-toggle-btn');
    this.clearBtn = document.getElementById('clear-btn');
    this.backspaceBtn = document.getElementById('backspace-btn');

    this.init();
  }

  init() {
    this.renderTicks();
    this.renderDigits();
    this.bindEvents();
    this.logTerminal('// dial.js loaded - ready for OTP input', 'log-info');
    this.logTerminal('> System initialized. Target length: 4 digits.', 'log-info');
  }

  // Generate SVG tick marks for authentic dial look
  renderTicks() {
    const svg = document.getElementById('dial-ticks-svg');
    if (!svg) return;

    const totalTicks = 50; // 10 major ticks + 4 minor ticks between each
    const radius = 138;
    const cx = 150;
    const cy = 150;

    let svgHtml = '';
    for (let i = 0; i < totalTicks; i++) {
      const angleDeg = (i * 360) / totalTicks;
      const angleRad = (angleDeg - 90) * (Math.PI / 180);
      const isMajor = i % 5 === 0;
      const tickLen = isMajor ? 12 : 6;

      const x1 = cx + (radius - tickLen) * Math.cos(angleRad);
      const y1 = cy + (radius - tickLen) * Math.sin(angleRad);
      const x2 = cx + radius * Math.cos(angleRad);
      const y2 = cy + radius * Math.sin(angleRad);

      svgHtml += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${isMajor ? 'tick-major' : 'tick-minor'}" />`;
    }
    svg.innerHTML = svgHtml;
  }

  // Position numbers radially around the dial wheel
  renderDigits() {
    const radius = 108; // Distance from center
    const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

    digits.forEach(num => {
      const angleDeg = this.digitAngles[num];
      // Convert to radian (offset -90 deg so 0 deg is at 12 o'clock)
      const angleRad = (angleDeg - 90) * (Math.PI / 180);
      const x = radius * Math.cos(angleRad);
      const y = radius * Math.sin(angleRad);

      const digitEl = document.createElement('div');
      digitEl.className = 'dial-digit';
      digitEl.textContent = num;
      digitEl.dataset.digit = num;
      // Position relative to center
      digitEl.style.transform = `translate(${x}px, ${y}px)`;

      digitEl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.inputDigit(num);
      });

      this.wheelEl.appendChild(digitEl);
    });

    // Initial active digit
    this.updateActiveDigitClass(1);
  }

  bindEvents() {
    // Physical keyboard input
    window.addEventListener('keydown', (e) => {
      if (this.isUnlocked) return;

      if (e.key >= '0' && e.key <= '9') {
        this.inputDigit(parseInt(e.key, 10));
      } else if (e.key === 'Backspace') {
        this.handleBackspace();
      } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
        this.handleClear();
      }
    });

    // Touch / Mouse drag on wheel
    let isDragging = false;
    let startAngle = 0;

    const getAngleFromEvent = (e) => {
      const rect = this.wheelEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const rad = Math.atan2(clientY - centerY, clientX - centerX);
      let deg = rad * (180 / Math.PI) + 90;
      if (deg < 0) deg += 360;
      return deg;
    };

    this.wheelEl.addEventListener('pointerdown', (e) => {
      if (this.isUnlocked) return;
      isDragging = true;
      startAngle = getAngleFromEvent(e);
      this.wheelEl.setPointerCapture(e.pointerId);
    });

    this.wheelEl.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const currentMoveAngle = getAngleFromEvent(e);
      const delta = currentMoveAngle - startAngle;
      // Subtle tactile response during drag
    });

    this.wheelEl.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      try { this.wheelEl.releasePointerCapture(e.pointerId); } catch (_) {}
    });

    // Action buttons
    if (this.clearBtn) {
      this.clearBtn.addEventListener('click', () => this.handleClear());
    }
    if (this.backspaceBtn) {
      this.backspaceBtn.addEventListener('click', () => this.handleBackspace());
    }

    // Sound toggle
    if (this.soundToggleBtn) {
      this.soundToggleBtn.addEventListener('click', () => {
        this.soundEnabled = !this.soundEnabled;
        this.soundToggleBtn.innerHTML = this.soundEnabled
          ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`
          : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
        this.logTerminal(`> Audio ${this.soundEnabled ? 'Enabled' : 'Muted'}`, 'log-info');
      });
    }
  }

  // Handle number input
  inputDigit(num) {
    if (this.isUnlocked || this.currentCode.length >= 4) return;

    this.initAudioContext();
    this.turnTo(num);
    this.playClickSound();

    this.currentCode += num.toString();
    this.updateSlots();

    this.logTerminal(`> keydown ${num}`);
    this.logTerminal(`> dial.turnTo(${num}); code += '${num}'`);

    if (this.currentCode.length === 4) {
      this.checkCode();
    }
  }

  // Turn dial to specific digit
  turnTo(num) {
    const targetDeg = this.digitAngles[num];
    // Rotate dial wheel so targetDeg reaches 0° (top)
    const normalizedCurrent = this.currentAngle % 360;
    let diff = -targetDeg - normalizedCurrent;

    // Choose shortest path
    while (diff < -180) diff += 360;
    while (diff > 180) diff -= 360;

    this.currentAngle += diff;
    this.wheelEl.style.transform = `rotate(${this.currentAngle}deg)`;

    // Update center big number display
    this.centerNumEl.textContent = num;
    this.centerNumEl.style.transform = 'scale(1.2)';
    setTimeout(() => {
      this.centerNumEl.style.transform = 'scale(1)';
    }, 180);

    this.updateActiveDigitClass(num);
  }

  updateActiveDigitClass(activeNum) {
    const allDigits = this.wheelEl.querySelectorAll('.dial-digit');
    allDigits.forEach(d => {
      if (parseInt(d.dataset.digit, 10) === activeNum) {
        d.classList.add('active-digit');
      } else {
        d.classList.remove('active-digit');
      }
    });
  }

  updateSlots() {
    this.slots.forEach((slot, index) => {
      if (index < this.currentCode.length) {
        slot.textContent = '*';
        slot.classList.add('filled');
        slot.classList.remove('active-slot');
      } else if (index === this.currentCode.length) {
        slot.textContent = '';
        slot.classList.remove('filled');
        slot.classList.add('active-slot');
      } else {
        slot.textContent = '';
        slot.classList.remove('filled');
        slot.classList.remove('active-slot');
      }
    });
  }

  handleBackspace() {
    if (this.isUnlocked || this.currentCode.length === 0) return;
    this.currentCode = this.currentCode.slice(0, -1);
    this.updateSlots();
    this.playClickSound(180);
    this.logTerminal('> Backspace removed last digit');
  }

  handleClear() {
    if (this.isUnlocked || this.currentCode.length === 0) return;
    this.currentCode = '';
    this.updateSlots();
    this.playClickSound(150);
    this.logTerminal('> Code reset to empty');
  }

  // Validate Code
  checkCode() {
    this.logTerminal(`> api.check("${this.currentCode}")...`, 'log-info');

    setTimeout(() => {
      if (this.currentCode === this.TARGET_CODE) {
        this.handleSuccess();
      } else {
        this.handleError();
      }
    }, 280);
  }

  handleSuccess() {
    this.isUnlocked = true;
    this.playSuccessSound();

    this.dialSectionEl.classList.add('unlocked');
    this.logTerminal('✓ POST /verify 200 OK: PASSCODE ACCEPTED! 🔓', 'log-success');

    // Keep digits hidden with * even upon success
    this.slots.forEach((slot, i) => {
      slot.textContent = '*';
      slot.style.borderColor = 'var(--color-success)';
      slot.style.color = 'var(--color-success)';
      slot.style.boxShadow = '0 0 15px rgba(0, 240, 144, 0.6)';
    });

    // Directly navigate to page 2 upon success
    setTimeout(() => {
      window.location.href = '../pages/page2/page2.html';
    }, 450);
  }

  handleError() {
    this.playErrorSound();
    this.logTerminal(`✗ POST /verify 401 invalid code "${this.currentCode}"`, 'log-error');

    // Visual shake on slots
    const wrapper = document.querySelector('.code-slots-wrapper');
    if (wrapper) {
      wrapper.classList.add('shake-anim');
      setTimeout(() => wrapper.classList.remove('shake-anim'), 500);
    }

    // Reset code
    setTimeout(() => {
      this.currentCode = '';
      this.updateSlots();
      this.logTerminal('> Code reset. Enter 1901 to unlock.');
    }, 600);
  }

  logTerminal(msg, typeClass = '') {
    if (!this.terminalBodyEl) return;
    const line = document.createElement('div');
    line.className = `terminal-log-line ${typeClass}`;
    line.textContent = msg;
    this.terminalBodyEl.appendChild(line);
    this.terminalBodyEl.scrollTop = this.terminalBodyEl.scrollHeight;
  }

  // Web Audio Synthesizer (Zero asset dependencies)
  initAudioContext() {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  playClickSound(freq = 320) {
    if (!this.soundEnabled || !this.audioCtx) return;
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, this.audioCtx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.12, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.04);
    } catch (_) {}
  }

  playErrorSound() {
    if (!this.soundEnabled || !this.audioCtx) return;
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, this.audioCtx.currentTime);
      osc.frequency.linearRampToValueAtTime(90, this.audioCtx.currentTime + 0.25);

      gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.25);
    } catch (_) {}
  }

  playSuccessSound() {
    if (!this.soundEnabled || !this.audioCtx) return;
    try {
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 chord
      notes.forEach((freq, idx) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'sine';
        const startTime = this.audioCtx.currentTime + (idx * 0.08);
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.15, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.45);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.45);
      });
    } catch (_) {}
  }
}

// Instantiate on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  window.dialApp = new RotaryDialApp();
});
