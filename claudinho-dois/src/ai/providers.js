// Adaptadores independentes para provedores de IA (Groq, Pollinations, Gemini, OpenRouter),
// com streaming SSE, seleção de modelo, validação de credenciais e fallback estritamente configurável.

import {
  NetworkError,
  TIPO_ERRO,
  aguardarComSinal,
  classificarErroRede,
  fetchComTimeout,
  fetchStreamComTimeout,
} from '../core/network.js';

export const PROVIDER_CATALOG = Object.freeze({
  groq: {
    id: 'groq',
    label: 'Groq Free Tier',
    needsKey: true,
    free: true,
    keyPlaceholder: 'Cole sua chave gratuita do Groq (gsk_...)',
    defaultModel: 'llama-3.3-70b-versatile',
    models: [
      'llama-3.3-70b-versatile',
      'meta-llama/llama-4-scout-17b-16e-instruct',
      'llama-3.1-8b-instant',
      'openai/gpt-oss-120b',
      'openai/gpt-oss-20b',
    ],
    supportsStreaming: true,
  },
  pollinations: {
    id: 'pollinations',
    label: 'Pollinations AI (100% Grátis)',
    needsKey: false,
    free: true,
    keyPlaceholder: '',
    defaultModel: 'openai',
    models: ['openai', 'mistral', 'searchgpt'],
    supportsStreaming: false,
  },
  gemini: {
    id: 'gemini',
    label: 'Google Gemini Free Tier',
    needsKey: true,
    free: true,
    keyPlaceholder: 'Cole sua chave gratuita do Google AI Studio (AIza...)',
    defaultModel: 'gemini-2.5-flash',
    models: ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash'],
    supportsStreaming: true,
  },
  openrouter: {
    id: 'openrouter',
    label: 'OpenRouter Modelos Grátis',
    needsKey: true,
    free: true,
    keyPlaceholder: 'Cole sua chave gratuita do OpenRouter (sk-or-v1-...)',
    defaultModel: 'meta-llama/llama-3.3-70b-instruct:free',
    models: [
      'meta-llama/llama-3.3-70b-instruct:free',
      'google/gemma-3-27b-it:free',
      'deepseek/deepseek-r1-0528:free',
      'qwen/qwen3-32b:free',
    ],
    supportsStreaming: true,
  },
});

export function opcoesGroq(modelo) {
  const m = String(modelo || '');
  if (/gpt-oss/i.test(m)) return { reasoning_effort: 'low' };
  if (/qwen3/i.test(m)) return { reasoning_effort: 'none' };
  return {};
}

async function lerStreamOpenAI(response, onDelta, signal) {
  if (!response.body || typeof response.body.getReader !== 'function') {
    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content || '';
    if (content && onDelta) onDelta(content);
    return content;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let fullText = '';

  try {
    for (;;) {
      if (signal?.aborted) {
        const e = new Error('Stream cancelado');
        e.name = 'AbortError';
        throw e;
      }
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data:')) continue;
        const payload = trimmed.slice(5).trim();
        if (payload === '[DONE]') continue;
        try {
          const parsed = JSON.parse(payload);
          const delta = parsed?.choices?.[0]?.delta?.content;
          if (typeof delta === 'string' && delta.length > 0) {
            fullText += delta;
            if (onDelta) onDelta(delta);
          }
        } catch (_) {}
      }
    }
  } finally {
    try { reader.releaseLock(); } catch (_) {}
  }
  return fullText;
}

async function lerStreamGemini(response, onDelta, signal) {
  if (!response.body || typeof response.body.getReader !== 'function') {
    const data = await response.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const content = parts.map((p) => p.text || '').join('');
    if (content && onDelta) onDelta(content);
    return content;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let fullText = '';

  try {
    for (;;) {
      if (signal?.aborted) {
        const e = new Error('Stream cancelado');
        e.name = 'AbortError';
        throw e;
      }
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() || '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const payload = trimmed.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
          const parsed = JSON.parse(payload);
          const parts = parsed?.candidates?.[0]?.content?.parts || [];
          for (const p of parts) {
            if (typeof p.text === 'string' && p.text.length > 0) {
              fullText += p.text;
              if (onDelta) onDelta(p.text);
            }
          }
        } catch (_) {}
      }
    }
  } finally {
    try { reader.releaseLock(); } catch (_) {}
  }
  return fullText;
}

function messagesToGeminiPayload(messages, { temperature = 0.7, maxTokens = 280 } = {}) {
  const systemParts = [];
  const contents = [];
  for (const m of messages || []) {
    if (m.role === 'system') {
      systemParts.push({ text: String(m.content || '') });
    } else {
      contents.push({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.content || '') }],
      });
    }
  }
  const body = {
    contents,
    generationConfig: {
      temperature,
      maxOutputTokens: maxTokens,
    },
  };
  if (systemParts.length) {
    body.systemInstruction = { parts: systemParts };
  }
  return body;
}

