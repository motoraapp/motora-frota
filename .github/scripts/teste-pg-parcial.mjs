// Usa o rateio e selo reais do index, sem Supabase, banco ou alteração de cobrança.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync('index.html','utf8');
const linha=nome=>s.match(new RegExp('function '+nome+'\\([^\\n]+'))[0];
const bloco=s.slice(s.indexOf('function allocatePix('),s.indexOf('function reciboData('));
const state={pixHistory:[],receipts:[]};
const api=Function('state',linha('receiptValue')+'\n'+linha('ehLinhaEncargo')+'\n'+bloco+'\nreturn {seloPagamento,allocatePix};')(state);
const motorista={id:'s',payment_status:'Em dia'};
const h=(id,amount,date='2026-12-23T00:00:00Z',extra={})=>({id,driver_id:'s',amount,sent_at:date,description:'Aluguel semanal',...extra});
const r=(valor,extra={})=>({id:'r'+valor,driver_id:'s',created_at:'2026-12-23T10:00:00Z',confirmed_at:'2026-12-23T10:01:00Z',ai_result:{valor},...extra});
function check(history,receipts,status,esperado) {
 state.pixHistory=history;state.receipts=receipts;motorista.payment_status=status;
 const snapshot=JSON.stringify({state,motorista});const antes=api.allocatePix('s');
 assert.equal(api.seloPagamento(motorista).texto,esperado);
 assert.deepEqual(api.allocatePix('s'),antes);assert.equal(JSON.stringify({state,motorista}),snapshot);
}
check([h('semana',1500)],[r(1100)],'Em dia','PG parcial');
assert.equal(api.allocatePix('s').charges[0].remaining,400);
check([h('semana',1500)],[r(1100)],'Em atraso','PG parcial · Em atraso');
check([h('semana',1500)],[],'Em dia','Em dia');
check([h('semana',1500)],[],'Em atraso','Em atraso');
check([h('semana',1500)],[r(1500)],'Em dia','Em dia');
// Histórico quitado + semana ainda sem nenhum abatimento não é parcial.
const anterior=h('antiga',1500,'2026-12-16T00:00:00Z'),atual=h('semana',1500);
check([anterior,atual],[r(1500)],'Em dia','Em dia');
check([anterior,atual],[r(1600)],'Em dia','PG parcial');
assert.equal(api.allocatePix('s').charges[1].remaining,1400);
check([anterior,atual],[r(3000)],'Em dia','Em dia');
// Encargo isolado parcialmente pago não sinaliza aluguel parcial; principal parcialmente pago, sim.
const enc=h('enc',150,'2026-12-24T00:00:00Z',{encargo_de:'semana',description:'Encargos [atraso:semana]'});
check([atual,enc],[r(1550)],'Em atraso','Em atraso');
check([atual,enc],[r(1100)],'Em atraso','PG parcial · Em atraso');
const legado=h('enc2',150,'2026-12-24T00:00:00Z',{description:'Multa por atraso'});
check([atual,legado],[r(1550)],'Em atraso','Em atraso');
// Pedido de Pix menor ou comprovante pendente/recusado não é pagamento confirmado.
motorista.pix_extra={parcial_pendente:{valor:100}};
check([atual],[r(1100,{confirmed_at:null,ai_status:'pendente'})],'Em dia','Em dia');
check([atual],[r(1100,{rejected_at:'2026-12-23'})],'Em dia','Em dia');
check([atual],[r(1100,{driver_id:'outra'})],'Em dia','Em dia');
check([atual],[r(1100,{ai_result:{valor:1100,id_transacao:'t'}}),r(1100,{ai_result:{valor:1100,id_transacao:'t'}})],'Em dia','PG parcial');
assert.equal(api.allocatePix('s').charges[0].remaining,400);
// UI mantém ordenação e cores do atraso; os lugares equivalentes adotam o texto.
assert.match(s,/const ordem = d => parcPendDe\(d\) \? 0 : d.payment_status === 'Em atraso' \? 1 : pendDe\(d\) \? 2 : 3/);
assert.match(s,/const sit = contratoEnc \? \['aviso', 'Encerrado'\] : selo.parcial \? \[atraso \? 'ruim' : 'aviso', selo.texto\]/);
assert.match(s,/statusText\.innerText = selo\.texto/);
assert.match(s,/selo\.parcial \? selo\.texto : d\.payment_status/);
console.log('ok: selo PG parcial por cobrança; sem alterar rateio, quitado, atraso, comprovante, múltiplas cobranças, encargos e duplicidade');
