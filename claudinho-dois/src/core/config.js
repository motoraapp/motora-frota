// Configurações, constantes e persistência compatível com chaves legadas do Claudinho.

export const CLAUDINHO_VERSAO = 'v2026.12.11-2400';

export const DEFAULT_VOICE = 'pt-BR-AntonioNeural';
export const ALLOWED_VOICES = Object.freeze([
  'pt-BR-AntonioNeural',
  'pt-BR-FabioNeural',
  'pt-BR-JulioNeural',
  'pt-BR-ThalitaMultilingualNeural',
  'pt-BR-FranciscaNeural',
]);

export const SUPA_URL = 'https://epswrtcwszhbapaxdpzz.supabase.co';
// Chave publicável do Supabase: a tabela claudinho_memoria tem RLS ativo sem policies abertas
// e acesso restrito exclusivamente via RPCs SECURITY DEFINER com hash SHA-256 da chave.
export const SUPA_KEY = 'sb_publishable__oIByVcuA-IHdsxR9rgY9Q_Iersnb3R';

export const TV_BOX_CONFIG = Object.freeze({
  name: 'TV Box (MALLAT MX9 / rk322x_box)',
  ip: '192.168.1.87',
  port: 5555,
  adbAddress: '192.168.1.87:5555',
  mac: '58-04-54-a6-7a-15',
  adbPath: 'C:\\Users\\User\\AppData\\Local\\Android\\Sdk\\platform-tools\\adb.exe',
});

export const STORAGE_KEYS = Object.freeze({
  // Chaves legadas preservadas integralmente para compatibilidade
  HIST: 'claudinho_historico',
  MEM: 'claudinho_memoria',
  TROCAS: 'claudinho_trocas',
  HIST_TS: 'claudinho_hist_ts',
  CLOUD_KEY: 'claudinho_nuvem_chave',
  GROQ_MODEL: 'claudinho_groq_model',
  VOICE: 'claudinho_voice',
  AI_PROVIDER: 'muse_ai_provider',
  AI_KEY_PREFIX: 'muse_api_key_',
  HUB_URL: 'claudinho_hub_url',
  HUB_TOKEN: 'claudinho_hub_token',
  JOB_AGY: 'claudinho_job_agy',
  LISTEN_MODE: 'claudinho_modo_escuta',
  ALLOW_PW: 'claudinho_allow_pw',
  KAGGLE_USER: 'claudinho_kaggle_user',
  KAGGLE_KEY: 'claudinho_kaggle_key',
  KAGGLE_SLUG: 'claudinho_kaggle_slug',
  // Chaves novas (opcionais, com fallback seguro)
  DEVICE_ID: 'claudinho_device_id',
  MEM_VERSION: 'claudinho_mem_version',
  MEM_CLEARED_AT: 'claudinho_mem_cleared_at',
  MEM_QUEUE: 'claudinho_mem_queue',
  ALLOW_FALLBACK: 'claudinho_allow_fallback',
  BARGE_IN: 'claudinho_barge_in',
  AI_MODEL_PREFIX: 'claudinho_model_',
  ALLOW_PROJECT_EDITS: 'claudinho_allow_project_edits',
});

export const HIST_MAX = 40;

export function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(k) { return map.has(k) ? map.get(k) : null; },
    setItem(k, v) { map.set(String(k), String(v)); },
    removeItem(k) { map.delete(String(k)); },
  };
}

export function getStorage(customStorage) {
  if (customStorage) return customStorage;
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch (_) {}
  return createMemoryStorage();
}

export function safeGet(key, fallback = '', storage) {
  try {
    const val = getStorage(storage).getItem(key);
    return val === null || val === undefined ? fallback : val;
  } catch (_) {
    return fallback;
  }
}

export function safeSet(key, value, storage) {
  try {
    getStorage(storage).setItem(key, String(value));
    return true;
  } catch (_) {
    return false;
  }
}

export function safeRemove(key, storage) {
  try {
    getStorage(storage).removeItem(key);
    return true;
  } catch (_) {
    return false;
  }
}

