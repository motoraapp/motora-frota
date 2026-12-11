// Gerenciador de memória com IDs únicos por mensagem, versão do servidor, resolução de conflitos
// entre dispositivos, fila offline, exclusão sincronizada e compatibilidade total com dados existentes.

import {
  HIST_MAX,
  STORAGE_KEYS,
  getCloudMemoryKey,
  getDeviceId,
  randomHex,
  safeGet,
  safeSet,
} from '../core/config.js';
import { sanitizarConteudoExterno } from '../security/commands.js';

export function criarMensagemMemoria(role, content, { deviceId = 'local', origin = 'chat', ts = Date.now(), id = null } = {}) {
  return {
    id: id || `m-${ts.toString(36)}-${randomHex(4)}`,
    role: role === 'assistant' ? 'assistant' : 'user',
    content: String(content || ''),
    ts: Number.isFinite(Number(ts)) ? Number(ts) : Date.now(),
    deviceId: String(deviceId || 'local'),
    origin: String(origin || 'chat'),
  };
}

export function normalizarMensagemLegada(m, index = 0) {
  if (!m || !m.role || typeof m.content !== 'string') return null;
  const role = m.role === 'assistant' ? 'assistant' : 'user';
  const ts = Number.isFinite(Number(m.ts)) ? Number(m.ts) : index;
  const id = typeof m.id === 'string' && m.id.trim()
    ? m.id.trim()
    : `legacy-${role}-${index}-${m.content.slice(0, 24).replace(/\s+/g, '_')}`;
  return {
    id,
    role,
    content: m.content,
    ts,
    deviceId: typeof m.deviceId === 'string' && m.deviceId ? m.deviceId : 'legacy',
    origin: typeof m.origin === 'string' && m.origin ? m.origin : 'legacy',
  };
}

// Mescla listas de mensagens de dispositivos diferentes sem duplicidade, respeitando exclusão sincronizada
export function mesclarHistoricos(localList, remoteList, { clearedAt = 0, max = HIST_MAX } = {}) {
  const byId = new Map();
  const seenContentKeys = new Set();

  const addItem = (raw, idx) => {
    const item = normalizarMensagemLegada(raw, idx);
    if (!item || !item.content.trim()) return;
    // Se houve exclusão sincronizada mais recente que a mensagem, descarta
    if (clearedAt > 0 && item.ts > 0 && item.ts < clearedAt) return;

    if (byId.has(item.id)) return;
    // Evita duplicar mensagem legada idêntica com timestamps próximos (<= 5s)
    const bucket = Math.floor(item.ts / 5000);
    const fp = `${item.role}|${item.content.trim().toLowerCase()}|${bucket}`;
    if (seenContentKeys.has(fp)) return;
    seenContentKeys.add(fp);
    byId.set(item.id, item);
  };

  (remoteList || []).forEach(addItem);
  (localList || []).forEach(addItem);

  const merged = Array.from(byId.values()).sort((a, b) => a.ts - b.ts);
  return merged.slice(-max);
}

export function mesclarMemoriaLonga(localMem, remoteMem, { clearedAt = 0, remoteUpdatedAt = 0, localUpdatedAt = 0 } = {}) {
  const l = String(localMem || '').trim();
  const r = String(remoteMem || '').trim();
  if (clearedAt > 0 && clearedAt >= Math.max(remoteUpdatedAt, localUpdatedAt)) return '';
  if (!l) return r;
  if (!r) return l;
  if (l === r) return l;
  // Quando ambos têm conteúdo diferente, combina fatos únicos respeitando limite de 1800 chars
  const partes = new Set();
  for (const seg of [...r.split('|'), ...l.split('|')]) {
    const clean = seg.trim();
    if (clean) partes.add(clean);
  }
  return Array.from(partes).join(' | ').slice(0, 1800);
}

export class MemoryManager {
  constructor({ supabaseClient, storage, log = () => {} } = {}) {
    this.supabase = supabaseClient;
    this.storage = storage;
    this.log = log;
    this.deviceId = getDeviceId(storage);

    this.history = [];
    this.longTerm = '';
    this.trocasDesdeResumo = 0;
    this.serverVersion = 0;
    this.clearedAt = 0;
    this.localUpdatedAt = 0;
    this.pendingQueue = [];
    this.syncTimer = null;
    this.syncing = false;
    this.summarizing = false;

    this._loadLocal();
  }

