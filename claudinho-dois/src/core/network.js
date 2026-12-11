// Utilitários de rede com timeout, cancelamento externo, classificação de erros e backoff limitado.

export const TIPO_ERRO = Object.freeze({
  AUTH: 'auth',
  RATE_LIMIT: 'rate_limit',
  NETWORK: 'network',
  TIMEOUT: 'timeout',
  PROVIDER_DOWN: 'provider_down',
  INVALID_RESPONSE: 'invalid_response',
  ABORTED: 'aborted',
  BAD_REQUEST: 'bad_request',
  CONFLICT: 'conflict',
});

export class NetworkError extends Error {
  constructor(message, { tipo = TIPO_ERRO.NETWORK, status = 0, retryAfterMs = 0, cause = null } = {}) {
    super(message);
    this.name = 'NetworkError';
    this.tipo = tipo;
    this.status = status;
    this.retryAfterMs = retryAfterMs;
    this.cause = cause;
  }
}

export function parseRetryAfterMs(response) {
  try {
    const raw = response?.headers?.get?.('Retry-After');
    if (!raw) return 0;
    const secs = Number(raw);
    if (Number.isFinite(secs) && secs > 0) return Math.min(60000, secs * 1000);
    const dateMs = Date.parse(raw);
    if (Number.isFinite(dateMs)) return Math.max(0, Math.min(60000, dateMs - Date.now()));
  } catch (_) {}
  return 0;
}

export function classificarStatusHttp(status, retryAfterMs = 0) {
  if (status === 401 || status === 403) {
    return {
      tipo: TIPO_ERRO.AUTH,
      recuperavel: false,
      mensagemUsuario: 'Credencial inválida ou recusada pelo serviço.',
      retryAfterMs: 0,
    };
  }
  if (status === 402 || status === 429) {
    return {
      tipo: TIPO_ERRO.RATE_LIMIT,
      recuperavel: false,
      mensagemUsuario: 'Limite temporário de uso atingido. Aguarde um instante.',
      retryAfterMs: retryAfterMs || 5000,
    };
  }
  if (status === 409) {
    return {
      tipo: TIPO_ERRO.CONFLICT,
      recuperavel: false,
      mensagemUsuario: 'Serviço ocupado em outra operação.',
      retryAfterMs: 0,
    };
  }
  if (status >= 500) {
    return {
      tipo: TIPO_ERRO.PROVIDER_DOWN,
      recuperavel: true,
      mensagemUsuario: 'Provedor temporariamente indisponível.',
      retryAfterMs: 1500,
    };
  }
  return {
    tipo: TIPO_ERRO.BAD_REQUEST,
    recuperavel: false,
    mensagemUsuario: `Requisição recusada (HTTP ${status}).`,
    retryAfterMs: 0,
  };
}

export function classificarErroRede(err) {
  if (!err) {
    return { tipo: TIPO_ERRO.NETWORK, recuperavel: true, mensagemUsuario: 'Falha de conexão.', retryAfterMs: 1000 };
  }
  if (err instanceof NetworkError) {
    const info = err.status ? classificarStatusHttp(err.status, err.retryAfterMs) : null;
    return {
      tipo: err.tipo,
      recuperavel: err.tipo === TIPO_ERRO.NETWORK || err.tipo === TIPO_ERRO.TIMEOUT || err.tipo === TIPO_ERRO.PROVIDER_DOWN,
      mensagemUsuario: info?.mensagemUsuario || err.message,
      retryAfterMs: err.retryAfterMs || info?.retryAfterMs || 0,
    };
  }
  if (err.name === 'AbortError') {
    if (err.isTimeout) {
      return { tipo: TIPO_ERRO.TIMEOUT, recuperavel: true, mensagemUsuario: 'Tempo limite da requisição esgotado.', retryAfterMs: 1000 };
    }
    return { tipo: TIPO_ERRO.ABORTED, recuperavel: false, mensagemUsuario: 'Operação cancelada.', retryAfterMs: 0 };
  }
  if (err.status) {
    return classificarStatusHttp(err.status, err.retryAfterMs || 0);
  }
  return {
    tipo: TIPO_ERRO.NETWORK,
    recuperavel: true,
    mensagemUsuario: 'Sem conexão com o servidor no momento.',
    retryAfterMs: 1500,
  };
}

function bindAbortAndTimeout(externalSignal, timeoutMs) {
  const controller = new AbortController();
  let timedOut = false;
  const onExternalAbort = () => controller.abort();
  if (externalSignal?.aborted) {
    controller.abort();
  } else if (externalSignal) {
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }
  const timer = timeoutMs > 0
    ? setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs)
    : null;
  const cleanup = () => {
    if (timer) clearTimeout(timer);
    if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);
  };
  return {
    controller,
    cleanup,
    wasTimedOut: () => timedOut,
    wasExternallyAborted: () => Boolean(externalSignal?.aborted),
  };
}

