// Executa o cálculo e a troca de Pix reais com banco e Asaas simulados.
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import assert from 'node:assert/strict';

const fonte = stripTypeScriptTypes(readFileSync('supabase/functions/motora-asaas/index.ts', 'utf8'));
const trecho = (inicio, fim) => fonte.slice(fonte.indexOf(inicio), fonte.indexOf(fim, fonte.indexOf(inicio)));
const codigo = trecho('const brl =', 'async function secret') +
    trecho('function atrasoDataBR', 'async function cobrarMotorista') +
    trecho('async function saldoAbertoMotorista', 'async function atualizarQrAtrasoMotorista') +
    trecho('async function atualizarPixRestante', 'async function usuarioAuth');
const agora = Date.parse('2026-12-16T12:00:00-03:00');
const venc = '2026-12-16T23:59:59-03:00';
const h = { id: 'semana', amount: 1500, sent_at: '2026-12-13T09:00:00-03:00', due_at: venc };
const pagamento = { id: 'manual', confirmed_at: venc, ai_result: { valor: 1000, id_transacao: 't1' } };
const db = {
    receipts: [pagamento, { ...pagamento, id: 'repetido' }],
    pix_history: [h, { amount: 0, description: 'Multa e juros dispensados pela locadora [atraso:semana]' }],
};
const d = { id: 'd', name: 'Soyer', pix_sent_at: h.sent_at, pix_amount: 1500, pix_code: 'cheio',
    pix_extra: { parcial: {}, parcial_pendente: {}, atraso_qr: {}, asaas: { qr: 'antigo', qrs: ['antigo'] } } };
const avisos = [], gerados = [];
let falha = false;
const admin = {
    from(t) {
        return {
            select() { return this; }, delete() { return this; }, eq() { return this; }, lt() {},
            insert() { assert.equal(t, 'pix_restante_em_andamento'); return {}; },
            single() { return { data: d }; }, order() { return { data: db[t] }; },
        };
    },
    rpc(nome, p) {
        assert.equal(nome, 'asaas_set_partial_qr');
        Object.assign(d, { pix_amount: p.p_amount, pix_code: p.p_code, pix_extra: p.p_extra });
        return {};
    }
};
const atualizar = Function('admin','getAtrasoConfig','avisar','criarQrAsaasEUpload','Date',
    codigo + '\nreturn atualizarPixRestante;')(admin, () => ({}), msg => avisos.push(msg), (_, valor) => {
        if (falha) throw Error('Asaas indisponível (teste)');
        gerados.push(valor);
        return { qr: { id: 'qr' + gerados.length, payload: 'codigo' + valor } };
    }, class extends Date { static now() { return agora; } });

await atualizar('d', 'manual');
assert.deepEqual(gerados, [500]);
assert.equal(d.pix_code, 'codigo500');
assert.deepEqual(d.pix_extra.asaas.qrs, ['qr1', 'antigo']);
for (const k of ['parcial','parcial_pendente','atraso_qr']) assert.ok(!(k in d.pix_extra));
assert.equal(avisos[0].body.replaceAll('\u00a0',' '), 'Recebemos seu pagamento parcial de R$ 1.000,00. Geramos um novo Pix de R$ 500,00 com o valor restante, já disponível na aba Pagamento.');
await atualizar('d', 'repetido');
await atualizar('d', 'manual');
assert.deepEqual(gerados, [500]);
h.due_at = '2026-12-15T23:59:59-03:00';
await atualizar('d', 'manual');
assert.equal(d.pix_amount, 500.33); // só juros após o novo prazo
db.pix_history.pop();
await atualizar('d', 'manual');
assert.equal(d.pix_amount, 550.33);
h.due_at = venc;
await atualizar('d', null); // dispensa posterior
assert.equal(d.pix_amount, 500);
await atualizar('d', null, { valor: 1000, qrPago: d.pix_extra.asaas.qr });
assert.equal(gerados.length, 5); // QR consumido, mesmo valor
falha = true;
db.receipts.push({ id: 'comprovante', confirmed_at: venc, ai_result: { valor: 200 } });
assert.equal((await atualizar('d', 'comprovante')).ok, false);
assert.equal(avisos.at(-1).type, 'master_alert');
assert.match(avisos.at(-1).body, /manualmente.*300,00/);
falha = false;
await atualizar('d', 'comprovante');
assert.equal(d.pix_amount, 300);
db.receipts.push({ id: 'fim', confirmed_at: venc, ai_result: { valor: 300 } });
assert.equal((await atualizar('d', 'fim')).restante, 0);
assert.equal(gerados.length, 6);
console.log('ok: Pix do restante, dispensa, duplicidade, falha e quitação');
