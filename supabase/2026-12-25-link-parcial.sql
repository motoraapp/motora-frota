-- Uma credencial por cobrança. Somente a função de servidor pode consultar o resumo.
create table public.motora_links_parciais (
  cobranca uuid primary key references public.pix_history(id) on delete cascade,
  hash bytea not null unique,
  validade timestamptz not null,
  contato bytea not null,
  veiculo uuid,
  original numeric not null,
  revogado boolean not null default false,
  tentativas int not null default 0,
  reservado_em timestamptz,
  reserva uuid,
  saldo_reservado numeric,
  qr_anterior text,
  pedido numeric
);
alter table public.motora_links_parciais enable row level security;
revoke all on public.motora_links_parciais from public,anon,authenticated,service_role;

-- Encerramento definitivo, inclusive se a locadora reabrir ou prorrogar a cobrança.
create function public.motora_revogar_link() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  update public.motora_links_parciais set revogado=true, reserva=null
    where cobranca=new.id and not revogado;
  return new;
end $$;
revoke all on function public.motora_revogar_link() from public,anon,authenticated;
create trigger motora_revogar_link after update on public.pix_history
for each row when (new.paid_at is not null or old.due_at is distinct from new.due_at or
  old.sent_at is distinct from new.sent_at or old.driver_id is distinct from new.driver_id or
  old.amount is distinct from new.amount or old.vehicle_id is distinct from new.vehicle_id)
execute function public.motora_revogar_link();

-- Só uma obrigação em aberto, nunca de outra semana nem em atraso.
create function public.motora_link_saldo(p_motorista uuid,p_cobranca uuid)
returns numeric language sql stable security definer set search_path='' as $$
  select case when count(*)=1 then max(restante) filter(where cobranca=p_cobranca) end
  from public.motora_rateio(p_motorista) where restante>0
$$;
revoke all on function public.motora_link_saldo(uuid,uuid) from public,anon,authenticated;

create function public.motora_link_enviar() returns trigger
language plpgsql security definer set search_path='' as $$
declare
  d public.profiles; h public.pix_history; chave text; prazo timestamptz;
