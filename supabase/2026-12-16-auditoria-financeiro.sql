-- Só novos eventos acionam o cálculo. Não há baixa retroativa.
alter table public.pix_history
  add column encargo_de uuid,
  add column multa_fixa numeric(14,2),
  add column juros_fixos numeric(14,2),
  add column juros_ate date;
create unique index pix_encargo_unico on public.pix_history(driver_id,encargo_de) where encargo_de is not null;
alter table public.whatsapp_queue add column recibo_id uuid;
create unique index whatsapp_recibo_unico on public.whatsapp_queue(recibo_id) where recibo_id is not null;

-- Mesmo abatimento, da obrigação mais antiga à mais recente, em todos os canais.
-- Comprovante antigo sem leitura só conserva a baixa à qual já estava ligado.
create function public.motora_rateio(p_driver uuid)
returns table(cobranca uuid, pago numeric, restante numeric, recibo uuid, quitado timestamptz)
language sql stable security definer set search_path = public as $$
  with lidos as (
    select r.id,r.created_at,
      case when r.ai_result->>'valor' ~ '^[0-9]+([.][0-9]+)?$' then round((r.ai_result->>'valor')::numeric,2)
           when r.ai_result->>'valor' is null then
             (select sum(h.amount) from pix_history h where h.driver_id=p_driver and h.receipt_id=r.id and h.paid_at is not null)
      end valor,
      row_number() over (partition by coalesce(nullif(r.ai_result->>'id_transacao',''),r.id::text) order by r.created_at,r.id) ordem
    from receipts r where r.driver_id=p_driver and r.rejected_at is null and (r.confirmed_at is not null or r.ai_status='ok')
  ), pagamentos as (
    select *,sum(valor) over(order by created_at,id) acumulado from lidos where ordem=1 and valor>0
  ), historico as (
    select h.id,h.amount,sum(h.amount) over(order by h.sent_at,h.id) limite
    from pix_history h where h.driver_id=p_driver and h.amount>0
  ), saldos as (
    select h.*,least(h.amount,greatest(0,h.limite-coalesce((select max(acumulado) from pagamentos),0))) saldo
    from historico h
  )
  select h.id,h.amount-h.saldo,h.saldo,p.id,p.created_at
  from saldos h left join lateral (
    select id,created_at from pagamentos where acumulado>=h.limite order by created_at,id limit 1
  ) p on true
$$;
revoke all on function public.motora_rateio(uuid) from public,anon,authenticated;

create or replace function public.reallocate_driver_payments(p_driver uuid)
returns void language plpgsql security definer set search_path=public as $$
declare situacao text;
begin
  perform 1 from profiles where id=p_driver and role='driver' for update;
  if not found then return; end if;
  update pix_history h set paid_at=a.quitado,receipt_id=a.recibo
    from motora_rateio(p_driver) a
    where h.driver_id=p_driver and h.id=a.cobranca and
      (h.paid_at is distinct from a.quitado or (a.quitado is not null and h.receipt_id is distinct from a.recibo));
  select case when exists(select 1 from pix_history h where h.driver_id=p_driver and h.amount>0
    and h.paid_at is null and h.due_at<now()) then 'Em atraso' else 'Em dia' end into situacao;
  update profiles set payment_status=situacao where id=p_driver and payment_status is distinct from situacao;
end $$;

-- Serializa por motorista. O saldo imediatamente antes do abatimento preserva a multa
-- já devida. Uma só linha guarda a multa e o juro vencido de cada obrigação.
create function public.motora_antes_pagamento() returns trigger
language plpgsql security definer set search_path=public as $$
declare
  d profiles; c record; anterior pix_history; cfg jsonb;
  dia date; util date; ate date; ref date; m numeric; j numeric; dias int; marcada boolean;
  valor numeric; base numeric; saldo_pagamento numeric;
