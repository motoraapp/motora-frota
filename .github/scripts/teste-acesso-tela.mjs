// Exercita funções reais da tela com DOM/Auth fictícios e sem rede.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const s=readFileSync('index.html','utf8');
const fonte=s.slice(s.indexOf('// Primeiro acesso e recuperação:'),s.indexOf('async function logout()'));
const nodes=new Map(),get=id=>{if(!nodes.has(id)){const set=new Set();nodes.set(id,{value:'',textContent:'',checked:false,focus(){},classList:{add:x=>set.add(x),remove:x=>set.delete(x),contains:x=>set.has(x),toggle:(x,b)=>b?set.add(x):set.delete(x)}});}return nodes.get(id);};
const doc={getElementById:get};
get('modalAcesso').classList.add('hidden');
const state={user:null,profile:null,viewingAs:null};
let ped=false,loginSenha='',requests=[],forca=false,signouts=[],section='',sessaoErro=false;
const auth={signInWithPassword:async({email,password})=>{loginSenha=password;return password==='123456'?{error:{message:'User is banned',code:'user_banned'}}:{data:{user:{id:'x',email}},error:null};},signOut:async(opts)=>{signouts.push(opts.scope);}};
const sb={auth,rpc:async()=>sessaoErro?{error:Error('offline')}:{data:ped},functions:{invoke:async(_,args)=>{requests.push(args.body);return {data:{ok:true}};}}};
const load=async opts=>{forca=opts?.verificarSenha===true;state.profile={role:'driver'};return true;};
const ui=Function('document','state','sb','loadAndRender','drvMuseReset','DEMO','demoLoginRole','loginErro','friendlyError','setBusy','showSection','showToast','lsSet','lsDel','toEmail','showLogin','masterBack','switchingAccount','exitViewAs','devicePrefs',
 fonte+'\nreturn {handleLogin,salvarAcesso,verificarTrocaAcesso,acessoCancelar,acessoUsarCodigo,fecharAcesso};')
(doc,state,sb,load,()=>{},false,()=>null,()=>{},e=>e.message,()=>{},v=>section=v,()=>{},()=>{},()=>{},x=>x.includes('@')?x:x+'@teste.invalid',x=>x.split('@')[0],()=>false,false,async()=>{},()=>({done:true}));
const e={preventDefault(){},target:{}};
// Primeiro acesso: Auth recusa o temporário, a confirmação de credencial ocorre sem sessão.
get('loginUser').value='motorista';get('loginPass').value='123456';
await ui.handleLogin(e);
assert.equal(requests[0].acao,'verificar');assert.equal(state.user,null);
assert.equal(get('modalAcesso').classList.contains('hidden'),false);
assert.equal(get('acessoCodigoBox').classList.contains('hidden'),true);
get('acessoNova').value='NovaSenha123';get('acessoNova2').value='outra';
await ui.salvarAcesso(e);assert.equal(requests.length,1);
get('acessoNova2').value='NovaSenha123';await ui.salvarAcesso(e);
assert.equal(requests[1].acao,'ativar');assert.equal(requests[1].codigo,'123456');
assert.equal(loginSenha,'NovaSenha123');assert.equal(forca,true);assert.equal(get('modalAcesso').classList.contains('hidden'),true);
assert.equal(get('acessoNova').value,'');
// Sessão existente restaurada: modal obrigatório no gate, alternativa de recuperação sem logout.
state.profile={role:'driver'};state.user={id:'x',email:'motorista@teste.invalid'};ped=true;
assert.equal(await ui.verificarTrocaAcesso(),false);assert.equal(section,'secLogin');
assert.equal(signouts.length,0);
ui.acessoUsarCodigo(); assert.equal(get('acessoUsuarioBox').classList.contains('hidden'),false);assert.equal(signouts.length,0);
get('acessoCodigo').value='ABCD0123456789AB';get('acessoNova').value='Recuperada123';get('acessoNova2').value='Recuperada123';
await ui.salvarAcesso(e);assert.equal(requests.at(-1).acao,'recuperar');assert.equal(loginSenha,'Recuperada123');
ped=true;await ui.verificarTrocaAcesso();get('acessoCodigo').value='SenhaAtual123';get('acessoNova').value='OutraSenha456';get('acessoNova2').value='OutraSenha456';
await ui.salvarAcesso(e);assert.equal(requests.at(-1).acao,'trocar_existente');assert.equal(loginSenha,'OutraSenha456');
ped=true;await ui.verificarTrocaAcesso();await ui.acessoCancelar();assert.deepEqual(signouts,['local']);assert.equal(state.user,null);
state.profile={role:'master'};assert.equal(await ui.verificarTrocaAcesso(),true);
state.profile={role:'driver'};state.user={email:'motorista@teste.invalid'};sessaoErro=true;assert.equal(await ui.verificarTrocaAcesso(),false);assert.equal(section,'secLogin');
// Entry points do PWA: restauração de sessão, retorno de background e operação em curso.
assert.match(s,/if \(\(!conhecido \|\| opts\?\.verificarSenha \|\| senhaVerificacaoBloqueada\) && !await verificarTrocaAcesso\(\)\) return false/);
assert.match(s,/visibilitychange', \(\) => \{ if \(document.visibilityState === 'visible'\) autoRefresh\(\{verificarSenha:true\}\)/);
assert.match(s,/if \(document.querySelector\('button\[type=submit\]:disabled'\)\) return/);
assert.match(s,/if \(acessoPendente && acessoObrigatorio\) return false/);
console.log('ok: primeiro acesso sem sessão, confirmação, login novo automático, recuperação sem logout manual, existente pendente, cancelamento local e gatilhos da PWA');

// A locadora não perde as restrições de exibição durante uma falha de rede.
const fontePreferencias = s.slice(s.indexOf('const DRIVER_FEATURES ='), s.indexOf('async function saveDriverFeatures('));
for (const [resposta, permitido] of [
  [{data:null, error:null},true],
  [{data:{value:{foto:false}}},true],
  [{data:{value:{pagamento:false}}},false],
  [{data:null,error:{message:'sem rede'}},false],
  [{data:{value:{pagamento:'false'}}},false],
  [{data:{value:null}},false],
  [new Error('offline'),false],
]) {
  const cliente = { from:()=>({ select(){return this}, eq(){return this}, async maybeSingle(){
    if (resposta instanceof Error) throw resposta;
    return resposta;
  }}) };
  const perfil = {};
  const preferencias = Function('sb','state',fontePreferencias+';return {loadDriverFeatures,feat}')(cliente,perfil);
  perfil.features = await preferencias.loadDriverFeatures();
  assert.equal(preferencias.feat('pagamento'),permitido);
}
console.log('ok: preferências ausentes, ajustes parciais, pagamento desativado, falha de leitura e valor inválido');
