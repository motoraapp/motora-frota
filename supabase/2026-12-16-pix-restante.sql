-- Webhooks RECEIVED e CONFIRMED podem chegar juntos. Encargos e recibo
-- ficam na mesma transação. A geração do Pix sempre ocorre depois dela.
create or replace function public.registrar_pix_asaas(p_driver uuid, p_arquivo text, p_path text, p_result jsonb, p_encargos jsonb)
returns boolean language plpgsql set search_path = public as $$
declare
  transacao text := p_result->>'id_transacao';
  rec receipts;
begin
  perform pg_advisory_xact_lock(hashtextextended(transacao, 0));
  if exists (select 1 from receipts where ai_result->>'id_transacao' = transacao and (confirmed_at is not null or ai_result->>'origem' = 'asaas')) then return false; end if;
  insert into pix_history(driver_id,vehicle_id,sent_at,due_at,amount,description)
    select p_driver,vehicle_id,sent_at,due_at,amount,description
    from jsonb_populate_recordset(null::pix_history, p_encargos);
  insert into receipts(driver_id,file_name,file_path,ai_status,ai_checked_at,confirmed_at,ai_result)
    values(p_driver,p_arquivo,p_path,'ok',now(),now(),p_result) returning * into rec;
  update receipts set confirmed_at = rec.confirmed_at where id = rec.id; -- abatimento
  return true;
end $$;
revoke all on function public.registrar_pix_asaas(uuid,text,text,jsonb,jsonb) from public,anon,authenticated;
grant execute on function public.registrar_pix_asaas(uuid,text,text,jsonb,jsonb) to service_role;

-- Uma geração por motorista por vez, inclusive se a dispensa chegar durante o upload.
create table if not exists public.pix_restante_em_andamento (
  driver_id uuid primary key, token uuid not null, inicio timestamptz default now()
);
alter table public.pix_restante_em_andamento enable row level security;
revoke all on public.pix_restante_em_andamento from anon,authenticated;
grant select,insert,delete,update on public.pix_restante_em_andamento to service_role;

-- pg_net só envia depois do commit. Falha ao enfileirar não desfaz a confirmação.
create or replace function public.solicitar_pix_restante(p_driver uuid, p_recibo text)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform net.http_post(
    url := 'https://epswrtcwszhbapaxdpzz.supabase.co/functions/v1/motora-asaas',
    headers := jsonb_build_object('Content-Type','application/json','x-cron-token',
      (select value from app_secrets where key = 'cron_token')),
    body := jsonb_build_object('acao','pix_restante','driver_id',p_driver,'recibo',p_recibo),
    timeout_milliseconds := 90000);
exception when others then
  raise warning 'Erro ao solicitar Pix restante: %', sqlerrm;
  begin
    perform public.call_edge('motora-push', jsonb_build_object('type','master_alert','title','Confira o saldo',
      'body','Falha ao atualizar o Pix de ' || (select name from profiles where id=p_driver) || '. Se houver saldo, gere o Pix manualmente.', 'url','/'));
  exception when others then raise warning 'Erro ao avisar: %', sqlerrm;
  end;
end $$;
revoke all on function public.solicitar_pix_restante(uuid,text) from public,anon,authenticated;

-- O mesmo identificador bancário também pode chegar em dois comprovantes.
-- Sem identificador, pagamentos legítimos de mesmo valor continuam permitidos.
create or replace function public.validar_transacao_confirmada()
returns trigger language plpgsql security definer set search_path = public as $$
declare transacao text := nullif(new.ai_result->>'id_transacao','');
begin
  if transacao is null or new.rejected_at is not null or new.confirmed_at is null then return new; end if;
  if tg_op = 'UPDATE' and old.confirmed_at is not null and old.rejected_at is null
     and old.ai_result->>'id_transacao' = transacao then return new; end if;
  perform pg_advisory_xact_lock(hashtextextended(transacao, 0));
  if exists (select 1 from receipts r where r.driver_id = new.driver_id and r.id is distinct from new.id
             and r.confirmed_at is not null and r.rejected_at is null and r.ai_result->>'id_transacao' = transacao)
    then raise exception 'Este pagamento já foi confirmado.'; end if;
  return new;
end $$;
drop trigger if exists validar_transacao_confirmada on public.receipts;
create trigger validar_transacao_confirmada before insert or update on public.receipts
for each row execute function public.validar_transacao_confirmada();

create or replace function public.pix_ao_confirmar_recibo()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  -- O webhook chama a mesma rotina diretamente depois de registrar_pix_asaas.
  if new.rejected_at is not null or new.ai_result->>'origem' = 'asaas'
     or new.confirmed_at is null then return new; end if;
  if tg_op = 'UPDATE' and old.rejected_at is null and old.confirmed_at is not null
     and coalesce(to_jsonb(old)->>'paid_amount',old.ai_result->>'valor') is not distinct from
         coalesce(to_jsonb(new)->>'paid_amount',new.ai_result->>'valor') then return new; end if;
  perform public.solicitar_pix_restante(new.driver_id, new.id::text);
  return new;
