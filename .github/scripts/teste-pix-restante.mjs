// Executa o cálculo e a troca de Pix reais com banco e Asaas simulados.
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import assert from 'node:assert/strict';

const fonte = stripTypeScriptTypes(readFileSync('supabase/functions/motora-asaas/index.ts', 'utf8'));
const trecho = (inicio, fim) => fonte.slice(fonte.indexOf(inicio), fonte.indexOf(fim, fonte.indexOf(inicio)));
const compartilhado = stripTypeScriptTypes(readFileSync('supabase/functions/_shared/saldo.ts', 'utf8'));
const codigo = trecho('const brl =', 'async function secret') +
    compartilhado.slice(compartilhado.indexOf('function atrasoDataBR')).replaceAll('export ', '') +
    'const carregarAtraso = getAtrasoConfig; const saldoAbertoMotorista = (d, cfg) => consultarSaldo(admin, d, cfg);' +
    'class Aviso extends Error {}\n' +
    trecho('const FALHA =', 'async function avisar') +
    trecho('async function salvarQrParcialNoPerfil', 'async function qrAtraso') +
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
// Controle dos códigos: as regras reais do banco são testadas em teste-seguranca-pix.mjs.
const qrs = {
    travar: async () => 'trava', destravar: async () => {}, dono: async () => null, limpar: async () => ({ achados: [], pendencias: 0 }),
    async rpc(nome, p) {
        if (nome === 'motora_qr_versao') return 'v';
        if (nome === 'motora_qr_vivo') return !!p.p_qr;
        if (nome === 'motora_qr_encerrar') { for (const k of ['parcial','parcial_pendente','atraso_qr']) delete d.pix_extra[k]; return null; }
        assert.equal(nome, 'motora_qr_trocar');
        const ex = { ...d.pix_extra };
        for (const k of p.p_tirar) delete ex[k];
        Object.assign(ex, p.p_por, { asaas: { ...ex.asaas, ...p.p_por.asaas, qr: p.p_qr, qrs: [...new Set([p.p_qr, ...ex.asaas.qrs])] } });
        Object.assign(d, { pix_amount: p.p_valor, pix_code: p.p_codigo, pix_extra: ex });
        return true;
    },
};
const admin = {
    from(t) {
        return {
            select() { return this; }, delete() { return this; }, eq() { return this; }, lt() {},
            insert() { assert.equal(t, 'pix_restante_em_andamento'); return {}; },
            single() { return { data: d }; }, order() { return { data: db[t] }; }, limit() { return { data: [] }; },
        };
    },
};
const atualizar = Function('qrs','admin','getAtrasoConfig','avisar','criarQrAsaasEUpload','Date',
    codigo + '\nreturn atualizarPixRestante;')(qrs, admin, () => ({}), msg => avisos.push(msg), (_, valor) => {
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

// Mesmo pedido antes e depois do prazo, com pagamentos e notificações simulados.
const relogio = class extends Date { static now() { return agora; } };
const pedido = Function('qrs', 'admin', 'getAtrasoConfig', 'avisar', 'criarQrAsaasEUpload', 'Date', 'usuarioAuth', 'json',
    codigo + trecho('async function pixParcialMotorista', 'async function autorizarParcial') +
    '\nreturn pixParcialMotorista;')(qrs, admin, () => ({}), msg => avisos.push(msg),
    (_, valor) => ({ qr: { id: 'parcial' + valor, payload: 'pix' + valor } }), relogio, () => d, x => x);
const dbOriginal = admin.from;
admin.from = t => ({
    ...dbOriginal(t),
    update(patch) { assert.equal(t, 'profiles'); Object.assign(d, patch); return this; }
});
d.role = 'driver';
d.pix_due_at = h.due_at = venc;
h.amount = 1000;
db.receipts = [];
assert.ok((await pedido({}, { valor: 400 })).autorizado);
assert.equal(d.pix_code, 'pix400');
assert.equal(db.receipts.length, 0);
db.receipts.push({ id: 'primeiro', confirmed_at: venc, created_at: h.sent_at, paid_amount: 400 });
await atualizar('d', 'primeiro');
assert.equal(d.pix_amount, 600);
assert.ok((await pedido({}, { valor: 200 })).pendente);
assert.equal(d.pix_extra.parcial_pendente.valor, 200);
assert.equal(d.pix_amount, 600);

d.pix_due_at = h.due_at = '2026-12-15T23:59:59-03:00';
const atraso = Function('qrs', 'admin', 'getAtrasoConfig', 'avisar', 'criarQrAsaasEUpload', 'Date', 'hojeBR',
    codigo + trecho('async function qrAtraso', 'async function cobrarTodos') +
    '\nreturn atualizarQrAtrasoMotorista;')(qrs, admin, () => ({}), msg => avisos.push(msg),
    (_, valor) => ({ qr: { id: 'atraso', payload: 'pix' + valor } }), relogio, () => '2026-12-16');
const atualizado = await atraso(d.id, {});
assert.equal(atualizado.principal, 600);
assert.equal(atualizado.multa, 60);
assert.equal(atualizado.juros, 0.40);
assert.equal(d.pix_amount, 660.40);
assert.ok((await pedido({}, { valor: 200 })).autorizado);
assert.equal(d.pix_extra.parcial_pendente, undefined);
assert.equal(d.pix_extra.atraso_qr, undefined);
assert.equal(d.pix_code, 'pix200');
assert.equal((await pedido({}, { valor: 660.41 })).ok, false);
assert.ok((await pedido({}, { valor: 660.40 })).autorizado);
assert.equal(d.pix_extra.asaas.qr_restante, d.pix_extra.asaas.qr);
assert.equal(d.pix_extra.parcial, undefined);
assert.equal(db.pix_history.length, 1);
console.log('ok: antes do prazo mantém aprovação, depois libera Pix e calcula encargos sobre R$ 600');

// Webhook de um Pix pago depois do vencimento. Não congelar a multa do valor cheio.
db.receipts = [];
let recebido = 400;
const banco = {
    from(t) { return { ...admin.from(t), contains() { return this; }, not() { return this; }, maybeSingle() { return {}; } }; },
    storage: { from: () => ({ upload: async () => ({}) }) },
    rpc(nome, p) {
        assert.equal(nome, 'registrar_pix_asaas');
        db.receipts.push({ id: 'asaas' + recebido, confirmed_at: venc, created_at: venc, ai_result: p.p_result });
        assert.deepEqual(p.p_encargos, []);
        // O gatilho SQL fixa estes encargos uma única vez.
        if (db.pix_history.length === 1) db.pix_history.push({ amount:60.40, multa_fixa:60, juros_fixos:0.40, juros_ate:'2026-12-16', encargo_de:h.id, description:'Encargos [atraso:'+h.id+']' });
        return { data: true };
    }
};
const webhook = Function('qrs', 'admin', 'getAtrasoConfig', 'avisar', 'criarQrAsaasEUpload', 'Date', 'asaas', 'quemPagou',
    codigo + trecho('async function pagamentoRecebido', 'async function atualizarPixRestante') +
    '\nreturn pagamentoRecebido;')(qrs, banco, () => ({}), msg => avisos.push(msg),
    (_, valor) => ({ qr: { id: 'saldo' + valor, payload: 'pix' + valor } }), relogio,
    () => ({ billingType: 'PIX', status: 'RECEIVED', value: recebido, paymentDate: '2026-12-16' }), () => d);
assert.equal((await webhook({ id: 'pix1', pixQrCodeId: d.pix_extra.asaas.qr })).restante, 660.40);
assert.equal(db.pix_history.length, 2);
recebido = 660.40;
assert.equal((await webhook({ id: 'pix2', pixQrCodeId: d.pix_extra.asaas.qr })).restante, 0);
assert.equal(db.pix_history[1].amount, 60.40);
console.log('ok: pagamento em atraso, saldo atualizado e quitação com multa e juros uma única vez');

// Com atraso condicionado à emissão, o cálculo prévio das 4h só vale para o gerador.
const simularSaldo = (hora, cob, emitirPixAtraso=false) => {
    const quando = Date.parse(hora + '-03:00');
    const relogio = class extends Date { static now() { return quando; } };
    return Function('Date','getAtrasoConfig',codigo + 'return calcularSaldo;')(relogio,()=>({}))(
        {pix_sent_at: cob.sent_at},[cob],[{confirmed_at:'2026-12-17T02:10:00-03:00',ai_result:{valor:1000}}],{emitirPixAtraso});
};
const aguarda = { id:'cob1', amount:1500, sent_at:'2026-12-13T09:00:00-03:00', due_at:venc, aguarda_pix_atraso:true };
assert.equal(simularSaldo('2026-12-17T03:59:59',aguarda,true).restanteTotal,500);
assert.equal(simularSaldo('2026-12-17T04:00:00',aguarda,true).restanteTotal,550.33);
const semQr = simularSaldo('2026-12-18T08:00:00',aguarda);
assert.equal(semQr.temAtraso,false);
assert.equal(semQr.restanteTotal,500);
const emitida = {...aguarda, aguarda_pix_atraso:false, pix_atraso_em:'2026-12-18T08:02:00-03:00'};
const comQr = simularSaldo('2026-12-18T08:03:00',emitida);
assert.equal(comQr.temAtraso,true);
assert.equal(comQr.restanteTotal,550.33);
assert.equal(simularSaldo('2026-12-19T09:00:00',emitida).restanteTotal,550.67);
console.log('ok: 03h59, 04h, emissão adiada e segundo dia sem multa repetida');
