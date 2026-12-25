// Node 24, sem rede ou credenciais reais.
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import assert from 'node:assert/strict';

const origem = 'https://app.example';
const logs = [];
const registrar = (...args) => logs.push(args);
function carregar(nome, token, lista = origem) {
  let atender;
  const Deno = { env: { get: k => k.endsWith('_ORIGENS') ? lista : undefined }, serve: f => atender = f };
  const db = {
    from() { return this }, select() { return this }, eq() { return this },
    maybeSingle() {
      if (token === 'falha') throw Error('detalhe-privado');
      return { data: { value: token } };
    },
    rpc: () => ({ data: { limite: true } })
  };
  const codigo = (['origens','senha-vazada',...(nome==='asaas'?['qr']:[])].map(n=>readFileSync('supabase/functions/_shared/'+n+'.ts','utf8')).join('\n')+'\n'+readFileSync('supabase/functions/motora-' + nome + '/index.ts','utf8'))
    .replace(/^import .*$/gm,'').replace(/^export /gm,'');
  Function('Deno','createClient','console','fetch',stripTypeScriptTypes(codigo))(
    Deno, () => db, { log: registrar, warn: registrar, error: registrar }, () => { throw Error('sem rede') });
  return (method, headers = {}, body) => atender(new Request('https://teste.invalid', { method, headers, body }));
}
for (const nome of ['asaas','api-motorista','acesso','login-as']) {
  const servir = carregar(nome);
  assert.equal((await servir('OPTIONS',{origin:'https://outro.example'})).status,403);
  const permitido = await servir('OPTIONS',{origin:origem});
  assert.equal(permitido.headers.get('access-control-allow-origin'),origem);
  assert.equal(permitido.headers.get('cache-control'),'no-store');
  assert.equal((await carregar(nome,null,'')('OPTIONS')).headers.get('access-control-allow-origin'),null);
  assert.equal((await carregar(nome,null,'')('OPTIONS',{origin:'https://motoraapp.github.io'})).headers.get('access-control-allow-origin'),'https://motoraapp.github.io');
  assert.equal((await carregar(nome,null,'*')('OPTIONS',{origin:'https://fora.test'})).status,403);
}
const api = carregar('api-motorista');
assert.equal((await api('GET')).status,401);
assert.equal((await api('GET',{'x-api-key':'mtr_live_'+'0'.repeat(64)})).status,429);
const pix = carregar('asaas','teste');
assert.equal((await pix('GET')).status,405);
assert.equal((await pix('POST',{},'null')).status,400);
for (const [token, enviado, status] of [['','',403],[null,'teste',403],['teste','outro',403],['teste','teste',200],['falha','teste',500]]) {
  const r = await carregar('asaas',token)('POST',{'asaas-access-token':enviado},'{}');
  assert.equal(r.status,status);
  assert.ok(!(await r.text()).includes('detalhe-privado'));
}
assert.ok(!JSON.stringify(logs).includes('detalhe-privado'));
assert.ok(logs.some(l => l[1] === 429));
console.log('Proteções de Asaas e motorista verificadas');
