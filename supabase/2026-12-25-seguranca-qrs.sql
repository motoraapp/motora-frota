-- SEGURANÇA DO PIX PARCIAL (25/12/2026). Não altera valores, cobranças, recibos nem contratos.
-- Um registro por QR do Asaas: de quem é, se ainda pode ser pago e se falta cancelar.
-- Antes, pix_extra.asaas.qrs guardava só 12 códigos e podia perder um deles em duas gerações simultâneas.
create table public.motora_pix_qrs (
  qr text primary key,
  driver_id uuid,
  valor numeric,
  origem text not null,
  estado text not null default 'novo' check (estado in ('novo','ativo','legado','cancelar','cancelado','pago')),
  codigo text,                         -- só o md5 do copia e cola
  pagamento text,
  teste boolean not null default false,
  tentativas int not null default 0,
  proxima timestamptz not null default now(),
  renovar_em timestamptz not null default now(),
  expira_em timestamptz,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create index motora_pix_qrs_motorista on public.motora_pix_qrs(driver_id);
create index motora_pix_qrs_pendentes on public.motora_pix_qrs(proxima) where estado in ('novo','cancelar');
alter table public.motora_pix_qrs enable row level security;
revoke all on public.motora_pix_qrs from public,anon,authenticated,service_role;
grant select on public.motora_pix_qrs to service_role;

-- Códigos já existentes entram só para identificação. Nada é cancelado agora e
-- a origem 'legado' nunca gera lançamento automático de pagamento antigo.
insert into public.motora_pix_qrs(qr,driver_id,valor,origem,estado,codigo)
  select p.pix_extra->'asaas'->>'qr',p.id,p.pix_amount,'legado','legado',md5(p.pix_code)
  from public.profiles p where nullif(p.pix_extra->'asaas'->>'qr','') is not null
  on conflict do nothing;
insert into public.motora_pix_qrs(qr,driver_id,origem,estado)
  select distinct on (x) x,p.id,'legado','legado' from public.profiles p
  cross join lateral jsonb_array_elements_text(case when jsonb_typeof(p.pix_extra->'asaas'->'qrs')='array' then p.pix_extra->'asaas'->'qrs' else '[]' end) x
  where nullif(x,'') is not null order by x,p.created_at
  on conflict do nothing;

create function public.motora_qr_registrar(p_qr text,p_driver uuid,p_valor numeric,p_origem text,
  p_codigo text default null,p_expira timestamptz default null,p_teste boolean default false)
returns void language sql security definer set search_path='' as $$
  insert into public.motora_pix_qrs(qr,driver_id,valor,origem,codigo,expira_em,teste,estado)
    values(p_qr,p_driver,p_valor,p_origem,md5(p_codigo),p_expira,p_teste,case when p_teste then 'ativo' else 'novo' end)
$$;

-- Retrato da cobrança, do código e dos pagamentos. Mudou qualquer um, a geração em andamento não vale mais.
create function public.motora_qr_versao(p_driver uuid) returns text
language sql stable security definer set search_path='' as $$
  select md5(jsonb_build_array(p.pix_sent_at,p.pix_due_at,p.pix_amount,p.deleted_at,md5(p.pix_code),p.pix_extra->'asaas'->>'qr',
    (select jsonb_agg(jsonb_build_array(r.id,r.confirmed_at,r.rejected_at,r.ai_status,r.ai_result->>'valor') order by r.id)
       from public.receipts r where r.driver_id=p.id),
    (select jsonb_agg(jsonb_build_array(h.id,h.amount,h.due_at) order by h.id)
       from public.pix_history h where h.driver_id=p.id))::text)
  from public.profiles p where p.id=p_driver
$$;

create function public.motora_qr_vivo(p_qr text,p_codigo text default null) returns boolean
language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.motora_pix_qrs where qr=p_qr and estado in ('novo','ativo','legado')
    and (expira_em is null or expira_em>clock_timestamp())
    and (codigo is null or p_codigo is null or codigo=md5(p_codigo)))
$$;

