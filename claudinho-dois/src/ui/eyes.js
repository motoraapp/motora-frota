// Renderizador AMOLED dos 2 olhinhos do Claudinho — V2 (refinamento visual).
//
// Princípios:
// - Um único loop (AnimationClock) guiado por tempo real (deltaTime), nunca por contagem de quadros.
// - Coordenadas lógicas 384x384; resolução física adaptativa (devicePixelRatio limitado por perfil).
// - Estado operacional, emoção e atividade externa são combinados por resolveVisualState().
// - Formatos diferentes (olho normal, arco feliz, olho fechado, coração) trocam por morph + crossfade.
// - Nada é alocado por quadro além do inevitável (resultado do resolvedor e cor em texto quando muda).

import { AnimationClock, smooth, easeInOut } from '../visual/animation-clock.js';
import { getVisualFPS, getMaxDPR, prefersReducedMotion } from '../visual/performance.js';
import { BlinkController } from '../visual/blink.js';
import { LOGICAL_SIZE, resizeCanvas, roundedRect } from '../visual/canvas.js';
import { getExpression } from '../visual/expressions.js';
import { resolveVisualState } from '../visual/state-resolver.js';
import { AudioEnvelope } from '../visual/audio-envelope.js';
import { getSleepAnimation, getSleepZzz } from '../visual/sleep-animation.js';
import { getPixelShift } from '../visual/pixel-shift.js';

const TAU = Math.PI * 2;
const MID = LOGICAL_SIZE / 2;

export const DEFAULT_VISUAL_PREFS = Object.freeze({
  perfMode: 'auto', // auto | economy | balanced | high
  eyeBrightness: 1, // 0.4 .. 1 (brilho gráfico dos olhos, não da tela)
  glow: 1, // 0 .. 1.5 (intensidade do brilho em volta)
  reducedMotion: 'auto', // auto | on | off
  pixelShift: true,
});

// Os 18 estados do laboratório (nome interno, rótulo em português).
export const LAB_EXPRESSIONS = Object.freeze([
  ['normal', 'Normal'],
  ['listening', 'Ouvindo'],
  ['thinking', 'Pensando'],
  ['speaking', 'Falando'],
  ['happy', 'Feliz'],
  ['love', 'Carinhoso'],
  ['surprised', 'Surpreso'],
  ['sleepy', 'Sonolento'],
  ['confused', 'Confuso'],
  ['angry', 'Bravo'],
  ['sleeping', 'Dormindo'],
  ['working', 'Trabalhando'],
  ['waking', 'Acordando'],
  ['interrupted', 'Interrompido'],
  ['reconnecting', 'Reconectando'],
  ['offline', 'Sem internet'],
  ['error', 'Erro'],
  ['completed', 'Tarefa concluída'],
]);

const LAB_NAMES = new Set(LAB_EXPRESSIONS.map(([n]) => n));
const LAB_EMOTIONS = new Set(['happy', 'love', 'surprised', 'sleepy', 'confused', 'angry']);

const GEOMETRY_KEYS = ['leftW', 'rightW', 'leftH', 'rightH'];
const SHAPE_KEYS = ['tiltLeft', 'tiltRight', 'sleepy', 'angry'];
const CODE_LINE_COLORS = ['#38bdf8', '#7dd3fc', '#0ea5e9', '#bae6fd'];
const GLOW_BY_MODE = { economy: 0.5, balanced: 0.8, high: 1 };

const zzzFonts = new Map();
function zzzFont(size) {
  const key = Math.round(size);
  let f = zzzFonts.get(key);
  if (!f) {
    f = `700 ${key}px "Segoe UI", system-ui, sans-serif`;
    zzzFonts.set(key, f);
  }
  return f;
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function hexToRgb(hex, out) {
  const h = String(hex || '#38bdf8').replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, '$1$1') : h, 16);
  out.r = (n >> 16) & 255;
  out.g = (n >> 8) & 255;
  out.b = n & 255;
  return out;
}

export function detectLowEndDevice(nav = typeof navigator !== 'undefined' ? navigator : {}) {
  const mem = Number(nav.deviceMemory);
  const cores = Number(nav.hardwareConcurrency);
  const ua = String(nav.userAgent || '');
  if (Number.isFinite(mem) && mem > 0 && mem <= 2) return true;
  if (Number.isFinite(cores) && cores > 0 && cores <= 4) return true;
  // Galaxy J7 Prime (SM-G610*) e linha J antiga: GPU fraca mesmo com 8 núcleos.
  return /SM-G610|SM-J7\d\d|SM-J5\d\d/i.test(ua);
}

// Converte estado + preferência em perfil efetivo (o "automático" vira equilibrado em aparelho fraco).
export function resolvePerfMode(mode, { lowEnd = false, downgraded = false } = {}) {
  if (mode === 'economy' || mode === 'balanced' || mode === 'high') return mode;
  return lowEnd || downgraded ? 'balanced' : 'high';
}

function perfStateFor(expression) {
  switch (expression) {
    case 'sleeping':
      return 'sleeping';
    case 'normal':
      return 'idle';
    case 'speaking':
    case 'listening':
    case 'working':
    case 'thinking':
    case 'waking':
      return expression;
    default:
      return 'emotion';
  }
}

