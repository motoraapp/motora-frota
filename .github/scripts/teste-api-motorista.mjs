// Exercita o atendente real sem usar contas, chaves ou pagamentos reais.
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const ler = arq => stripTypeScriptTypes(readFileSync('supabase/functions/' + arq, 'utf8'))
    .replace(/^import .*$/gm, '').replace(/^export /gm, '');
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const QRCode = require('qrcode'), jsQR = require('jsqr'), { PNG } = require('pngjs');
const atender = Function('QRCode','jsQR','PNG','Date', ler('_shared/pix.ts') + ler('_shared/saldo.ts') + ler('motora-api-motorista/index.ts').split('const chaves =')[0] +
    '\nreturn atender;')(QRCode,jsQR,PNG,class extends Date { static now() { return Date.parse('2026-12-16T12:00:00-03:00'); } });
const html = readFileSync('index.html','utf8');
const gerar = Function(html.slice(html.indexOf('function crc16(str)'),html.indexOf('const PIX_AUTO_TXID'))+';return pixGerarCodigo')();
const codigo = gerar({chave:'00000000-0000-0000-0000-000000000000',valor:500});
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
    app_settings:[{key:'muse_api_real_enabled',value:true}]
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
assert.match(pix.qr_code_imagem,/^data:image\/png;base64,/);
const bytes=Buffer.from(pix.qr_code_imagem.split(',')[1],'base64');
const png=PNG.sync.read(bytes);
assert.equal(jsQR(new Uint8ClampedArray(png.data),png.width,png.height).data,codigo);
let assinadas=0;
admin.storage={from:()=>({download:()=>({data:new Blob([bytes])}),createSignedUrl:(path,ttl)=>{
    assinadas++;
    return {data:{signedUrl:'teste/'+path+'/'+ttl}};
}})};
perfil.pix_qr_path='b/pix-qr-1.png';
assert.equal((await consultar('pix_atual')).qr_code_imagem,pix.qr_code_imagem);
perfil.pix_qr_path='a/pix-qr-1.png';
const assinado=await consultar('pix_atual');
assert.equal(assinado.qr_code_imagem,'teste/a/pix-qr-1.png/600');
assert.ok(assinado.qr_code_expira_em);
perfil.pix_code=gerar({chave:'00000000-0000-0000-0000-000000000000',valor:1500});
assert.equal((await consultar('pix_atual')).qr_code_imagem,null);
perfil.pix_code=codigo;
assert.equal(assinadas,1);
delete perfil.pix_qr_path;
assert.equal((await consultar('historico')).pagamentos.length,1);
assert.deepEqual((await consultar('lembretes')).avisos.map(x=>x.tipo),['pix_disponivel','vence_hoje','parcial']);
h.due_at=perfil.pix_due_at='2026-12-15T23:59:59-03:00';
assert.equal((await consultar('resumo')).saldo.valor,500.33);
assert.equal((await consultar('pix_atual')).ativo,false);
db.pix_history.splice(1,1);
assert.equal((await consultar('resumo')).saldo.valor,550.33);
assert.equal((await consultar('lembretes')).avisos[0].multa.valor,50);
db.pix_history.push({driver_id:'a',amount:50.33,encargo_de:h.id,juros_fixos:0.33,juros_ate:'2026-12-16',description:'Encargos [atraso:semana]'});
db.receipts.push({...r,ai_result:{valor:250}});
const segunda=await consultar('resumo');
assert.equal(segunda.saldo.valor,300.33);
assert.equal(segunda.multa.valor,50);
db.receipts.pop();db.pix_history.pop();
perfil.pix_extra.contrato_encerrado=true;
await consultar('historico',403);
delete perfil.pix_extra.contrato_encerrado;
db.receipts.push(...Array(40).fill(r));
assert.equal((await consultar('historico')).pagamentos.length,10);
assert.equal((await consultar('historico&limite=99')).pagamentos.length,30);

const original = perfil.pix_extra;
db.app_settings = [];
for (const acao of ['resumo','pix_atual','historico','lembretes']) await consultar(acao,403);
db.app_settings = [{key:'muse_api_real_enabled',value:'true'}];
await consultar('resumo',403);
db.app_settings = [{key:'muse_api_real_enabled',value:true}];
await consultar('resumo');
perfil.created_at = '2026-12-13T12:00:00-03:00';
perfil.pix_extra = {muse_demonstracao:true,muse_demo_config:{aluguel_semanal:100,caucao_total:200,caucao_paga:100,veiculo_modelo:"BYD/KING"}};
db.app_settings = [];
let leituraReal = 0;
const fromOriginal=admin.from;
admin.from=function(tab){if(tab!=='profiles'){leituraReal++;throw Error('Tabelas reais indisponíveis na demo');}return fromOriginal.call(this,tab);};
const sim=await consultar('resumo');
assert.equal(sim.demonstracao,true);
assert.deepEqual([sim.aluguel_semanal.valor,sim.saldo_aluguel.valor,sim.caucao.total.valor,sim.caucao.paga.valor,sim.caucao.restante.valor,sim.saldo.valor],[100,100,200,100,100,200]);
assert.equal(sim.veiculo.placa,'TESTE');
assert.equal(sim.veiculo.modelo,'BYD/KING');
const simPix=await consultar('pix_atual');
assert.deepEqual([simPix.pagavel,simPix.valor.valor,simPix.copia_e_cola,simPix.qr_code_imagem,simPix.qr_code_expira_em],[false,100,null,null,null]);
const simHist=await consultar('historico');
assert.deepEqual(simHist.cobrancas.map(v=>[v.valor.valor,v.situacao]),[[100,'Em aberto'],[200,'Parcial']]);
assert.equal(simHist.pagamentos.length,1);
assert.equal(simHist.pagamentos[0].valor.valor,100);
assert.match(simHist.pagamentos[0].descricao,/caução/);
assert.equal((await consultar('historico&limite=1')).cobrancas.length,1);
assert.deepEqual((await consultar('lembretes')).avisos.map(v=>v.tipo),['pix_demonstracao','caucao_pendente']);
assert.equal(leituraReal,0);
const antesDemo={...perfil};
perfil.pix_extra={muse_demonstracao:true};
assert.equal((await consultar('resumo')).demonstracao,true);
assert.equal((await consultar('pix_atual')).copia_e_cola,null);
Object.assign(perfil,antesDemo);
perfil.pix_extra=original;
admin.from=fromOriginal;
perfil.pix_extra={...original,muse_demo_config:{aluguel_semanal:100,caucao_total:200,caucao_paga:100}};
await consultar('resumo',403);
db.app_settings=[{key:'muse_api_real_enabled',value:true}];
assert.equal((await consultar('resumo')).demonstracao,undefined);
perfil.pix_extra=original;
while(usos<60) await consultar('resumo');
await consultar('resumo',429);
console.log('ok: API individual, saldo, atraso, histórico, revogação e limite');
