-- O vencimento e a validade do link não mudam. No Asaas, cada cobrança
-- guarda a primeira emissão do Pix de atraso, mesmo quando o QR for trocado.
alter table public.pix_history add column aguarda_pix_atraso boolean not null default false,
  add column pix_atraso_em timestamptz;

create function public.motora_inicio_pix_atraso(vencimento timestamptz)
returns timestamptz language sql stable strict set search_path='' as $$
  select (dia + case extract(isodow from dia) when 6 then 3 when 7 then 2 else 1 end
          + time '04:00') at time zone 'America/Sao_Paulo'
    from (select (vencimento at time zone 'America/Sao_Paulo')::date dia) t
$$;
revoke all on function public.motora_inicio_pix_atraso(timestamptz) from public,anon,authenticated;

create function public.motora_preparar_atraso() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if tg_op='UPDATE' and old.due_at is not distinct from new.due_at then return new; end if;
  new.pix_atraso_em := null;
  new.aguarda_pix_atraso := new.due_at is not null and coalesce(new.amount,0)>0
    and new.encargo_de is null and coalesce(new.description,'') !~* '(^\s*Multa\M|\[atraso:)'
    and exists(select 1 from public.profiles p where p.id=new.driver_id and p.asaas_auto_charge_enabled);
  return new;
end $$;
revoke all on function public.motora_preparar_atraso() from public,anon,authenticated;
create trigger motora_preparar_atraso before insert or update of due_at on public.pix_history
for each row execute function public.motora_preparar_atraso();

-- Inclui somente cobranças futuras em aberto. Não recalcula dívidas históricas.
update public.pix_history h set aguarda_pix_atraso=true from public.profiles p
 where p.id=h.driver_id and p.asaas_auto_charge_enabled and h.paid_at is null
   and h.due_at>=now() and h.amount>0 and h.encargo_de is null
   and coalesce(h.description,'') !~* '(^\s*Multa\M|\[atraso:)';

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
    and h.paid_at is null and h.due_at<now() and not h.aguarda_pix_atraso) then 'Em atraso' else 'Em dia' end into situacao;
  update profiles set payment_status=situacao where id=p_driver and payment_status is distinct from situacao;
end $$;

create or replace function public.motora_antes_pagamento() returns trigger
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
    -- Nem o relógio, nem a tentativa de emissão criam encargos.
    if c.aguarda_pix_atraso or new.created_at < c.pix_atraso_em then continue; end if;
    dia := (c.due_at at time zone 'America/Sao_Paulo')::date;
    util := dia + case extract(isodow from dia) when 6 then 2 when 7 then 1 else 0 end;
    if ref<=util or dia<coalesce((cfg->>'vigencia_desde')::date,date '2026-11-12') then continue; end if;
    select * into anterior from pix_history where driver_id=d.id and encargo_de=c.id;
    select exists(select 1 from pix_history where driver_id=d.id and description ilike '%[atraso:'||c.id||']%') into marcada;
    ate := greatest(dia,anterior.juros_ate,(c.pix_atraso_em at time zone 'America/Sao_Paulo')::date-1);
    dias := greatest(0,ref-ate);
    -- Sem multa emitida e sem abatimento anterior, o primeiro parcial define a base.
    -- Um QR de atraso já emitido ou uma parcela anterior preserva a base vencida.
    if c.pix_atraso_em is null and not marcada and c.restante=c.amount and saldo_pagamento<0 and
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

create or replace function public.motora_qr_trocar(p_driver uuid,p_versao text,p_qr text,p_codigo text,p_path text,
  p_valor numeric,p_por jsonb,p_tirar text[])
returns boolean language plpgsql security definer set search_path='' as $$
declare d public.profiles; ex jsonb; a jsonb; emitidas int;
begin
  select * into d from public.profiles where id=p_driver and role='driver' for update;
  if not found or p_versao is distinct from public.motora_qr_versao(p_driver) then return false; end if;
  ex:=coalesce(d.pix_extra,'{}'); a:=coalesce(ex->'asaas','{}')||coalesce(p_por->'asaas','{}');
  a:=a||jsonb_build_object('qr',p_qr,'criada_em',clock_timestamp(),'qrs',
    (select jsonb_agg(x order by n) from (select x,min(n) n from
      jsonb_array_elements(jsonb_build_array(p_qr)||coalesce(ex->'asaas'->'qrs','[]')) with ordinality t(x,n)
      group by x order by min(n) limit 12) s));
  ex:=((ex-p_tirar)||(p_por-'asaas'))||jsonb_build_object('asaas',a);
  perform public.asaas_set_partial_qr(p_driver,p_codigo,p_path,p_valor,ex);
  perform public.motora_qr_ativar(p_driver,p_qr,p_codigo);
  -- Só a troca concluída pelo Asaas pode iniciar o atraso. Uma falha desfaz a troca inteira.
  if p_por ? 'atraso_qr' then
    if not exists(select 1 from public.motora_pix_qrs q where q.qr=p_qr and q.driver_id=d.id
        and q.estado='ativo' and q.origem='atraso' and q.valor=p_valor and not q.teste
        and public.motora_qr_vivo(p_qr,p_codigo)) or
        (nullif(p_codigo,'') is null and nullif(p_path,'') is null) then
      raise exception 'Pix de atraso indisponível';
    end if;
    update public.pix_history h set aguarda_pix_atraso=false, pix_atraso_em=now()
      where h.driver_id=d.id and h.aguarda_pix_atraso and h.paid_at is null
        and h.id::text in (select jsonb_array_elements_text(p_por->'atraso_qr'->'cobrancas'))
        and h.due_at<now() and public.motora_inicio_pix_atraso(h.due_at)<=now();
    get diagnostics emitidas = row_count;
    if emitidas
        <> coalesce(jsonb_array_length(p_por->'atraso_qr'->'cobrancas'),0) then
      raise exception 'Confira a data e o saldo antes de atualizar o Pix';
    end if;
    perform public.reallocate_driver_payments(d.id);
  end if;
  return true;
end $$;
