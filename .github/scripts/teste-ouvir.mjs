// Áudio dos robôs (MOTORA e LISO): com o Google sobrecarregado, a IA precisa tentar vários modelos antes de desistir.
// Bug de 07/12/2026 (19:24): cada modelo pendurado segurava 20 s dos 35 s; só 2 modelos eram tentados e o Cassio
// recebia "A IA está sobrecarregada e não consegui ouvir seu áudio". Node puro, sem internet: o Google é simulado
// e os prazos reais (PRAZO_OUVIR em voz.js) são divididos por 4 para o teste ser rápido.
import assert from 'node:assert/strict';
import { tentarGemini } from '../../supabase/functions/liso-robo/gemini.ts';
import * as motora from '../../supabase/functions/motora-dono/voz.js';
import * as liso from '../../supabase/functions/liso-robo/voz.js';

const ESCALA = 4; // não dá para dividir mais: a rotina guarda 2 s de folga no fim
const fetchReal = globalThis.fetch;

async function testar(v, nome) {
  assert.ok(v.PRAZO_OUVIR, `${nome}: falta PRAZO_OUVIR em voz.js`);
  const { total, porModelo } = v.PRAZO_OUVIR;
  assert.ok(total <= 35000, `${nome}: a transcrição não pode passar de 35 s (o robô espera 60 s e a voz usa o resto)`);

  const tentados = [];
  globalThis.fetch = async (url, op = {}) => {
    if (!String(url).includes(':generateContent')) return new Response(JSON.stringify({ models: [] }), { status: 200 });
    const modelo = String(url).split('/models/')[1].split(':')[0];
    tentados.push(modelo);
    if (tentados.length <= 3) { // os 3 primeiros ficam pendurados até o prazo acabar (como às 19:24)
      return new Promise((_, falha) => op.signal?.addEventListener('abort', () => falha(new DOMException('Signal timed out.', 'TimeoutError'))));
    }
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'uber 250' }] } }] }), { status: 200 });
  };
  const log = console.log; console.log = () => {};
  try {
    const r = await tentarGemini('chave', 'gemini-3.5-flash', '{}', (j) => j?.candidates?.[0]?.content?.parts?.[0]?.text ?? null, total / ESCALA, porModelo / ESCALA);
    assert.ok(tentados.length >= 4, `${nome}: só tentou ${tentados.length} modelos antes de desistir`);
    assert.equal(r?.valor, 'uber 250', `${nome}: com 3 modelos pendurados, o 4º devia transcrever o áudio`);
  } finally { console.log = log; globalThis.fetch = fetchReal; }
}

const vivo = setInterval(() => {}, 1000); // os prazos do AbortSignal.timeout não seguram o Node aberto
try {
  await testar(motora, 'MOTORA');
  await testar(liso, 'LISO');
} finally { clearInterval(vivo); }
console.log('teste-ouvir: ok (com o Google sobrecarregado, o áudio passa por 4 modelos ou mais)');