-- O código novo passa a valer e os anteriores entram na fila de cancelamento, na mesma transação.
-- p_manter: a cobrança da semana nova não substitui o código de uma dívida anterior ainda aberta.
create function public.motora_qr_ativar(p_driver uuid,p_qr text,p_codigo text,p_manter boolean default false)
returns void language plpgsql security definer set search_path='' as $$
begin
  update public.motora_pix_qrs set estado='ativo',codigo=coalesce(md5(p_codigo),codigo),atualizado_em=now()
    where qr=p_qr and driver_id=p_driver and estado in ('novo','legado');
  if not p_manter then
    update public.motora_pix_qrs set estado='cancelar',proxima=now(),atualizado_em=now()
      where driver_id=p_driver and qr<>p_qr and not teste and estado in ('novo','ativo','legado');
  end if;
end $$;

-- Troca atômica: só grava se nada mudou desde a leitura e mexe apenas nas marcas do Pix,
-- sem regravar o resto de pix_extra (caução, multas, ajustes) com dados antigos.
create function public.motora_qr_trocar(p_driver uuid,p_versao text,p_qr text,p_codigo text,p_path text,
  p_valor numeric,p_por jsonb,p_tirar text[])
returns boolean language plpgsql security definer set search_path='' as $$
declare d public.profiles; ex jsonb; a jsonb;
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
  return true;
end $$;

-- Quitou por qualquer canal: nenhum código anterior deve continuar aceitando pagamento.
create function public.motora_qr_encerrar(p_driver uuid) returns void
language plpgsql security definer set search_path='' as $$
begin
  update public.profiles set pix_extra=pix_extra-'parcial'-'parcial_pendente'-'atraso_qr'
    where id=p_driver and pix_extra ?| array['parcial','parcial_pendente','atraso_qr'];
  update public.motora_pix_qrs set estado='cancelar',proxima=now(),atualizado_em=now()
    where driver_id=p_driver and not teste and estado in ('novo','ativo','legado');
end $$;

create function public.motora_qr_descartar(p_qr text) returns void
language sql security definer set search_path='' as $$
  update public.motora_pix_qrs set estado='cancelar',proxima=now(),atualizado_em=now() where qr=p_qr and estado='novo'
$$;

create function public.motora_qr_concluir(p_qr text,p_estado text,p_pagamento text default null) returns void
language sql security definer set search_path='' as $$
  update public.motora_pix_qrs set estado=p_estado,pagamento=coalesce(p_pagamento,pagamento),atualizado_em=now()
    where qr=p_qr and p_estado in ('cancelado','pago') and (estado<>'pago' or p_estado='pago')
$$;

-- Entrega os cancelamentos pendentes. Quem pegou tem 2 minutos; falhou, tenta de novo com espera crescente.
create function public.motora_qr_pendentes(p_driver uuid default null,p_limite int default 10)
returns setof public.motora_pix_qrs language plpgsql security definer set search_path='' as $$
begin
  -- geração interrompida: se o perfil já usa o código ele vale; se ninguém o recebeu, é descartado
  update public.motora_pix_qrs r set atualizado_em=now(),estado=case when exists(select 1 from public.profiles p
      where p.id=r.driver_id and p.pix_extra->'asaas'->>'qr'=r.qr) then 'ativo' else 'cancelar' end
    where r.estado='novo' and r.criado_em<now()-interval '10 minutes';
  return query update public.motora_pix_qrs r set tentativas=r.tentativas+1,
      proxima=now()+least(interval '1 hour',interval '2 minutes'*power(2,least(r.tentativas,6)))
    where r.qr in (select q.qr from public.motora_pix_qrs q where q.estado='cancelar' and q.proxima<=now()
      and (p_driver is null or q.driver_id=p_driver) order by q.proxima limit p_limite for update skip locked)
    returning r.*;
end $$;

-- Motorista com saldo aberto e código que não aceita mais pagamento (venceu, foi pago ou cancelado).
create function public.motora_qr_vencidos(p_reservar boolean default false)
returns setof uuid language plpgsql security definer set search_path='' as $$
declare x record;
begin
  for x in select p.id,r.qr from public.profiles p join public.motora_pix_qrs r on r.qr=p.pix_extra->'asaas'->>'qr' and r.driver_id=p.id
    where p.role='driver' and p.deleted_at is null and p.asaas_auto_charge_enabled and r.origem<>'legado'
      and not (p.pix_extra ?| array['sem_cobranca','contrato_encerrado','muse_demonstracao','arquivado'])
      and (r.estado in ('cancelar','cancelado','pago') or r.expira_em<=now())
      and (p.pix_code is null or r.codigo is null or r.codigo=md5(p.pix_code))
      and r.renovar_em<=now() and r.atualizado_em<now()-interval '2 minutes'
      and exists(select 1 from public.motora_rateio(p.id) where restante>0)
      and not exists(select 1 from public.receipts c where c.driver_id=p.id and c.rejected_at is null
        and c.confirmed_at is null and c.ai_status is distinct from 'ok' and c.created_at>=p.pix_sent_at)
  loop
    if p_reservar then update public.motora_pix_qrs set renovar_em=now()+interval '30 minutes' where qr=x.qr; end if;
    return next x.id;
  end loop;
