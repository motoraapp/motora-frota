// Testes do motor visual do Claudinho Dois (Node puro, sem navegador).
// Rodar: node --test claudinho-dois/tests/visual.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';

import { AnimationClock, smooth } from '../src/visual/animation-clock.js';
import { getVisualFPS, getMaxDPR } from '../src/visual/performance.js';
import { BlinkController } from '../src/visual/blink.js';
import { roundedRect, resizeCanvas } from '../src/visual/canvas.js';
import { resolveVisualState } from '../src/visual/state-resolver.js';
import { getPixelShift } from '../src/visual/pixel-shift.js';
import { getSleepAnimation } from '../src/visual/sleep-animation.js';
import { EyesRenderer, LAB_EXPRESSIONS, resolvePerfMode, detectLowEndDevice } from '../src/ui/eyes.js';
import { sanitizeVisualPrefs, loadVisualPrefs, saveVisualPrefs, TRANSITION_TOUR } from '../src/ui/visual-settings.js';

// ---------- utilidades de teste ----------

function fakeCtx() {
  const calls = { fill: 0, stroke: 0, arcTo: 0, roundRect: 0, fillText: 0 };
  const ctx = new Proxy(
    { calls, globalAlpha: 1 },
    {
      get(target, prop) {
        if (prop in target) return target[prop];
        if (prop === 'createRadialGradient') return () => ({ addColorStop() {} });
        return (...args) => {
          if (prop in calls) calls[prop]++;
          return args;
        };
      },
      set(target, prop, value) {
        target[prop] = value;
        return true;
      },
    }
  );
  return ctx;
}

function fakeCanvas(size = 384) {
  const ctx = fakeCtx();
  return {
    width: 384,
    height: 384,
    ctx,
    getContext: () => ctx,
    getBoundingClientRect: () => ({ width: size, height: size, left: 0, top: 0 }),
  };
}

function makeRenderer(stateOverrides = {}, opts = {}) {
  const state = {
    uiState: 'idle',
    isSpeaking: false,
    alwaysListening: false,
    screenSleeping: false,
    listenMode: 'continuous',
    inConversation: true,
    isWorkingOnTask: false,
    lastTaskOutcome: null,
    online: true,
    ...stateOverrides,
  };
  const canvas = fakeCanvas();
  const r = new EyesRenderer({
    canvas,
    getState: () => state,
    getAnalyser: () => null,
    getOutputAnalyser: opts.getOutputAnalyser || (() => null),
    // Perfil fixo: "auto" depende dos núcleos da máquina (o GitHub tem 4 e cairia no Econômico).
    prefs: { pixelShift: false, perfMode: 'high', ...(opts.prefs || {}) },
  });
  let time = 0;
  const step = (seconds, fps = 60) => {
    const dt = 1 / fps;
    const n = Math.round(seconds * fps);
    for (let i = 0; i < n; i++) {
      time += dt;
      r._frame({ time, dt, measuredFps: fps });
    }
  };
  step(0.5);
  return { r, state, step, canvas };
}

// ---------- motor de tempo ----------

test('smooth() dá o mesmo resultado em 30, 60 e 120 Hz (não depende da taxa de quadros)', () => {
  const run = (hz) => {
    let v = 0;
    for (let i = 0; i < hz; i++) v = smooth(v, 100, 8, 1 / hz);
    return v;
  };
  const a = run(30);
  const b = run(60);
  const c = run(120);
  assert.ok(Math.abs(a - b) < 1e-9 && Math.abs(b - c) < 1e-9, `${a} ${b} ${c}`);
});

test('AnimationClock limita o deltaTime a 0,15 s ao voltar do segundo plano', () => {
  const frames = [];
  let cb = null;
  globalThis.requestAnimationFrame = (f) => {
    cb = f;
    return 1;
  };
  globalThis.cancelAnimationFrame = () => {};
  const clock = new AnimationClock((f) => frames.push(f), () => 30);
  clock.start();
  cb(1000);
  cb(1034);
  cb(6034); // 5 s parado
  clock.stop();
  assert.equal(frames.length, 3);
  assert.equal(frames[2].dt, 0.15);
});

