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
