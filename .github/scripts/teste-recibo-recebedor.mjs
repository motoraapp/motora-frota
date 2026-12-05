// Bug de 05/12/2026: o recibo da Katiúscia saiu com "Quem recebeu: Thiago" (o nome curto guardado no Novo Pix).
// Pedido do dono: no recibo vai o nome completo do cadastro do dono ("Thiago Gomes Borges").
// Uso: node .github/scripts/teste-recibo-recebedor.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nomeRecebedor } from '../../supabase/functions/motora-push/regras.js';

// o nome do cadastro do dono vence o nome curto do Pix
assert.equal(nomeRecebedor('Thiago Gomes Borges', 'Thiago'), 'Thiago Gomes Borges');
// sem nome no cadastro: usa o do Pix; sem nenhum: MOTORA
assert.equal(nomeRecebedor('', 'Thiago'), 'Thiago');
assert.equal(nomeRecebedor('  ', ''), 'MOTORA');
assert.equal(nomeRecebedor(null, undefined), 'MOTORA');

// a função do recibo busca o nome do dono (role master) e usa esta regra
const idx = readFileSync(new URL('../../supabase/functions/motora-push/index.ts', import.meta.url), 'utf8');
assert.match(idx, /eq\("role", "master"\)/);
assert.match(idx, /recebedor: nomeRecebedor\(/);
console.log('ok: recibo mostra o nome completo do dono em "Quem recebeu"');

// Bug de 05/12/2026: o Asaas manda só a data ("2026-12-05", sem hora). Lida como meia-noite UTC, o recibo saía
// "04/12/2026 às 21:00". Sem hora, vale a hora em que o MOTORA confirmou o pagamento (14:54).
import { quandoPagou } from '../../supabase/functions/motora-push/regras.js';
const conf = '2026-12-05T17:54:52.461Z';
assert.equal(quandoPagou('2026-12-05', conf, conf), conf);
// com data e hora de verdade, vale a do comprovante
assert.equal(quandoPagou('2026-12-05T14:50:00-03:00', conf, conf), '2026-12-05T14:50:00-03:00');
// vazio ou inválido: confirmação; sem confirmação: criação
assert.equal(quandoPagou('', conf, 'x'), conf);
assert.equal(quandoPagou('ontem', null, '2026-12-05T10:00:00Z'), '2026-12-05T10:00:00Z');
// comprovante lido pela IA vem "2026-12-05T14:50" (sem fuso): é hora de Brasília, não UTC (senão sairia 11:50)
assert.equal(quandoPagou('2026-12-05T14:50', conf, conf), '2026-12-05T14:50:00-03:00');
assert.equal(quandoPagou('2026-12-05 14:50:30', conf, conf), '2026-12-05T14:50:30-03:00');
assert.equal(new Date(quandoPagou('2026-12-05T14:50', conf, conf)).toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }), '14:50');
assert.match(idx, /quandoPagou\(res\.data_hora/);
console.log('ok: data só com o dia (Asaas) usa a hora da confirmação');
