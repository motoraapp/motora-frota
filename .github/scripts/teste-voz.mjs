// Voz dos robôs (MOTORA e LISO): só as vozes do Gemini com cota gratuita, todas em rodadas enquanto houver tempo.
// Pedido da Dara (07/12/2026): sem a voz do Google Tradutor e sem a "pro" (que não tem cota gratuita).
// Node puro, sem internet: o Google é simulado.
import assert from 'node:assert/strict';
import * as motora from '../../supabase/functions/motora-dono/voz.js';
import * as liso from '../../supabase/functions/liso-robo/voz.js';

const relogio = (inicio = 0) => { let t = inicio; return { agora: () => t, passa: (ms) => { t += ms; } }; };

async function testar(v, nome) {
  // lista do Google: só vozes (tts) com cota gratuita; sem as de conversa ao vivo e sem a "pro"
  assert.deepEqual(v.vozesDaLista(['models/gemini-2.5-flash', 'models/gemini-2.5-pro-preview-tts', 'models/gemini-2.5-flash-preview-tts', 'models/gemini-2.5-flash-native-audio-latest', 'models/gemini-3.8-flash-tts']),
    ['gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-tts'], nome);
  assert.deepEqual(v.vozesDaLista([]), v.VOZES_RESERVA, nome); // lista vazia ou falhou: usa as conhecidas
  assert.ok(!v.VOZES_RESERVA.some((m) => /pro|3\.5-flash-preview/.test(m)), nome); // sem a pro e sem o modelo que não existe
  assert.equal(v.VOZES_RESERVA.length, 4, nome);
  assert.equal(v.urlTradutor, undefined, nome); // a voz do Google Tradutor saiu
  assert.equal(v.pedacos, undefined, nome);

  // 1ª voz funciona
  assert.deepEqual(await v.falarComReserva({ vozes: ['a', 'b'], gemini: async (m) => ({ ok: true, pcm: 'som-' + m }) }), { modelo: 'a', pcm: 'som-a' }, nome);

  // todas no limite (429): uma rodada só e fica sem som (a resposta vai por escrito)
  { const chamadas = []; const r = await v.falarComReserva({ vozes: ['a', 'b', 'c'], gemini: async (m) => { chamadas.push(m); return { status: 429 }; } });
    assert.equal(r, null, nome); assert.deepEqual(chamadas, ['a', 'b', 'c'], nome); }

  // voz que não existe (404) sai da lista; a próxima funciona
  assert.equal((await v.falarComReserva({ vozes: ['velha', 'nova'], gemini: async (m) => (m === 'velha' ? { status: 404 } : { ok: true, pcm: 'x' }) })).modelo, 'nova', nome);

  // uma no limite e outra demorando: tenta de novo enquanto houver tempo, até conseguir
  { const c = relogio(); let n = 0;
    const r = await v.falarComReserva({ vozes: ['a', 'b'], agora: c.agora, prazoMs: 100000, gemini: async (m) => { n++; c.passa(10000); if (m === 'a') return { status: 429 }; if (n <= 3) throw new Error('TimeoutError'); return { ok: true, pcm: 'p-' + m }; } });
    assert.deepEqual(r, { modelo: 'b', pcm: 'p-b' }, nome); assert.equal(n, 4, nome); }

  // tempo acabou: para e fica sem som
  { const c = relogio(); let n = 0;
    assert.equal(await v.falarComReserva({ vozes: ['a'], agora: c.agora, prazoMs: 30000, gemini: async () => { n++; c.passa(20000); return { status: 500 }; } }), null, nome);
    assert.equal(n, 2, nome); }

  // cada tentativa recebe o tempo que sobra (no máximo 30 s), para não estourar o prazo
  { const c = relogio(); const tempos = [];
    await v.falarComReserva({ vozes: ['a'], agora: c.agora, prazoMs: 45000, gemini: async (m, ms) => { tempos.push(ms); c.passa(ms); return { status: 503 }; } });
    assert.deepEqual(tempos, [30000, 15000], nome); }
}

await testar(motora, 'motora-dono');
await testar(liso, 'liso-robo');
console.log('teste-voz: ok');