test('AnimationClock respeita o FPS pedido mesmo com tela de 120 Hz', () => {
  let cb = null;
  globalThis.requestAnimationFrame = (f) => {
    cb = f;
    return 1;
  };
  globalThis.cancelAnimationFrame = () => {};
  let renders = 0;
  const clock = new AnimationClock(() => renders++, () => 12);
  clock.start();
  for (let t = 0; t <= 2000; t += 1000 / 120) cb(t);
  clock.stop();
  // ~12 por segundo em 2 s (mais o quadro inicial)
  assert.ok(renders >= 22 && renders <= 27, `renders=${renders}`);
});

test('FPS adaptativo: dormindo 12, ocioso 20, conversando 30, transição 60 e redução de movimento 12', () => {
  assert.equal(getVisualFPS({ state: 'sleeping' }), 12);
  assert.equal(getVisualFPS({ state: 'idle' }), 20);
  assert.equal(getVisualFPS({ state: 'speaking' }), 30);
  assert.equal(getVisualFPS({ state: 'idle', transitioning: true }), 60);
  assert.equal(getVisualFPS({ state: 'idle', transitioning: true, mode: 'economy' }), 24);
  assert.equal(getVisualFPS({ state: 'speaking', reducedMotion: true }), 12);
});

test('perfis gráficos limitam a resolução física (DPR)', () => {
  assert.ok(getMaxDPR('economy') < getMaxDPR('balanced'));
  assert.ok(getMaxDPR('balanced') < getMaxDPR('high'));
  assert.equal(resolvePerfMode('auto', { lowEnd: true }), 'balanced');
  assert.equal(resolvePerfMode('auto', { lowEnd: false }), 'high');
  assert.equal(resolvePerfMode('economy', { lowEnd: false }), 'economy');
});

test('Galaxy J7 Prime e aparelhos com pouca memória são tratados como fracos', () => {
  assert.equal(detectLowEndDevice({ userAgent: 'Mozilla/5.0 (Linux; Android 8.1.0; SM-G610M)', hardwareConcurrency: 8 }), true);
  assert.equal(detectLowEndDevice({ deviceMemory: 2, hardwareConcurrency: 8, userAgent: '' }), true);
  assert.equal(detectLowEndDevice({ deviceMemory: 8, hardwareConcurrency: 8, userAgent: 'Desktop' }), false);
});

// ---------- piscadas ----------

test('piscada dura entre 0,14 e 0,22 s, fecha e reabre sem depender de FPS', () => {
  const b = new BlinkController();
  b.nextBlink = 1;
  const seen = [];
  const orig = Math.random;
  Math.random = () => 0.5; // sem piscada dupla (sorteada em 15% das vezes; medida no teste seguinte)
  try {
    for (let t = 0; t < 1.5; t += 0.005) seen.push([t, b.update(t, true)]);
  } finally {
    Math.random = orig;
  }
  const closed = seen.filter(([, v]) => v > 0.05);
  assert.ok(closed.length > 0, 'piscou');
  const dur = closed[closed.length - 1][0] - closed[0][0];
  assert.ok(dur > 0.08 && dur < 0.25, `duração ${dur}`);
  assert.ok(Math.max(...closed.map(([, v]) => v)) > 0.95, 'fecha quase totalmente');
});

test('piscada dupla acontece logo em seguida (0,12 s)', () => {
  const b = new BlinkController();
  b.nextBlink = 0;
  const orig = Math.random;
  Math.random = () => 0.01; // força piscada dupla
  try {
    let t = 0;
    let starts = 0;
    let prev = 0;
    for (; t < 0.8; t += 0.004) {
      const v = b.update(t, true);
      if (v > 0.05 && prev <= 0.05) starts++;
      prev = v;
    }
    assert.ok(starts >= 2, `piscadas=${starts}`);
  } finally {
    Math.random = orig;
  }
});

test('sem piscada enquanto dorme', () => {
  const b = new BlinkController();
  for (let t = 0; t < 10; t += 0.05) assert.equal(b.update(t, false), 0);
});

// ---------- Canvas ----------

test('roundedRect funciona sem ctx.roundRect (navegador antigo)', () => {
  const ctx = fakeCtx();
  delete ctx.roundRect;
  const plain = {
    calls: { arcTo: 0 },
    beginPath() {},
    moveTo() {},
    closePath() {},
    arcTo() {
      this.calls.arcTo++;
    },
  };
  roundedRect(plain, 0, 0, 68, 92, 34);
  assert.equal(plain.calls.arcTo, 4);
});

