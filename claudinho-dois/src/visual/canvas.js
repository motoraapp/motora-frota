// Utilitários de Canvas 2D com coordenadas lógicas de 384x384, DPR adaptativo e fallback de roundRect.

export const LOGICAL_SIZE = 384;

export function resizeCanvas(canvas, maxDPR = 2) {
  if (!canvas || typeof canvas.getBoundingClientRect !== 'function') {
    return null;
  }

  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) {
    return null;
  }

  const deviceDpr = typeof window !== 'undefined' ? (window.devicePixelRatio || 1) : 1;
  const dpr = Math.max(1, Math.min(deviceDpr, maxDPR));
  const size = Math.max(1, Math.round(Math.min(rect.width, rect.height) * dpr));

  if (canvas.width !== size) {
    canvas.width = size;
  }
  if (canvas.height !== size) {
    canvas.height = size;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const scale = size / LOGICAL_SIZE;
  if (typeof ctx.setTransform === 'function') {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }
  return ctx;
}

export function roundedRect(ctx, x, y, w, h, radius) {
  const safeW = Math.max(0.01, w);
  const safeH = Math.max(0.01, h);
  const r = Math.max(0, Math.min(radius, safeW / 2, safeH / 2));

  ctx.beginPath();

  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, safeW, safeH, r);
    return;
  }

  ctx.moveTo(x + r, y);
  ctx.arcTo(x + safeW, y, x + safeW, y + safeH, r);
  ctx.arcTo(x + safeW, y + safeH, x, y + safeH, r);
  ctx.arcTo(x, y + safeH, x, y, r);
  ctx.arcTo(x, y, x + safeW, y, r);
  ctx.closePath();
}