export function randomHex(byteLen = 16) {
  const bytes = new Uint8Array(byteLen);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < byteLen; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function getDeviceId(storage) {
  let id = safeGet(STORAGE_KEYS.DEVICE_ID, '', storage).trim();
  if (!id || id.length < 8) {
    id = 'dev-' + randomHex(6);
    safeSet(STORAGE_KEYS.DEVICE_ID, id, storage);
  }
  return id;
}

export function getCloudMemoryKey(storage) {
  let k = safeGet(STORAGE_KEYS.CLOUD_KEY, '', storage).trim();
  if (k.length < 16) {
    k = 'claudinho-' + randomHex(18);
    safeSet(STORAGE_KEYS.CLOUD_KEY, k, storage);
  }
  return k;
}

export function getHubConfig(storage) {
  const savedUrl = safeGet(STORAGE_KEYS.HUB_URL, '', storage).trim().replace(/\/+$/, '');
  const isPublishedPwa = typeof location !== 'undefined'
    && location.origin === 'https://motoraapp.github.io'
    && location.pathname.startsWith('/motora-frota/claudinho-dois/');
  const oldTunnel = savedUrl === 'https://schedule-saves-chemistry-mailing.trycloudflare.com'
    || savedUrl === 'https://occupational-epinions-sociology-jewel.trycloudflare.com';
  const rawUrl = isPublishedPwa && (!savedUrl || oldTunnel)
    ? 'https://runtime-kerry-share-stores.trycloudflare.com'
    : savedUrl;
  const token = safeGet(STORAGE_KEYS.HUB_TOKEN, '', storage).trim();
  const url = /^https:\/\//i.test(rawUrl) || /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(rawUrl)
    ? rawUrl
    : '';
  return {
    url,
    rawUrl,
    token,
    configured: Boolean(url && token),
  };
}

export function getProviderKey(provider, storage) {
  const p = String(provider || 'groq').toLowerCase();
  return safeGet(STORAGE_KEYS.AI_KEY_PREFIX + p, '', storage).trim();
}

export function setProviderKey(provider, key, storage) {
  const p = String(provider || 'groq').toLowerCase();
  return safeSet(STORAGE_KEYS.AI_KEY_PREFIX + p, String(key || '').trim(), storage);
}

export function getSelectedProvider(storage) {
  const p = safeGet(STORAGE_KEYS.AI_PROVIDER, 'groq', storage).trim().toLowerCase();
  return ['groq', 'pollinations', 'gemini', 'openrouter'].includes(p) ? p : 'groq';
}

export function getSelectedVoice(storage) {
  const v = safeGet(STORAGE_KEYS.VOICE, DEFAULT_VOICE, storage).trim();
  return ALLOWED_VOICES.includes(v) ? v : DEFAULT_VOICE;
}

export function isFallbackAllowed(storage) {
  return safeGet(STORAGE_KEYS.ALLOW_FALLBACK, '0', storage) === '1';
}

export function isProjectEditAllowed(storage) {
  // Por padrão respeita a autonomia já existente para projetos autorizados, mas configurável
  return safeGet(STORAGE_KEYS.ALLOW_PROJECT_EDITS, '1', storage) !== '0';
}

export function isBargeInEnabled(storage) {
  return safeGet(STORAGE_KEYS.BARGE_IN, '1', storage) !== '0';
}

export function isStaticHost(loc) {
  const l = loc || (typeof window !== 'undefined' ? window.location : null);
  if (!l || !l.hostname) return true;
  return !['localhost', '127.0.0.1'].includes(l.hostname);
}

export function isIOSDevice(nav) {
  const n = nav || (typeof navigator !== 'undefined' ? navigator : null);
  if (!n) return false;
  return /iPad|iPhone|iPod/.test(n.userAgent || '') || (n.platform === 'MacIntel' && (n.maxTouchPoints || 0) > 1);
}

// Redige chaves, tokens e segredos antes de registrar qualquer log
export function redactSecrets(input) {
  let s = String(input ?? '');
  s = s.replace(/\bgsk_[A-Za-z0-9_-]{12,}/g, 'gsk_[REDACTED]');
  s = s.replace(/\bAIza[0-9A-Za-z_-]{20,}/g, 'AIza[REDACTED]');
  s = s.replace(/\bsk-or-v1-[A-Za-z0-9_-]{12,}/g, 'sk-or-[REDACTED]');
  s = s.replace(/\bsk-[A-Za-z0-9_-]{20,}/g, 'sk-[REDACTED]');
  s = s.replace(/\bsb_(?:secret|publishable)_[A-Za-z0-9_-]{10,}/g, 'sb_[REDACTED]');
  s = s.replace(/\b(Bearer\s+)[A-Za-z0-9._~+/-]{12,}=*/gi, '$1[REDACTED]');
  s = s.replace(/(?<![a-zA-Z0-9_-])(x-token|token|apikey|api_key|password|senha|chave)\s*[:=]\s*["']?[^\s"',;}]{8,}/gi, '$1=[REDACTED]');
  s = s.replace(/\bclaudinho-[0-9a-f]{24,}\b/gi, 'claudinho-[REDACTED]');
  return s;
}
