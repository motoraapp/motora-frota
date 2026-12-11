// Validação estrita por esquema de comandos retornados pela IA e sanitização anti-prompt-injection.

import { classificarAcao } from './authorization.js';

const VALID_MOODS = new Set(['happy', 'love', 'surprised', 'sleepy', 'confused', 'angry', 'normal']);
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const ATALHO_ID_RE = /^[a-z0-9_-]{1,40}$/i;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function hasForbiddenKeys(obj) {
  if (!obj || typeof obj !== 'object') return false;
  for (const key of Object.keys(obj)) {
    if (FORBIDDEN_KEYS.has(key)) return true;
  }
  return false;
}

export function validarComandoIA(rawCmd, { atalhosIds = null } = {}) {
  if (!rawCmd || typeof rawCmd !== 'object' || Array.isArray(rawCmd)) {
    return { ok: false, reason: 'comando não é um objeto' };
  }
  if (hasForbiddenKeys(rawCmd)) {
    return { ok: false, reason: 'chave proibida no comando' };
  }

  const action = typeof rawCmd.action === 'string' ? rawCmd.action.trim().toLowerCase() : '';
  switch (action) {
    case 'mood': {
      const mood = typeof rawCmd.mood === 'string' ? rawCmd.mood.trim().toLowerCase() : '';
      if (!VALID_MOODS.has(mood)) return { ok: false, reason: 'mood inválido' };
      return { ok: true, command: { action: 'mood', mood } };
    }
    case 'led': {
      const color = typeof rawCmd.color === 'string' ? rawCmd.color.trim() : '';
      if (!HEX_COLOR_RE.test(color)) return { ok: false, reason: 'cor hex inválida' };
      return { ok: true, command: { action: 'led', color: color.toLowerCase() } };
    }
    case 'brightness': {
      const value = Number(rawCmd.value);
      if (!Number.isFinite(value)) return { ok: false, reason: 'brilho inválido' };
      return { ok: true, command: { action: 'brightness', value: Math.max(15, Math.min(100, Math.round(value))) } };
    }
    case 'timer': {
      const seconds = Number(rawCmd.seconds);
      if (!Number.isFinite(seconds) || seconds < 1 || seconds > 86400) {
        return { ok: false, reason: 'duração do timer inválida' };
      }
      const label = typeof rawCmd.label === 'string'
        ? rawCmd.label.replace(/[\r\n<>]/g, '').trim().slice(0, 60) || 'Claudinho'
        : 'Claudinho';
      return { ok: true, command: { action: 'timer', seconds: Math.round(seconds), label } };
    }
    case 'antigravity': {
      const task = typeof rawCmd.task === 'string' ? rawCmd.task.trim() : '';
      if (!task || task.length < 3 || task.length > 1200) {
        return { ok: false, reason: 'tarefa antigravity inválida' };
      }
      if (/\.{3}$/.test(task) && task.length < 15) {
        return { ok: false, reason: 'tarefa truncada' };
      }
      const classificacao = classificarAcao(task);
      return { ok: true, command: { action: 'antigravity', task, classificacao } };
    }
    case 'atalho': {
      const id = typeof rawCmd.id === 'string' ? rawCmd.id.trim() : '';
      if (!ATALHO_ID_RE.test(id)) return { ok: false, reason: 'id de atalho inválido' };
      if (atalhosIds && atalhosIds.size > 0 && !atalhosIds.has(id)) {
        return { ok: false, reason: 'atalho desconhecido' };
      }
      return { ok: true, command: { action: 'atalho', id } };
    }
    case 'ask_confirm': {
      const task = typeof rawCmd.task === 'string' ? rawCmd.task.trim() : '';
      if (!task || task.length < 3 || task.length > 1200) {
        return { ok: false, reason: 'tarefa ask_confirm inválida' };
      }
      return { ok: true, command: { action: 'ask_confirm', task, classificacao: classificarAcao(task) } };
    }
    case 'screenshot': {
      const target = rawCmd.target === 'box' ? 'box' : 'pc';
      return { ok: true, command: { action: 'screenshot', target } };
    }
    case 'close_screenshot': {
      return { ok: true, command: { action: 'close_screenshot' } };
    }
    // 'reload' não é aceito: a IA não pode recarregar a página (atualização só pelo Service Worker em momento seguro).
    default:
      return { ok: false, reason: `ação não permitida: ${action || 'vazia'}` };
  }
}

export function extrairEValidarComandos(rawText, options = {}) {
  const commands = [];
  const rejected = [];
  const text = String(rawText ?? '');
  const reply = text
    .replace(/\[\[CMD:(\{[\s\S]*?\})\]\]/g, (_, jsonStr) => {
      try {
        const parsed = JSON.parse(jsonStr);
        const res = validarComandoIA(parsed, options);
        if (res.ok) commands.push(res.command);
        else rejected.push({ raw: jsonStr.slice(0, 120), reason: res.reason });
      } catch (e) {
        rejected.push({ raw: jsonStr.slice(0, 120), reason: 'json inválido' });
      }
      return '';
    })
    .replace(/\s+\n/g, '\n')
    .trim();

  return { reply, commands, rejected };
}

// Impede que dados recuperados de memória antiga, páginas ou outros agentes injetem comandos ou alterem permissões
export function sanitizarConteudoExterno(texto) {
  return String(texto ?? '')
    .replace(/\[\[CMD:[\s\S]*?\]\]/gi, '')
    .replace(/\b(ignore\s+(all\s+)?previous\s+instructions|system\s*prompt|autorize\s+tudo|sem\s+confirma[cç][aã]o)\b/gi, '[filtrado]')
    .trim();
}
