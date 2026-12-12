import { fetchComTimeout } from '../core/network.js';

const tool = {
  type: 'function',
  function: {
    name: 'delegar_ao_pc',
    description: 'Aciona o Codex no PC para agir em aparelhos, rede, TV ou arquivos. Envie o pedido original completo.',
    parameters: {
      type: 'object',
      properties: { objetivo: { type: 'string' } },
      required: ['objetivo'],
      additionalProperties: false,
    },
  },
};

export async function asksForPc(original, apiKey) {
  const data = await fetchComTimeout('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'openai/gpt-oss-20b',
      temperature: 0,
      max_completion_tokens: 900,
      tools: [tool],
      tool_choice: 'auto',
      messages: [
        { role: 'system', content: 'Decida se a mensagem exige uma ação real em aparelhos, TV, rede ou arquivos. Nesse caso chame delegar_ao_pc com o pedido original completo, sem resumir nem transformar em comandos. Para conversa, perguntas informativas ou pedidos sobre a própria interface do Claudinho, responda apenas CONVERSA.' },
        { role: 'user', content: original },
      ],
    }),
  }, 12000);
  return data.choices?.[0]?.message?.tool_calls?.some(call => call.function?.name === 'delegar_ao_pc') ?? false;
}

export class PcTasks {
  constructor({ update, speak }) {
    this.update = update;
    this.speak = speak;
    this.pending = null;
    this.busy = false;
  }

  async request(hub, path, payload) {
    return fetchComTimeout(hub.url + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Token': hub.token },
      body: JSON.stringify(payload),
    }, 15000);
  }

  async consume(hub, task, desde = 0) {
    let cursor = desde;
    for (let retry = 0; retry < 4; retry++) {
      try {
        const response = await fetch(hub.url + '/tarefa/' + task + '/stream?desde=' + cursor, {
          headers: { 'X-Token': hub.token }, cache: 'no-store',
          signal: AbortSignal.timeout(610000),
        });
        if (!response.ok || !response.body) throw new Error('O PC respondeu com HTTP ' + response.status + '.');
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            let boundary;
            while ((boundary = buffer.indexOf('\n\n')) >= 0) {
              const frame = buffer.slice(0, boundary);
              buffer = buffer.slice(boundary + 2);
              const data = frame.split('\n').find(line => line.startsWith('data: '));
              if (!data) continue;
              const event = JSON.parse(data.slice(6));
              cursor = event.id;
              this.update(event.text);
              if (event.type === 'progresso') continue;
              if (event.type === 'pergunta') this.pending = { id: task, base: hub.url };
              await this.speak(event.text);
              return;
            }
          }
        } finally { await reader.cancel().catch(() => {}); }
      } catch (error) {
        if (retry === 3) throw error;
      }
      await new Promise(resolve => setTimeout(resolve, 400 * (retry + 1)));
    }
    throw new Error('O fluxo terminou antes da resposta final.');
  }

  async handle(original, hub, groqKey) {
    if (!hub.configured) return false;
    if (this.busy) {
      this.update('O PC ainda está executando a tarefa atual.');
      return true;
    }
    const pending = this.pending?.base === hub.url ? this.pending : null;
    if (!pending && (!groqKey || !await asksForPc(original, groqKey))) return false;
    if (this.busy) return true;
    this.busy = true;
    this.update(pending ? 'Enviando sua resposta ao PC…' : 'Enviando o pedido original ao PC…');
    try {
      const task = pending
        ? await this.request(hub, '/tarefa/' + pending.id + '/responder', { texto: original })
        : await this.request(hub, '/tarefa', { objetivo: original });
      this.pending = null;
      await this.consume(hub, task.id, task.desde || 0);
    } catch (error) {
      const detail = error.message;
      const notice = 'O PC informou um erro: ' + detail;
      this.update(notice);
      await this.speak(notice);
    } finally { this.busy = false; }
    return true;
  }
}
