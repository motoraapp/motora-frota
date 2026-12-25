-- AMBIENTE DE VALIDAÇÃO DO PIX REAL DE R$ 1,00. Nenhum motorista real participa.
-- O esquema motora_teste tem tabelas próprias (cópia só da estrutura) e as MESMAS funções financeiras de produção,
-- com o nome do esquema trocado. O app, o Financeiro, o WhatsApp e o backup não leem este esquema.
create schema motora_teste;
revoke all on schema motora_teste from public,anon,authenticated;
create table motora_teste.profiles (like public.profiles including defaults including indexes);
create table motora_teste.pix_history (like public.pix_history including defaults including indexes);
create table motora_teste.receipts (like public.receipts including defaults including indexes);
create table motora_teste.app_settings (like public.app_settings including defaults including indexes);
insert into motora_teste.app_settings select * from public.app_settings where key='atraso_config';
revoke all on all tables in schema motora_teste from public,anon,authenticated,service_role;

do $$ declare f record; begin
  for f in select pg_get_functiondef(p.oid) def from pg_proc p
    where p.pronamespace='public'::regnamespace and p.proname in ('motora_rateio','reallocate_driver_payments','motora_antes_pagamento',
      'trg_reallocate_receipt','validar_transacao_confirmada','registrar_pix_asaas')
    order by array_position(array['motora_rateio','reallocate_driver_payments'],p.proname::text) nulls last
  loop
    execute replace(replace(f.def,'public.','motora_teste.'),'SET search_path TO ''public''','SET search_path TO ''motora_teste''');
  end loop;
end $$;
revoke all on all functions in schema motora_teste from public,anon,authenticated,service_role;
create trigger motora_antes_pagamento before insert or update of confirmed_at,rejected_at,ai_result on motora_teste.receipts
  for each row execute function motora_teste.motora_antes_pagamento();
create trigger validar_transacao_confirmada before insert or update on motora_teste.receipts
  for each row execute function motora_teste.validar_transacao_confirmada();
create trigger trg_receipt_novo after insert on motora_teste.receipts for each row when (new.confirmed_at is not null)
  execute function motora_teste.trg_reallocate_receipt();

-- Cobrança fictícia de R$ 2,00: o Pix de R$ 1,00 é parcial e deve deixar R$ 1,00.
insert into motora_teste.profiles(id,role,name,pix_sent_at,pix_due_at,pix_amount,pix_extra)
  values('00000000-0000-4000-8000-000000000001','driver','TESTE ISOLADO',now(),now()+interval '30 days',2,'{}');
insert into motora_teste.pix_history(driver_id,sent_at,due_at,amount,description)
  select id,pix_sent_at,pix_due_at,pix_amount,'Cobrança fictícia de validação' from motora_teste.profiles;

-- Único acesso do servidor: só aceita QR marcado como teste.
create function public.motora_teste_registrar(p_qr text,p_transacao text,p_valor numeric) returns jsonb
language plpgsql security definer set search_path='' as $$
declare novo boolean;
begin
  if not exists(select 1 from public.motora_pix_qrs where qr=p_qr and teste) then return null; end if;
  novo:=motora_teste.registrar_pix_asaas('00000000-0000-4000-8000-000000000001','Pix de teste','teste/'||p_transacao,
    jsonb_build_object('origem','asaas','valor',p_valor,'id_transacao',p_transacao),'[]');
  return jsonb_build_object('registrado',novo,'saldo',(select sum(restante) from motora_teste.motora_rateio('00000000-0000-4000-8000-000000000001')));
end $$;
revoke all on function public.motora_teste_registrar(text,text,numeric) from public,anon,authenticated;
grant execute on function public.motora_teste_registrar(text,text,numeric) to service_role;
