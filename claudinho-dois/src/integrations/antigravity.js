// Integração segura com o Hub do computador (Antigravity, atalhos aprendidos, TV Box e jobs).
// Não repete automaticamente /api/send (evita efeitos duplicados) e nunca vaza tokens em logs.

import { STORAGE_KEYS, TV_BOX_CONFIG, getHubConfig, randomHex, safeGet, safeRemove, safeSet } from '../core/config.js';
import { aguardarComSinal, fetchComTimeout } from '../core/network.js';
import { sanitizarConteudoExterno } from '../security/commands.js';

export function anexarContextoBox(task) {
  const t = String(task || '');
  if (!/\b(?:tv\s*box|tvbox|box|adb|zuxo)\b/i.test(t)) return t;
  if (t.includes(TV_BOX_CONFIG.adbAddress)) return t;
  return `${t}\n\n[TV BOX SALVA NO CLAUDINHO]: Endereço ADB ${TV_BOX_CONFIG.adbAddress} (IP ${TV_BOX_CONFIG.ip}, MAC ${TV_BOX_CONFIG.mac}, modelo ${TV_BOX_CONFIG.name}). Binário ADB: ${TV_BOX_CONFIG.adbPath}. Atenção: a box aceita apenas 1 conexão ADB por vez; sempre desconecte (adb disconnect ${TV_BOX_CONFIG.adbAddress} e adb kill-server) ao terminar.`;
}

