// Exercita o atendente real sem usar contas, chaves ou pagamentos reais.
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const ler = arq => stripTypeScriptTypes(readFileSync('supabase/functions/' + arq, 'utf8'))
    .replace(/^import .*$/gm, '').replace(/^export /gm, '');
const atender = Function('Date', ler('_shared/saldo.ts') + ler('motora-api-motorista/index.ts').split('const chaves =')[0] +
    '\nreturn atender;')(class extends Date { static now() { return Date.parse('2026-12-16T12:00:00-03:00'); } });
const codigo = '0002010014BR.GOV.BCB.PIX013600000000-0000-0000-0000-00000000000063040000';
const enviada = '2026-12-13T12:00:00-03:00', venc = '2026-12-16T23:59:59-03:00';
const perfil = { role:'driver', id:'a', name:'Ana', vehicle_id:'v', pix_sent_at:enviada, pix_due_at:venc,
    pix_amount:500, pix_code:codigo, pix_extra:{ asaas:{ qr:'qr', qr_restante:'qr' } }, cpf:'sigilo' };
const h = { driver_id:'a', id:'semana', amount:1500, sent_at:enviada, due_at:venc, description:'Aluguel sigilo' };
const r = { driver_id:'a', created_at:enviada, confirmed_at:enviada, ai_result:{valor:1000, pagador_nome:'sigilo'} };
const db = {
    profiles:[{id:'b',role:'driver',name:'sigilo'},perfil],
    vehicles:[{id:'b',model:'sigilo'}, {id:'v',model:'Carro',plate:'ABC1234',deleted_at:null}],
    receipts:[r,{...r,driver_id:'b'}],
    pix_history:[h,{driver_id:'a',amount:0,description:'Multa e juros dispensados pela locadora [atraso:semana]'}, {...h,driver_id:'b'}],
    app_settings:[]
};
const chave = 'mtr_live_' + '1'.repeat(64);
let revogada = false, usos = 0;
const admin = {
    rpc(nome, {p_hash}) {
        assert.equal(nome, 'validar_chave_motorista');
        if (revogada || p_hash !== createHash('sha256').update(chave).digest('hex')) return {data:null};
        return {data: ++usos > 60 ? { limite:true } : { driver_id:'a' }};
    },
    from(tab) {
        let linhas = db[tab];
        return { select(){return this;}, eq(k,v){linhas=linhas.filter(x=>x[k]===v);return this;}, is(k,v){return this.eq(k,v);},
            order(){return {data:linhas};}, maybeSingle(){return {data:linhas[0]};} };
    }
};
async function consultar(acao, status=200, headers={'x-api-key':chave}, method='GET') {
    const req = new Request('https://teste.invalid/?driver_id=b&acao='+acao,{headers,method});
    const res = await atender(req,admin);
    assert.equal(res.status,status);
    const msg = await res.json();
    assert.equal(msg.ok,status===200);
    assert.doesNotMatch(JSON.stringify(msg),/sigilo|mtr_live_|key_hash|driver_id/);
    return msg;
}
const sem = await consultar('resumo',401,{});
assert.deepEqual(await consultar('resumo',401,{'x-api-key':chave.replaceAll('1','2')}),sem);
revogada=true;
assert.deepEqual(await consultar('resumo',401),sem);
revogada=false;
await consultar('resumo',405,{},'POST');
const a=await consultar('resumo',200,{authorization:'Bearer '+chave});
assert.equal(a.nome,'Ana');
assert.equal(a.veiculo.placa,'ABC1234');
assert.equal(a.saldo.valor,500);
assert.equal(a.multa.valor,0);
const pix=await consultar('pix_atual');
assert.equal(pix.valor.valor,500);
assert.equal(pix.copia_e_cola,codigo);
assert.equal((await consultar('historico')).pagamentos.length,1);
assert.deepEqual((await consultar('lembretes')).avisos.map(x=>x.tipo),['pix_disponivel','vence_hoje','parcial']);
h.due_at=perfil.pix_due_at='2026-12-15T23:59:59-03:00';
assert.equal((await consultar('resumo')).saldo.valor,500.33);
assert.equal((await consultar('pix_atual')).ativo,false);
db.pix_history.splice(1,1);
assert.equal((await consultar('resumo')).saldo.valor,550.33);
assert.equal((await consultar('lembretes')).avisos[0].multa.valor,50);
perfil.pix_extra.contrato_encerrado=true;
await consultar('historico',403);
delete perfil.pix_extra.contrato_encerrado;
db.receipts.push(...Array(40).fill(r));
assert.equal((await consultar('historico')).pagamentos.length,10);
assert.equal((await consultar('historico&limite=99')).pagamentos.length,30);
while(usos<60) await consultar('resumo');
await consultar('resumo',429);
console.log('ok: API individual, saldo, atraso, histórico, revogação e limite');
