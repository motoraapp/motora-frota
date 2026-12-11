// Interpolação exponencial de expressões, transição de cores sem alocar objetos por frame e crossfade limpo.

import { smooth } from './animation-clock.js';

export function interpolateExpression(current, target, dt, speed = 12) {
  for (const key in target) {
    if (!Object.prototype.hasOwnProperty.call(target, key)) continue;
    const targetVal = target[key];
    if (typeof targetVal === 'number' && Number.isFinite(targetVal)) {
      const previous = Number.isFinite(current[key]) ? current[key] : targetVal;
      current[key] = smooth(previous, targetVal, speed, dt);
    }
  }
  return current;
}

export function drawCrossfade(ctx, previousDraw, nextDraw, progress) {
  const p = Math.max(0, Math.min(1, progress));

  if (p < 0.995) {
    ctx.save();
    try {
      ctx.globalAlpha *= 1 - p;
      previousDraw();
    } finally {
      ctx.restore();
    }
  }

  if (p > 0.005) {
    ctx.save();
    try {
      ctx.globalAlpha *= p;
      nextDraw();
    } finally {
      ctx.restore();
    }
  }
}

const COLOR_RGB_CACHE = new Map();

function hexToRgb(hex) {
  let cached = COLOR_RGB_CACHE.get(hex);
  if (cached) return cached;
  const clean = String(hex || '#38bdf8').replace('#', '');
  const num = parseInt(clean.length === 3
    ? clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2]
    : clean, 16);
  cached = Number.isFinite(num)
    ? [(num >> 16) & 255, (num >> 8) & 255, num & 255]
    : [56, 189, 248];
  COLOR_RGB_CACHE.set(hex, cached);
  return cached;
}

export function mixColors(hexA, hexB, t) {
  const p = Math.max(0, Math.min(1, t));
  if (p <= 0.01 || hexA === hexB) return hexA;
  if (p >= 0.99) return hexB;
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(a[0] + (b[0] - a[0]) * p);
  const g = Math.round(a[1] + (b[1] - a[1]) * p);
  const bl = Math.round(a[2] + (b[2] - a[2]) * p);
  return `rgb(${r}, ${g}, ${bl})`;
}
