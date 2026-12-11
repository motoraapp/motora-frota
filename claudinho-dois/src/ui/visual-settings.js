// Preferências de aparência/animação (persistidas no aparelho) e Laboratório de expressões.
// O laboratório só muda o desenho dos olhos: não chama IA, não manda comando ao PC e não mexe em
// microfone, voz ou dispositivos.

import { DEFAULT_VISUAL_PREFS, LAB_EXPRESSIONS } from './eyes.js';

export const VISUAL_PREFS_KEY = 'claudinho_visual_prefs';

const PERF_MODES = new Set(['auto', 'economy', 'balanced', 'high']);
const RM_MODES = new Set(['auto', 'on', 'off']);

// Passeio pelas transições pedidas (cada passo mostra a passagem do anterior para o seguinte).
export const TRANSITION_TOUR = Object.freeze([
  'normal', 'listening', 'thinking', 'speaking', 'listening', 'interrupted', 'normal',
  'happy', 'normal', 'love', 'normal', 'angry', 'normal', 'confused', 'normal', 'surprised',
  'normal', 'sleepy', 'sleeping', 'waking', 'thinking', 'working', 'speaking', 'working',
  'completed', 'normal', 'error', 'reconnecting', 'normal', 'offline', 'normal',
]);

function clampNum(v, min, max, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function sanitizeVisualPrefs(raw) {
  const p = raw && typeof raw === 'object' ? raw : {};
  return {
    perfMode: PERF_MODES.has(p.perfMode) ? p.perfMode : DEFAULT_VISUAL_PREFS.perfMode,
    eyeBrightness: clampNum(p.eyeBrightness, 0.4, 1, DEFAULT_VISUAL_PREFS.eyeBrightness),
    glow: clampNum(p.glow, 0, 1.5, DEFAULT_VISUAL_PREFS.glow),
    reducedMotion: RM_MODES.has(p.reducedMotion) ? p.reducedMotion : DEFAULT_VISUAL_PREFS.reducedMotion,
    pixelShift: typeof p.pixelShift === 'boolean' ? p.pixelShift : DEFAULT_VISUAL_PREFS.pixelShift,
  };
}

export function loadVisualPrefs(storage) {
  try {
    const raw = storage ? storage.getItem(VISUAL_PREFS_KEY) : null;
    return sanitizeVisualPrefs(raw ? JSON.parse(raw) : null);
  } catch (_) {
    return sanitizeVisualPrefs(null);
  }
}

export function saveVisualPrefs(storage, prefs) {
  const clean = sanitizeVisualPrefs(prefs);
  try {
    if (storage) storage.setItem(VISUAL_PREFS_KEY, JSON.stringify(clean));
  } catch (_) {}
  return clean;
}

const $ = (id) => document.getElementById(id);

export function initVisualSettings({ eyes, storage, log = () => {} }) {
  let prefs = loadVisualPrefs(storage);
  eyes.setPrefs(prefs);

  const perf = $('visPerfMode');
  const bright = $('visEyeBrightness');
  const brightVal = $('visEyeBrightnessVal');
  const glow = $('visGlow');
  const glowVal = $('visGlowVal');
  const rm = $('visReducedMotion');
  const shift = $('visPixelShift');

  const apply = (partial) => {
    prefs = saveVisualPrefs(storage, { ...prefs, ...partial });
    eyes.setPrefs(prefs);
    sync();
  };

  function sync() {
    if (perf) perf.value = prefs.perfMode;
    if (bright) bright.value = String(Math.round(prefs.eyeBrightness * 100));
    if (brightVal) brightVal.textContent = `${Math.round(prefs.eyeBrightness * 100)}%`;
    if (glow) glow.value = String(Math.round(prefs.glow * 100));
    if (glowVal) glowVal.textContent = `${Math.round(prefs.glow * 100)}%`;
    if (rm) rm.value = prefs.reducedMotion;
    if (shift) shift.checked = prefs.pixelShift;
  }
  sync();

  perf?.addEventListener('change', () => {
    apply({ perfMode: perf.value });
    log('AMOLED', `Perfil de desempenho: ${perf.options[perf.selectedIndex]?.text || perf.value}`, 'sys');
  });
  bright?.addEventListener('input', () => apply({ eyeBrightness: Number(bright.value) / 100 }));
  glow?.addEventListener('input', () => apply({ glow: Number(glow.value) / 100 }));
  rm?.addEventListener('change', () => apply({ reducedMotion: rm.value }));
  shift?.addEventListener('change', () => apply({ pixelShift: shift.checked }));

  // ----- Laboratório -----
  const labCanvas = $('labCanvas');
  const labSelect = $('labExpression');
  const labPlay = $('labPlay');
  const labTour = $('labTour');
  const labExit = $('labExit');
  const labStats = $('labStats');
  const labStage = $('labStage');
  let statsTimer = null;

  if (labSelect && !labSelect.options.length) {
    for (const [name, label] of LAB_EXPRESSIONS) {
      const opt = document.createElement('option');
      opt.value = name;
      opt.textContent = label;
      labSelect.appendChild(opt);
    }
  }

  const labelOf = (name) => (LAB_EXPRESSIONS.find(([n]) => n === name) || [name, name])[1];

  function showStats() {
    if (!labStats) return;
    const st = eyes.getStats();
    const lab = eyes.getLabState();
    const fps = st.measuredFps ? st.measuredFps.toFixed(1) : '—';
    labStats.textContent =
      `${lab ? labelOf(lab.name) : 'Estado real'} · FPS medido ${fps} (alvo ${st.requestedFps}) · ` +
      `perfil ${st.perfMode} · ${st.canvasPx}px (DPR ${st.dpr})`;
  }

  function startStats() {
    if (statsTimer) return;
    showStats();
    statsTimer = setInterval(showStats, 500);
  }

  function stopStats() {
    if (statsTimer) clearInterval(statsTimer);
    statsTimer = null;
  }

  function setActiveUI(active) {
    labStage?.classList.toggle('lab-active', active);
    if (labExit) labExit.disabled = !active;
  }

  function enterLab(name) {
    eyes.setLab(name, { canvas: labCanvas });
    setActiveUI(true);
    startStats();
  }

  function exitLab() {
    if (!eyes.getLabState()) {
      stopStats();
      setActiveUI(false);
      return;
    }
    eyes.clearLab(); // volta ao estado real do app e ao canvas principal
    stopStats();
    setActiveUI(false);
    if (labStats) labStats.textContent = 'Laboratório desligado — olhinhos mostrando o estado real.';
  }

  labSelect?.addEventListener('change', () => enterLab(labSelect.value));
  labPlay?.addEventListener('click', () => enterLab(labSelect ? labSelect.value : 'normal'));
  labTour?.addEventListener('click', () => {
    eyes.playLabSequence(TRANSITION_TOUR, 2.6, { canvas: labCanvas });
    setActiveUI(true);
    startStats();
  });
  labExit?.addEventListener('click', exitLab);
  setActiveUI(false);

  return { exitLab, getPrefs: () => ({ ...prefs }) };
}