  _loadLocal() {
    try {
      const raw = JSON.parse(safeGet(STORAGE_KEYS.HIST, '[]', this.storage));
      if (Array.isArray(raw)) {
        this.history = raw.map((m, i) => normalizarMensagemLegada(m, i)).filter(Boolean).slice(-HIST_MAX);
      }
    } catch (_) {
      this.history = [];
    }
    this.longTerm = safeGet(STORAGE_KEYS.MEM, '', this.storage);
    this.trocasDesdeResumo = Number(safeGet(STORAGE_KEYS.TROCAS, '0', this.storage)) || 0;
    this.serverVersion = Number(safeGet(STORAGE_KEYS.MEM_VERSION, '0', this.storage)) || 0;
    this.clearedAt = Number(safeGet(STORAGE_KEYS.MEM_CLEARED_AT, '0', this.storage)) || 0;
    this.localUpdatedAt = Number(safeGet(STORAGE_KEYS.HIST_TS, '0', this.storage)) || 0;
    try {
      const q = JSON.parse(safeGet(STORAGE_KEYS.MEM_QUEUE, '[]', this.storage));
      this.pendingQueue = Array.isArray(q) ? q.slice(-20) : [];
    } catch (_) {
      this.pendingQueue = [];
    }
  }

  _saveLocal() {
    this.localUpdatedAt = Date.now();
    safeSet(STORAGE_KEYS.HIST, JSON.stringify(this.history.slice(-HIST_MAX)), this.storage);
    safeSet(STORAGE_KEYS.MEM, this.longTerm, this.storage);
    safeSet(STORAGE_KEYS.TROCAS, String(this.trocasDesdeResumo), this.storage);
    safeSet(STORAGE_KEYS.HIST_TS, String(this.localUpdatedAt), this.storage);
    safeSet(STORAGE_KEYS.MEM_VERSION, String(this.serverVersion), this.storage);
    safeSet(STORAGE_KEYS.MEM_CLEARED_AT, String(this.clearedAt), this.storage);
    safeSet(STORAGE_KEYS.MEM_QUEUE, JSON.stringify(this.pendingQueue.slice(-20)), this.storage);
  }

  addMessage(role, content, origin = 'chat') {
    const clean = String(content || '').trim();
    if (!clean) return null;
    const msg = criarMensagemMemoria(role, clean, { deviceId: this.deviceId, origin });
    this.history.push(msg);
    if (this.history.length > HIST_MAX) {
      this.history.splice(0, this.history.length - HIST_MAX);
    }
    if (role === 'assistant') {
      this.trocasDesdeResumo++;
    }
    this._enqueueSync({ type: 'upsert', at: msg.ts });
    this._saveLocal();
    this.scheduleSync();
    return msg;
  }

  getRecentMessagesForPrompt(limit = 10) {
    // Sanitiza conteúdo antigo para que informações recuperadas da memória NUNCA disparem comandos
    return this.history.slice(-limit).map((m) => ({
      role: m.role,
      content: sanitizarConteudoExterno(m.content),
    }));
  }

  getSanitizedLongTerm() {
    return sanitizarConteudoExterno(this.longTerm);
  }

  setLongTerm(text) {
    const clean = sanitizarConteudoExterno(text).replace(/\s+/g, ' ').trim().slice(0, 1800);
    if (!clean) return false;
    this.longTerm = clean;
    this.trocasDesdeResumo = 0;
    this._enqueueSync({ type: 'upsert', at: Date.now() });
    this._saveLocal();
    this.scheduleSync();
    return true;
  }

  async clearSynced() {
    this.history = [];
    this.longTerm = '';
    this.trocasDesdeResumo = 0;
    this.clearedAt = Date.now();
    this.pendingQueue = [{ type: 'reset', at: this.clearedAt }];
    this._saveLocal();
    return this.flushSync({ forceReset: true });
  }

  _enqueueSync(op) {
    this.pendingQueue.push(op);
    if (this.pendingQueue.length > 20) {
      this.pendingQueue = this.pendingQueue.slice(-20);
    }
  }

  scheduleSync(delayMs = 1500) {
    if (this.syncTimer) clearTimeout(this.syncTimer);
    this.syncTimer = setTimeout(() => {
      this.syncTimer = null;
      this.flushSync().catch(() => {});
    }, delayMs);
  }

