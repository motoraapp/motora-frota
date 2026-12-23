import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import assert from 'node:assert/strict';
const carregar=p=>Function(stripTypeScriptTypes(readFileSync(p,'utf8').split('const chaves=')[0]).replace(/^import .*$/gm,'').replace(/^export /gm,'')+'\nreturn atender;')();
const atender=carregar('supabase/functions/motora-acesso/index.ts');
const loginAs=carregar('supabase/functions/motora-login-as/index.ts');
const id='00000000-0000-0000-0000-000000000001',master='00000000-0000-0000-0000-000000000002';
let updates=0,claims=0,troca=0,finalizacoes=[],consumida=false,erroAuth=false,perfilPendente=true,adminRole='master',removido=false,links=0;
let chamada=[], vazamento='ok', hCalls=0;
const checarMock=async()=>{hCalls++;chamada.push('hibp');return vazamento;};
const admin={rpc:async(nome,p)=>{
 chamada.push(nome+(nome==='motora_validar_temporario'?(p.p_consumir?':consumir':':validar'):''));
 if(nome==='motora_validar_temporario'){
  if(p.p_codigo!=='123456'&&p.p_codigo!=='A000000000000001')return {data:null};
  if(consumida)return {data:null};
  if(!p.p_consumir)return {data:{ok:true}};
  if(consumida)return {data:null};consumida=true;claims++;return {data:{driver_id:id,claim:'c'}};
 }
 if(nome==='motora_reivindicar_troca_existente'){assert.equal(p.p_driver,id);troca++;return {data:{driver_id:id,claim:'c'}};}
 if(nome==='motora_finalizar_temporario'){finalizacoes.push(p.p_sucesso);return {data:true};}
 if(nome==='motora_primeiro_pendente')return {data:perfilPendente};
 throw Error('RPC inesperada');},
 from(tab){assert.equal(tab,'profiles');let v;return {select(){return this},eq(k,x){v=x;return this},maybeSingle(){return {data:v===master?{id:master,role:adminRole,deleted_at:null}:{id,name:'Motorista fictício',role:'driver',deleted_at:removido?'data':null}}}};},
 auth:{getUser:async(t)=>({data:{user:t==='token-driver'?{id,email:'motorista@teste.invalid'}:t==='token-master'?{id:master}:null}}),
 admin:{updateUserById:async(uid,p)=>{assert.equal(uid,id);assert.ok(p.password.length>=10);updates++;return erroAuth?{error:Error('segredo interno') }:{data:{user:{id}}};},
 getUserById:async()=>({data:{user:{email:'motorista@teste.invalid'}}}),
 generateLink:async()=>{links++;return {data:{properties:{hashed_token:'simulado'}}};}}}};
const provar=async(email,p,uid)=>email==='motorista@teste.invalid'&&p==='senha-antiga'&&uid===id;
const req=(b,t='')=>new Request('https://teste.invalid',{method:'POST',headers:{'Content-Type':'application/json',...(t?{Authorization:'Bearer '+t}:{})},body:JSON.stringify(b)});
const chamar=(b,t='')=>atender(req(b,t),admin,provar,checarMock);
assert.equal((await atender(new Request('https://teste.invalid'),admin,provar,checarMock)).status,405);
assert.equal((await atender(new Request('https://teste.invalid',{method:'OPTIONS'}),admin,provar,checarMock)).status,204);
assert.equal((await chamar({acao:'verificar',email:'x',codigo:'123456'})).headers.get('cache-control'),'no-store');
assert.equal(updates,0);assert.equal(claims,0);
assert.equal((await chamar({acao:'verificar',email:'x',codigo:'999999'})).status,400);
const payload={acao:'ativar',email:'x',codigo:'123456',nova:'NovaSenha123',confirmacao:'NovaSenha123'};
assert.equal((await chamar({...payload,nova:'123456',confirmacao:'123456'})).status,400);
assert.equal((await chamar({...payload,confirmacao:'diferente'})).status,400);
assert.equal(claims,0);
vazamento='indisponivel';assert.equal((await chamar(payload)).status,503);assert.equal(claims,0);assert.equal(updates,0);assert.deepEqual(chamada.slice(-2),['motora_validar_temporario:validar','hibp']);
vazamento='vazada';assert.equal((await chamar(payload)).status,400);assert.equal(claims,0);assert.equal(updates,0);
const preH=hCalls;assert.equal((await chamar({...payload,codigo:'999999'})).status,400);assert.equal(hCalls,preH);
vazamento='ok';
assert.equal((await chamar(payload)).status,200);assert.equal(updates,1);assert.equal(claims,1);assert.deepEqual(finalizacoes,[true]);
assert.deepEqual(chamada.slice(-4),['motora_validar_temporario:validar','hibp','motora_validar_temporario:consumir','motora_finalizar_temporario']);
assert.equal((await chamar(payload)).status,400);assert.equal(updates,1);
consumida=false;erroAuth=true;
const falha=await chamar({...payload,acao:'recuperar',codigo:'a000-0000-0000-0001'});
assert.equal(falha.status,503);assert.doesNotMatch(await falha.text(),/segredo interno/);assert.deepEqual(finalizacoes,[true,false]);
assert.equal((await chamar({...payload,acao:'recuperar',codigo:'a000000000000001'})).status,400);
erroAuth=false;
const ex={...payload,acao:'trocar_existente',codigo:'senha-antiga'};
assert.equal((await chamar(ex)).status,400);
assert.equal((await chamar({...ex,codigo:'senha-errada'},'token-driver')).status,400);assert.equal(troca,0);
vazamento='indisponivel';assert.equal((await chamar(ex,'token-driver')).status,503);assert.equal(troca,0);assert.equal(updates,2);
vazamento='vazada';assert.equal((await chamar(ex,'token-driver')).status,400);assert.equal(troca,0);assert.equal(updates,2);
assert.equal((await chamar({...ex,acao:'validar_nova'},'token-driver')).status,400);assert.equal(troca,0);assert.equal(updates,2);
vazamento='ok';
assert.equal((await chamar({...ex,acao:'validar_nova'})).status,400);
assert.equal((await chamar({...ex,acao:'validar_nova',codigo:'errada'},'token-driver')).status,400);
assert.equal((await chamar({...ex,acao:'validar_nova'},'token-driver')).status,200);
assert.equal(troca,0);assert.equal(updates,2);
assert.equal((await chamar(ex,'token-driver')).status,200);assert.equal(troca,1);assert.equal(updates,3);
// Master não consegue emitir magiclink de motorista pendente; ação existente normal após troca.
assert.equal((await loginAs(req({driver_id:id},'token-driver'),admin)).status,403);
assert.equal((await loginAs(req({driver_id:id},'token-master'),admin)).status,403);assert.equal(links,0);
perfilPendente=false;assert.equal((await loginAs(req({driver_id:id},'token-master'),admin)).status,200);assert.equal(links,1);
removido=true;assert.equal((await loginAs(req({driver_id:id},'token-master'),admin)).status,404);assert.equal(links,1);
assert.equal((await loginAs(new Request('https://teste.invalid'),admin)).status,405);
console.log('ok: endpoints primeiro acesso, recuperação, sessão atual reautenticada, falha sem replay, ausência de sessão prematura e magiclink restrito');
