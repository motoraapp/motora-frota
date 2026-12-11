// Catálogo completo das 18 expressões visuais do Claudinho em coordenadas lógicas (384x384).

const BLUE = '#38bdf8';
const SLEEP_BLUE = '#3b82f6';
const ANGRY_RED = '#ff3658';
const ALERT_AMBER = '#f59e0b';

const base = {
  leftW: 68,
  rightW: 68,
  leftH: 92,
  rightH: 92,
  tiltLeft: 0,
  tiltRight: 0,
  sleepy: 0,
  happy: 0,
  heart: 0,
  closed: 0,
  angry: 0,
  color: BLUE,
};

export const EXPRESSIONS = Object.freeze({
  normal: { ...base },

  listening: {
    ...base,
    leftH: 104,
    rightH: 104,
  },

  thinking: {
    ...base,
    leftH: 68,
    rightH: 74,
    sleepy: 0.20,
  },

  speaking: {
    ...base,
    leftH: 96,
    rightH: 96,
  },

  happy: {
    ...base,
    leftW: 80,
    rightW: 80,
    leftH: 84,
    rightH: 84,
    happy: 1,
  },

  love: {
    ...base,
    leftW: 86,
    rightW: 86,
    leftH: 86,
    rightH: 86,
    heart: 1,
  },

  surprised: {
    ...base,
    leftW: 80,
    rightW: 80,
    leftH: 116,
    rightH: 116,
  },

  sleepy: {
    ...base,
    leftW: 72,
    rightW: 72,
    leftH: 60,
    rightH: 60,
    sleepy: 0.48,
    color: SLEEP_BLUE,
  },

  confused: {
    ...base,
    leftW: 62,
    rightW: 76,
    leftH: 60,
    rightH: 98,
    tiltLeft: -0.14,
    tiltRight: 0.08,
  },

  angry: {
    ...base,
    leftW: 74,
    rightW: 74,
    leftH: 84,
    rightH: 84,
    tiltLeft: 0.11,
    tiltRight: -0.11,
    angry: 1,
    color: ANGRY_RED,
  },

  sleeping: {
    ...base,
    leftW: 74,
    rightW: 74,
    leftH: 12,
    rightH: 12,
    closed: 1,
    color: SLEEP_BLUE,
  },

  working: {
    ...base,
    leftW: 60,
    rightW: 60,
    leftH: 62,
    rightH: 66,
    sleepy: 0.15,
  },

  waking: {
    ...base,
    leftW: 72,
    rightW: 72,
    leftH: 100,
    rightH: 100,
  },

  interrupted: {
    ...base,
    leftW: 72,
    rightW: 72,
    leftH: 108,
    rightH: 108,
  },

  reconnecting: {
    ...base,
    leftW: 66,
    rightW: 72,
    leftH: 74,
    rightH: 82,
    tiltLeft: -0.06,
    tiltRight: 0.06,
  },

  offline: {
    ...base,
    leftW: 66,
    rightW: 70,
    leftH: 58,
    rightH: 72,
    tiltLeft: -0.08,
    tiltRight: 0.05,
    sleepy: 0.22,
    color: ALERT_AMBER,
  },

  error: {
    ...base,
    leftW: 68,
    rightW: 72,
    leftH: 64,
    rightH: 74,
    tiltLeft: -0.12,
    tiltRight: 0.09,
    sleepy: 0.16,
    color: ALERT_AMBER,
  },

  completed: {
    ...base,
    leftW: 82,
    rightW: 82,
    leftH: 86,
    rightH: 86,
    happy: 1,
  },
});

export const EXPRESSION_NAMES = Object.freeze(Object.keys(EXPRESSIONS));

export function getExpression(name) {
  return EXPRESSIONS[name] || EXPRESSIONS.normal;
}