end $$;

-- Pix excluído ou código trocado à mão pelo dono: o QR do Asaas que saiu da tela também é cancelado.
create function public.motora_qr_fora_da_tela() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  update public.motora_pix_qrs set estado='cancelar',proxima=now(),atualizado_em=now()
    where qr=old.pix_extra->'asaas'->>'qr' and driver_id=old.id and estado in ('novo','ativo','legado') and codigo=md5(old.pix_code);
  return new;
end $$;
create trigger motora_qr_fora_da_tela after update of pix_code on public.profiles
for each row when (old.pix_code is not null and old.pix_code is distinct from new.pix_code
  and (new.pix_code is null or new.pix_sent_at is not distinct from old.pix_sent_at)
  and new.pix_extra->'asaas'->>'qr' is not distinct from old.pix_extra->'asaas'->>'qr')
execute function public.motora_qr_fora_da_tela();

-- Mudar o dia ou tirar encargos devolvia o código original da semana. Se ele já foi cancelado
-- ou pago, some da tela e o Pix do saldo é gerado de novo pela rotina de sempre.
create or replace function public.pix_volta_qr_semana(p_driver uuid)
 returns jsonb language plpgsql security definer set search_path to 'public' as $function$
declare d profiles; ex jsonb; sem jsonb; vivo boolean;
begin
  select * into d from profiles where id = p_driver and role = 'driver';
  if not found then return jsonb_build_object('restaurado', false, 'sem_qr', false); end if;
  ex := coalesce(d.pix_extra, '{}'::jsonb);
  if not (ex ? 'atraso_qr' or ex ? 'parcial') then return jsonb_build_object('restaurado', false, 'sem_qr', false); end if;
  sem := ex->'qr_semana';
  if sem is null or nullif(sem->>'sent_at', '')::timestamptz is distinct from d.pix_sent_at
     or (sem->>'code' is null and sem->>'qr_path' is null) then
    return jsonb_build_object('restaurado', false, 'sem_qr', true);
  end if;
  vivo := sem->>'qr' is null or not exists(select 1 from motora_pix_qrs where qr=sem->>'qr' and estado not in ('ativo','legado'));
  if ex ? 'asaas' and sem->>'qr' is not null then ex := jsonb_set(ex, '{asaas,qr}', to_jsonb(sem->>'qr')); end if;
  ex := ex - 'atraso_qr' - 'parcial';
  perform set_config('motora.keep_pix_dates', '1', true);
  update profiles set pix_code = case when vivo then sem->>'code' end, pix_qr_path = case when vivo then sem->>'qr_path' end,
         pix_amount = coalesce(nullif(sem->>'amount', '')::numeric, pix_amount), pix_extra = ex
   where id = p_driver;
  perform set_config('motora.keep_pix_dates', '', true);
  update motora_pix_qrs set estado='cancelar',proxima=now(),atualizado_em=now()
    where driver_id=p_driver and not teste and qr is distinct from sem->>'qr' and estado in ('novo','ativo','legado');
  if not vivo then perform public.solicitar_pix_restante(p_driver, 'reaberto'); end if;
  return jsonb_build_object('restaurado', true, 'sem_qr', false);
end $function$;

-- ---------- link do WhatsApp ----------
-- tentativas = códigos realmente gerados (máximo 6). Falha do Asaas não gasta tentativa.
alter table public.motora_links_parciais add column falhas int not null default 0, add column falhou_em timestamptz;

create function public.motora_link_falhar(p_hash text,p_reserva uuid) returns void
language sql security definer set search_path='' as $$
  update public.motora_links_parciais set tentativas=greatest(0,tentativas-1),
    falhas=case when falhou_em<clock_timestamp()-interval '1 hour' then 1 else falhas+1 end,
    falhou_em=clock_timestamp(),reserva=null,reservado_em=null
  where p_hash ~ '^[0-9a-f]{64}$' and hash=decode(p_hash,'hex') and reserva=p_reserva
