// Deslocamento periódico sutil (pixel-shift) para reduzir retenção prolongada dos mesmos pixels luminosos.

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

const ZERO_SHIFT = { x: 0, y: 0 };

export function getPixelShift(time, enabled = true) {
  if (!enabled) return ZERO_SHIFT;

  const period = 300;
  const index = Math.floor(time / period) % POSITIONS.length;
  const previous = POSITIONS[(index + POSITIONS.length - 1) % POSITIONS.length];
  const next = POSITIONS[index];

  const p = Math.min(1, (time % period) / 5);
  const eased = p * p * (3 - 2 * p);

  return {
    x: previous[0] + (next[0] - previous[0]) * eased,
    y: previous[1] + (next[1] - previous[1]) * eased,
  };
}