begin
  if new.title is distinct from 'Novo Pix disponível' or new.status is distinct from 'enviada'
     or old.status='enviada' or new.created_at < now()-interval '6 hours' then return new; end if;
  select * into d from public.profiles where id=new.driver_id and role='driver'
    and deleted_at is null and asaas_auto_charge_enabled and pix_due_at>clock_timestamp()
    and pix_sent_at <= new.created_at and nullif(pix_code,'') is not null
    and position(pix_code in new.message)>0 and pix_extra->'asaas'->>'qr' is not null;
  if not found or d.pix_extra ?| array['sem_cobranca','contrato_encerrado','muse_demonstracao','arquivado','devolucao']
     or exists(select 1 from public.app_settings where key='driver_features' and value->>'pagamento'='false') then return new; end if;
  select * into h from public.pix_history where driver_id=d.id and sent_at=d.pix_sent_at and paid_at is null
    and due_at>clock_timestamp() and encargo_de is null and amount>=1;
  if not found or coalesce(public.motora_link_saldo(d.id,h.id),0)<1 then return new; end if;
  prazo:=least(h.due_at,d.pix_due_at);
  chave:=replace(gen_random_uuid()::text||gen_random_uuid()::text,'-','');
  insert into public.motora_links_parciais(cobranca,hash,validade,contato,veiculo,original)
    values(h.id,sha256(convert_to(chave,'UTF8')),prazo,
      sha256(convert_to(jsonb_build_array(d.phone,d.phone2,d.pix_extra#>>'{motorista2,whatsapp}')::text,'UTF8')),d.vehicle_id,h.amount)
    on conflict(cobranca) do nothing;
  if found then
    insert into public.whatsapp_queue(driver_id,title,body,message)
      values(d.id,'Pagamento parcial','Acesso temporário ao pagamento desta semana.',
       E'*Quer pagar só uma parte do aluguel?*\nEscolha o valor e gere seu Pix neste link pessoal. Não compartilhe.\n\nhttps://motoraapp.github.io/motora-frota/pagar/#'||chave||
       E'\n\nVálido até '||to_char(prazo at time zone 'America/Sao_Paulo','DD/MM/YYYY "às" HH24:MI')||' (Brasília). O link é encerrado na quitação ou no vencimento.');
  end if;
  return new;
exception when others then
  -- O envio principal não pode ser repetido se o segundo aviso falhar.
  raise warning 'motora.link.falha %', SQLSTATE;
  return new;
end $$;
revoke all on function public.motora_link_enviar() from public,anon,authenticated;

create function public.motora_link_limpar() returns trigger language plpgsql set search_path='' as $$
begin
  new.message:='Link pessoal de pagamento parcial enviado. Conteúdo oculto.';
  return new;
end $$;
revoke all on function public.motora_link_limpar() from public,anon,authenticated;

-- A chamada pública não recebe id de motorista. Lê a cobrança associada ao hash.
-- Reserva e conclusão ficam em transações separadas para não bloquear durante o Asaas.
create function public.motora_link_operar(p_hash text, p_centavos integer default null,
  p_reserva uuid default null, p_qr text default null, p_codigo text default null, p_path text default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  d public.profiles; h public.pix_history; l public.motora_links_parciais;
  v public.vehicles; saldo numeric; valor numeric; ativo boolean; ex jsonb; a jsonb;
  ult timestamptz; pedido_em_analise boolean; resposta jsonb; codigo text; reservado uuid;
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
    if l.tentativas>=6 or l.reservado_em>clock_timestamp()-interval '30 seconds' then return jsonb_build_object('erro','limite'); end if;
    reservado:=gen_random_uuid();
    update public.motora_links_parciais set tentativas=tentativas+1, reserva=reservado, reservado_em=clock_timestamp(),
      saldo_reservado=saldo, pedido=valor, qr_anterior=a->>'qr' where cobranca=h.id;
    return jsonb_build_object('reserva',reservado,'motorista',d.id,'vencimento',least(l.validade,h.due_at,d.pix_due_at));
  end if;
  if p_reserva is distinct from l.reserva or l.saldo_reservado is distinct from saldo or valor is distinct from l.pedido
    or l.qr_anterior is distinct from a->>'qr' or l.reservado_em<clock_timestamp()-interval '45 seconds'
    or nullif(p_qr,'') is null or nullif(p_codigo,'') is null then return jsonb_build_object('erro','atualizar'); end if;
  if clock_timestamp()>=least(l.validade,h.due_at,d.pix_due_at) then return null; end if;
  a:=a||jsonb_build_object('qr',p_qr,'criada_em',clock_timestamp(),'qrs',
    (select jsonb_agg(x) from (select x from jsonb_array_elements(jsonb_build_array(p_qr)||coalesce(a->'qrs','[]')) x limit 12) s));
  ex:=ex-'parcial'-'parcial_pendente'-'atraso_qr';
  if valor=saldo then
    a:=a||jsonb_build_object('qr_restante',p_qr);
  else
    ex:=ex||jsonb_build_object('parcial',jsonb_build_object('valor',valor,'qr',p_qr,'total_cobranca',h.amount,'criada_em',clock_timestamp()));
  end if;
  perform public.asaas_set_partial_qr(d.id,p_codigo,p_path,valor,ex||jsonb_build_object('asaas',a));
  update public.motora_links_parciais set reserva=null where cobranca=h.id;
  return resposta||jsonb_build_object('codigo',p_codigo,'valor',p_centavos);
end $$;
revoke all on function public.motora_link_operar(text,integer,uuid,text,text,text) from public,anon,authenticated;
grant execute on function public.motora_link_operar(text,integer,uuid,text,text,text) to service_role;
