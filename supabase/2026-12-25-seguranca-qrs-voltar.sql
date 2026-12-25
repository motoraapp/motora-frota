-- VOLTAR ATRÁS (só se for preciso). Estado anterior registrado em 25/12/2026, commit c6512d7:
--   motora-link versão 1, sha256 0f9771b9ca9666f08073904d59f064b5fbe0a9b8ac126cef391cb1304349a469
--   motora-asaas versão 14, sha256 0b76b1ee61e5c127601626d611a43bb278a7a1bdec4c07073e27483ef6eb7949
-- Ordem: 1) rodar este arquivo; 2) publicar motora-asaas e motora-link com os arquivos do commit c6512d7
-- (git show c6512d7:supabase/functions/...); 3) reverter o commit da página pagar/.
-- A tabela motora_pix_qrs fica: identifica de quem é cada código já emitido. Nenhum valor financeiro é tocado.
select cron.unschedule('motora-conferir-qrs') where exists(select 1 from cron.job where jobname='motora-conferir-qrs');
drop trigger if exists motora_qr_fora_da_tela on public.profiles;
create or replace function public.motora_link_operar(p_hash text, p_centavos integer default null,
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
create or replace function public.pix_volta_qr_semana(p_driver uuid)
 returns jsonb language plpgsql security definer set search_path to 'public' as $f$
declare d profiles; ex jsonb; sem jsonb;
begin
  select * into d from profiles where id = p_driver and role = 'driver';
  if not found then return jsonb_build_object('restaurado', false, 'sem_qr', false); end if;
  ex := coalesce(d.pix_extra, '{}'::jsonb);
  if not (ex ? 'atraso_qr' or ex ? 'parcial') then return jsonb_build_object('restaurado', false, 'sem_qr', false); end if;
  sem := ex->'qr_semana';
  if sem is null or nullif(sem->>'sent_at', '')::timestamptz is distinct from d.pix_sent_at
     or (sem->>'code' is null and sem->>'qr_path' is null) then
    return jsonb_build_object('restaurado', false, 'sem_qr', true); -- o dono troca o código pelo "Editar Pix enviado"
  end if;
  if ex ? 'asaas' and sem->>'qr' is not null then ex := jsonb_set(ex, '{asaas,qr}', to_jsonb(sem->>'qr')); end if;
  ex := ex - 'atraso_qr' - 'parcial';
  perform set_config('motora.keep_pix_dates', '1', true);
  update profiles set pix_code = sem->>'code', pix_qr_path = sem->>'qr_path',
         pix_amount = coalesce(nullif(sem->>'amount', '')::numeric, pix_amount), pix_extra = ex
   where id = p_driver;
  perform set_config('motora.keep_pix_dates', '', true);
  return jsonb_build_object('restaurado', true, 'sem_qr', false);
end $f$;