export class EyesRenderer {
  constructor({
    canvas,
    amoledScreen,
    vuFill,
    statusEl = null,
    getState,
    getAnalyser,
    getOutputAnalyser = null,
    prefs = null,
    log = () => {},
  }) {
    this.homeCanvas = canvas;
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.amoledScreen = amoledScreen;
    this.vuFill = vuFill;
    this.statusEl = statusEl;
    this.getState = getState || (() => ({}));
    this.getAnalyser = getAnalyser || (() => null);
    this.getOutputAnalyser = getOutputAnalyser || (() => null);
    this.log = log;
    this.prefs = { ...DEFAULT_VISUAL_PREFS, ...(prefs || {}) };

    const base = getExpression('normal');
    this.cur = {
      leftW: base.leftW,
      rightW: base.rightW,
      leftH: base.leftH,
      rightH: base.rightH,
      tiltLeft: 0,
      tiltRight: 0,
      sleepy: 0,
      happy: 0,
      heart: 0,
      closed: 0,
      angry: 0,
      r: 56,
      g: 189,
      b: 248,
      lookX: 0,
      lookY: 0,
      bounce: 0,
      breath: 1,
      heartPulse: 1,
      workMix: 0,
      laptop: 0,
      lidClose: 0,
      cloud: 0,
      sleepFx: 0,
      reconnectFx: 0,
      offlineFx: 0,
      dim: 1,
    };
    this.tgt = { ...this.cur };
    this.rgb = { r: 0, g: 0, b: 0 };
    this.colorKey = -1;
    this.colorStr = '#38bdf8';

    this.inputs = {};
    this.labInputsObj = {};
    this.sleepAnim = {};
    this.zzz = {};
    this.shift = { x: 0, y: 0 };

    this.blink = new BlinkController();
    this.blinkVal = 0;
    this.micEnv = new AudioEnvelope();
    this.outEnv = new AudioEnvelope();
    this.noiseFloor = 0.05;
    this.micLevel = 0;
    this.micSpeech = 0;
    this.speechEnv = 0;
    this.outSilentFor = 0;
    this.audioSynced = false;

    this.time = 0;
    this.mood = null;
    this.moodUntil = 0;
    this.petCount = 0;
    this.lastPetAt = -10;
    this.exprName = 'normal';
    this.exprSince = 0;
    this.wasAsleep = false;
    this.wakeUntil = -1;
    this.prevWorking = false;
    this.completedUntil = -1;
    this.glanceAt = 2;
    this.glanceX = 0;
    this.glanceY = 0;
    this.pointerHovering = false;
    this.pointerX = 0;
    this.pointerY = 0;
    this.transitioning = true;
    this.lastExpression = 'normal';
    this.lab = null;

    this.lowEnd = detectLowEndDevice();
    this.downgraded = false;
    this.slowFor = 0;
    this.visible = true;
    this.needsResize = true;
    this.scale = 1;
    this.gradientCtx = null;
    this.laptopGlow = null;
    this.lastVuPct = -1;
    this.lastVuAt = 0;
    this.lastStatusText = null;
    this.lastRectCheck = 0;

    this.stats = {
      measuredFps: 0,
      requestedFps: 0,
      expression: 'normal',
      dpr: 1,
      canvasPx: 0,
      frames: 0,
      audioSynced: false,
      perfMode: 'high',
    };

    this._rmQuery = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
    this._systemReduced = prefersReducedMotion();
    this._onRmChange = () => {
      this._systemReduced = Boolean(this._rmQuery && this._rmQuery.matches);
    };
    if (this._rmQuery && typeof this._rmQuery.addEventListener === 'function') {
      this._rmQuery.addEventListener('change', this._onRmChange);
    }

    this.clock = new AnimationClock((f) => this._frame(f), () => this._requestedFps());
    this._setupResize();
    this._bindPointer();
  }

  // ---------- API pública ----------

  start() {
    this.clock.start();
  }

  stop() {
    this.clock.stop();
  }