// =========================================================================
// Adaptadores independentes
// =========================================================================

export function createGroqAdapter({ fetchImpl = fetch } = {}) {
  let cachedModel = null;

  return {
    id: 'groq',
    info: PROVIDER_CATALOG.groq,
    async validateCredentials(apiKey, { signal } = {}) {
      const k = String(apiKey || '').trim();
      if (!k) return { ok: false, reason: 'Chave vazia' };
      if (!k.startsWith('gsk_')) return { ok: false, reason: 'Chave do Groq deve começar com gsk_' };
      const data = await fetchComTimeout(
        'https://api.groq.com/openai/v1/models',
        { headers: { Authorization: `Bearer ${k}` }, signal },
        10000,
        fetchImpl
      );
      const ids = (data?.data || []).map((m) => m.id).filter(Boolean);
      return { ok: true, models: ids };
    },
    async pickModel(apiKey, preferredModel, { signal } = {}) {
      if (preferredModel) return preferredModel;
      if (cachedModel) return cachedModel;
      try {
        const res = await this.validateCredentials(apiKey, { signal });
        const ids = res.models || [];
        cachedModel =
          PROVIDER_CATALOG.groq.models.find((p) => ids.includes(p)) ||
          ids.find((id) => !/whisper|tts|guard|orpheus|embed/i.test(id)) ||
          PROVIDER_CATALOG.groq.defaultModel;
      } catch (_) {
        cachedModel = PROVIDER_CATALOG.groq.defaultModel;
      }
      return cachedModel;
    },
    clearModelCache() {
      cachedModel = null;
    },
    async chat({ apiKey, model, messages, temperature = 0.7, maxTokens = 280, stream = true, onDelta, signal, timeoutMs = 20000 }) {
      const k = String(apiKey || '').trim();
      if (!k) throw new NetworkError('Chave do Groq não configurada.', { tipo: TIPO_ERRO.AUTH, status: 401 });
      const chosen = await this.pickModel(k, model, { signal });
      const payload = {
        model: chosen,
        messages,
        temperature,
        max_tokens: maxTokens + (/gpt-oss/i.test(chosen) ? 260 : 0),
        stream: Boolean(stream && onDelta),
        ...opcoesGroq(chosen),
      };

      const t0 = Date.now();
      if (payload.stream) {
        const conn = await fetchStreamComTimeout(
          'https://api.groq.com/openai/v1/chat/completions',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${k}` },
            body: JSON.stringify(payload),
            signal,
          },
          timeoutMs,
          fetchImpl
        );
        try {
          const text = await lerStreamOpenAI(conn.response, onDelta, signal);
          if (!text.trim()) throw new NetworkError('Resposta vazia do Groq', { tipo: TIPO_ERRO.INVALID_RESPONSE });
          return { text, model: chosen, provider: `Groq Free (${chosen})`, latencyMs: Date.now() - t0 };
        } finally {
          conn.cleanup();
        }
      }

      const data = await fetchComTimeout(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${k}` },
          body: JSON.stringify({ ...payload, stream: false }),
          signal,
        },
        timeoutMs,
        fetchImpl
      );
      const text = String(data?.choices?.[0]?.message?.content || '');
      if (!text.trim()) throw new NetworkError('Resposta vazia do Groq', { tipo: TIPO_ERRO.INVALID_RESPONSE });
      return { text, model: chosen, provider: `Groq Free (${chosen})`, latencyMs: Date.now() - t0 };
    },
  };
}

export function createPollinationsAdapter({ fetchImpl = fetch } = {}) {
  let cooldownUntil = 0;

  return {
    id: 'pollinations',
    info: PROVIDER_CATALOG.pollinations,
    async validateCredentials() {
      return { ok: true, models: PROVIDER_CATALOG.pollinations.models };
    },
    async chat({ model, messages, temperature = 0.7, maxTokens = 240, onDelta, signal, timeoutMs = 22000 }) {
      const waitMs = cooldownUntil - Date.now();
      if (waitMs > 0) {
        if (waitMs > 12000) {
          throw new NetworkError(`Pollinations em espera de limite grátis (${Math.ceil(waitMs / 1000)}s).`, {
            tipo: TIPO_ERRO.RATE_LIMIT,
            status: 429,
            retryAfterMs: waitMs,
          });
        }
        await aguardarComSinal(waitMs, signal);
      }

      const chosen = model || PROVIDER_CATALOG.pollinations.defaultModel;
      const t0 = Date.now();
      try {
        const data = await fetchComTimeout(
          'https://text.pollinations.ai/openai',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: chosen, messages, temperature, max_tokens: maxTokens }),
            signal,
          },
          timeoutMs,
          fetchImpl
        );
        cooldownUntil = Date.now() + 8000;
        const text = String(data?.choices?.[0]?.message?.content || '');
        if (!text.trim()) throw new NetworkError('Resposta vazia do Pollinations', { tipo: TIPO_ERRO.INVALID_RESPONSE });
        if (onDelta) onDelta(text);
        return { text, model: chosen, provider: 'Pollinations AI (100% Grátis)', latencyMs: Date.now() - t0 };
      } catch (err) {
        if (err.status === 402 || err.status === 429) {
          cooldownUntil = Date.now() + Math.max(err.retryAfterMs || 45000, 15000);
        }
        throw err;
      }
    },
  };
}