$$;

create or replace function public.motora_link_operar(p_hash text, p_centavos integer default null,
  p_reserva uuid default null, p_qr text default null, p_codigo text default null, p_path text default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  d public.profiles; h public.pix_history; l public.motora_links_parciais;
  v public.vehicles; saldo numeric; valor numeric; ativo boolean; ex jsonb; a jsonb;
  ult timestamptz; pedido_em_analise boolean; resposta jsonb; reservado uuid; livre_em timestamptz;
begin
  if p_hash is null or p_hash !~ '^[0-9a-f]{64}$' then return null; end if;
  select * into l from public.motora_links_parciais where hash=decode(p_hash,'hex') and not revogado and validade>clock_timestamp();
  if not found then return null; end if;
  select * into d from public.profiles where id=(select driver_id from public.pix_history where id=l.cobranca)
    and role='driver' and deleted_at is null and asaas_auto_charge_enabled and pix_due_at>clock_timestamp()
    and vehicle_id is not distinct from l.veiculo for update;
  if not found or l.contato<>sha256(convert_to(jsonb_build_array(d.phone,d.phone2,d.pix_extra#>>'{motorista2,whatsapp}')::text,'UTF8'))
    or d.pix_extra ?| array['sem_cobranca','contrato_encerrado','muse_demonstracao','arquivado','devolucao']
    or exists(select 1 from public.app_settings where key='driver_features' and value->>'pagamento'='false')
    then return null; end if;
  select * into h from public.pix_history where id=l.cobranca and driver_id=d.id and sent_at=d.pix_sent_at
    and paid_at is null and amount=l.original and due_at>clock_timestamp() and encargo_de is null;
  if not found then return null; end if;
  select * into l from public.motora_links_parciais where cobranca=h.id and not revogado and validade>clock_timestamp() for update;
  if not found then return null; end if;
  saldo:=public.motora_link_saldo(d.id,h.id);
  if saldo is null or saldo<=0 then return null; end if;
  ex:=coalesce(d.pix_extra,'{}'); a:=ex->'asaas';
  if nullif(a->>'qr','') is null then return null; end if;
  select * into v from public.vehicles where id=d.vehicle_id;
  select max(coalesce(confirmed_at,created_at)) filter(where confirmed_at is not null or ai_status='ok'),
    bool_or(confirmed_at is null and ai_status is distinct from 'ok' and created_at>=d.pix_sent_at)
    into ult,pedido_em_analise from public.receipts where driver_id=d.id and rejected_at is null;
  ativo:=coalesce(d.pix_amount>0 and d.pix_amount<=saldo and d.pix_code is not null
    and public.motora_qr_vivo(a->>'qr',d.pix_code)
    and (ult is null or ult<=coalesce((a->>'criada_em')::timestamptz,d.pix_sent_at))
    and (d.pix_amount=saldo or (ex->'parcial'->>'qr'=a->>'qr' and (ex->'parcial'->>'valor')::numeric=d.pix_amount)),false);
  resposta:=jsonb_build_object('nome',split_part(trim(d.name),' ',1),'modelo',left(v.model,64),
    'placa',right(v.plate,3),'total',round(h.amount*100),'saldo',round(saldo*100),
    'vencimento',least(l.validade,h.due_at,d.pix_due_at),'aguardando',coalesce(pedido_em_analise,false));
  if pedido_em_analise then return resposta; end if;
  if p_centavos is null then
    if ativo and (d.pix_amount<saldo or saldo<h.amount) then
      return resposta||jsonb_build_object('codigo',d.pix_code,'valor',round(d.pix_amount*100));
    end if;
    return resposta;
  end if;
  valor:=p_centavos/100.0;
  if valor>saldo or (valor<1 and valor<>saldo) or valor<=0 then return jsonb_build_object('erro','valor'); end if;
  if p_reserva is null then
    if ativo and valor=d.pix_amount then return resposta||jsonb_build_object('codigo',d.pix_code,'valor',p_centavos); end if;
    if valor<saldo and (saldo<h.amount or ult>=d.pix_sent_at) then return jsonb_build_object('erro','autorizacao'); end if;
    -- reserva abandonada (servidor caiu no meio): devolve a tentativa e conta como falha
    if l.reserva is not null and l.reservado_em<clock_timestamp()-interval '90 seconds' then
      perform public.motora_link_falhar(p_hash,l.reserva);
      select * into l from public.motora_links_parciais where cobranca=h.id;
    end if;
    if l.tentativas>=6 then return jsonb_build_object('erro','limite'); end if;
    -- uma geração por vez, 30 s depois de um código, 10 s depois de uma falha; dez falhas seguidas pausam uma hora
    livre_em:=greatest(case when l.reserva is not null then l.reservado_em+interval '90 seconds' end,
      l.reservado_em+interval '30 seconds',l.falhou_em+case when l.falhas>=10 then interval '1 hour' else interval '10 seconds' end);
    if livre_em>clock_timestamp() then
      return jsonb_build_object('erro','aguarde','segundos',ceil(extract(epoch from livre_em-clock_timestamp())));
    end if;
    reservado:=gen_random_uuid();
    update public.motora_links_parciais set tentativas=tentativas+1, reserva=reservado, reservado_em=clock_timestamp(),
      saldo_reservado=saldo, pedido=valor, qr_anterior=a->>'qr' where cobranca=h.id;
    return jsonb_build_object('reserva',reservado,'motorista',d.id,'vencimento',least(l.validade,h.due_at,d.pix_due_at));
  end if;
  if p_reserva is distinct from l.reserva or l.saldo_reservado is distinct from saldo or valor is distinct from l.pedido
    or l.qr_anterior is distinct from a->>'qr' or l.reservado_em<clock_timestamp()-interval '90 seconds'
    or nullif(p_qr,'') is null or nullif(p_codigo,'') is null
    or not exists(select 1 from public.motora_pix_qrs where qr=p_qr and driver_id=d.id and estado='novo')
    then return jsonb_build_object('erro','atualizar'); end if;
  if clock_timestamp()>=least(l.validade,h.due_at,d.pix_due_at) then return null; end if;
  if not public.motora_qr_trocar(d.id,public.motora_qr_versao(d.id),p_qr,p_codigo,p_path,valor,
    case when valor=saldo then jsonb_build_object('asaas',jsonb_build_object('qr_restante',p_qr))
      else jsonb_build_object('parcial',jsonb_build_object('valor',valor,'qr',p_qr,'total_cobranca',h.amount,'criada_em',clock_timestamp())) end,
    array['parcial','parcial_pendente','atraso_qr']) then return jsonb_build_object('erro','atualizar'); end if;
  update public.motora_links_parciais set reserva=null,falhas=0,falhou_em=null where cobranca=h.id;
  return resposta||jsonb_build_object('codigo',p_codigo,'valor',p_centavos);
end $$;

-- ---------- rotina de 5 minutos ----------
create function public.motora_qr_rotina() returns void language plpgsql security definer set search_path='' as $$
begin
  -- A chave do link não fica legível na fila nem no backup depois do prazo de envio.
  update public.whatsapp_queue set message='Link pessoal de pagamento parcial vencido. Conteúdo oculto, não enviar.'
    where title='Pagamento parcial' and message like '%/pagar/#%' and created_at<now()-interval '6 hours';
  if exists(select 1 from public.motora_pix_qrs where (estado='cancelar' and proxima<=now())
       or (estado='novo' and criado_em<now()-interval '10 minutes'))
     or exists(select 1 from public.motora_qr_vencidos()) then
    perform public.call_edge('motora-asaas',jsonb_build_object('acao','conferir_qrs'));
  end if;
end $$;

do $$ declare f text; begin
  foreach f in array array['motora_qr_registrar(text,uuid,numeric,text,text,timestamptz,boolean)','motora_qr_versao(uuid)',
    'motora_qr_vivo(text,text)','motora_qr_ativar(uuid,text,text,boolean)',
    'motora_qr_trocar(uuid,text,text,text,text,numeric,jsonb,text[])','motora_qr_encerrar(uuid)','motora_qr_descartar(text)',
    'motora_qr_concluir(text,text,text)','motora_qr_pendentes(uuid,int)','motora_qr_vencidos(boolean)','motora_link_falhar(text,uuid)'] loop
    execute 'revoke all on function public.'||f||' from public,anon,authenticated';
    execute 'grant execute on function public.'||f||' to service_role';
  end loop;
end $$;
revoke all on function public.motora_qr_rotina() from public,anon,authenticated;
revoke all on function public.motora_qr_fora_da_tela() from public,anon,authenticated;
