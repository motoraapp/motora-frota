import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
const carregar=(p,nomes)=>Function(stripTypeScriptTypes(readFileSync(p,'utf8')).replace(/^import .*$/gm,'').replace(/^export /gm,'')+';return {'+nomes+'};')();
const {senhaNaoVazada}=carregar('supabase/functions/_shared/senha-vazada.ts','senhaNaoVazada');
const {origensMotora,protegerOrigem}=carregar('supabase/functions/_shared/origens.ts','origensMotora,protegerOrigem');
// Palavra inventada exclusivamente para o mock. Não há fetch real.
const fixture='SomenteFixture-42!';
const full=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',new TextEncoder().encode(fixture))),b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
const mock=body=>async(url,opt)=>{assert.equal(url,'https://api.pwnedpasswords.com/range/'+full.slice(0,5));assert.equal(new Headers(opt.headers).get('Add-Padding'),'true');assert.equal(opt.redirect,'error');assert.equal(opt.cache,'no-store');assert.ok(opt.signal);assert.ok(!url.includes(fixture)&&!url.includes(full));return new Response(body);};
assert.equal(await senhaNaoVazada(fixture,mock(full.slice(5)+':1\r\n'+('0'.repeat(35))+':0')),'vazada');
assert.equal(await senhaNaoVazada(fixture,mock(full.slice(5)+':0')),'ok');
assert.equal(await senhaNaoVazada(fixture,mock('0'.repeat(35)+':12')),'ok');
assert.equal(await senhaNaoVazada(fixture,mock('lixo')),'indisponivel');
assert.equal(await senhaNaoVazada(fixture,mock('x'.repeat(512001))),'indisponivel');
assert.equal(await senhaNaoVazada(fixture,async()=>{throw Error('offline');}),'indisponivel');
assert.equal(await senhaNaoVazada(fixture,async()=>new Response('temp',{status:503})),'indisponivel');
let chamadas=0;const wrapper=protegerOrigem(origensMotora('https://muse.test,null,*,https://errado.test/caminho,http://inseguro.test'),async()=>{chamadas++;return new Response('ok',{headers:{'Access-Control-Allow-Origin':'*'}})});
for(const o of ['https://motoraapp.github.io','https://muse.test'])for(const method of ['POST','OPTIONS']){
 const r=await wrapper(new Request('https://teste.invalid',{method,headers:{Origin:o}}));assert.equal(r.status,200);assert.equal(r.headers.get('Access-Control-Allow-Origin'),o);assert.match(r.headers.get('Vary'),/Origin/);assert.equal(r.headers.get('Cache-Control'),'no-store');
}
for(const o of ['https://motoraapp.github.io.evil.test','null','*','https://errado.test','http://inseguro.test']){
 const r=await wrapper(new Request('https://teste.invalid',{headers:{Origin:o}}));assert.equal(r.status,403);assert.equal(r.headers.get('Access-Control-Allow-Origin'),null);
}
const r=await wrapper(new Request('https://teste.invalid'));assert.equal(r.status,200);assert.equal(r.headers.get('Access-Control-Allow-Origin'),null);assert.equal(chamadas,5);
console.log('ok: HIBP só prefixo/padding/timeout/offline e CORS origem padrão+override HTTPS exato, desconhecida negada');