test('resizeCanvas usa o tamanho real e limita o devicePixelRatio', () => {
  globalThis.window = { devicePixelRatio: 3 };
  try {
    const c = fakeCanvas(360);
    const ctx = resizeCanvas(c, 1.5);
    assert.ok(ctx);
    assert.equal(c.width, 540); // 360 x 1,5 (e não 360 x 3)
    assert.equal(c.height, 540);
  } finally {
    delete globalThis.window;
  }
});

test('resizeCanvas devolve null quando o canvas está escondido (não desenha à toa)', () => {
  const c = fakeCanvas(0);
  assert.equal(resizeCanvas(c, 2), null);
});

// ---------- prioridades de estado ----------

test('acordado esperando a palavra de ativação fica de olhos abertos, sem nuvem de pensamento', () => {
  const v = resolveVisualState({ passiveWake: true, thinking: true, listening: true });
  assert.equal(v.expression, 'normal');
  assert.equal(v.asleep, false);
  assert.equal(v.showSleepEffects, false);
  assert.equal(v.showThoughtCloud, false);
});

test('a animação de dormir só aparece quando ele está dormindo de verdade', () => {
  assert.equal(resolveVisualState({ sleeping: true, passiveWake: true }).expression, 'sleeping');
  assert.equal(resolveVisualState({ sleeping: true }).showSleepEffects, true);
});

test('emoção não apaga o notebook de uma tarefa do Antigravity em andamento', () => {
  const v = resolveVisualState({ working: true, emotion: 'happy' });
  assert.equal(v.expression, 'happy');
  assert.equal(v.showLaptop, true);
});

test('falando durante tarefa: notebook continua visível (mais fraco)', () => {
  const v = resolveVisualState({ working: true, speaking: true });
  assert.equal(v.expression, 'speaking');
  assert.equal(v.showLaptop, true);
  assert.ok(v.laptopOpacity < 1);
});

test('pensamento comum da IA não mostra notebook', () => {
  const v = resolveVisualState({ thinking: true });
  assert.equal(v.showLaptop, false);
  assert.equal(v.showThoughtCloud, true);
});

test('erro tem prioridade sobre emoção e conversa', () => {
  assert.equal(resolveVisualState({ error: true, emotion: 'happy', speaking: true }).expression, 'error');
});

// ---------- renderizador ----------

test('BUG 11/12/2026: erro do app aparecia com olhos vermelhos de BRAVO; agora é âmbar e preocupado', () => {
  const { r, step } = makeRenderer({ uiState: 'error' });
  step(1.5);
  assert.equal(r.getStats().expression, 'error');
  assert.ok(r.cur.angry < 0.05, `angry=${r.cur.angry}`);
  // âmbar (#f59e0b): vermelho alto, verde médio, azul baixo
  assert.ok(r.cur.r > 200 && r.cur.g > 130 && r.cur.b < 60, `cor ${r.cur.r},${r.cur.g},${r.cur.b}`);
});

test('olhos felizes mudam de formato aos poucos (sem salto em happy > 0,55)', () => {
  const { r, step } = makeRenderer();
  r.setMood('happy', 5000);
  step(0.05);
  const mid = r.cur.happy;
  assert.ok(mid > 0.05 && mid < 0.7, `após 50 ms: ${mid}`);
  step(1);
  assert.ok(r.cur.happy > 0.95);
  r.setMood('normal');
  step(0.05);
  assert.ok(r.cur.happy > 0.3 && r.cur.happy < 0.95, `voltando: ${r.cur.happy}`);
});

test('corações aparecem com crossfade (não instantâneo)', () => {
  const { r, step } = makeRenderer();
  r.setMood('love', 5000);
  step(1 / 60);
  assert.ok(r.cur.heart > 0 && r.cur.heart < 0.3, `heart=${r.cur.heart}`);
  step(1);
  assert.ok(r.cur.heart > 0.95);
});

test('notebook entra e sai aos poucos', () => {
  const { r, state, step } = makeRenderer();
  state.isWorkingOnTask = true;
  step(0.1);
  assert.ok(r.cur.laptop > 0.05 && r.cur.laptop < 0.9, `entrando ${r.cur.laptop}`);
  step(2);
  assert.ok(r.cur.laptop > 0.95);
  state.isWorkingOnTask = false;
  step(0.1);
  assert.ok(r.cur.laptop > 0.1 && r.cur.laptop < 0.95, `saindo ${r.cur.laptop}`);
});

