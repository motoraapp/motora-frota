// Pedido do dono (05/12/2026): no dia do pagamento, o lembrete das 12h é só a notificação do app
// e o das 19h é só WhatsApp, começando com "LEMBRETE".
// Uso: node .github/scripts/teste-lembrete.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { opcoesLembrete } from '../../supabase/functions/motora-lembretes/lembrete.js';
import { canaisDoAviso, comPrefixo } from '../../supabase/functions/motora-push/regras.js';

// 12h: só notificação do app
assert.deepEqual(canaisDoAviso(opcoesLembrete('app')), { app: true, whatsapp: false });
// 19h: só WhatsApp, com LEMBRETE no começo
const noite = opcoesLembrete('whatsapp');
assert.deepEqual(canaisDoAviso(noite), { app: false, whatsapp: true });
assert.equal(noite.prefixo, 'LEMBRETE');
// outros avisos ao motorista continuam indo pelos dois
assert.deepEqual(canaisDoAviso({}), { app: true, whatsapp: true });
assert.deepEqual(canaisDoAviso(opcoesLembrete('')), { app: true, whatsapp: true });

// a mensagem do WhatsApp sempre começa com LEMBRETE, escrita pela IA ou não
assert.match(comPrefixo('Olá, Soyer! Seu Pix vence hoje.', 'LEMBRETE'), /^LEMBRETE\n/);
assert.equal(comPrefixo('LEMBRETE: seu Pix vence hoje', 'LEMBRETE'), 'LEMBRETE: seu Pix vence hoje'); // não repete
assert.equal(comPrefixo('Oi', ''), 'Oi');

// os dois horários chamam a função com o canal certo (SQL do cron)
const sql = readFileSync(new URL('../../supabase/2026-12-05-lembrete-12h-app-19h-whatsapp.sql', import.meta.url), 'utf8');
assert.match(sql, /motora-lembretes-motorista-12h[\s\S]*"canal":"app"/);
assert.match(sql, /motora-lembretes-motorista'[\s\S]*"canal":"whatsapp"/);
console.log('ok: lembrete 12h só no app e 19h só no WhatsApp com LEMBRETE');