export function pareceIngles(t) {
  const p = String(t || '').toLowerCase().match(/[a-zà-ú']+/g) || [];
  if (p.length < 4) return false;
  const en = new Set(['the', 'and', 'is', 'are', 'was', 'were', 'to', 'of', 'in', 'it', 'this', 'that', 'with', 'for', 'you', 'i', 'have', 'has', 'be', 'not', 'on', 'created', 'updated', 'file', 'files', 'done', 'successfully', 'will', 'can', 'now', 'your', "i've", 'here', 'changes', 'added', 'fixed', 'running', 'error']);
  const pt = new Set(['o', 'a', 'os', 'as', 'de', 'do', 'da', 'que', 'e', 'é', 'em', 'um', 'uma', 'para', 'com', 'não', 'foi', 'está', 'arquivo', 'pronto', 'você', 'cê', 'uai']);
  let ne = 0;
  let np = 0;
  for (const w of p) {
    if (en.has(w)) ne++;
    if (pt.has(w)) np++;
  }
  return ne >= 3 && ne > np * 1.5;
}

export class AntigravityClient {
  constructor({ storage, fetchImpl = fetch, log = () => {}, translateFn = null, summarizeShortcutFn = null } = {}) {
    this.storage = storage;
    this.fetchImpl = fetchImpl;
    this.log = log;
    this.translateFn = translateFn;
    this.summarizeShortcutFn = summarizeShortcutFn;

    this.atalhosAprendidos = [];
    this.isWorking = false;
    this.lastOutcome = null; // { ok, at } da última tarefa (ok:true só quando o PC confirmou)
    this.lastTask = '';
    this.lastTaskAt = 0;
    this.pollController = null;
  }

  getAtalhosIds() {
    return new Set(this.atalhosAprendidos.map((a) => String(a.id)));
  }

  atalhosParaPrompt() {
    if (!this.atalhosAprendidos.length) return 'nenhum ainda.';
    return (
      'quando o pedido for um destes, NÃO mande tarefa nova para o Antigravity: inclua no final [[CMD:{"action":"atalho","id":"<id>"}]] e avise que já sabe fazer. Lista: ' +
      this.atalhosAprendidos.map((a) => `id ${a.id} = "${sanitizarConteudoExterno(a.nome)}"`).join('; ') +
      '.'
    );
  }

  async carregarAtalhos({ signal } = {}) {
    const hub = getHubConfig(this.storage);
    if (!hub.configured) return [];
    try {
      const lista = await fetchComTimeout(
        `${hub.url}/api/atalhos`,
        { headers: { 'X-Token': hub.token }, cache: 'no-store', signal },
        8000,
        this.fetchImpl
      );
      if (Array.isArray(lista)) {
        this.atalhosAprendidos = lista;
      }
    } catch (_) {}
    return this.atalhosAprendidos;
  }

  async testarConexao({ url, token, signal } = {}) {
    const base = String(url || '').trim().replace(/\/+$/, '');
    const tok = String(token || '').trim();
    if (!base) return { ok: false, reason: 'falta o endereço do PC' };
    if (!tok) return { ok: false, reason: 'falta o token do PC' };
    try {
      await fetchComTimeout(
        `${base}/api/atalhos`,
        { headers: { 'X-Token': tok }, cache: 'no-store', signal },
        8000,
        this.fetchImpl
      );
      return { ok: true };
    } catch (err) {
      if (err.status === 401) return { ok: false, authFailed: true, reason: 'o PC recusou esse token' };
      return { ok: false, reason: 'PC desligado ou túnel fechado agora' };
    }
  }

  isDuplicateAutoTask(task, userUtterance) {
    const normTask = String(task || '').trim().toLowerCase();
    const pediuRepetir = /\b(de\s+novo|novamente|repete|repetir|outra\s+vez|tenta\s+de\s+novo|refa[zç])\b/i.test(String(userUtterance || ''));
    if (pediuRepetir || !this.lastTask) return false;
    if (Date.now() - this.lastTaskAt >= 5 * 60 * 1000) return false;
    return (
      normTask === this.lastTask ||
      normTask.includes(this.lastTask.slice(0, 28)) ||
      this.lastTask.includes(normTask.slice(0, 28))
    );
  }

  async acompanharJob(base, token, jobId, onEvent, { signal } = {}) {
    let desde = 0;
    let falhas = 0;
    const inicio = Date.now();

    for (;;) {
      if (signal?.aborted) {
        const e = new Error('Acompanhamento cancelado');
        e.name = 'AbortError';
        throw e;
      }
      try {
        const d = await fetchComTimeout(
          `${base}/api/job?id=${encodeURIComponent(jobId)}&desde=${desde}`,
          { headers: { 'X-Token': token }, cache: 'no-store', signal },
          12000,
          this.fetchImpl
        );
        for (const ev of d?.eventos || []) {
          try { onEvent?.(ev); } catch (_) {}
        }
        desde = Number(d?.total || desde);
        falhas = 0;
        if (d?.estado === 'pronto') {
          // Hub novo informa o resultado; Hub antigo (sem o campo) continua aceito como antes.
          if (d?.resultado === 'erro' || d?.resultado === 'cancelada') {
            const e = new Error(d.resultado === 'erro' ? 'tarefa-com-erro' : 'tarefa-cancelada');
            e.hubResultado = d.resultado;
            throw e;
          }
          return;
        }
      } catch (err) {
        if (err?.name === 'AbortError' || err?.hubResultado) throw err;
        if (err?.status === 404) throw new Error('job-sumiu');
        if (err?.status === 401) throw new Error('token');
        falhas++;
        if (falhas === 3) {
          this.log('AGY', 'Sem conexão com o PC agora; continuo tentando...', 'warn');
        }
        if (falhas >= 20) {
          throw new Error('sem-conexao');
        }
      }
      if (Date.now() - inicio > 45 * 60000) throw new Error('demorou demais');
      await aguardarComSinal(falhas ? 4000 : 2000, signal);
    }
  }

  async sendTask(task, { authorization = null, onStatus, onProgress, onDone, onError } = {}) {
    if (this.isWorking) {
      return { ok: false, busy: true, message: 'O Antigravity ainda está trabalhando na tarefa anterior, mas você pode continuar conversando comigo enquanto isso.' };
    }
    const hub = getHubConfig(this.storage);
    if (!hub.configured) {
      return { ok: false, unconfigured: true, message: 'Para eu usar o Antigravity, coloque o endereço HTTPS do PC e o token na engrenagem.' };
    }

    const taskFinal = anexarContextoBox(task);
    this.isWorking = true;
    this.lastTask = String(task || '').trim().toLowerCase();
    this.lastTaskAt = Date.now();
    this.pollController = new AbortController();

    const porAgente = {};
    let ultimoAgente = '';

    try {
      // requestId: o Hub devolve o mesmo job se o envio chegar duas vezes (idempotência)
      const payload = { text: taskFinal, job: true, requestId: 'req-' + Date.now().toString(36) + '-' + randomHex(8) };
      if (authorization) {
        payload.authorization = {
          actionId: authorization.actionId,
          nonce: authorization.nonce,
          confirmedAt: authorization.aprovadaEm || Date.now(),
          expiresAt: authorization.expiresAt,
        };
      }

      // Nunca repete POST /api/send automaticamente para evitar efeitos duplicados no PC!
      const resIni = await fetchComTimeout(
        `${hub.url}/api/send`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Token': hub.token },
          body: JSON.stringify(payload),
          signal: this.pollController.signal,
        },
        15000,
        this.fetchImpl
      );

      const jobId = resIni?.id;
      if (!jobId) throw new Error('job-invalido');
      safeSet(STORAGE_KEYS.JOB_AGY, jobId, this.storage);

      await this.acompanharJob(
        hub.url,
        hub.token,
        jobId,
        (ev) => {
          if (ev.type === 'status') onStatus?.(ev.data);
          else if (ev.type === 'progresso') onProgress?.(ev.data);
          else if (ev.type === 'text' && ev.agent) {
            porAgente[ev.agent] = (porAgente[ev.agent] || '') + ev.data;
            ultimoAgente = ev.agent;
          }
        },
        { signal: this.pollController.signal }
      );

      safeRemove(STORAGE_KEYS.JOB_AGY, this.storage);
      if (porAgente.atalho && !porAgente.resposta && this.summarizeShortcutFn) {
        porAgente.resposta = await this.summarizeShortcutFn(porAgente.atalho);
      }
      this.carregarAtalhos().catch(() => {});

      const bruto = sanitizarConteudoExterno(porAgente.resposta || porAgente[ultimoAgente] || '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[*_#`>]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();

      let resumo = bruto.length > 600 ? bruto.slice(0, 600).replace(/\s+\S*$/, '') + '...' : bruto;
      if (resumo && pareceIngles(resumo) && this.translateFn) {
        resumo = await this.translateFn(resumo);
      }

      this.lastOutcome = { ok: true, at: Date.now() };
      this.isWorking = false;
      onDone?.(resumo);
      return { ok: true, summary: resumo };
    } catch (err) {
      this.lastOutcome = { ok: false, at: Date.now() };
      this.isWorking = false;
      const msg = err.status === 401 || err.message === 'token'
        ? 'O token do PC está errado. Confira na engrenagem.'
        : err.hubResultado === 'erro'
          ? 'O Antigravity não conseguiu terminar a tarefa: deu erro no PC.'
        : err.hubResultado === 'cancelada'
          ? 'A tarefa no PC foi cancelada.'
        : err.status === 403
          ? 'O Hub do PC exigiu confirmação explícita para esta operação sensível.'
          : err.status === 409
            ? 'O Antigravity ainda está fazendo a tarefa anterior. Tenta de novo daqui a pouco.'
            : 'Não consegui falar com o PC. Veja se o hub e o túnel estão ligados na Marola.';
      onError?.(msg, err);
      return { ok: false, message: msg, error: err };
    } finally {
      this.isWorking = false;
      this.pollController = null;
    }
  }

  async retomarJobPendente({ onProgress, onDone } = {}) {
    const jobId = safeGet(STORAGE_KEYS.JOB_AGY, '', this.storage).trim();
    const hub = getHubConfig(this.storage);
    if (!jobId || !hub.configured || this.isWorking) return false;
    this.isWorking = true;
    this.pollController = new AbortController();
    const porAgente = {};
    try {
      this.log('AGY', 'Retomando tarefa do Antigravity que ficou em andamento...', 'sys');
      await this.acompanharJob(
        hub.url,
        hub.token,
        jobId,
        (ev) => {
          if (ev.type === 'progresso') onProgress?.(ev.data);
          else if (ev.type === 'text' && ev.agent) {
            porAgente[ev.agent] = (porAgente[ev.agent] || '') + ev.data;
          }
        },
        { signal: this.pollController.signal }
      );
      let r = sanitizarConteudoExterno(porAgente.resposta || '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[*_#`>]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (r.length > 600) r = r.slice(0, 600).replace(/\s+\S*$/, '') + '...';
      if (r && pareceIngles(r) && this.translateFn) r = await this.translateFn(r);
      this.lastOutcome = { ok: true, at: Date.now() };
      this.isWorking = false;
      onDone?.(r);
      return true;
    } catch (err) {
      this.lastOutcome = { ok: false, at: Date.now() };
      this.log('AGY', `Não deu para retomar a tarefa (${err.message}).`, 'warn');
      return false;
    } finally {
      this.isWorking = false;
      this.pollController = null;
      safeRemove(STORAGE_KEYS.JOB_AGY, this.storage);
    }
  }
}
