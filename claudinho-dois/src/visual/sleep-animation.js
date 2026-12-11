// Animação sincronizada de sono: ciclo respiratório suave de 4 segundos para olhos, bolha e Zzz.
// Aceita um objeto `out` para reutilizar memória no loop de renderização (sem alocar por quadro).

export const SLEEP_CYCLE_SECONDS = 4;

export function getSleepAnimation(time, out = {}) {
  const cycle = (time * Math.PI * 2) / SLEEP_CYCLE_SECONDS;
  const breath = (Math.sin(cycle) + 1) / 2;
  out.breath = breath;
  out.eyeWidth = 74 + breath * 4;
  out.eyeOffsetY = Math.sin(cycle) * 2.5;
  out.bubbleScale = 0.65 + breath * 0.45;
  out.bubbleOffsetY = -breath * 7;
  out.bubbleOpacity = 0.25 + breath * 0.22;
  out.glow = 8 + breath * 3;
  return out;
}

export function getSleepZzz(time, index, out = {}) {
  const progress = (time / SLEEP_CYCLE_SECONDS + index / 3) % 1;
  out.progress = progress;
  out.x = progress * 23;
  out.y = -progress * 54;
  out.opacity = Math.sin(progress * Math.PI) * 0.75;
  out.size = 12 + progress * 12;
  return out;
}