export function createGeminiAdapter({ fetchImpl = fetch } = {}) {
  return {
    id: 'gemini',
    info: PROVIDER_CATALOG.gemini,
    async validateCredentials(apiKey, { signal } = {}) {
      const k = String(apiKey || '').trim();
      if (!k) return { ok: false, reason: 'Chave vazia' };
      const data = await fetchComTimeout(
        'https://generativelanguage.googleapis.com/v1beta/models',
        { headers: { 'x-goog-api-key': k }, signal },
        10000,
        fetchImpl
      );
      const ids = (data?.models || []).map((m) => String(m.name || '').replace(/^models\//, '')).filter(Boolean);
      return { ok: true, models: ids };
    },
    async chat({ apiKey, model, messages, temperature = 0.7, maxTokens = 280, stream = true, onDelta, signal, timeoutMs = 20000 }) {
      const k = String(apiKey || '').trim();
      if (!k) throw new NetworkError('Chave do Google Gemini não configurada.', { tipo: TIPO_ERRO.AUTH, status: 401 });
      const chosen = model || PROVIDER_CATALOG.gemini.defaultModel;
      const payload = messagesToGeminiPayload(messages, { temperature, maxTokens });
      const t0 = Date.now();

      if (stream && onDelta) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(chosen)}:streamGenerateContent?alt=sse`;
        const conn = await fetchStreamComTimeout(
          url,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': k },
            body: JSON.stringify(payload),
            signal,
          },
          timeoutMs,
          fetchImpl
        );
        try {
          const text = await lerStreamGemini(conn.response, onDelta, signal);
          if (!text.trim()) throw new NetworkError('Resposta vazia do Gemini', { tipo: TIPO_ERRO.INVALID_RESPONSE });
          return { text, model: chosen, provider: `Google Gemini (${chosen})`, latencyMs: Date.now() - t0 };
        } finally {
          conn.cleanup();
        }
      }

      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(chosen)}:generateContent`;
      const data = await fetchComTimeout(
        url,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': k },
          body: JSON.stringify(payload),
          signal,
        },
        timeoutMs,
        fetchImpl
      );
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const text = parts.map((p) => p.text || '').join('');
      if (!text.trim()) throw new NetworkError('Resposta vazia do Gemini', { tipo: TIPO_ERRO.INVALID_RESPONSE });
      return { text, model: chosen, provider: `Google Gemini (${chosen})`, latencyMs: Date.now() - t0 };
    },
  };
}

