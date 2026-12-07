// Voz dos robôs (MOTORA e LISO): tenta todas as vozes do Gemini e, no limite, a voz gratuita do Google Tradutor.
// Pedido da Dara (07/12/2026). Node puro, sem internet: o Google é simulado.
import assert from 'node:assert/strict';
import * as motora from '../../supabase/functions/motora-dono/voz.js';
import * as liso from '../../supabase/functions/liso-robo/voz.js';

const relogio = (inicio = 0) => { let t = inicio; return { agora: () => t, passa: (ms) => { t += ms; } }; };

async function testar(v, nome) {
  // lista do Google: só vozes (tts), sem as de conversa ao vivo; a "pro" (sem cota gratuita) fica por último
  assert.deepEqual(v.vozesDaLista(['models/gemini-2.5-flash', 'models/gemini-2.5-pro-preview-tts', 'models/gemini-2.5-flash-preview-tts', 'models/gemini-2.5-flash-native-audio-latest', 'models/gemini-3.8-flash-tts']),
    ['gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-tts', 'gemini-2.5-pro-preview-tts'], nome);
  assert.deepEqual(v.vozesDaLista([]), v.VOZES_RESERVA, nome); // lista vazia ou falhou: usa as conhecidas
  assert.ok(!v.VOZES_RESERVA.includes('gemini-3.5-flash-preview-tts'), nome); // esse modelo não existe

  // 1ª voz do Gemini funciona: não chama o Tradutor
  { let trad = 0; const r = await v.falarComReserva({ vozes: ['a', 'b'], gemini: async (m) => ({ ok: true, pcm: 'som-' + m }), tradutor: async () => { trad++; return 'mp3'; } });
    assert.deepEqual(r, { origem: 'gemini', modelo: 'a', pcm: 'som-a' }, nome); assert.equal(trad, 0, nome); }

  // todas no limite (429): uma rodada só e vai para a voz gratuita do Google Tradutor
  { const chamadas = []; const r = await v.falarComReserva({ vozes: ['a', 'b', 'c'], gemini: async (m) => { chamadas.push(m); return { status: 429 }; }, tradutor: async () => 'mp3-tradutor' });
    assert.deepEqual(r, { origem: 'tradutor', mp3: 'mp3-tradutor' }, nome); assert.deepEqual(chamadas, ['a', 'b', 'c'], nome); }

  // voz que não existe (404) sai da lista; a próxima funciona
  { const r = await v.falarComReserva({ vozes: ['velha', 'nova'], gemini: async (m) => (m === 'velha' ? { status: 404 } : { ok: true, pcm: 'x' }), tradutor: async () => 'mp3' });
    assert.equal(r.modelo, 'nova', nome); }

  // demorou (sem resposta): tenta de novo na rodada seguinte enquanto houver tempo
  { const c = relogio(); let n = 0;
    const r = await v.falarComReserva({ vozes: ['a', 'b'], agora: c.agora, prazoMs: 100000, gemini: async (m) => { n++; c.passa(10000); if (n <= 2) throw new Error('TimeoutError'); return { ok: true, pcm: 'p-' + m }; }, tradutor: async () => 'mp3' });
    assert.deepEqual(r, { origem: 'gemini', modelo: 'a', pcm: 'p-a' }, nome); assert.equal(n, 3, nome); }

  // tempo acabou: não tenta mais o Gemini e vai para o Tradutor
  { const c = relogio(); let n = 0;
    const r = await v.falarComReserva({ vozes: ['a'], agora: c.agora, prazoMs: 30000, gemini: async () => { n++; c.passa(20000); return { status: 500 }; }, tradutor: async () => 'mp3' });
    assert.equal(r.origem, 'tradutor', nome); assert.equal(n, 2, nome); }

  // cada tentativa recebe o tempo que sobra (no máximo 30 s), para não estourar o prazo
  { const c = relogio(); const tempos = [];
    await v.falarComReserva({ vozes: ['a'], agora: c.agora, prazoMs: 45000, gemini: async (m, ms) => { tempos.push(ms); c.passa(ms); return { status: 503 }; }, tradutor: async () => 'mp3' });
    assert.deepEqual(tempos, [30000, 15000], nome); }

  // Tradutor também falhou: sem som (a resposta vai só por escrito)
  assert.equal(await v.falarComReserva({ vozes: ['a'], gemini: async () => ({ status: 429 }), tradutor: async () => null }), null, nome);
  assert.equal(await v.falarComReserva({ vozes: ['a'], gemini: async () => ({ status: 429 }), tradutor: async () => { throw new Error('fora'); } }), null, nome);

  // Google Tradutor: aceita até ~200 letras por pedido; o texto é dividido sem cortar palavras
  const longo = 'Ganho de aplicativo. Aplicativo: Uber. Valor: 100 reais. Data: 07/12/2026. ' + 'Responda SIM para eu lançar ou NÃO para cancelar. '.repeat(6);
  const p = v.pedacos(longo);
  assert.ok(p.length > 1, nome);
  assert.ok(p.every((x) => x.length > 0 && x.length <= 190), nome);
  assert.equal(p.join(' '), longo.replace(/\s+/g, ' ').trim(), nome);
  assert.deepEqual(v.pedacos('a'.repeat(400)).map((x) => x.length), [190, 190, 20], nome); // palavra gigante: corta mesmo
  assert.deepEqual(v.pedacos('   '), [], nome);
  const u = new URL(v.urlTradutor('Olá, R$ 100 & tudo'));
  assert.equal(u.hostname, 'translate.google.com', nome);
  assert.equal(u.searchParams.get('tl'), 'pt-BR', nome);
  assert.equal(u.searchParams.get('q'), 'Olá, R$ 100 & tudo', nome);
}

await testar(motora, 'motora-dono');
await testar(liso, 'liso-robo');
console.log('teste-voz: ok');
