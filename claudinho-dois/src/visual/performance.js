// Perfis gráficos, FPS adaptativo por estado e limite de resolução física para celulares antigos.

export const VISUAL_PERF_MODES = Object.freeze({
  AUTO: 'auto',
  ECONOMY: 'economy',
  BALANCED: 'balanced',
  HIGH: 'high',
});

const MODE_FPS_LIMITS = Object.freeze({
  economy: 24,
  balanced: 30,
  high: 60,
  auto: 60,
});

const MODE_DPR_LIMITS = Object.freeze({
  economy: 1.25,
  balanced: 1.5,
  high: 2,
  auto: 2,
});

export function getVisualFPS({
  state,
  mode = 'auto',
  transitioning = false,
  reducedMotion = false,
} = {}) {
  if (reducedMotion) return 12;

  let fps = 24;

  if (state === 'sleeping') {
    fps = 12;
  } else if (transitioning) {
    fps = 60;
  } else if (state === 'idle' || state === 'normal') {
    fps = 20;
  } else if (
    state === 'speaking' ||
    state === 'listening' ||
    state === 'working' ||
    state === 'thinking' ||
    state === 'waking'
  ) {
    fps = 30;
  }

  return Math.min(fps, MODE_FPS_LIMITS[mode] || MODE_FPS_LIMITS.auto);
}

export function getMaxDPR(mode = 'auto', reducedMotion = false) {
  if (reducedMotion) return 1.5;
  return MODE_DPR_LIMITS[mode] || MODE_DPR_LIMITS.auto;
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
