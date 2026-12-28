// PostgreSQL local. Nomes, dados, chaves e cobranças fictícios, sem tráfego bancário ou WhatsApp.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const {PGlite}=createRequire(import.meta.url)('@electric-sql/pglite');
const db=new PGlite();
const sql=(file)=>fs.readFileSync('supabase/'+file+'.sql','utf8');
const exec=s=>db.exec(s), one=async(s,args=[])=>Object.values((await db.query(s,args)).rows[0])[0];
const base=sql('2026-12-16-auditoria-financeiro'), parcial=sql('2026-11-25-mudar-dia-pagamento');
const id='00000000-0000-0000-0000-000000000001';
await exec(`create role anon;create role authenticated;create role service_role;
create table vehicles(id uuid, model text,plate text);
create table profiles(id uuid,role text,name text,phone text,phone2 text,vehicle_id uuid,deleted_at timestamptz,
asaas_auto_charge_enabled boolean,pix_extra jsonb,pix_sent_at timestamptz,pix_due_at timestamptz,
pix_code text,pix_amount numeric,pix_qr_path text,pix_link text,created_at timestamptz);
create table pix_history(id uuid primary key default gen_random_uuid(),driver_id uuid,vehicle_id uuid,amount numeric,
sent_at timestamptz,due_at timestamptz,paid_at timestamptz,receipt_id uuid,encargo_de uuid);
create table receipts(id uuid default gen_random_uuid(),driver_id uuid,ai_status text,confirmed_at timestamptz,
created_at timestamptz default now(),rejected_at timestamptz,ai_result jsonb);
create table app_settings(key text,value jsonb);
create table whatsapp_queue(id uuid default gen_random_uuid(),driver_id uuid,title text,body text,message text,
created_at timestamptz default now(),sent_at timestamptz,status text default 'pendente');`);
await exec(base.slice(base.indexOf('create function public.motora_rateio'),base.indexOf('create or replace function public.reallocate_driver_payments')));
await exec(parcial.slice(parcial.indexOf('create or replace function public.asaas_set_partial_qr'),parcial.indexOf('create or replace function public.master_mudar_dia')));
await exec(sql('2026-12-25-link-parcial'));
await exec(sql('2026-12-25-link-parcial-ativar'));
await exec("create schema cron;create function cron.schedule(text,text,text) returns int language sql as 'select 1'");
await exec(sql('2026-12-25-seguranca-qrs')+sql('2026-12-25-seguranca-qrs-ativar'));
await exec("create function novo_qr() returns void language sql as $$insert into motora_pix_qrs(qr,driver_id,origem) values('novo','"+id+"','link') on conflict(qr) do update set estado='novo'$$");
await exec(`insert into vehicles values('${id}','Modelo','AAA0000');
insert into profiles values('${id}','driver','Ana Exemplo','teste',null,'${id}',null,true,'{"asaas":{"qr":"inicial","qrs":["inicial"]}}',now()-interval '1 hour',now()+interval '1 day','pixoriginal',1500);
insert into pix_history(driver_id,vehicle_id,amount,sent_at,due_at) select id,vehicle_id,pix_amount,pix_sent_at,pix_due_at from profiles;
insert into whatsapp_queue(driver_id,title,message) values ('${id}','Novo Pix disponível','Pix pixoriginal');`);
await exec("insert into motora_pix_qrs(qr,driver_id,origem,estado,codigo) values('inicial','"+id+"','legado','legado',md5('pixoriginal'))");
const count=()=>one("select count(*)::int from whatsapp_queue where title='Pagamento parcial'");
// A fila real ainda tinha o bloqueio de 04/12. Ele quebrava a inserção
// aninhada com search_path vazio, mesmo fora do dia do bloqueio.
await exec(sql('2026-12-04-segura-hoje'));
await exec(sql('2026-12-28-link-parcial-fila'));
assert.equal(await count(),0);
await exec(`update whatsapp_queue set status='enviada';
insert into whatsapp_queue(driver_id,title,message)
  values ('${id}','Novo Pix disponível','Pix pixoriginal');
update whatsapp_queue set status='enviada' where title='Novo Pix disponível';`);
assert.equal(await count(),1);
const msg=await one("select message from whatsapp_queue where title='Pagamento parcial'");
const token=msg.match(/pagar\/#([0-9a-f]{64})/)[1];
const hash=await one("select encode(sha256(convert_to($1,'UTF8')),'hex')",[token]);
await exec("update whatsapp_queue set status='enviada' where title='Pagamento parcial'");
assert(!(await one("select message from whatsapp_queue where title='Pagamento parcial'")).includes(token));
await exec(`create schema storage;
create table storage.objects(bucket_id text,name text,metadata jsonb,created_at timestamptz default now(),updated_at timestamptz);`);
await exec(sql('2026-12-28-link-parcial-foto'));
const foto=()=>one("select motora_link_foto($1)",[hash]);
assert.equal(await one("select has_function_privilege('anon','motora_link_foto(text)','EXECUTE')"),false);
assert.equal(await one("select has_function_privilege('authenticated','motora_link_foto(text)','EXECUTE')"),false);
await exec(`insert into storage.objects(bucket_id,name,metadata) values
 ('docs','${id}/cnh.jpg','{"mimetype":"image/jpeg","size":400}'),
 ('docs','00000000-0000-0000-0000-000000000002/foto.jpg','{"mimetype":"image/jpeg","size":400}')`);
assert.equal(await foto(),null);
await exec(`insert into storage.objects(bucket_id,name,metadata) values
 ('docs','${id}/foto.jpg','{"mimetype":"image/jpeg","size":400}')`);
assert.equal(await foto(),id+'/foto.jpg');
await exec(`insert into storage.objects(bucket_id,name,metadata) values
 ('docs','${id}/foto-cnh-2000000000000.jpg','{"mimetype":"image/jpeg","size":500}')`);
assert.equal(await foto(),id+'/foto-cnh-2000000000000.jpg');
assert.equal(await one("select motora_link_foto(repeat('a',64))"),null);
const op=(valor=null,reserva=null)=>one("select motora_link_operar($1,$2,$3,'novo','pixnovo',null)",[hash,valor,reserva]);
assert.equal(await one("select motora_link_operar(repeat('a',64))"),null);
assert.equal(await one("select has_function_privilege('anon','motora_link_operar(text,integer,uuid,text,text,text)','EXECUTE')"),false);
assert.equal(await one("select has_table_privilege('authenticated','motora_links_parciais','SELECT')"),false);
const a=await op();assert.equal(a.saldo,150000);assert.equal(a.nome,'Ana');assert.equal(a.placa,'000');assert(!a.codigo);
assert.equal((await op(150001)).erro,'valor');assert.equal((await op(0)).erro,'valor');
assert.equal((await op(150000)).codigo,'pixoriginal');
const r=await op(100000);assert(r.reserva);assert.equal((await op(99900)).erro,'aguarde');
assert.equal((await op(100000,r.reserva)).erro,'atualizar');await exec('select novo_qr()');
assert.equal((await op(30000,r.reserva)).erro,'atualizar');
assert.equal((await op(100000,r.reserva)).codigo,'pixnovo');
assert.equal((await op()).valor,100000);
assert.equal(await one("select pix_extra->'asaas'->'qrs'->>0 from profiles"),'novo');
assert.equal(await one("select count(*)::int from pix_history"),1);
for(const alter of ["update profiles set phone='outro'","update profiles set vehicle_id=null","update profiles set deleted_at=now()","update profiles set pix_sent_at=now()","update profiles set pix_due_at=now()","update profiles set pix_extra=pix_extra||'{\"muse_demonstracao\":true}'","update motora_links_parciais set validade=now()","update pix_history set due_at=now()","insert into app_settings values('driver_features','{\"pagamento\":false}')","insert into pix_history(driver_id,amount,sent_at,due_at) select id,10,now()-interval '10 days',now()-interval '1 day' from profiles"]) {
  await exec('begin;'+alter);assert.equal(await foto(),null,alter);assert.equal(await op(),null,alter);assert.equal(await op(100000),null);await exec('rollback');
}
await exec(`insert into receipts(driver_id,ai_result,confirmed_at) values ('${id}','{"valor":1000}',now())`);
assert.equal((await op()).saldo,50000);assert.equal((await op(20000)).erro,'autorizacao');
await exec("update motora_links_parciais set reservado_em=null");
const restante=await op(50000);assert(restante.reserva);
await exec(`insert into receipts(driver_id,ai_result,confirmed_at) values ('${id}','{"valor":500}',now())`);
assert.equal(await op(),null);assert.equal(await op(50000,restante.reserva),null);
await exec('update pix_history set paid_at=now();delete from receipts;update pix_history set paid_at=null');
assert.equal(await op(),null);assert.equal(await foto(),null);
// Outro motorista e uma nova semana do primeiro. Cada Pix gera um link
// pessoal distinto, mesmo com a confirmação de envio repetida.
const outro='00000000-0000-0000-0000-000000000002';
await exec(`insert into receipts(driver_id,ai_result,confirmed_at) values ('${id}','{"valor":1500}',now());
update pix_history set paid_at=now();
insert into profiles(id,role,name,phone,asaas_auto_charge_enabled,pix_extra,pix_code,pix_amount)
  values('${outro}','driver','Bia Exemplo','teste2',true,'{"asaas":{"qr":"qr2"}}','codigo2',200);
update profiles set pix_sent_at=now(),pix_due_at=now()+interval '7 days';
insert into pix_history(driver_id,vehicle_id,amount,sent_at,due_at)
  select id,vehicle_id,pix_amount,pix_sent_at,pix_due_at from profiles;
insert into whatsapp_queue(driver_id,title,message)
  select id,'Novo Pix disponível','Pix '||pix_code from profiles;
update whatsapp_queue set status='enviada' where title='Novo Pix disponível';
update whatsapp_queue set status='enviada' where title='Novo Pix disponível';`);
assert.equal(await count(),3);
const fila=(await db.query("select driver_id,message from whatsapp_queue where title='Pagamento parcial' and status='pendente'")).rows;
assert.deepEqual(fila.map(m=>m.driver_id).sort(),[id,outro]);
for(const m of fila) {
  const chave=m.message.match(/pagar\/#([0-9a-f]{64})/)[1];
  const resumo=await one("select motora_link_operar(encode(sha256(convert_to($1,'UTF8')),'hex'))",[chave]);
  assert.equal(resumo.nome,m.driver_id===id?'Ana':'Bia');
}
await db.close();
console.log('ok: envio único por cobrança para motoristas diferentes, acesso restrito, reserva de QR, parcial, quitação, troca de veículo, atraso e revogação');