function normalizeAbortError(err, wasTimedOut, wasExternallyAborted) {
  if (wasTimedOut && !wasExternallyAborted) {
    const e = new NetworkError('Tempo limite esgotado na requisição', { tipo: TIPO_ERRO.TIMEOUT });
    e.isTimeout = true;
    return e;
  }
  if (err?.name === 'AbortError' || wasExternallyAborted) {
    const e = new Error('Requisição cancelada');
    e.name = 'AbortError';
    e.tipo = TIPO_ERRO.ABORTED;
    return e;
  }
  return err;
}

export async function fetchComTimeout(url, options = {}, timeoutMs = 15000, fetchImpl = fetch) {
  const { controller, cleanup, wasTimedOut, wasExternallyAborted } = bindAbortAndTimeout(options.signal, timeoutMs);
  try {
    const response = await fetchImpl(url, {
      ...options,
      signal: controller.signal,
    });
    if (!response.ok) {
      const retryAfterMs = parseRetryAfterMs(response);
      const info = classificarStatusHttp(response.status, retryAfterMs);
      let detail = '';
      try { detail = (await response.text()).slice(0, 180); } catch (_) {}
      throw new NetworkError(
        `Falha HTTP ${response.status}${detail ? ': ' + detail : ''}`,
        { tipo: info.tipo, status: response.status, retryAfterMs }
      );
    }
    const text = await response.text();
    if (!text) return null;
    try {
      return JSON.parse(text);
    } catch (parseErr) {
      throw new NetworkError('Resposta JSON inválida do servidor', {
        tipo: TIPO_ERRO.INVALID_RESPONSE,
        status: response.status,
        cause: parseErr,
      });
    }
  } catch (err) {
    throw normalizeAbortError(err, wasTimedOut(), wasExternallyAborted());
  } finally {
    cleanup();
  }
}

export async function fetchBlobComTimeout(url, options = {}, timeoutMs = 15000, fetchImpl = fetch) {
  const { controller, cleanup, wasTimedOut, wasExternallyAborted } = bindAbortAndTimeout(options.signal, timeoutMs);
  try {
    const response = await fetchImpl(url, {
      ...options,
      signal: controller.signal,
    });
    if (!response.ok) {
      const retryAfterMs = parseRetryAfterMs(response);
      const info = classificarStatusHttp(response.status, retryAfterMs);
      throw new NetworkError(`Falha HTTP ${response.status}`, {
        tipo: info.tipo,
        status: response.status,
        retryAfterMs,
      });
    }
    return await response.blob();
  } catch (err) {
    throw normalizeAbortError(err, wasTimedOut(), wasExternallyAborted());
  } finally {
    cleanup();
  }
}

export async function fetchStreamComTimeout(url, options = {}, timeoutMs = 20000, fetchImpl = fetch) {
  const { controller, cleanup, wasTimedOut, wasExternallyAborted } = bindAbortAndTimeout(options.signal, timeoutMs);
  try {
    const response = await fetchImpl(url, {
      ...options,
      signal: controller.signal,
    });
    if (!response.ok) {
      const retryAfterMs = parseRetryAfterMs(response);
      const info = classificarStatusHttp(response.status, retryAfterMs);
      let detail = '';
      try { detail = (await response.text()).slice(0, 180); } catch (_) {}
      cleanup();
      throw new NetworkError(
        `Falha HTTP ${response.status}${detail ? ': ' + detail : ''}`,
        { tipo: info.tipo, status: response.status, retryAfterMs }
      );
    }
    return {
      response,
      cleanup,
      abort: () => controller.abort(),
      wasTimedOut,
      wasExternallyAborted,
    };
  } catch (err) {
    cleanup();
    throw normalizeAbortError(err, wasTimedOut(), wasExternallyAborted());
  }
}

export function backoffComJitter(tentativa, baseMs = 800, maxMs = 15000, rng = Math.random) {
  const exp = Math.min(maxMs, baseMs * Math.pow(2, Math.max(0, tentativa - 1)));
  const jitter = Math.round(exp * 0.25 * rng());
  return Math.min(maxMs, exp + jitter);
}

export function aguardarComSinal(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      const e = new Error('Cancelado');
      e.name = 'AbortError';
      return reject(e);
    }
    const onAbort = () => {
      clearTimeout(t);
      const e = new Error('Cancelado');
      e.name = 'AbortError';
      reject(e);
    };
    const t = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}
