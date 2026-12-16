// Banco em memória, sem conexão com produção.
import {createRequire} from 'node:module'
const {PGlite}=createRequire(import.meta.url)('@electric-sql/pglite')
import fs from 'node:fs'
import assert from 'node:assert/strict'
const db=new PGlite()
const id='00000000-0000-0000-0000-000000000001'
await db.exec(`create role anon; create role authenticated; create role service_role;
create table profiles(id uuid,role text,name text,pix_due_at timestamptz,pix_amount numeric,payment_status text,late_checked_due timestamptz);
insert into profiles values('${id}','driver','Soyer',now()-interval '1 day',1500);
create table receipts(id uuid default gen_random_uuid(),driver_id uuid,file_name text,file_path text,ai_status text,ai_checked_at timestamptz,confirmed_at timestamptz,ai_result jsonb,rejected_at timestamptz);
create table pix_history(id uuid default gen_random_uuid(),driver_id uuid,vehicle_id uuid,sent_at timestamptz,due_at timestamptz,amount numeric,description text,paid_at timestamptz);
insert into pix_history(driver_id,sent_at,due_at,amount) values('${id}',now()-interval '2 day',now()-interval '1 day',1500);
create table app_secrets(key text,value text);
create schema net;
create table eventos(payload jsonb);
create function net.http_post(url text,headers jsonb,body jsonb,timeout_milliseconds int) returns bigint language sql as $$insert into eventos values($3);select 1::bigint$$;
create function is_master() returns boolean language sql as $$select true$$;
create function pix_volta_qr_semana(uuid) returns jsonb language sql as $$select '{}'::jsonb$$;
alter table profiles add column pix_sent_at timestamptz default now()-interval '2 days',add column pix_code text,add column pix_qr_path text,add column pix_link text,add column pix_description text;
alter table receipts add column created_at timestamptz default now(),add column reject_reason text;
alter table pix_history add column receipt_id uuid;
create function call_edge(text,jsonb) returns void language sql as $$select null::void$$;
`)
await db.exec(`create function trg_reallocate_receipt() returns trigger language plpgsql as $$
begin
  perform public.reallocate_driver_payments(new.driver_id);
  return new;
end $$;
create function master_reject_receipt(p_receipt uuid,p_reason text) returns void language plpgsql as $$
declare r receipts;
begin
  if not is_master() then raise exception 'apenas o master'; end if;
  select * into r from receipts where id = p_receipt;
  if not found then raise exception 'comprovante não encontrado'; end if;
  update receipts set rejected_at = now(), confirmed_at = null, reject_reason = nullif(trim(p_reason), '') where id = p_receipt;
  update pix_history set receipt_id = null where receipt_id = p_receipt and paid_at is null;
  perform call_edge('motora-push', jsonb_build_object('type', 'driver_alert', 'driver_id', r.driver_id,
    'title', 'Comprovante recusado',
    'body', coalesce(nullif(trim(p_reason), ''), 'O comprovante não foi aceito.') || ' Envie o comprovante correto pelo app.'));
end $$;`)
await db.exec(`alter table profiles add column pix_extra jsonb default '{}';
create schema cron;create function cron.schedule(text,text,text) returns int language sql as $$select 1$$;
create table whatsapp_queue(id uuid);
create table app_settings(key text,value jsonb);
insert into app_settings values ('atraso_config','{"vigencia_desde":"2000-01-01"}');
create trigger trg_receipt_reallocate after update of confirmed_at,rejected_at,ai_status,ai_result on receipts for each row execute function trg_reallocate_receipt();
create trigger trg_pix_reallocate after insert on pix_history for each row execute function trg_reallocate_receipt();
alter table receipts alter column created_at set default now();
update profiles set pix_sent_at=(select sent_at from pix_history);
`)
await db.exec(fs.readFileSync('supabase/2026-12-16-auditoria-financeiro.sql','utf8'))
const q=async sql=>(await db.query(sql)).rows
const foto=()=>q("select amount,multa_fixa,juros_fixos,paid_at is not null baixa,payment_status from profiles,pix_history order by sent_at")
const total=async()=>Number((await q("select sum(restante) v from motora_rateio('"+id+"')"))[0].v)
const due="(date_trunc('week',now() at time zone 'America/Sao_Paulo')-interval '6 days 1 second') at time zone 'America/Sao_Paulo'"
await db.exec(`update pix_history set sent_at=(${due})-interval '2 days',due_at=${due};update profiles set pix_sent_at=(select sent_at from pix_history);
insert into receipts(driver_id,created_at,ai_result) values('${id}',(${due})-interval '1 hour','{"valor":1000}');
select master_confirm_receipt(id) from receipts;`)
assert.equal(await total(),500)
assert.equal((await foto())[0].baixa,false)
await assert.rejects(q(`select master_edit_pix('${id}','codigo',null,null,500,'teste')`),/abatimento/)
await assert.rejects(q(`select master_delete_pix('${id}')`),/pagamento/)
await assert.rejects(q(`insert into receipts(driver_id,confirmed_at) values('${id}',now())`),/valor/)
const inserir=(valor,dia)=>db.exec(`insert into receipts(driver_id,created_at,confirmed_at,ai_result) values('${id}',(${due})+interval '${dia} days',now(),'{"valor":${valor}}')`)
await inserir(250,1)
assert.equal(Number((await foto())[1].multa_fixa),50)
assert.equal(await total(),300.33)
await inserir(100,2)
assert.equal(await total(),200.50)
assert.equal((await foto()).length,2)
await inserir(200.50,2)
assert.equal(await total(),0)
assert.equal((await foto())[0].payment_status,'Em dia')
await q("select master_reject_receipt(id,'teste') from receipts where ai_result->>'valor'='200.5'")
assert.equal(await total(),200.5)
assert.equal((await foto())[0].payment_status,'Em atraso')
await q("select master_tirar_encargos('"+id+"')")
assert.equal(await total(),150)
// Sem aviso anterior de multa. O primeiro parcial deixa R$ 500 vencidos.
await db.exec(`truncate receipts,pix_history;
insert into pix_history(driver_id,sent_at,due_at,amount) values('${id}',(${due})-interval '2 days',${due},1500);
update profiles set pix_sent_at=(select sent_at from pix_history),pix_extra='{}';`)
await inserir(1000,1)
assert.equal(await total(),550.33)
await inserir(250,1)
assert.equal(await total(),300.33)
assert.equal(Number((await foto())[1].multa_fixa),50)
assert.equal((await foto()).length,2)
await db.close()
console.log('ok: multa única, juros, baixa, reabertura e dispensa')