  destroy() {
    this.clock.destroy();
    if (this._ro) this._ro.disconnect();
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this._onWindowResize);
      window.removeEventListener('orientationchange', this._onWindowResize);
    }
    if (this._rmQuery && typeof this._rmQuery.removeEventListener === 'function') {
      this._rmQuery.removeEventListener('change', this._onRmChange);
    }
    if (this.amoledScreen && this._onMouseMove) {
      this.amoledScreen.removeEventListener('mousemove', this._onMouseMove);
      this.amoledScreen.removeEventListener('mouseleave', this._onMouseLeave);
    }
  }

  setMood(mood, durationMs = 7000) {
    if (!mood || mood === 'normal') {
      this.mood = null;
      return;
    }
    this.mood = mood;
    this.moodUntil = durationMs > 0 ? this.time + durationMs / 1000 : Infinity;
    this.log('FACE', `Expressão dos olhinhos: ${String(mood).toUpperCase()}`, 'sys');
  }

  // Carinho na tela: 1º toque = feliz; toques seguidos (em até 4 s) = corações.
  pet() {
    this.petCount = this.time - this.lastPetAt < 4 ? this.petCount + 1 : 1;
    this.lastPetAt = this.time;
    const mood = this.petCount >= 2 ? 'love' : 'happy';
    this.setMood(mood, mood === 'love' ? 3800 : 3200);
    return mood;
  }

  setPrefs(partial = {}) {
    this.prefs = { ...this.prefs, ...partial };
    this.needsResize = true;
  }

  getPrefs() {
    return { ...this.prefs };
  }

  getStats() {
    return this.stats;
  }

  // Troca o canvas de destino (usado pelo laboratório) sem criar outro loop.
  setCanvas(canvas) {
    const next = canvas || this.homeCanvas;
    if (next === this.canvas) return;
    if (this._ro && this.canvas) this._ro.unobserve(this.canvas);
    this.canvas = next;
    this.ctx = next ? next.getContext('2d') : null;
    this.gradientCtx = null;
    if (this._ro && next) this._ro.observe(next);
    this.needsResize = true;
  }

  // Laboratório: mostra um estado escolhido sem tocar em IA, PC, áudio ou dispositivos.
  setLab(name, { canvas = null } = {}) {
    if (!LAB_NAMES.has(name)) return false;
    if (canvas) this.setCanvas(canvas);
    this.lab = { name, since: this.time, sequence: null, index: 0, step: 0, stepSince: this.time, fired: false };
    this.completedUntil = -1;
    this.wakeUntil = -1;
    this.mood = null;
    return true;
  }

  playLabSequence(names = LAB_EXPRESSIONS.map(([n]) => n), stepSeconds = 3.2, { canvas = null } = {}) {
    const list = names.filter((n) => LAB_NAMES.has(n));
    if (!list.length) return false;
    this.setLab(list[0], { canvas });
    this.lab.sequence = list;
    this.lab.step = Math.max(1.5, stepSeconds);
    return true;
  }

  getLabState() {
    if (!this.lab) return null;
    return { name: this.lab.name, autoplay: Boolean(this.lab.sequence) };
  }

  clearLab() {
    this.lab = null;
    this.completedUntil = -1;
    this.wakeUntil = -1;
    this.mood = null;
    this.prevWorking = false;
    this.setCanvas(this.homeCanvas);
  }

  // ---------- Infra: tamanho, ponteiro, FPS ----------

  _setupResize() {
    this._onWindowResize = () => {
      this.needsResize = true;
    };
    if (typeof ResizeObserver === 'function') {
      this._ro = new ResizeObserver(() => {
        this.needsResize = true;
      });
      if (this.canvas) this._ro.observe(this.canvas);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this._onWindowResize, { passive: true });
      window.addEventListener('orientationchange', this._onWindowResize, { passive: true });
    }
  }

  _bindPointer() {
    if (!this.amoledScreen) return;
    this._onMouseMove = (e) => {
      const rect = this.amoledScreen.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      this.pointerHovering = true;
      this.pointerX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1)) * 20;
      this.pointerY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1)) * 12;
    };
    this._onMouseLeave = () => {
      this.pointerHovering = false;
    };
    this.amoledScreen.addEventListener('mousemove', this._onMouseMove);
    this.amoledScreen.addEventListener('mouseleave', this._onMouseLeave);
  }

  _reducedMotion() {
    if (this.prefs.reducedMotion === 'on') return true;
    if (this.prefs.reducedMotion === 'off') return false;
    return this._systemReduced;
  }

  _perfMode() {
    return resolvePerfMode(this.prefs.perfMode, { lowEnd: this.lowEnd, downgraded: this.downgraded });
  }

  _requestedFps() {
    if (!this.visible) return 10;
    return getVisualFPS({
      state: perfStateFor(this.lastExpression),
      mode: this._perfMode(),
      transitioning: this.transitioning,
      reducedMotion: this._reducedMotion(),
    });
  }

  _resize() {
    this.needsResize = false;
    if (!this.canvas) return;
    const ctx = resizeCanvas(this.canvas, getMaxDPR(this._perfMode(), this._reducedMotion()));
    this.visible = Boolean(ctx);
    if (!ctx) return;
    this.ctx = ctx;
    this.scale = this.canvas.width / LOGICAL_SIZE;
    this.stats.dpr = Math.round((this.canvas.width / Math.max(1, this.canvas.getBoundingClientRect().width)) * 100) / 100;
    this.stats.canvasPx = this.canvas.width;
  }

  // ---------- Quadro ----------

  _frame({ time, dt, measuredFps }) {
    this.time = time;
    this.stats.frames++;
    this.stats.measuredFps = measuredFps;
    this.stats.requestedFps = this._requestedFps();
    this.stats.perfMode = this._perfMode();

    // Sem ResizeObserver: confere a visibilidade 2x por segundo.
    if (!this._ro && time - this.lastRectCheck > 0.5) {
      this.lastRectCheck = time;
      this.needsResize = true;
    }
    if (this.needsResize) this._resize();
    if (!this.ctx || !this.visible) return;

    const s = this.getState() || {};
    const inputs = this.lab ? this._labInputs(time) : this._appInputs(s, time);
    const vis = resolveVisualState(inputs);

    this._trackTransitions(vis, time);
    this._updateAudio(s, inputs, dt, time);
    // Surpreso fica de olhos fixos no primeiro 1,5 s (espanto não pisca).
    const staring = vis.expression === 'surprised' && time - this.exprSince < 1.5;
    this.blinkVal = this.blink.update(time, vis.allowBlink && !staring);
    this._computeTarget(vis, inputs, time);
    this._interpolate(dt, vis);
    this._draw(vis, time);
    this._updateDom(s, vis, time);
    this._watchPerformance(dt, measuredFps);
  }

  _appInputs(s, time) {
    const i = this.inputs;
    const speaking = Boolean(s.isSpeaking);
    const ui = s.uiState;

    if (this.mood && time >= this.moodUntil) this.mood = null;

    const working = Boolean(s.isWorkingOnTask);
    if (this.prevWorking && !working) {
      const out = s.lastTaskOutcome;
      // Só comemora quando o PC confirmou sucesso há pouco.
      if (out && out.ok === true && Date.now() - (out.at || 0) < 8000) {
        this.completedUntil = time + 2.6;
      }
    }
    this.prevWorking = working;
    const completing = time < this.completedUntil;

    i.sleeping = Boolean(s.screenSleeping);
    // Escuta passiva da palavra de ativação: acordado, olhos abertos (sem nuvem de pensamento).
    i.passiveWake = s.listenMode === 'wake' && !s.inConversation && !speaking && !this.mood;
    i.speaking = speaking;
    i.listening = ui === 'listening' || ui === 'recording';
    i.thinking = ui === 'thinking' || ui === 'transcribing';
    i.working = working;
    i.interrupted = ui === 'interrupted';
    i.reconnecting = ui === 'reconnecting';
    i.error = ui === 'error';
    i.offline = s.online === false;
    i.waking = time < this.wakeUntil;
    i.emotion = this.mood || (completing ? 'completed' : null);
    i.completing = completing;
    i.simulatedMic = false;
    return i;
  }

  _labInputs(time) {
    const lab = this.lab;
    if (lab.sequence && time - lab.stepSince >= lab.step) {
      lab.index = (lab.index + 1) % lab.sequence.length;
      lab.name = lab.sequence[lab.index];
      lab.since = time;
      lab.stepSince = time;
      lab.fired = false;
      this.completedUntil = -1;
      this.wakeUntil = -1;
    }
    const i = this.labInputsObj;
    const e = time - lab.since;
    i.sleeping = false;
    i.passiveWake = false;
    i.speaking = false;
    i.listening = false;
    i.thinking = false;
    i.working = false;
    i.interrupted = false;
    i.reconnecting = false;
    i.error = false;
    i.offline = false;
    i.emotion = null;
    i.completing = false;
    i.simulatedMic = false;

    switch (lab.name) {
      case 'listening':
        i.listening = true;
        i.simulatedMic = true;
        break;
      case 'thinking':
        i.thinking = true;
        break;
      case 'speaking':
        i.speaking = true;
        break;
      case 'sleeping':
        i.sleeping = true;
        break;
      case 'working':
        i.working = true;
        break;
      case 'waking':
        // Mostra a sequência real: dormindo -> acordando -> ouvindo.
        if (e < 1.6) i.sleeping = true;
        else i.listening = true;
        break;
      case 'interrupted':
        if (e < 1.4) i.speaking = true;
        else i.interrupted = true;
        break;
      case 'reconnecting':
        i.reconnecting = true;
        break;
      case 'offline':
        i.offline = true;
        break;
      case 'error':
        i.error = true;
        break;
      case 'completed':
        if (e < 1.8) {
          i.working = true;
        } else if (!lab.fired) {
          lab.fired = true;
          this.completedUntil = time + 2.6;
        }
        break;
      default:
        if (LAB_EMOTIONS.has(lab.name)) i.emotion = lab.name;
    }

    const completing = time < this.completedUntil;
    if (completing) {
      i.emotion = 'completed';
      i.completing = true;
    }
    i.waking = time < this.wakeUntil;
    return i;
  }

  _trackTransitions(vis, time) {
    if (this.wasAsleep && !vis.asleep && time >= this.wakeUntil) {
      // Acordando: abre devagar e dá uma piscadinha.
      this.wakeUntil = time + 0.85;
      this.blink.startedAt = null;
      this.blink.nextBlink = time + 0.5;
    }
    this.wasAsleep = vis.asleep;

    if (vis.expression !== this.exprName) {
      this.exprName = vis.expression;
      this.exprSince = time;
    }
    this.lastExpression = vis.expression;
    this.stats.expression = vis.expression;
  }

  _updateAudio(s, inputs, dt, time) {
    // Microfone (ouvindo): nível acima do ruído de fundo, nunca simulado sem microfone.
    const mic = !this.lab && s.alwaysListening && !inputs.speaking ? this.getAnalyser() : null;
    if (mic) {
      this.micEnv.setAnalyser(mic);
      const lvl = this.micEnv.update(dt);
      this.micLevel = lvl;
      // Piso de ruído: desce rápido, sobe devagar (ruído constante deixa de contar como fala).
      this.noiseFloor = lvl < this.noiseFloor
        ? smooth(this.noiseFloor, lvl, 4, dt)
        : smooth(this.noiseFloor, lvl, 0.18, dt);
      const speech = clamp01((lvl - this.noiseFloor - 0.04) / 0.45);
      this.micSpeech = smooth(this.micSpeech, speech, speech > this.micSpeech ? 18 : 7, dt);
    } else if (inputs.simulatedMic) {
      const fake = 0.35 + 0.3 * Math.sin(time * TAU * 0.9) * Math.sin(time * TAU * 2.3);
      this.micSpeech = smooth(this.micSpeech, clamp01(fake), 10, dt);
      this.micLevel = 0;
    } else {
      this.micEnv.reset();
      this.micLevel = smooth(this.micLevel, 0, 8, dt);
      this.micSpeech = smooth(this.micSpeech, 0, 10, dt);
    }

    // Saída (falando): envelope real do áudio reproduzido; senão, animação discreta.
    if (!inputs.speaking) {
      this.outEnv.reset();
      this.speechEnv = 0; // para na hora quando a fala acaba ou é interrompida
      this.outSilentFor = 0;
      this.audioSynced = false;
    } else {
      const out = this.lab ? null : this.getOutputAnalyser();
      let env = 0;
      let synced = false;
      if (out) {
        this.outEnv.setAnalyser(out);
        env = this.outEnv.update(dt);
        this.outSilentFor = env < 0.02 ? this.outSilentFor + dt : 0;
        synced = this.outSilentFor < 1.2;
      }
      if (!synced) {
        // Fallback discreto (voz do sistema, iPhone ou áudio sem análise).
        env = 0.22 + 0.12 * Math.sin(time * TAU * 1.7) + 0.06 * Math.sin(time * TAU * 3.1 + 1.3);
      }
      this.speechEnv = env;
      this.audioSynced = synced;
    }
    this.stats.audioSynced = this.audioSynced;
  }

  _computeTarget(vis, inputs, time) {
    const t = this.tgt;
    const ex = getExpression(vis.expression);
    t.leftW = ex.leftW;
    t.rightW = ex.rightW;
    t.leftH = ex.leftH;
    t.rightH = ex.rightH;
    t.tiltLeft = ex.tiltLeft;
    t.tiltRight = ex.tiltRight;
    t.sleepy = ex.sleepy;
    t.happy = ex.happy;
    t.heart = ex.heart;
    t.closed = ex.closed;
    t.angry = ex.angry;
    hexToRgb(ex.color, this.rgb);
    t.r = this.rgb.r;
    t.g = this.rgb.g;
    t.b = this.rgb.b;

    const m = this._reducedMotion() ? 0.2 : 1;
    const since = time - this.exprSince;
    const breathWave = Math.sin((time * TAU) / 4.5);

    t.breath = 1 + breathWave * 0.018 * m;
    t.bounce = breathWave * 1.6 * m;
    t.heartPulse = 1;
    t.dim = vis.asleep ? 0.72 : 1;
    t.sleepFx = vis.showSleepEffects ? 1 : 0;
    t.cloud = vis.showThoughtCloud ? 1 : 0;
    t.reconnectFx = vis.expression === 'reconnecting' ? 1 : 0;
    t.offlineFx = vis.expression === 'offline' ? 1 : 0;

    const completing = inputs.completing;
    if (vis.showLaptop) {
      t.laptop = vis.laptopOpacity;
      t.lidClose = 0;
    } else if (completing && this.cur.laptop > 0.05) {
      t.laptop = 1; // fecha a tampa antes de sumir
      t.lidClose = 1;
    } else {
      t.laptop = 0;
      t.lidClose = this.cur.lidClose;
    }
    t.workMix = vis.showLaptop || (completing && this.cur.laptop > 0.05) ? 1 : 0;

    // Olhares ocasionais (só em estados calmos).
    const calm = vis.expression === 'normal' || vis.expression === 'listening' || vis.expression === 'speaking' ||
      vis.expression === 'happy' || vis.expression === 'love' || vis.expression === 'completed';
    if (calm && time >= this.glanceAt) {
      if (Math.random() < 0.5) {
        this.glanceX = 0;
        this.glanceY = 0;
      } else {
        this.glanceX = (Math.random() - 0.5) * 28;
        this.glanceY = (Math.random() - 0.5) * 12;
      }
      this.glanceAt = time + 1.8 + Math.random() * 3.2;
    }
    t.lookX = calm ? this.glanceX * m : 0;
    t.lookY = calm ? this.glanceY * m : 0;

    switch (vis.expression) {
      case 'listening': {
        const lvl = this.micSpeech;
        t.leftH += lvl * 16;
        t.rightH += lvl * 16;
        t.leftW += lvl * 5;
        t.rightW += lvl * 5;
        t.bounce -= lvl * 5 * m;
        break;
      }
      case 'speaking': {
        const env = this.speechEnv;
        t.leftH = t.leftH * 0.88 + env * 24;
        t.rightH = t.rightH * 0.88 + env * 24;
        t.leftW += env * 5;
        t.rightW += env * 5;
        t.bounce = -env * 6 * m;
        break;
      }
      case 'thinking':
        t.lookY = -11;
        t.lookX = Math.sin(time * 0.55) * 10 * m;
        break;
      case 'working':
        t.lookY = 6; // olhando para o notebook
        t.lookX = Math.sin(time * 1.1) * 7 * m;
        break;
      case 'happy':
      case 'completed': {
        const hop = 0.5 + 0.5 * Math.sin(time * TAU * 1.3);
        t.bounce = -hop * 5 * m * (since < 2.5 ? 1 : 0.5);
        break;
      }
      case 'love':
        t.heartPulse = 1 + (0.5 + 0.5 * Math.sin(time * TAU * 1.1)) * 0.07 * m;
        t.bounce = -(0.5 + 0.5 * Math.sin(time * TAU * 1.1)) * 3 * m;
        break;
      case 'surprised': {
        // Abre rápido, sobe um pouco e estabiliza sem ficar enorme.
        const k = easeInOut((since - 0.45) / 0.9);
        t.leftH = 116 + (100 - 116) * k;
        t.rightH = t.leftH;
        t.leftW = 80 + (74 - 80) * k;
        t.rightW = t.leftW;
        t.bounce = -7 * (1 - k) * m;
        break;
      }
      case 'sleepy':
        t.bounce = Math.sin((time * TAU) / 5) * 3 * m;
        t.lookY = 3;
        break;
      case 'confused':
        t.lookX = Math.sin(time * 0.7) * 9 * m;
        t.tiltLeft += Math.sin(time * 0.9) * 0.025 * m;
        break;
      case 'sleeping': {
        const sa = getSleepAnimation(time, this.sleepAnim);
        t.leftW = sa.eyeWidth;
        t.rightW = sa.eyeWidth;
        t.bounce = sa.eyeOffsetY * (m < 1 ? 0.4 : 1);
        t.breath = 1;
        t.lookY = 4;
        break;
      }
      case 'waking':
        t.lookY = -2;
        break;
      case 'interrupted':
        t.lookY = -3;
        break;
      case 'reconnecting':
        t.lookX = Math.sin(time * 1.4) * 11 * m;
        break;
      case 'offline':
      case 'error':
        t.lookY = 4;
        t.lookX = Math.sin(time * 0.5) * 5 * m;
        break;
      default:
        break;
    }

    if (this.pointerHovering && !vis.asleep && !vis.showLaptop && !this.lab) {
      t.lookX = this.pointerX;
      t.lookY = this.pointerY;
    }
  }

  _interpolate(dt, vis) {
    const c = this.cur;
    const t = this.tgt;
    const fastExpr = vis.expression === 'surprised' || vis.expression === 'interrupted' || vis.expression === 'waking';
    const geo = vis.asleep ? 6 : fastExpr ? 18 : vis.expression === 'speaking' ? 16 : 11;
    // Movimento contínuo de fala/escuta (segue o áudio) não conta como transição:
    // assim conversar fica em ~30 FPS e só a troca de expressão sobe para 60.
    const audioDriven = vis.expression === 'speaking' || vis.expression === 'listening';
    const settling = this.time - this.exprSince < 0.9;
    let diff = 0;

    for (let k = 0; k < GEOMETRY_KEYS.length; k++) {
      const key = GEOMETRY_KEYS[k];
      if (!audioDriven || settling) diff = Math.max(diff, Math.abs(t[key] - c[key]) / 40);
      c[key] = smooth(c[key], t[key], geo, dt);
    }
    for (let k = 0; k < SHAPE_KEYS.length; k++) {
      const key = SHAPE_KEYS[k];
      diff = Math.max(diff, Math.abs(t[key] - c[key]));
      c[key] = smooth(c[key], t[key], 9, dt);
    }
    // Troca de formato (morph + crossfade curto): feliz, coração, olho fechado.
    diff = Math.max(diff, Math.abs(t.happy - c.happy), Math.abs(t.heart - c.heart), Math.abs(t.closed - c.closed));
    c.happy = smooth(c.happy, t.happy, 8, dt);
    c.heart = smooth(c.heart, t.heart, 8, dt);
    c.closed = smooth(c.closed, t.closed, t.closed > c.closed ? 5 : 7, dt);

    diff = Math.max(diff, (Math.abs(t.r - c.r) + Math.abs(t.g - c.g) + Math.abs(t.b - c.b)) / 300);
    c.r = smooth(c.r, t.r, 6, dt);
    c.g = smooth(c.g, t.g, 6, dt);
    c.b = smooth(c.b, t.b, 6, dt);

    c.lookX = smooth(c.lookX, t.lookX, 6, dt);
    c.lookY = smooth(c.lookY, t.lookY, 6, dt);
    c.bounce = smooth(c.bounce, t.bounce, vis.expression === 'speaking' ? 18 : 9, dt);
    c.breath = smooth(c.breath, t.breath, 8, dt);
    c.heartPulse = smooth(c.heartPulse, t.heartPulse, 10, dt);
    c.dim = smooth(c.dim, t.dim, 2.5, dt);

    diff = Math.max(diff, Math.abs(t.laptop - c.laptop), Math.abs(t.cloud - c.cloud), Math.abs(t.sleepFx - c.sleepFx) * 0.5);
    c.workMix = smooth(c.workMix, t.workMix, 4, dt);
    c.laptop = smooth(c.laptop, t.laptop, t.laptop > c.laptop ? 4.5 : 3.2, dt);
    c.lidClose = smooth(c.lidClose, t.lidClose, 3, dt);
    if (c.laptop < 0.02 && t.laptop === 0) c.lidClose = 0;
    c.cloud = smooth(c.cloud, t.cloud, 5, dt);
    c.sleepFx = smooth(c.sleepFx, t.sleepFx, t.sleepFx > c.sleepFx ? 1.6 : 2.8, dt);
    c.reconnectFx = smooth(c.reconnectFx, t.reconnectFx, 5, dt);
    c.offlineFx = smooth(c.offlineFx, t.offlineFx, 4, dt);

    this.transitioning = diff > 0.04 || this.blinkVal > 0;
  }

  // ---------- Desenho ----------

  _eyeColor() {
    const c = this.cur;
    const r = Math.round(c.r);
    const g = Math.round(c.g);
    const b = Math.round(c.b);
    const key = (r << 16) | (g << 8) | b;
    if (key !== this.colorKey) {
      this.colorKey = key;
      this.colorStr = `rgb(${r},${g},${b})`;
    }
    return this.colorStr;
  }

  _draw(vis, time) {
    const ctx = this.ctx;
    const c = this.cur;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);

    const shift = getPixelShift(time, this.prefs.pixelShift, this.shift);
    ctx.translate(shift.x, shift.y);

    const glowPx = 20 * this.prefs.glow * (GLOW_BY_MODE[this._perfMode()] || 1) * this.scale;
    const alpha = clamp01(this.prefs.eyeBrightness) * c.dim;
    const color = this._eyeColor();

    const centerY = MID - c.workMix * 34 + c.bounce + c.lookY;
    const spacing = 74 - c.workMix * 10;
    const leftX = MID - spacing + c.lookX;
    const rightX = MID + spacing + c.lookX;
    const blink = vis.allowBlink ? this.blinkVal : 0;

    this._drawEye(leftX, centerY, c.leftW, c.leftH, c.tiltLeft, -1, blink, color, alpha, glowPx);
    this._drawEye(rightX, centerY, c.rightW, c.rightH, c.tiltRight, 1, blink, color, alpha, glowPx);

    if (c.sleepFx > 0.01) {
      this._drawSleepDroplet(MID + 10, centerY + 62, time, c.sleepFx * clamp01(this.prefs.eyeBrightness), glowPx);
      this._drawSleepZzz(MID * 1.42, centerY - 26, time, c.sleepFx * clamp01(this.prefs.eyeBrightness), glowPx);
    }
    if (c.cloud > 0.01) {
      const bob = Math.sin(time * 2.6) * 4 * (this._reducedMotion() ? 0.2 : 1);
      const cy = (c.workMix > 0.5 ? 66 : 80) + bob + (1 - c.cloud) * 10;
      this._drawThoughtCloud(MID * 1.44, cy, time, c.cloud * clamp01(this.prefs.eyeBrightness), glowPx);
    }
    if (c.laptop > 0.01) {
      this._drawWorkingLaptop(MID, 296 + (1 - c.laptop) * 40, time, c.laptop * clamp01(this.prefs.eyeBrightness), glowPx);
    }
    if (c.reconnectFx > 0.01) this._drawReconnectDots(MID, centerY + 86, time, c.reconnectFx * alpha, color);
    if (c.offlineFx > 0.01) this._drawOfflineGlyph(MID, 330, c.offlineFx * alpha);
  }

  _drawEye(cx, cy, w, h, tilt, side, blink, color, alpha, glowPx) {
    const ctx = this.ctx;
    const c = this.cur;
    const happy = c.happy;
    const heart = c.heart;
    const closed = c.closed;
    const shapeA = clamp01(1 - (happy + heart + closed));

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.shadowColor = color;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;

    if (shapeA > 0.01) {
      // Morph: o olho normal "achata" enquanto vira arco/fechado/coração.
      const eh = Math.max(6, h * c.breath * (1 - blink * 0.92) * (1 - 0.55 * happy - 0.8 * closed - 0.3 * heart));
      const ew = Math.max(16, w * (1 + 0.12 * happy));
      ctx.globalAlpha = alpha * shapeA;
      ctx.shadowBlur = glowPx;
      roundedRect(ctx, -ew / 2, -eh / 2, ew, eh, Math.min(34, ew / 2, eh / 2));
      ctx.fill();

      const lid = c.sleepy;
      const angry = c.angry;
      const glint = eh > 30 ? clamp01(1 - lid * 2.6) * clamp01(1 - angry) : 0;
      if (lid > 0.02 || angry > 0.02 || glint > 0.01) {
        ctx.save();
        ctx.clip(); // pálpebras recortadas pelo próprio olho (sem retângulo vazando)
        ctx.shadowBlur = 0;
        if (glint > 0.01) {
          ctx.globalAlpha = alpha * shapeA * glint * 0.55;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-ew * 0.17, -eh * 0.22, Math.min(8.5, ew * 0.13), 0, TAU);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#000000';
        if (lid > 0.02) {
          const lidY = -eh / 2 + eh * lid;
          ctx.beginPath();
          ctx.moveTo(-ew / 2 - 4, -eh / 2 - 4);
          ctx.lineTo(ew / 2 + 4, -eh / 2 - 4);
          ctx.lineTo(ew / 2 + 4, lidY);
          ctx.quadraticCurveTo(0, lidY + eh * 0.12 * lid, -ew / 2 - 4, lidY);
          ctx.closePath();
          ctx.fill();
        }
        if (angry > 0.02) {
          // Sobrancelha: canto interno (perto do "nariz") mais baixo, espelhado nos dois olhos.
          const inner = -eh / 2 + eh * 0.5 * angry;
          const outer = -eh / 2 + eh * 0.06 * angry;
          const innerX = side < 0 ? ew / 2 + 4 : -ew / 2 - 4;
          const outerX = -innerX;
          ctx.beginPath();
          ctx.moveTo(outerX, -eh / 2 - 6);
          ctx.lineTo(innerX, -eh / 2 - 6);
          ctx.lineTo(innerX, inner);
          ctx.lineTo(outerX, outer);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    }

    if (happy > 0.01) {
      // Arco feliz ^ ^
      const aw = w * 0.5;
      const ah = 22;
      ctx.globalAlpha = alpha * clamp01(happy);
      ctx.shadowBlur = glowPx;
      ctx.lineWidth = 13;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-aw, ah * 0.35 - 6 * happy);
      ctx.quadraticCurveTo(0, -ah * 1.3 - 6 * happy, aw, ah * 0.35 - 6 * happy);
      ctx.stroke();
    }

    if (closed > 0.01) {
      // Olho fechado em arco (dormindo).
      const sw = w * 0.54;
      ctx.globalAlpha = alpha * clamp01(closed);
      ctx.shadowBlur = glowPx * 0.7;
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-sw, -4);
      ctx.quadraticCurveTo(0, 20, sw, -4);
      ctx.stroke();
    }

    if (heart > 0.01) {
      // Coração que cresce suavemente (sem aparecer de repente) e pulsa de leve.
      const s = Math.min(w, Math.max(h, 70)) * 0.52 * (0.55 + 0.45 * heart) * c.heartPulse;
      ctx.globalAlpha = alpha * clamp01(heart);
      ctx.shadowBlur = glowPx;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.65);
      ctx.bezierCurveTo(-s * 1.35, -s * 0.15, -s * 0.95, -s * 1.25, 0, -s * 0.45);
      ctx.bezierCurveTo(s * 0.95, -s * 1.25, s * 1.35, -s * 0.15, 0, s * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = alpha * clamp01(heart) * 0.5;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-s * 0.42, -s * 0.42, s * 0.13, 0, TAU);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawSleepZzz(startX, startY, time, alpha, glowPx) {
    const ctx = this.ctx;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = glowPx * 0.6;
    ctx.fillStyle = '#7dd3fc';
    for (let i = 0; i < 3; i++) {
      const z = getSleepZzz(time, i, this.zzz);
      ctx.globalAlpha = clamp01(z.opacity * 1.2) * alpha;
      ctx.font = zzzFont(z.size + 2);
      ctx.fillText('Z', startX + z.x + Math.sin(z.progress * TAU + i) * 4, startY + z.y);
    }
    ctx.restore();
  }

  _drawSleepDroplet(cx, cy, time, alpha, glowPx) {
    const ctx = this.ctx;
    const sa = getSleepAnimation(time, this.sleepAnim);
    const scale = sa.bubbleScale * 1.15;
    ctx.save();
    ctx.translate(cx, cy + sa.bubbleOffsetY * 1.6);
    ctx.rotate(0.28);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = glowPx * 0.8;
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
    ctx.ellipse(-6, 4, 3.2, 5.5, -0.35, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  _laptopGlowGradient(ctx) {
    if (this.gradientCtx !== ctx || !this.laptopGlow) {
      const g = ctx.createRadialGradient(0, -18, 8, 0, -24, 92);
      g.addColorStop(0, 'rgba(56, 189, 248, 0.24)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      this.laptopGlow = g;
      this.gradientCtx = ctx;
    }
    return this.laptopGlow;
  }

  _drawWorkingLaptop(cx, cy, t, alpha, glowPx) {
    const ctx = this.ctx;
    const lidClose = this.cur.lidClose;
    const motion = this._reducedMotion() ? 0.25 : 1;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalAlpha = alpha;

    ctx.fillStyle = this._laptopGlowGradient(ctx);
    ctx.globalAlpha = alpha * (1 - lidClose * 0.8);
    ctx.beginPath();
    ctx.arc(0, -18, 92, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = alpha;

    // Tampa (fecha a partir da dobradiça quando a tarefa termina).
    const lidW = 114;
    const lidH = 66 * (1 - lidClose * 0.9);
    const lidY = -lidH - 4;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = glowPx * 0.7;
    ctx.fillStyle = '#071426';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    roundedRect(ctx, -lidW / 2, lidY, lidW, lidH, Math.min(8, lidH / 2));
    ctx.fill();
    ctx.stroke();

    if (lidClose < 0.55) {
      // Linhas de código digitadas + cursor piscante.
      ctx.shadowBlur = glowPx * 0.3;
      ctx.globalAlpha = alpha * (1 - lidClose * 1.8);
      for (let i = 0; i < 4; i++) {
        const prog = ((t * 0.8 * motion + i * 0.31) % 1);
        const barW = 18 + Math.min(1, prog * 1.4) * (lidW - 44) * (i % 2 ? 0.72 : 1);
        const y = lidY + 13 + i * 13 * (lidH / 66);
        ctx.fillStyle = CODE_LINE_COLORS[i];
        roundedRect(ctx, -lidW / 2 + 12 + (i === 2 ? 10 : 0), y, barW, 5, 2.5);
        ctx.fill();
      }
      if (Math.sin(t * TAU * 1.6) > 0) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(lidW / 2 - 22, lidY + 51 * (lidH / 66), 4, 7);
      }
      ctx.globalAlpha = alpha;
    }

    // Base com teclado.
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = glowPx * 0.5;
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

    const typing = lidClose < 0.3 ? 1 - lidClose / 0.3 : 0;
    const leftTap = Math.max(0, Math.sin(t * TAU * 1.75)) * typing * motion;
    const rightTap = Math.max(0, Math.sin(t * TAU * 1.75 + Math.PI)) * typing * motion;

    ctx.shadowBlur = 0;
    for (let row = 0; row < 2; row++) {
      const ky = 5 + row * 9;
      for (let col = -4; col <= 4; col++) {
        const kx = col * 13 - 5;
        // Tecla acende quando a patinha encosta.
        const lit = (col < 0 && row === 1 && col === -2 && leftTap < 0.15 && typing > 0) ||
          (col > 0 && row === 1 && col === 2 && rightTap < 0.15 && typing > 0);
        ctx.fillStyle = lit ? 'rgba(186, 230, 253, 0.9)' : 'rgba(125, 211, 252, 0.35)';
        roundedRect(ctx, kx, ky, 10, 5, 1.5);
        ctx.fill();
      }
    }

    // Patinhas digitando (alternadas).
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = glowPx * 0.6;
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.ellipse(-30 + Math.sin(t * 5.5) * 4 * motion, 15 - leftTap * 12, 13, 9, -0.18, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(30 + Math.cos(t * 5.5) * 4 * motion, 15 - rightTap * 12, 13, 9, 0.18, 0, TAU);
    ctx.fill();

    ctx.restore();
  }

  _drawThoughtCloud(cx, cy, t, alpha, glowPx) {
    const ctx = this.ctx;
    const grow = 0.8 + 0.2 * alpha;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(grow, grow);
    ctx.globalAlpha = alpha;
    ctx.shadowColor = '#38bdf8';
    ctx.shadowBlur = glowPx * 0.9;
    ctx.fillStyle = '#bae6fd';

    const bob1 = Math.sin(t * 2.4) * 2.5;
    const bob2 = Math.sin(t * 2.4 + 0.8) * 2.5;
    ctx.beginPath();
    ctx.arc(-46, 44 + bob1, 5, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-32, 30 + bob2, 8.5, 0, TAU);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(-22, 4, 17, 0, TAU);
    ctx.arc(-4, -10, 21, 0, TAU);
    ctx.arc(18, -4, 18, 0, TAU);
    ctx.arc(26, 8, 14, 0, TAU);
    ctx.arc(2, 10, 17, 0, TAU);
    ctx.fill();

    // Três pontinhos que acendem em sequência.
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#0369a1';
    for (let i = 0; i < 3; i++) {
      const phase = (t * 1.4 - i * 0.22) % 1;
      const lift = phase < 0.35 ? Math.sin((phase / 0.35) * Math.PI) : 0;
      ctx.globalAlpha = alpha * (0.55 + 0.45 * lift);
      ctx.beginPath();
      ctx.arc(-12 + i * 13, 3 - lift * 4.5, 3.3, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawReconnectDots(cx, cy, t, alpha, color) {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = color;
    for (let i = 0; i < 3; i++) {
      const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * TAU * 1.2 - i * 0.9));
      ctx.globalAlpha = alpha * a * 0.8;
      ctx.beginPath();
      ctx.arc(cx + (i - 1) * 12, cy, 3, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawOfflineGlyph(cx, cy, alpha) {
    // Pequeno sinal de Wi-Fi riscado, em âmbar discreto.
    const ctx = this.ctx;
    ctx.save();
    ctx.globalAlpha = alpha * 0.8;
    ctx.strokeStyle = '#f59e0b';
    ctx.fillStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    for (let i = 1; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy + 6, 7 * i, Math.PI * 1.25, Math.PI * 1.75);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy + 6, 2.2, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy - 10);
    ctx.lineTo(cx + 12, cy + 10);
    ctx.stroke();
    ctx.restore();
  }

  // ---------- DOM (só quando muda) ----------

  _updateDom(s, vis, time) {
    if (this.vuFill && time - this.lastVuAt >= 0.1) {
      const lvl = vis.expression === 'speaking' ? this.speechEnv * 0.9 : this.micLevel;
      const pct = Math.max(0, Math.min(100, Math.round(lvl * 100)));
      if (Math.abs(pct - this.lastVuPct) >= 3 || (pct === 0 && this.lastVuPct !== 0)) {
        this.vuFill.style.width = `${pct}%`;
        this.lastVuPct = pct;
      }
      this.lastVuAt = time;
    }

    if (this.statusEl) {
      let text = '';
      if (vis.expression === 'offline') text = 'Sem conexão com a internet';
      else if (vis.expression === 'error') text = s.errorMessage || 'Algo deu errado. Toque para tentar de novo.';
      else if (vis.expression === 'reconnecting') text = 'Reconectando...';
      if (this.lab) text = '';
      if (text !== this.lastStatusText) {
        this.statusEl.textContent = text;
        this.statusEl.classList.toggle('hidden', !text);
        this.lastStatusText = text;
      }
    }
  }

  // Modo automático: se o aparelho não acompanha, baixa para o perfil equilibrado.
  _watchPerformance(dt, measuredFps) {
    if (this.prefs.perfMode !== 'auto' || this.downgraded) return;
    const wanted = this.stats.requestedFps;
    if (wanted >= 30 && measuredFps > 0 && measuredFps < wanted * 0.6) {
      this.slowFor += dt;
      if (this.slowFor > 4) {
        this.downgraded = true;
        this.needsResize = true;
        this.log('AMOLED', 'Aparelho lento: animação passou para o perfil equilibrado.', 'warn');
      }
    } else {
      this.slowFor = Math.max(0, this.slowFor - dt);
    }
  }
}
