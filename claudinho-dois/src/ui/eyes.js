// Renderizador AMOLED dos 2 olhinhos expressivos (identidade visual 100% preservada),
// com FPS adaptativo para economia de CPU/bateria (Galaxy J7 Prime / iPhone) e fallback de roundRect.

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  const rad = Math.min(r, w / 2, h / 2);
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export class EyesRenderer {
  constructor({
    canvas,
    amoledScreen,
    vuFill,
    getState,
    getAnalyser,
    log = () => {},
  }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.amoledScreen = amoledScreen;
    this.vuFill = vuFill;
    this.getState = getState;
    this.getAnalyser = getAnalyser;
    this.log = log;

    this.phase = 0;
    this.moodOverride = null;
    this.moodTimeout = null;
    this.micLevel = 0;
    this.analyserBuf = null;

    this.eyeState = {
      lookX: 0,
      lookY: 0,
      targetLookX: 0,
      targetLookY: 0,
      leftH: 92,
      rightH: 92,
      leftW: 68,
      rightW: 68,
      blink: 0,
      happyCurve: 0,
      sleepyLid: 0,
      tiltLeft: 0,
      tiltRight: 0,
      bounceY: 0,
    };

    this.nextBlinkAt = performance.now() + 2200;
    this.blinkPhase = 0;
    this.doubleBlinkQueued = false;
    this.nextGlanceAt = performance.now() + 3000;
    this.pointerHovering = false;

    this.rafId = null;
    this.lastRenderAt = 0;
    this.running = false;

    this._bindPointer();
    this._onVisibility = () => {
      if (!document.hidden && this.running && !this.rafId) {
        this.lastRenderAt = 0;
        this.rafId = requestAnimationFrame(this._loop);
      }
    };
    document.addEventListener('visibilitychange', this._onVisibility);
  }

  _bindPointer() {
    if (!this.amoledScreen) return;
    this._onMouseMove = (e) => {
      const rect = this.amoledScreen.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      this.pointerHovering = true;
      this.eyeState.targetLookX = Math.max(-1, Math.min(1, nx)) * 22;
      this.eyeState.targetLookY = Math.max(-1, Math.min(1, ny)) * 16;
    };
    this._onMouseLeave = () => {
      this.pointerHovering = false;
      this.eyeState.targetLookX = 0;
      this.eyeState.targetLookY = 0;
    };
    this.amoledScreen.addEventListener('mousemove', this._onMouseMove);
    this.amoledScreen.addEventListener('mouseleave', this._onMouseLeave);
  }

  setMood(mood, durationMs = 7000) {
    if (this.moodTimeout) clearTimeout(this.moodTimeout);
    if (!mood || mood === 'normal') {
      this.moodOverride = null;
      return;
    }
    this.moodOverride = mood;
    this.log('FACE', `Expressão dos olhinhos: ${mood.toUpperCase()}`, 'sys');
    if (durationMs > 0) {
      this.moodTimeout = setTimeout(() => {
        this.moodOverride = null;
      }, durationMs);
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.rafId = requestAnimationFrame(this._loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.moodTimeout) {
      clearTimeout(this.moodTimeout);
      this.moodTimeout = null;
    }
  }

  destroy() {
    this.stop();
    document.removeEventListener('visibilitychange', this._onVisibility);
    if (this.amoledScreen && this._onMouseMove) {
      this.amoledScreen.removeEventListener('mousemove', this._onMouseMove);
      this.amoledScreen.removeEventListener('mouseleave', this._onMouseLeave);
    }
  }

  _targetFrameIntervalMs(s) {
    // Redução inteligente de FPS para poupar CPU/bateria em celulares antigos (ex.: Galaxy J7 Prime)
    const isAsleep =
      s.screenSleeping ||
      (s.listenMode === 'wake' && !s.inConversation && !s.isSpeaking && !this.moodOverride);
    if (isAsleep) return 80; // ~12.5 FPS dormindo
    if (
      s.isSpeaking ||
      s.isWorkingOnTask ||
      s.uiState === 'thinking' ||
      s.uiState === 'recording' ||
      s.uiState === 'transcribing' ||
      this.moodOverride ||
      this.pointerHovering ||
      this.blinkPhase > 0
    ) {
      return 16; // ~60 FPS em animações ativas
    }
    return 45; // ~22 FPS em repouso/escuta calma
  }

  _loop = (now) => {
    this.rafId = null;
    if (!this.running) return;
    if (document.hidden) return; // 0 FPS em segundo plano

    const s = this.getState();
    const minInterval = this._targetFrameIntervalMs(s);
    if (this.lastRenderAt && now - this.lastRenderAt < minInterval) {
      this.rafId = requestAnimationFrame(this._loop);
      return;
    }
    const dtFactor = this.lastRenderAt ? Math.min(3.5, Math.max(0.5, (now - this.lastRenderAt) / 16.67)) : 1;
    this.lastRenderAt = now;

    this._renderFrame(now, dtFactor, s);
    this.rafId = requestAnimationFrame(this._loop);
  };

  _renderFrame(now, dtFactor, s) {
    const ctx = this.ctx;
    const uiState = s.uiState;
    const isSpeaking = s.isSpeaking;
    const alwaysListening = s.alwaysListening;
    const analyser = this.getAnalyser ? this.getAnalyser() : null;

    this.phase += (uiState === 'thinking' || uiState === 'transcribing' ? 0.08 : isSpeaking ? 0.09 : 0.035) * dtFactor;

    // Amostragem do nível de microfone sem alocar array a cada frame
    if (analyser && alwaysListening && !isSpeaking) {
      if (!this.analyserBuf || this.analyserBuf.length !== analyser.frequencyBinCount) {
        this.analyserBuf = new Uint8Array(analyser.frequencyBinCount);
      }
      analyser.getByteFrequencyData(this.analyserBuf);
      let sum = 0;
      for (let i = 0; i < this.analyserBuf.length; i++) sum += this.analyserBuf[i];
      const avg = sum / this.analyserBuf.length / 255;
      this.micLevel = this.micLevel * 0.7 + avg * 0.3;
      if (this.vuFill) this.vuFill.style.width = `${Math.min(100, Math.round(this.micLevel * 220))}%`;
    } else if (isSpeaking) {
      this.micLevel = 0.22 + Math.abs(Math.sin(this.phase * 2.4)) * 0.28;
      if (this.vuFill) this.vuFill.style.width = `${Math.round(this.micLevel * 140)}%`;
    } else {
      this.micLevel *= 0.85;
      if (this.vuFill) this.vuFill.style.width = `${Math.round(this.micLevel * 100)}%`;
    }

    const expr = this.moodOverride || (uiState === 'recording' ? 'listening' : uiState === 'transcribing' ? 'thinking' : uiState);

    if (expr !== 'happy' && expr !== 'love') {
      if (this.blinkPhase === 0 && now >= this.nextBlinkAt) {
        this.blinkPhase = 1;
        this.doubleBlinkQueued = Math.random() < 0.22;
      }
      if (this.blinkPhase > 0) {
        this.blinkPhase += 0.22 * dtFactor;
        if (this.blinkPhase < 2) {
          this.eyeState.blink = Math.min(1, this.blinkPhase - 1);
        } else if (this.blinkPhase < 3) {
          this.eyeState.blink = Math.max(0, 3 - this.blinkPhase);
        } else {
          this.eyeState.blink = 0;
          this.blinkPhase = 0;
          if (this.doubleBlinkQueued) {
            this.doubleBlinkQueued = false;
            this.nextBlinkAt = now + 150;
          } else {
            this.nextBlinkAt = now + 2400 + Math.random() * 3200;
          }
        }
      }
    } else {
      this.eyeState.blink = lerp(this.eyeState.blink, 0, Math.min(1, 0.25 * dtFactor));
    }

    const isAsleep =
      s.screenSleeping ||
      (s.listenMode === 'wake' && !s.inConversation && !isSpeaking && !this.moodOverride);
    const isWorkingAtPc = !isAsleep && s.isWorkingOnTask && !isSpeaking && !this.moodOverride;
    const isThinkingOnly = !isAsleep && !isWorkingAtPc && expr === 'thinking';

    if (!this.pointerHovering) {
      if (isWorkingAtPc) {
        this.eyeState.targetLookX = Math.sin(this.phase * 1.15) * 14;
        this.eyeState.targetLookY = 5;
      } else if (isThinkingOnly) {
        this.eyeState.targetLookX = Math.sin(this.phase * 0.9) * 14;
        this.eyeState.targetLookY = -10;
      } else if (now >= this.nextGlanceAt) {
        if (Math.random() < 0.45) {
          this.eyeState.targetLookX = 0;
          this.eyeState.targetLookY = 0;
        } else {
          this.eyeState.targetLookX = (Math.random() - 0.5) * 20;
          this.eyeState.targetLookY = (Math.random() - 0.5) * 10;
        }
        this.nextGlanceAt = now + 2000 + Math.random() * 2800;
      }
    }

    let tLW = 68, tRW = 68, tLH = 92, tRH = 92;
    let tHappy = 0, tSleepy = 0, tTiltL = 0, tTiltR = 0, tBounce = Math.sin(this.phase * 0.8) * 3.5;
    let eyeColor = '#38bdf8';
    let isHeart = false;

    if (isAsleep) {
      const breath = Math.sin(this.phase * 0.55);
      tLW = 76 + breath * 4;
      tRW = 76 + breath * 4;
      tLH = 16;
      tRH = 16;
      tBounce = breath * 6;
      eyeColor = '#3b82f6';
      this.eyeState.targetLookX = 0;
      this.eyeState.targetLookY = 4;
    } else if (isWorkingAtPc) {
      tLW = 60; tRW = 60;
      tLH = 62; tRH = 66;
      tSleepy = 0.16;
      tBounce = Math.sin(this.phase * 2.2) * 2.5;
    } else if (expr === 'listening') {
      tLW = 72 + this.micLevel * 18;
      tRW = 72 + this.micLevel * 18;
      tLH = 100 + this.micLevel * 28;
      tRH = 100 + this.micLevel * 28;
      tBounce = -this.micLevel * 12;
    } else if (expr === 'thinking') {
      tLW = 66; tRW = 66;
      tLH = 68; tRH = 74;
      tSleepy = 0.22;
    } else if (expr === 'speaking') {
      const pulse = Math.abs(Math.sin(this.phase * 1.9));
      tLW = 72; tRW = 72;
      tLH = 84 + pulse * 22;
      tRH = 84 + pulse * 22;
      tBounce = -pulse * 9;
    } else if (expr === 'happy') {
      tLW = 82; tRW = 82;
      tLH = 82; tRH = 82;
      tHappy = 1;
      tBounce = -Math.abs(Math.sin(this.phase * 2.0)) * 10;
    } else if (expr === 'love') {
      tLW = 86; tRW = 86;
      tLH = 86; tRH = 86;
      isHeart = true;
      tBounce = -Math.abs(Math.sin(this.phase * 2.2)) * 11;
    } else if (expr === 'surprised') {
      tLW = 84; tRW = 84;
      tLH = 114; tRH = 114;
      tBounce = -8;
    } else if (expr === 'sleepy') {
      tLW = 74; tRW = 74;
      tLH = 56; tRH = 56;
      tSleepy = 0.48;
      tBounce = Math.sin(this.phase * 0.45) * 4;
      eyeColor = '#3b82f6';
    } else if (expr === 'confused' || expr === 'reconnecting') {
      tLW = 62; tRW = 78;
      tLH = 60; tRH = 98;
      tTiltL = -0.14;
      tTiltR = 0.08;
    } else if (expr === 'angry' || expr === 'error') {
      tLW = 76; tRW = 76;
      tLH = 82; tRH = 82;
      tTiltL = 0.1;
      tTiltR = -0.1;
      tBounce = Math.sin(this.phase * 7.5) * 2.5;
      eyeColor = '#ff2a4b';
    }

    const kSlow = Math.min(1, 0.12 * dtFactor);
    const kMed = Math.min(1, 0.18 * dtFactor);
    const kFast = Math.min(1, 0.22 * dtFactor);

    this.eyeState.lookX = lerp(this.eyeState.lookX, this.eyeState.targetLookX, kSlow);
    this.eyeState.lookY = lerp(this.eyeState.lookY, this.eyeState.targetLookY, kSlow);
    this.eyeState.leftW = lerp(this.eyeState.leftW, tLW, kMed);
    this.eyeState.rightW = lerp(this.eyeState.rightW, tRW, kMed);
    this.eyeState.leftH = lerp(this.eyeState.leftH, tLH, kMed);
    this.eyeState.rightH = lerp(this.eyeState.rightH, tRH, kMed);
    this.eyeState.happyCurve = lerp(this.eyeState.happyCurve, tHappy, kFast);
    this.eyeState.sleepyLid = lerp(this.eyeState.sleepyLid, tSleepy, kMed);
    this.eyeState.tiltLeft = lerp(this.eyeState.tiltLeft, tTiltL, kMed);
    this.eyeState.tiltRight = lerp(this.eyeState.tiltRight, tTiltR, kMed);
    this.eyeState.bounceY = lerp(this.eyeState.bounceY, tBounce, kMed);

    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const baseCenterY = isWorkingAtPc ? h * 0.41 : h / 2;
    const centerY = baseCenterY + this.eyeState.bounceY + this.eyeState.lookY;
    const eyeSpacing = isWorkingAtPc ? 64 : 74;
    const leftX = w / 2 - eyeSpacing + this.eyeState.lookX;
    const rightX = w / 2 + eyeSpacing + this.eyeState.lookX;

    const blinkScale = isAsleep ? 1 : (1 - this.eyeState.blink * 0.9);
    const curLH = this.eyeState.leftH * blinkScale;
    const curRH = this.eyeState.rightH * blinkScale;

    const isAngry = !isAsleep && !isWorkingAtPc && (expr === 'angry' || expr === 'error');
    this._drawRoundedEye(leftX, centerY, this.eyeState.leftW, curLH, 34, eyeColor, this.eyeState.sleepyLid, this.eyeState.tiltLeft, this.eyeState.happyCurve, isHeart, isAsleep, isAngry ? 1 : 0);
    this._drawRoundedEye(rightX, centerY, this.eyeState.rightW, curRH, 34, eyeColor, this.eyeState.sleepyLid, this.eyeState.tiltRight, this.eyeState.happyCurve, isHeart, isAsleep, isAngry ? -1 : 0);

    if (isAsleep) {
      this._drawSleepDroplet(w / 2 + 10, centerY + 62, this.phase);
      this._drawSleepZzz(w * 0.71, centerY - 26, this.phase);
    } else if (isWorkingAtPc) {
      this._drawThoughtCloud(w * 0.72, h * 0.17 + Math.sin(this.phase * 1.6) * 4.5, this.phase);
      this._drawWorkingLaptop(w * 0.5, h * 0.77, this.phase);
    } else if (isThinkingOnly) {
      this._drawThoughtCloud(w * 0.72, h * 0.21 + Math.sin(this.phase * 1.6) * 4.5, this.phase);
    }
  }

  _drawRoundedEye(cx, cy, w, h, radius, color, sleepyLid, tiltRad, happyAmt, isHeart, isSleepingEyes, angryCut = 0) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tiltRad);

    ctx.shadowColor = color;
    ctx.shadowBlur = isSleepingEyes ? 14 : 20;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;

    if (isSleepingEyes) {
      const sw = w * 0.54;
      const sh = 18;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-sw, -sh * 0.25);
      ctx.quadraticCurveTo(0, sh * 1.15, sw, -sh * 0.25);
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (isHeart) {
      const s = Math.min(w, h) * 0.52;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.65);
      ctx.bezierCurveTo(-s * 1.35, -s * 0.15, -s * 0.95, -s * 1.25, 0, -s * 0.45);
      ctx.bezierCurveTo(s * 0.95, -s * 1.25, s * 1.35, -s * 0.15, 0, s * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      return;
    }

    if (happyAmt > 0.55) {
      const aw = w * 0.56;
      const ah = Math.max(18, h * 0.36);
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-aw, ah * 0.45);
      ctx.quadraticCurveTo(0, -ah * 1.25, aw, ah * 0.45);
      ctx.stroke();
      ctx.restore();
      return;
    }

    const eh = Math.max(6, h);
    const ew = Math.max(16, w);
    const r = Math.min(radius, ew / 2, eh / 2);

    ctx.beginPath();
    drawRoundedRectPath(ctx, -ew / 2, -eh / 2, ew, eh, r);
    ctx.fill();

    if (eh > 30 && sleepyLid < 0.35) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath();
      ctx.arc(-ew * 0.17, -eh * 0.22, Math.min(8.5, ew * 0.13), 0, Math.PI * 2);
      ctx.fill();
    }

    if (sleepyLid > 0.02) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#000000';
      const lidH = eh * sleepyLid;
      ctx.fillRect(-ew / 2 - 6, -eh / 2 - 6, ew + 12, lidH + 6);
    }

    if (angryCut !== 0) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      if (angryCut > 0) {
        ctx.moveTo(-ew / 2 - 8, -eh / 2 - 8);
        ctx.lineTo(ew / 2 + 8, -eh / 2 - 8);
        ctx.lineTo(ew / 2 + 8, -eh * 0.02);
        ctx.lineTo(-ew / 2 - 8, -eh * 0.44);
      } else {
        ctx.moveTo(-ew / 2 - 8, -eh / 2 - 8);
        ctx.lineTo(ew / 2 + 8, -eh / 2 - 8);
        ctx.lineTo(ew / 2 + 8, -eh * 0.44);
        ctx.lineTo(-ew / 2 - 8, -eh * 0.02);
      }
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  _drawSleepZzz(startX, startY, t) {
    const ctx = this.ctx;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.22 + i * 0.33) % 1;
      const x = startX + p * 36 + Math.sin(p * Math.PI * 2 + i) * 6;
      const y = startY - p * 62;
      const alpha = p < 0.2 ? p / 0.2 : p > 0.75 ? (1 - p) / 0.25 : 1;
      const size = Math.round(14 + p * 16);

      ctx.globalAlpha = Math.max(0, Math.min(1, alpha * 0.92));
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#7dd3fc';
      ctx.font = `700 ${size}px "Segoe UI", system-ui, sans-serif`;
      ctx.fillText('Z', x, y);
    }
    ctx.restore();
  }

  _drawSleepDroplet(cx, cy, t) {
    const ctx = this.ctx;
    ctx.save();
    const breath01 = (Math.sin(t * 0.55 - Math.PI / 2) + 1) / 2;
    const scale = 0.55 + breath01 * 0.75;
    const floatY = -breath01 * 14;
    ctx.translate(cx, cy + floatY);
    ctx.rotate(0.28);
    ctx.scale(scale, scale);

    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 16;
    ctx.fillStyle = 'rgba(125, 211, 252, 0.34)';
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.bezierCurveTo(16, -2, 22, 16, 0, 22);
    ctx.bezierCurveTo(-22, 16, -16, -2, 0, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
    ctx.beginPath();
    ctx.ellipse(-6, 4, 3.2, 5.5, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawWorkingLaptop(cx, cy, t) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(cx, cy);

    const screenGlow = ctx.createRadialGradient(0, -18, 8, 0, -24, 92);
    screenGlow.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
    screenGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = screenGlow;
    ctx.beginPath();
    ctx.arc(0, -18, 92, 0, Math.PI * 2);
    ctx.fill();

    const lidW = 114;
    const lidH = 66;
    const lidY = -lidH - 4;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#071426';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    drawRoundedRectPath(ctx, -lidW / 2, lidY, lidW, lidH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 6;
    const lineColors = ['#38bdf8', '#7dd3fc', '#0ea5e9', '#bae6fd'];
    for (let i = 0; i < 4; i++) {
      const prog = ((t * 1.9 + i * 0.75) % 2.4) / 2.4;
      const barW = 24 + Math.min(1, prog * 1.4) * (lidW - 44);
      const y = lidY + 13 + i * 13;
      ctx.fillStyle = lineColors[i % lineColors.length];
      ctx.beginPath();
      drawRoundedRectPath(ctx, -lidW / 2 + 12, y, barW, 5, 2.5);
      ctx.fill();
    }
    if (Math.sin(t * 7) > 0) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(lidW / 2 - 22, lidY + 51, 4, 7);
    }

    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#0f2138';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-lidW / 2 - 2, -2);
    ctx.lineTo(lidW / 2 + 2, -2);
    ctx.lineTo(lidW / 2 + 26, 26);
    ctx.lineTo(-lidW / 2 - 26, 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(125, 211, 252, 0.35)';
    for (let row = 0; row < 2; row++) {
      const ky = 5 + row * 9;
      const kw = 10;
      for (let col = -4; col <= 4; col++) {
        const kx = col * 13 - kw / 2;
        ctx.beginPath();
        drawRoundedRectPath(ctx, kx, ky, kw, 5, 1.5);
        ctx.fill();
      }
    }

    const leftTap = Math.max(0, Math.sin(t * 11));
    const rightTap = Math.max(0, Math.sin(t * 11 + Math.PI));

    if (leftTap < 0.22) {
      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath();
      ctx.arc(-28, 12, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (rightTap < 0.22) {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(28, 12, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.ellipse(-30 + Math.sin(t * 5.5) * 4, 15 - leftTap * 12, 13, 9, -0.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(30 + Math.cos(t * 5.5) * 4, 15 - rightTap * 12, 13, 9, 0.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _drawThoughtCloud(cx, cy, t) {
    const ctx = this.ctx;
    ctx.save();
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#bae6fd';

    const bob1 = Math.sin(t * 2.4) * 2.5;
    const bob2 = Math.sin(t * 2.4 + 0.8) * 2.5;
    ctx.beginPath();
    ctx.arc(cx - 46, cy + 44 + bob1, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx - 32, cy + 30 + bob2, 8.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx - 22, cy + 4, 17, 0, Math.PI * 2);
    ctx.arc(cx - 4, cy - 10, 21, 0, Math.PI * 2);
    ctx.arc(cx + 18, cy - 4, 18, 0, Math.PI * 2);
    ctx.arc(cx + 26, cy + 8, 14, 0, Math.PI * 2);
    ctx.arc(cx + 2, cy + 10, 17, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#0369a1';
    for (let i = 0; i < 3; i++) {
      const bounce = Math.max(0, Math.sin(t * 3.5 - i * 0.9)) * 4.5;
      ctx.beginPath();
      ctx.arc(cx - 12 + i * 13, cy + 3 - bounce, 3.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