begin
  if new.rejected_at is not null or new.confirmed_at is null then return new; end if;
  if tg_op='UPDATE' and old.confirmed_at is not null and old.rejected_at is null then
    if old.ai_result->>'valor' is distinct from new.ai_result->>'valor' then
      raise exception 'Recuse o pagamento antes de corrigir o valor.';
    end if;
    return new;
  end if;
  if coalesce(new.ai_result->>'valor','') !~ '^[0-9]+([.][0-9]{1,2})?$' then
    raise exception 'Confira o valor recebido antes de confirmar.';
  end if;
  valor := (new.ai_result->>'valor')::numeric;
  if valor<=0 then raise exception 'O valor recebido precisa ser positivo.'; end if;
  select * into d from profiles where id=new.driver_id for update;
  select value into cfg from app_settings where key='atraso_config';
  if coalesce((cfg->>'ativo')::boolean,true)=false then return new; end if;
  ref := (least(now(),coalesce(new.created_at,now())) at time zone 'America/Sao_Paulo')::date;
  saldo_pagamento := valor;
  for c in select h.*,a.restante from pix_history h join motora_rateio(new.driver_id) a on a.cobranca=h.id
           where h.driver_id=new.driver_id and a.restante>0 order by h.sent_at,h.id
  loop
    exit when saldo_pagamento<=0;
    base := c.restante;
    saldo_pagamento := saldo_pagamento-c.restante;
    if c.due_at is null or coalesce(c.description,'') ~* '(^\s*Multa\M|\[atraso:)' then continue; end if;
    dia := (c.due_at at time zone 'America/Sao_Paulo')::date;
    util := dia + case extract(isodow from dia) when 6 then 2 when 7 then 1 else 0 end;
    if ref<=util or dia<coalesce((cfg->>'vigencia_desde')::date,date '2026-11-12') then continue; end if;
    select * into anterior from pix_history where driver_id=d.id and encargo_de=c.id;
    select exists(select 1 from pix_history where driver_id=d.id and description ilike '%[atraso:'||c.id||']%') into marcada;
    ate := greatest(dia,anterior.juros_ate);
    dias := greatest(0,ref-ate);
    -- Sem multa emitida e sem abatimento anterior, o primeiro parcial define a base.
    -- Um QR de atraso já emitido ou uma parcela anterior preserva a base vencida.
    if not marcada and c.restante=c.amount and saldo_pagamento<0 and
       not (coalesce(d.pix_extra,'{}') ? 'atraso_qr') and
       (d.pix_extra->>'multa_apurada_em')::timestamptz is distinct from c.sent_at then
      base := -saldo_pagamento;
    end if;
    m := case when marcada then 0 else round(base*coalesce((cfg->>'multa_pct')::numeric,10)/100,2) end;
    j := round(base*coalesce((cfg->>'juros_mes_pct')::numeric,2)*dias/3000,2);
    if m+j<=0 then continue; end if;
    insert into pix_history(driver_id,vehicle_id,sent_at,due_at,amount,description,encargo_de,multa_fixa,juros_fixos,juros_ate)
      values(d.id,c.vehicle_id,c.sent_at+interval '5 seconds',c.due_at,m+j,
        'Encargos de atraso [atraso:'||c.id||']',c.id,m,j,ref)
    on conflict(driver_id,encargo_de) where encargo_de is not null do update
      set amount=pix_history.amount+excluded.juros_fixos,
          juros_fixos=pix_history.juros_fixos+excluded.juros_fixos,juros_ate=excluded.juros_ate;
  end loop;
  return new;
end $$;
revoke all on function public.motora_antes_pagamento() from public,anon,authenticated;
create trigger motora_antes_pagamento before insert or update of confirmed_at,rejected_at,ai_result
on public.receipts for each row execute function public.motora_antes_pagamento();
create trigger trg_receipt_novo after insert on public.receipts for each row
when(new.confirmed_at is not null) execute function public.trg_reallocate_receipt();

create or replace function public.master_confirm_receipt(p_receipt uuid)
returns void language plpgsql security definer set search_path=public as $$
begin
  if not is_master() then raise exception 'Apenas o master'; end if;
  update receipts set confirmed_at=now(),rejected_at=null,reject_reason=null
  where id=p_receipt and confirmed_at is null;
end $$;

create function public.master_confirmar_com_valor(p_receipt uuid,p_valor numeric)
returns void language plpgsql security definer set search_path=public as $$
begin
  if not is_master() then raise exception 'Apenas o master'; end if;
  update receipts set ai_result=coalesce(ai_result,'{}')||jsonb_build_object('valor',p_valor),
    confirmed_at=now(),rejected_at=null,reject_reason=null
    where id=p_receipt and confirmed_at is null;
  if not found then raise exception 'Recarregue os comprovantes.'; end if;