export function createOpenRouterAdapter({ fetchImpl = fetch } = {}) {
  return {
    id: 'openrouter',
    info: PROVIDER_CATALOG.openrouter,
    async validateCredentials(apiKey, { signal } = {}) {
      const k = String(apiKey || '').trim();
      if (!k) return { ok: false, reason: 'Chave vazia' };
      const data = await fetchComTimeout(
        'https://openrouter.ai/api/v1/auth/key',
        { headers: { Authorization: `Bearer ${k}` }, signal },
        10000,
        fetchImpl
      );
      return { ok: Boolean(data), models: PROVIDER_CATALOG.openrouter.models };
    },
    async chat({ apiKey, model, messages, temperature = 0.7, maxTokens = 280, stream = true, onDelta, signal, timeoutMs = 22000 }) {
      const k = String(apiKey || '').trim();
      if (!k) throw new NetworkError('Chave do OpenRouter não configurada.', { tipo: TIPO_ERRO.AUTH, status: 401 });
      // Garante modelos gratuitos por padrão (nunca introduz modelo pago automaticamente)
      let chosen = model || PROVIDER_CATALOG.openrouter.defaultModel;
      if (!chosen.endsWith(':free')) {
        chosen = PROVIDER_CATALOG.openrouter.defaultModel;
      }
      const headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${k}`,
        'X-Title': 'Claudinho PWA',
      };
      const payload = {
        model: chosen,
        messages,
        temperature,
        max_tokens: maxTokens,
        stream: Boolean(stream && onDelta),
      };
      const t0 = Date.now();

      if (payload.stream) {
        const conn = await fetchStreamComTimeout(
          'https://openrouter.ai/api/v1/chat/completions',
          { method: 'POST', headers, body: JSON.stringify(payload), signal },
          timeoutMs,
          fetchImpl
        );
        try {
          const text = await lerStreamOpenAI(conn.response, onDelta, signal);
          if (!text.trim()) throw new NetworkError('Resposta vazia do OpenRouter', { tipo: TIPO_ERRO.INVALID_RESPONSE });
          return { text, model: chosen, provider: `OpenRouter Free (${chosen})`, latencyMs: Date.now() - t0 };
        } finally {
          conn.cleanup();
        }
      }

      const data = await fetchComTimeout(
        'https://openrouter.ai/api/v1/chat/completions',
        { method: 'POST', headers, body: JSON.stringify({ ...payload, stream: false }), signal },
        timeoutMs,
        fetchImpl
      );
      const text = String(data?.choices?.[0]?.message?.content || '');
      if (!text.trim()) throw new NetworkError('Resposta vazia do OpenRouter', { tipo: TIPO_ERRO.INVALID_RESPONSE });
      return { text, model: chosen, provider: `OpenRouter Free (${chosen})`, latencyMs: Date.now() - t0 };
    },
  };
}

// =========================================================================
// Roteador de provedores com fallback ESTRITAMENTE autorizado pelo usuário
// =========================================================================

export class AIProviderManager {
  constructor({ fetchImpl = fetch, log = () => {} } = {}) {
    this.log = log;
    this.adapters = {
      groq: createGroqAdapter({ fetchImpl }),
      pollinations: createPollinationsAdapter({ fetchImpl }),
      gemini: createGeminiAdapter({ fetchImpl }),
      openrouter: createOpenRouterAdapter({ fetchImpl }),
    };
  }

  getAdapter(id) {
    return this.adapters[String(id || '').toLowerCase()] || null;
  }

  listProviders() {
    return Object.values(PROVIDER_CATALOG);
  }

  // Decide ordem de provedores respeitando preferência (Groq quando configurada) e permissão de fallback
  resolveChain({ selectedProvider = 'groq', keys = {}, allowFallback = false, fallbackOrder = ['groq', 'pollinations'] } = {}) {
    const primary = this.getAdapter(selectedProvider) ? selectedProvider : 'groq';
    const chain = [primary];

    if (allowFallback) {
      for (const candidate of fallbackOrder) {
        if (candidate === primary) continue;
        const info = PROVIDER_CATALOG[candidate];
        if (!info) continue;
        if (!info.needsKey || String(keys[candidate] || '').trim()) {
          chain.push(candidate);
        }
      }
    }
    return chain;
  }

  async chat({
    selectedProvider = 'groq',
    keys = {},
    models = {},
    allowFallback = false,
    messages,
    temperature = 0.7,
    maxTokens = 280,
    stream = true,
    onDelta,
    signal,
    maxTransientRetries = 1,
  }) {
    const chain = this.resolveChain({ selectedProvider, keys, allowFallback });
    let lastError = null;

    for (let idx = 0; idx < chain.length; idx++) {
      const providerId = chain[idx];
      const adapter = this.getAdapter(providerId);
      const apiKey = String(keys[providerId] || '').trim();
      const model = models[providerId] || '';

      if (adapter.info.needsKey && !apiKey) {
        lastError = new NetworkError(`Chave de API ausente para ${adapter.info.label}.`, {
          tipo: TIPO_ERRO.AUTH,
          status: 401,
        });
        if (idx === chain.length - 1) throw lastError;
        this.log('IA', `${adapter.info.label} sem chave; usando fallback autorizado (${chain[idx + 1]}).`, 'warn');
        continue;
      }

      let attempts = 0;
      while (attempts <= maxTransientRetries) {
        attempts++;
        try {
          return await adapter.chat({
            apiKey,
            model,
            messages,
            temperature,
            maxTokens,
            stream,
            onDelta,
            signal,
          });
        } catch (err) {
          if (err?.name === 'AbortError' || signal?.aborted) throw err;
          lastError = err;
          const info = classificarErroRede(err);
          this.log('IA', `${providerId} falhou [${info.tipo}]: ${err.message}`, 'warn');

          // Nunca repete cegamente erros de autenticação ou limite de uso
          if (!info.recuperavel || attempts > maxTransientRetries) {
            break;
          }
          await aguardarComSinal(Math.min(1800, 700 * attempts), signal);
        }
      }

      if (idx < chain.length - 1) {
        this.log('IA', `Trocando para provedor de fallback autorizado: ${chain[idx + 1]}.`, 'warn');
      }
    }

    throw lastError || new NetworkError('Nenhum provedor de IA disponível.', { tipo: TIPO_ERRO.PROVIDER_DOWN });
  }
}
