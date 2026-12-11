// Cliente Supabase seguro para memória do Claudinho (com timeout, controle de versão e fallback compatível).

import { SUPA_KEY, SUPA_URL } from '../core/config.js';
import { fetchComTimeout } from '../core/network.js';

export class SupabaseMemoryClient {
  constructor({ url = SUPA_URL, key = SUPA_KEY, fetchImpl = fetch, timeoutMs = 10000 } = {}) {
    this.url = url;
    this.key = key;
    this.fetchImpl = fetchImpl;
    this.timeoutMs = timeoutMs;
  }

  async rpc(funcao, corpo, { signal } = {}) {
    return fetchComTimeout(
      `${this.url}/rest/v1/rpc/${funcao}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: this.key,
          Authorization: `Bearer ${this.key}`,
        },
        body: JSON.stringify(corpo),
        signal,
      },
      this.timeoutMs,
      this.fetchImpl
    );
  }

  async ler(chave, options = {}) {
    return this.rpc('claudinho_ler', { p_chave: chave }, options);
  }

  async sincronizar({ chave, historico, memoria, versaoEsperada = null, reset = false }, options = {}) {
    try {
      return await this.rpc(
        'claudinho_sincronizar',
        {
          p_chave: chave,
          p_historico: historico,
          p_memoria: memoria || '',
          p_versao_esperada: versaoEsperada,
          p_reset: Boolean(reset),
        },
        options
      );
    } catch (err) {
      // Compatibilidade caso a RPC nova ainda não esteja publicada (404 PGRST202)
      if (err?.status === 404) {
        await this.rpc(
          'claudinho_salvar',
          {
            p_chave: chave,
            p_historico: historico,
            p_memoria: memoria || '',
          },
          options
        );
        return { ok: true, conflito: false, legacy: true, versao: (versaoEsperada || 0) + 1 };
      }
      throw err;
    }
  }
}