  async loadFromCloud({ signal } = {}) {
    if (!this.supabase) return { ok: false, reason: 'sem cliente' };
    try {
      const chave = getCloudMemoryKey(this.storage);
      const remote = await this.supabase.ler(chave, { signal });
      if (!remote) return { ok: true, merged: false };

      const remoteVersion = Number(remote.versao || 0) || 0;
      const remoteClearedAt = remote.limpo_em ? Date.parse(remote.limpo_em) || 0 : 0;
      const remoteUpdatedAt = remote.atualizado_em ? Date.parse(remote.atualizado_em) || 0 : 0;
      const effectiveClearedAt = Math.max(this.clearedAt, remoteClearedAt);

      this.clearedAt = effectiveClearedAt;
      const remoteHist = Array.isArray(remote.historico) ? remote.historico : [];

      // Se a nuvem teve reset mais recente que as mensagens locais, limpa localmente
      if (remoteClearedAt > 0 && remoteClearedAt >= this.localUpdatedAt) {
        this.history = mesclarHistoricos([], remoteHist, { clearedAt: effectiveClearedAt });
        this.longTerm = remote.memoria || '';
      } else {
        this.history = mesclarHistoricos(this.history, remoteHist, { clearedAt: effectiveClearedAt });
        this.longTerm = mesclarMemoriaLonga(this.longTerm, remote.memoria || '', {
          clearedAt: effectiveClearedAt,
          remoteUpdatedAt,
          localUpdatedAt: this.localUpdatedAt,
        });
      }

      if (remoteVersion > this.serverVersion) {
        this.serverVersion = remoteVersion;
      }
      this._saveLocal();
      this.log('NUVEM', `Memória sincronizada do Supabase (${this.history.length} mensagens, v${this.serverVersion}).`, 'info');

      if (this.pendingQueue.length > 0 || (this.history.length > 0 && remoteHist.length < this.history.length)) {
        await this.flushSync({ signal });
      }
      return { ok: true, version: this.serverVersion, count: this.history.length };
    } catch (err) {
      this.log('NUVEM', `Sem acesso à nuvem agora (${err.message}); usando memória local.`, 'warn');
      return { ok: false, error: err };
    }
  }

  async flushSync({ forceReset = false, signal } = {}) {
    if (!this.supabase || this.syncing) return { ok: false, skipped: true };
    this.syncing = true;
    try {
      const chave = getCloudMemoryKey(this.storage);
      const isReset = forceReset || this.pendingQueue.some((op) => op.type === 'reset');
      const res = await this.supabase.sincronizar(
        {
          chave,
          historico: this.history.slice(-HIST_MAX),
          memoria: this.longTerm || '',
          versaoEsperada: this.serverVersion > 0 ? this.serverVersion : null,
          reset: isReset,
        },
        { signal }
      );

      if (res && res.conflito) {
        // Outro dispositivo gravou uma versão mais nova: mescla e reenvia 1 vez com a versão atual do servidor!
        const remoteClearedAt = res.limpo_em ? Date.parse(res.limpo_em) || 0 : 0;
        const effectiveClearedAt = Math.max(this.clearedAt, remoteClearedAt);
        this.clearedAt = effectiveClearedAt;
        this.history = mesclarHistoricos(this.history, res.historico || [], { clearedAt: effectiveClearedAt });
        this.longTerm = mesclarMemoriaLonga(this.longTerm, res.memoria || '', {
          clearedAt: effectiveClearedAt,
          remoteUpdatedAt: res.atualizado_em ? Date.parse(res.atualizado_em) || 0 : 0,
          localUpdatedAt: this.localUpdatedAt,
        });
        this.serverVersion = Number(res.versao || this.serverVersion) || this.serverVersion;

        const retryRes = await this.supabase.sincronizar(
          {
            chave,
            historico: this.history.slice(-HIST_MAX),
            memoria: this.longTerm || '',
            versaoEsperada: this.serverVersion,
            reset: false,
          },
          { signal }
        );
        if (retryRes && retryRes.versao) this.serverVersion = Number(retryRes.versao);
        this.pendingQueue = [];
        this._saveLocal();
        this.log('NUVEM', `Conflito resolvido entre dispositivos e salvo (v${this.serverVersion}).`, 'sys');
        return { ok: true, resolvedConflict: true, version: this.serverVersion };
      }

      if (res && res.versao) {
        this.serverVersion = Number(res.versao);
      }
      if (res && res.limpo_em) {
        const ts = Date.parse(res.limpo_em);
        if (Number.isFinite(ts)) this.clearedAt = Math.max(this.clearedAt, ts);
      }
      this.pendingQueue = [];
      this._saveLocal();
      this.log('NUVEM', `Memória salva no Supabase (v${this.serverVersion}).`, 'sys');
      return { ok: true, version: this.serverVersion };
    } catch (err) {
      this.log('NUVEM', `Falha ao sincronizar memória (${err.message}); mantido na fila offline.`, 'warn');
      this._saveLocal();
      return { ok: false, error: err };
    } finally {
      this.syncing = false;
    }
  }
}