end $$;
revoke all on function public.master_confirmar_com_valor(uuid,numeric) from public,anon;
grant execute on function public.master_confirmar_com_valor(uuid,numeric) to authenticated;

CREATE OR REPLACE FUNCTION public.robo_decidir_comprovante(p_receipt uuid, p_confirmar boolean, p_motivo text DEFAULT NULL::text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r receipts; v_hist uuid;
begin
  select * into r from receipts where id = p_receipt for update;
  if not found then return 'nao_encontrado'; end if;
  if r.confirmed_at is not null then return 'ja_confirmado'; end if;
  if r.rejected_at is not null then return 'ja_recusado'; end if;
  if p_confirmar then
    update receipts set confirmed_at = now(), rejected_at = null, reject_reason = null where id = p_receipt;
    return 'confirmado';
  end if;
  update receipts set rejected_at = now(), confirmed_at = null, reject_reason = nullif(trim(p_motivo), '') where id = p_receipt;
  update pix_history set receipt_id = null where receipt_id = p_receipt and paid_at is null;
  perform call_edge('motora-push', jsonb_build_object('type', 'driver_alert', 'driver_id', r.driver_id,
    'title', 'Comprovante recusado',
    'body', coalesce(nullif(trim(p_motivo), ''), 'O comprovante não foi aceito.') || ' Envie o comprovante correto.'));
  return 'recusado';
end $function$;

CREATE OR REPLACE FUNCTION public.master_edit_pix(p_driver uuid, p_code text, p_qr_path text, p_link text, p_amount numeric, p_description text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare d profiles;
begin
  if not is_master() then raise exception 'apenas o master'; end if;
  select * into d from profiles where id = p_driver and role = 'driver' for update;
  if not found then raise exception 'motorista não encontrado'; end if;
  if d.pix_sent_at is null then raise exception 'este motorista não tem Pix enviado'; end if;
  if p_code is null and p_qr_path is null then raise exception 'informe o QR Code ou o Pix copia e cola'; end if;
  if p_amount is null or p_amount<=0 then raise exception 'Valor inválido'; end if;
  if exists(select 1 from motora_rateio(p_driver) a join pix_history h on h.id=a.cobranca
      where h.sent_at=d.pix_sent_at and a.pago>0)
     or d.pix_extra ?| array['atraso_qr','parcial'] or d.pix_extra->'asaas'->>'qr_restante' = d.pix_extra->'asaas'->>'qr' then
    raise exception 'Pix com abatimento ou encargos. Atualize o Pix do saldo pela ficha.';
  end if;
  if p_amount is distinct from d.pix_amount and
     ((p_code is not null and p_code=d.pix_code) or (p_qr_path is not null and p_qr_path=d.pix_qr_path))
    then raise exception 'Troque também o código e a imagem do Pix.'; end if;
  perform set_config('motora.keep_pix_dates', '1', true);
  update profiles set pix_code = p_code, pix_qr_path = p_qr_path, pix_link = p_link, pix_amount = p_amount, pix_description = p_description where id = p_driver;
  perform set_config('motora.keep_pix_dates', '', true);
  update pix_history set amount = p_amount, description = p_description where driver_id = p_driver and sent_at = d.pix_sent_at and paid_at is null;
  perform reallocate_driver_payments(p_driver);
  perform call_edge('motora-push', jsonb_build_object('type', 'driver_alert', 'driver_id', p_driver,
    'title', 'Pix atualizado', 'body', 'O Pix desta semana foi alterado. Confira o valor no app.'));
end $function$;

CREATE OR REPLACE FUNCTION public.master_delete_pix(p_driver uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare d profiles;
begin
  if not is_master() then raise exception 'apenas o master'; end if;
  select * into d from profiles where id = p_driver and role = 'driver' for update;
  if not found then raise exception 'motorista não encontrado'; end if;
  if d.pix_sent_at is not null then
    if exists(select 1 from motora_rateio(p_driver) a join pix_history h on h.id=a.cobranca
       where h.sent_at=d.pix_sent_at and a.pago>0) then raise exception 'Cobrança com pagamento. Confira o extrato antes de excluir.'; end if;
    delete from pix_history where driver_id = p_driver and sent_at = d.pix_sent_at and paid_at is null;
  end if;
  perform set_config('motora.keep_pix_dates', '1', true);
  update profiles set pix_code = null, pix_qr_path = null, pix_link = null, pix_amount = null, pix_description = null,
    pix_sent_at = null, pix_due_at = null, late_checked_due = null,
    payment_status = case when d.pix_due_at is not null and d.late_checked_due = d.pix_due_at then 'Em dia' else payment_status end
  where id = p_driver;
  perform set_config('motora.keep_pix_dates', '', true);
  perform reallocate_driver_payments(p_driver);
end $function$;

CREATE OR REPLACE FUNCTION public.profiles_caucao_congela()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
declare v_cau jsonb; v_cob int; v_par int; v_pago numeric; v_enc jsonb;
begin
  if new.role <> 'driver' then return new; end if;
  v_enc := new.pix_extra->'contrato_encerrado';
  if v_enc is null or jsonb_typeof(v_enc) <> 'object' then return new; end if;
  v_cau := new.pix_extra->'caucao';
  if v_cau is null or v_cau->>'forma' <> 'parcelada' then return new; end if;
  v_cob := coalesce((v_cau->>'cobradas')::int, 0);
  v_par := coalesce((v_cau->>'parcelas')::int, 0);
  if v_cau ? 'interrompida_em' or v_cob >= v_par then return new; end if;
  -- Só congela parcelas liquidadas. Zero informado no encerramento é válido.
  v_cob := greatest(0,v_cob - (select count(*)::int from pix_history h
    where h.driver_id=new.id and h.paid_at is null and h.description ~* 'cau[çc][ãa]o\s*[0-9]+\s*/\s*[0-9]+'));
  v_pago := coalesce((v_enc->>'caucao_pago')::numeric,coalesce((v_cau->>'entrada')::numeric, 0) + v_cob * coalesce((v_cau->>'valor_parcela')::numeric, 0));
  new.pix_extra := jsonb_set(new.pix_extra, '{caucao}', v_cau || jsonb_build_object(
    'parcelas', v_cob, 'total', v_pago,
    'parcelas_contratadas', v_par, 'total_contratado', v_cau->'total',
    'interrompida_em', coalesce(v_enc->>'data', (now() at time zone 'America/Sao_Paulo')::date::text)));
  -- valor já pago aparece para o motorista junto com a data de devolução
  if not (v_enc ? 'caucao_pago') then
    new.pix_extra := jsonb_set(new.pix_extra, '{contrato_encerrado,caucao_pago}', to_jsonb(v_pago));
  end if;
  return new;
end $function$;

CREATE OR REPLACE FUNCTION public.registrar_pix_asaas(p_driver uuid, p_arquivo text, p_path text, p_result jsonb, p_encargos jsonb)
 RETURNS boolean
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
declare
  transacao text := p_result->>'id_transacao';
  rec receipts;
begin
  perform pg_advisory_xact_lock(hashtextextended(transacao, 0));
  if exists (select 1 from receipts where ai_result->>'id_transacao' = transacao and (confirmed_at is not null or ai_result->>'origem' = 'asaas')) then return false; end if;
  insert into receipts(driver_id,file_name,file_path,ai_status,ai_checked_at,confirmed_at,ai_result)
    values(p_driver,p_arquivo,p_path,'ok',now(),now(),p_result) returning * into rec;
  -- O gatilho de inserção já faz o abatimento e calcula os encargos.
  return true;
end $function$;

CREATE OR REPLACE FUNCTION public.master_tirar_encargos(p_driver uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  d profiles; c record; n int := 0; tot numeric := 0; q jsonb;
  v_hoje date := (now() at time zone 'America/Sao_Paulo')::date;
  v_due timestamptz;
begin
  if not is_master() then raise exception 'apenas o master'; end if;
  select * into d from profiles where id = p_driver and role = 'driver' for update;
  if not found then raise exception 'motorista não encontrado'; end if;
  v_due := (v_hoje + time '23:59:59') at time zone 'America/Sao_Paulo';

  -- Só dispensa a parte de encargos ainda não recebida. Mantém a marca da multa.
  for c in select h.*,a.pago from pix_history h join motora_rateio(p_driver) a on a.cobranca=h.id
    where h.driver_id=p_driver and h.encargo_de is not null and a.restante>0 and h.due_at<now()
  loop
    update pix_history set amount=c.pago,multa_fixa=least(c.pago,c.multa_fixa),
      juros_fixos=greatest(0,c.pago-c.multa_fixa),juros_ate=v_hoje,
      description='Multa e juros dispensados pela locadora [atraso:'||c.encargo_de||']' where id=c.id;
    n:=n+1;
  end loop;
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
end $function$;

CREATE OR REPLACE FUNCTION public.check_late_payments()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare d record;
begin
  for d in select id from profiles where role = 'driver' and pix_due_at is not null and pix_due_at < now() and late_checked_due is distinct from pix_due_at loop
    update profiles p set late_checked_due = p.pix_due_at
     where p.id = d.id;
    perform public.reallocate_driver_payments(d.id);
  end loop;
end $function$;

CREATE OR REPLACE FUNCTION public.pix_ao_confirmar_recibo()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if tg_op='UPDATE' and old.confirmed_at is not null and old.rejected_at is null and new.rejected_at is not null then
    perform public.solicitar_pix_restante(new.driver_id,'reaberto');
    return new;
  end if;
  -- O webhook chama a mesma rotina diretamente depois de registrar_pix_asaas.
  if new.rejected_at is not null or new.ai_result->>'origem' = 'asaas'
     or new.confirmed_at is null then return new; end if;
  if tg_op = 'UPDATE' and old.rejected_at is null and old.confirmed_at is not null
     and coalesce(to_jsonb(old)->>'paid_amount',old.ai_result->>'valor') is not distinct from
         coalesce(to_jsonb(new)->>'paid_amount',new.ai_result->>'valor') then return new; end if;
  perform public.solicitar_pix_restante(new.driver_id, new.id::text);
  return new;
end $function$;

-- A resposta do pg_net chega após o commit. A falha nunca desfaz o pagamento.
create table public.pix_envios(id bigint primary key,driver_id uuid not null,criado timestamptz default now());
alter table public.pix_envios enable row level security;
revoke all on public.pix_envios from anon,authenticated,public;
CREATE OR REPLACE FUNCTION public.solicitar_pix_restante(p_driver uuid, p_recibo text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare pedido bigint;
begin
  pedido := net.http_post(
    url := 'https://epswrtcwszhbapaxdpzz.supabase.co/functions/v1/motora-asaas',
    headers := jsonb_build_object('Content-Type','application/json','x-cron-token',
      (select value from app_secrets where key = 'cron_token')),
    body := jsonb_build_object('acao','pix_restante','driver_id',p_driver,'recibo',p_recibo),
    timeout_milliseconds := 90000);
  insert into public.pix_envios(id,driver_id) values(pedido,p_driver);
exception when others then
  raise warning 'Erro ao solicitar Pix restante: %', sqlerrm;
  begin
    perform public.call_edge('motora-push', jsonb_build_object('type','master_alert','title','Confira o saldo',
      'body','Falha ao atualizar o Pix de ' || (select name from profiles where id=p_driver) || '. Se houver saldo, gere o Pix manualmente.', 'url','/'));
  exception when others then raise warning 'Erro ao avisar: %', sqlerrm;
  end;
end $function$;

create function public.verificar_envios_pix() returns void language plpgsql security definer set search_path=public as $$
declare x record;
begin
  for x in select e.id,p.name,r.status_code from pix_envios e left join net._http_response r on r.id=e.id
    join profiles p on p.id=e.driver_id where r.id is not null or e.criado<now()-interval '3 minutes'
    for update of e skip locked
  loop
    if coalesce(x.status_code,0) not between 200 and 299 then
      perform call_edge('motora-push',jsonb_build_object('type','master_alert','title','Confira o Pix de '||x.name,
        'body','Não foi possível confirmar a atualização. Confira os pagamentos e gere o Pix do restante se necessário.','url','/'));
    end if;
    delete from pix_envios where id=x.id;
  end loop;
end $$;
revoke all on function public.verificar_envios_pix() from public,anon,authenticated;
select cron.schedule('motora-conferir-envios-pix','*/3 * * * *','select public.verificar_envios_pix()');