test('tarefa concluída só aparece quando o PC confirmou sucesso', () => {
  const ok = makeRenderer({ isWorkingOnTask: true });
  ok.step(1);
  ok.state.isWorkingOnTask = false;
  ok.state.lastTaskOutcome = { ok: true, at: Date.now() };
  ok.step(0.3);
  assert.equal(ok.r.getStats().expression, 'completed');

  const fail = makeRenderer({ isWorkingOnTask: true });
  fail.step(1);
  fail.state.isWorkingOnTask = false;
  fail.state.lastTaskOutcome = { ok: false, at: Date.now() };
  fail.step(0.3);
  assert.notEqual(fail.r.getStats().expression, 'completed');
});

test('fala para imediatamente quando é interrompida', () => {
  const { r, state, step } = makeRenderer({ uiState: 'speaking', isSpeaking: true });
  step(0.5);
  assert.ok(r.speechEnv > 0);
  state.isSpeaking = false;
  state.uiState = 'interrupted';
  step(1 / 60);
  assert.equal(r.speechEnv, 0);
  assert.equal(r.getStats().expression, 'interrupted');
});

test('fala segue o áudio real quando há analisador de saída', () => {
  let amp = 0;
  const analyser = {
    fftSize: 64,
    getFloatTimeDomainData(buf) {
      for (let i = 0; i < buf.length; i++) buf[i] = i % 2 ? amp : -amp;
    },
  };
  const { r, step } = makeRenderer({ uiState: 'speaking', isSpeaking: true }, { getOutputAnalyser: () => analyser });
  amp = 0.2;
  step(0.4);
  const loud = r.speechEnv;
  amp = 0.0;
  step(0.4);
  const quiet = r.speechEnv;
  assert.ok(loud > 0.6, `alto=${loud}`);
  assert.ok(quiet < loud * 0.3, `baixo=${quiet}`);
  assert.equal(r.getStats().audioSynced, true);
});

test('acordado esperando a palavra de ativação: olhos abertos mesmo transcrevendo; carinho alegra', () => {
  const { r, step } = makeRenderer({ listenMode: 'wake', inConversation: false, uiState: 'transcribing' });
  step(1);
  assert.equal(r.getStats().expression, 'normal');
  assert.ok(r.cur.sleepFx < 0.05, `sleepFx=${r.cur.sleepFx}`);
  r.pet();
  step(1);
  assert.equal(r.getStats().expression, 'happy');
});

test('carinho repetido vira corações', () => {
  const { r, step } = makeRenderer();
  assert.equal(r.pet(), 'happy');
  step(0.5);
  assert.equal(r.pet(), 'love');
});

test('acordar dissolve os Zzz aos poucos e passa pelo estado "acordando"', () => {
  const { r, state, step } = makeRenderer({ screenSleeping: true });
  step(3);
  assert.ok(r.cur.sleepFx > 0.9);
  state.screenSleeping = false;
  state.uiState = 'listening';
  step(0.1);
  assert.equal(r.getStats().expression, 'waking');
  assert.ok(r.cur.sleepFx > 0.3 && r.cur.sleepFx < 1, `zzz ${r.cur.sleepFx}`);
  step(2);
  assert.equal(r.getStats().expression, 'listening');
});

test('sono: respiração de ~4 s sincroniza olhos e bolha', () => {
  const a = getSleepAnimation(0);
  const b = getSleepAnimation(4);
  assert.ok(Math.abs(a.eyeWidth - b.eyeWidth) < 1e-9);
  const top = getSleepAnimation(1); // pico do ciclo
  assert.ok(top.bubbleScale > a.bubbleScale && top.eyeWidth > a.eyeWidth);
});

test('laboratório mostra as 18 expressões sem consultar o estado real nem o áudio', () => {
  assert.equal(LAB_EXPRESSIONS.length, 18);
  let stateReads = 0;
  let outReads = 0;
  const canvas = fakeCanvas();
  const r = new EyesRenderer({
    canvas,
    getState: () => {
      stateReads++;
      return {};
    },
    getOutputAnalyser: () => {
      outReads++;
      return null;
    },
    prefs: { pixelShift: false },
  });
  let time = 0;
  for (const [name] of LAB_EXPRESSIONS) {
    r.setLab(name);
    for (let i = 0; i < 240; i++) {
      time += 1 / 60;
      r._frame({ time, dt: 1 / 60, measuredFps: 60 });
    }
  }
  assert.equal(outReads, 0);
  assert.ok(stateReads > 0); // getState é lido, mas não decide nada no laboratório
  r.clearLab();
  assert.equal(r.getLabState(), null);
  assert.equal(r.canvas, canvas);
});

