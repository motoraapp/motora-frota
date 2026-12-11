// Animação sincronizada de sono: ciclo respiratório suave de 4 segundos para olhos, gotinha e Zzz.

export function getSleepAnimation(time) {
  const cycle = (time * Math.PI * 2) / 4;
  const breath = (Math.sin(cycle) + 1) / 2;

  return {
    eyeWidth: 74 + breath * 4,
    eyeOffsetY: Math.sin(cycle) * 2.5,
    bubbleScale: 0.65 + breath * 0.45,
    bubbleOffsetY: -breath * 7,
    bubbleOpacity: 0.25 + breath * 0.22,
    glow: 8 + breath * 3,
  };
}

export function getSleepZzz(time, index) {
  const progress = (time / 4 + index / 3) % 1;

  return {
    x: progress * 23,
    y: -progress * 54,
    opacity: Math.sin(progress * Math.PI) * 0.75,
    size: 12 + progress * 12,
  };
}
