// Resolvedor determinístico que separa Estado Operacional, Estado Emocional e Atividade Externa.
// Garante que sono prevaleça sobre escuta passiva e emoções não apaguem tarefas externas em andamento.

const VALID_EMOTIONS = new Set([
  'happy',
  'love',
  'surprised',
  'sleepy',
  'confused',
  'angry',
  'completed',
]);

export function resolveVisualState({
  sleeping = false,
  passiveWake = false,
  speaking = false,
  listening = false,
  thinking = false,
  working = false,
  waking = false,
  reconnecting = false,
  interrupted = false,
  offline = false,
  error = false,
  emotion = null,
} = {}) {
  let expression = 'normal';
  const validEmotion = VALID_EMOTIONS.has(emotion) ? emotion : null;

  if (sleeping) {
    expression = 'sleeping';
  } else if (error) {
    expression = 'error';
  } else if (offline) {
    expression = 'offline';
  } else if (reconnecting) {
    expression = 'reconnecting';
  } else if (waking) {
    expression = 'waking';
  } else if (interrupted) {
    expression = 'interrupted';
  } else if (speaking) {
    expression = 'speaking';
  } else if (passiveWake) {
    // Acordado esperando a palavra de ativação: olhos abertos e calmos.
    // Dormir (olhos fechados e Zzz) só quando ele está dormindo de verdade (sleeping).
    expression = validEmotion || 'normal';
  } else if (validEmotion) {
    expression = validEmotion;
  } else if (working) {
    expression = 'working';
  } else if (thinking) {
    expression = 'thinking';
  } else if (listening) {
    expression = 'listening';
  }

  const asleep = expression === 'sleeping';

  return {
    expression,
    asleep,
    showLaptop: Boolean(working && !asleep),
    laptopOpacity: speaking ? 0.55 : validEmotion ? 0.72 : 1,
    showThoughtCloud: Boolean(!asleep && !speaking && !offline && !error && (working || (thinking && !passiveWake))),
    showSleepEffects: asleep,
    allowBlink: !asleep && expression !== 'love' && expression !== 'happy' && expression !== 'completed',
    showReconnectDot: expression === 'reconnecting',
    showOfflineDot: expression === 'offline' || expression === 'error',
  };
}