test('laboratório: expressão final de cada estado é a esperada', () => {
  const expected = {
    normal: 'normal', listening: 'listening', thinking: 'thinking', speaking: 'speaking', happy: 'happy',
    love: 'love', surprised: 'surprised', sleepy: 'sleepy', confused: 'confused', angry: 'angry',
    sleeping: 'sleeping', working: 'working', waking: 'listening', interrupted: 'interrupted',
    reconnecting: 'reconnecting', offline: 'offline', error: 'error', completed: 'completed',
  };
  const canvas = fakeCanvas();
  const r = new EyesRenderer({ canvas, getState: () => ({}), prefs: { pixelShift: false } });
  let time = 0;
  for (const [name] of LAB_EXPRESSIONS) {
    r.setLab(name);
    for (let i = 0; i < 150; i++) {
      time += 1 / 60;
      r._frame({ time, dt: 1 / 60, measuredFps: 60 });
    }
    assert.equal(r.getStats().expression, expected[name], name);
  }
});

test('surpreso fica de olhos fixos (sem piscar) no primeiro 1,5 s', () => {
  const { r, step } = makeRenderer();
  r.blink.nextBlink = 0; // piscada "vencida"
  r.setMood('surprised', 4000);
  let maxBlink = 0;
  for (let i = 0; i < 80; i++) {
    step(1 / 60);
    maxBlink = Math.max(maxBlink, r.blinkVal);
  }
  assert.equal(maxBlink, 0);
});

test('falando estabiliza em ~30 FPS (movimento da fala não é tratado como transição)', () => {
  const { r, step } = makeRenderer({ uiState: 'speaking', isSpeaking: true });
  r.blink.reset(1e9); // piscada (sorteada) também sobe para 60 FPS por ~0,2 s; fora da medida
  step(0.2);
  assert.equal(r._requestedFps(), 60); // logo após trocar de expressão
  step(2);
  assert.equal(r._requestedFps(), 30);
});

test('redução de movimento: FPS baixo e quase nenhum balanço', () => {
  const { r, step } = makeRenderer({}, { prefs: { reducedMotion: 'on' } });
  step(3);
  assert.equal(r._requestedFps(), 12);
  assert.ok(Math.abs(r.cur.bounce) < 1, `bounce=${r.cur.bounce}`);
});

test('canvas escondido (configurações abertas) não desenha e pede FPS mínimo', () => {
  const { r, canvas, step } = makeRenderer();
  canvas.getBoundingClientRect = () => ({ width: 0, height: 0 });
  r.needsResize = true;
  const before = canvas.ctx.calls.fill;
  step(1);
  assert.equal(canvas.ctx.calls.fill, before);
  assert.equal(r._requestedFps(), 10);
});

test('deslocamento de pixels: no máximo 2 px e desligável', () => {
  for (let t = 0; t < 3000; t += 7) {
    const s = getPixelShift(t, true);
    assert.ok(Math.abs(s.x) <= 2 && Math.abs(s.y) <= 2);
  }
  const off = getPixelShift(1234, false);
  assert.deepEqual([off.x, off.y], [0, 0]);
});

// ---------- preferências ----------

test('preferências visuais inválidas voltam ao padrão seguro', () => {
  const p = sanitizeVisualPrefs({ perfMode: 'turbo', eyeBrightness: 9, glow: -1, reducedMotion: 'x', pixelShift: 'sim' });
  assert.deepEqual(p, { perfMode: 'auto', eyeBrightness: 1, glow: 0, reducedMotion: 'auto', pixelShift: true });
});

test('preferências visuais persistem no aparelho', () => {
  const mem = new Map();
  const storage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)) };
  saveVisualPrefs(storage, { perfMode: 'economy', eyeBrightness: 0.6, glow: 0.5, reducedMotion: 'on', pixelShift: false });
  assert.deepEqual(loadVisualPrefs(storage), { perfMode: 'economy', eyeBrightness: 0.6, glow: 0.5, reducedMotion: 'on', pixelShift: false });
});

test('passeio de transições só usa estados existentes', () => {
  const names = new Set(LAB_EXPRESSIONS.map(([n]) => n));
  for (const n of TRANSITION_TOUR) assert.ok(names.has(n), n);
});
