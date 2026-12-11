// Deslocamento periódico sutil (pixel-shift) para reduzir a permanência dos mesmos pixels luminosos.
// Ajuda, mas NÃO elimina o risco de burn-in em telas AMOLED.

const POSITIONS = [
  [0, 0],
  [2, 0],
  [2, 2],
  [0, 2],
  [-2, 2],
  [-2, 0],
  [-2, -2],
  [0, -2],
  [2, -2],
];

export const PIXEL_SHIFT_PERIOD = 300; // segundos em cada posição
const MOVE_SECONDS = 5; // deslocamento lento, imperceptível

export function getPixelShift(time, enabled = true, out = { x: 0, y: 0 }) {
  if (!enabled) {
    out.x = 0;
    out.y = 0;
    return out;
  }
  const index = Math.floor(time / PIXEL_SHIFT_PERIOD) % POSITIONS.length;
  const previous = POSITIONS[(index + POSITIONS.length - 1) % POSITIONS.length];
  const next = POSITIONS[index];
  const p = Math.min(1, (time % PIXEL_SHIFT_PERIOD) / MOVE_SECONDS);
  const eased = p * p * (3 - 2 * p);
  out.x = previous[0] + (next[0] - previous[0]) * eased;
  out.y = previous[1] + (next[1] - previous[1]) * eased;
  return out;
}
