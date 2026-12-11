// Testes da refatoração técnica (auditoria de 11/12/2026): falhas encontradas no código já modularizado.
import test from 'node:test';
import assert from 'node:assert/strict';

import { STORAGE_KEYS } from '../src/core/config.js';
import { ConversationState, ESTADOS } from '../src/core/state.js';
import { validarComandoIA } from '../src/security/commands.js';
import { AntigravityClient } from '../src/integrations/antigravity.js';
import { ConversationController } from '../src/ai/conversation.js';
import { MemoryManager } from '../src/ai/memory.js';
import { StreamingSentenceChunker } from '../src/audio/tts.js';

function createMemoryStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
  };
}

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

function hubStorage() {
  const storage = createMemoryStorage();
  storage.setItem(STORAGE_KEYS.HUB_URL, 'https://hub.example.test');
  storage.setItem(STORAGE_KEYS.HUB_TOKEN, 'token-super-seguro-24-chars-ok');
  return storage;
}

// Resposta da IA (não streaming) com o texto dado
function aiManagerFixo(texto) {
  return {
    chat: async ({ onDelta }) => {
      onDelta?.(texto);
      return { text: texto, provider: 'teste', latencyMs: 1 };
    },
  };
}

const filaMuda = () => ({ running: false, spoken: [], enqueue(t) { this.spoken.push(t); }, interrupt() {}, whenIdle: async () => {} });

test('a IA não pode recarregar a página (comando reload é rejeitado)', () => {
  const r = validarComandoIA({ action: 'reload' });
  assert.equal(r.ok, false);
});

test('pergunta sobre o Antigravity não vira tarefa mesmo se a IA mandar o comando', async () => {
  const storage = hubStorage();
  let envios = 0;
  const fetchImpl = async (url) => {
    if (String(url).includes('/api/send')) { envios++; return json({ id: 'j1' }); }
    if (String(url).includes('/api/job')) return json({ id: 'j1', estado: 'pronto', total: 0, eventos: [] });
    return json([]);
  };
  const conv = new ConversationController({
    state: new ConversationState(ESTADOS.LISTENING),
    aiManager: aiManagerFixo('O Antigravity é o agente que trabalha no seu PC. [[CMD:{"action":"antigravity","task":"explicar o que é o Antigravity"}]]'),
    memory: new MemoryManager({ supabaseClient: null, storage }),
    speechQueue: filaMuda(),
    antigravity: new AntigravityClient({ storage, fetchImpl }),
    storage,
    isStaticHost: true,
  });
  await conv.sendMessage('O que é o Antigravity?', 'MIC');
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(envios, 0);
});

test('tarefa que terminou com erro no Hub não é contada como concluída', async () => {
  const storage = hubStorage();
  const fetchImpl = async (url) => {
    if (String(url).includes('/api/send')) return json({ id: 'j-erro' });
    return json({ id: 'j-erro', estado: 'pronto', resultado: 'erro', total: 1, eventos: [{ type: 'text', agent: 'resposta', data: 'Erro: falhou' }] });
  };
  const agy = new AntigravityClient({ storage, fetchImpl });
  let concluiu = false;
  let erro = '';
  const r = await agy.sendTask('lista os arquivos da pasta Documentos', {
    onDone: () => { concluiu = true; },
    onError: (msg) => { erro = msg; },
  });
  assert.equal(r.ok, false);
  assert.equal(concluiu, false);
  assert.equal(agy.lastOutcome.ok, false);
  assert.ok(erro);
});

test('cada envio ao Hub leva um requestId único (idempotência)', async () => {
  const storage = hubStorage();
  const ids = [];
  const fetchImpl = async (url, opts = {}) => {
    if (String(url).includes('/api/send')) {
      ids.push(JSON.parse(opts.body).requestId);
      return json({ id: 'j' + ids.length });
    }
    return json({ id: 'j', estado: 'pronto', total: 0, eventos: [] });
  };
  const agy = new AntigravityClient({ storage, fetchImpl });
  await agy.sendTask('lista os arquivos da pasta Documentos');
  await agy.sendTask('lista os arquivos da pasta Imagens');
  assert.equal(ids.length, 2);
  assert.match(String(ids[0]), /^[a-z0-9-]{12,64}$/);
  assert.notEqual(ids[0], ids[1]);
});

test('fala em streaming não corta frase em abreviação (Dr., Sr., etc.)', () => {
  const c = new StreamingSentenceChunker();
  const saida = [
    ...c.push('Amanhã cedo vou falar com o Dr. Paulo sobre o exame, combinado? '),
    ...c.push('Depois eu te conto.'),
    ...c.flush(),
  ];
  assert.deepEqual(saida, ['Amanhã cedo vou falar com o Dr. Paulo sobre o exame, combinado?', 'Depois eu te conto.']);
});

test('comando interno partido entre pedaços do streaming nunca é falado', () => {
  const c = new StreamingSentenceChunker();
  const saida = [
    ...c.push('Pronto, mudei a cor do LED para azul agora mesmo. ['),
    ...c.push('[CMD:{"action":"led",'),
    ...c.push('"color":"#0000ff"}]] Mais alguma coisa?'),
    ...c.flush(),
  ];
  assert.ok(saida.length >= 1);
  for (const s of saida) assert.doesNotMatch(s, /\[|CMD|action|#0000ff/);
});