end $$;
drop trigger if exists pix_ao_confirmar_recibo on public.receipts;
create trigger pix_ao_confirmar_recibo after insert or update
on public.receipts for each row execute function public.pix_ao_confirmar_recibo();

-- Mesma dispensa de 25/11. Recalcula depois de restaurar o QR e abater os pagamentos.
create or replace function public.master_tirar_encargos(p_driver uuid)
 returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare
  d profiles; c record; n int := 0; tot numeric := 0; q jsonb;
  v_hoje date := (now() at time zone 'America/Sao_Paulo')::date;
  v_due timestamptz;
begin
  if not is_master() then raise exception 'apenas o master'; end if;
  select * into d from profiles where id = p_driver and role = 'driver';
  if not found then raise exception 'motorista não encontrado'; end if;
  v_due := (v_hoje + time '23:59:59') at time zone 'America/Sao_Paulo';

  for c in select h.* from pix_history h
            where h.driver_id = p_driver and h.paid_at is null and coalesce(h.amount, 0) > 0 and h.due_at < now()
              and coalesce(h.description, '') !~* '^\s*Multa\M' and coalesce(h.description, '') !~* '\[atraso:'
  loop
    if not exists (select 1 from pix_history t where t.driver_id = p_driver and t.description ilike '%[atraso:' || c.id || ']%') then
      insert into pix_history (driver_id, vehicle_id, sent_at, due_at, amount, description)
      values (p_driver, c.vehicle_id, c.sent_at + interval '5 seconds', v_due, 0,
              'Multa e juros dispensados pela locadora [atraso:' || c.id || ']');
    end if;
    update pix_history set due_at = v_due where id = c.id;
    n := n + 1; tot := tot + c.amount;
  end loop;
  if n = 0 then return jsonb_build_object('tirado', false, 'motivo', 'nenhuma cobrança vencida em aberto'); end if;

  if d.pix_due_at is not null and d.pix_due_at < now() then
    perform set_config('motora.keep_pix_dates', '1', true);
    update profiles set pix_due_at = v_due, late_checked_due = null where id = p_driver;
    perform set_config('motora.keep_pix_dates', '', true);
  end if;
  q := public.pix_volta_qr_semana(p_driver);
  perform reallocate_driver_payments(p_driver);
  perform public.solicitar_pix_restante(p_driver, null);
  return jsonb_build_object('tirado', true, 'cobrancas', n, 'valor', tot, 'vencimento', v_hoje,
    'pix', (select pix_amount from profiles where id = p_driver),
    'status', (select payment_status from profiles where id = p_driver)) || q;
end $f$;

revoke execute on function public.master_tirar_encargos(uuid) from public, anon;
grant execute on function public.master_tirar_encargos(uuid) to authenticated;

-- Às 00:10, um pagamento parcial confirmado não bloqueia o Pix atualizado.
-- Mantém o agendamento existente e respeita comprovantes em análise e QR parcial ativo.
create or replace function public.atraso_qr_madrugada()
returns integer
language plpgsql
security definer
set search_path to 'public'
as $$
declare d record; n int := 0;
begin
  for d in
    select p.id from profiles p
     where p.role = 'driver'
       and p.deleted_at is null
       and p.asaas_auto_charge_enabled
       and coalesce((p.pix_extra->>'sem_cobranca')::boolean, false) = false
       and p.pix_extra->'contrato_encerrado' is null
       and p.pix_extra->'parcial' is null
       and p.pix_due_at < now()
       and p.pix_due_at > now() - interval '1 day'
       and coalesce(p.pix_extra->'atraso_qr'->>'data', '') <> to_char(now() at time zone 'America/Sao_Paulo', 'YYYY-MM-DD')
       and not exists (select 1 from receipts r where r.driver_id = p.id and r.rejected_at is null
                       and r.confirmed_at is null and r.ai_status is distinct from 'ok' and r.created_at >= p.pix_sent_at)
  loop
    perform net.http_post(
      url := 'https://epswrtcwszhbapaxdpzz.supabase.co/functions/v1/motora-asaas',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-token', (select value from app_secrets where key = 'cron_token')),
      body := jsonb_build_object('acao', 'atualizar_atraso', 'automatico', true, 'driver_id', d.id),
      timeout_milliseconds := 60000);
    n := n + 1;
  end loop;
  return n;
end $$;

revoke all on function public.atraso_qr_madrugada() from public, anon, authenticated;
