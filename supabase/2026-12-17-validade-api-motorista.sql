-- Validade de 90 dias para chaves de motorista, inclusive as atuais a partir da migração.
begin;
alter table public.driver_api_keys add column if not exists expira_em timestamptz
  not null default (now() + interval '90 days');

create or replace function public.master_status_chave_api(p_driver uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare estado jsonb;
begin
  if public.is_master() is not true then raise exception 'Apenas o master'; end if;
  select jsonb_build_object('ativa',expira_em > now(),'expira_em',expira_em,'criada_em',criada_em,'ultimo_uso_em',ultimo_uso_em)
    into estado from public.driver_api_keys where driver_id = p_driver and revogada_em is null;
  return coalesce(estado, jsonb_build_object('ativa',false));
end $$;

-- Somente a função do servidor pode validar o hash. O bloqueio por chave impede
-- que consultas simultâneas ultrapassem 60 em qualquer janela de 60 segundos.
create or replace function public.validar_chave_motorista(p_hash text)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare k public.driver_api_keys; recentes timestamptz[]; instante timestamptz;
begin
  select * into k from public.driver_api_keys where key_hash = p_hash and revogada_em is null for update;
  if not found then return null; end if;
  instante := clock_timestamp();
  if k.expira_em <= instante then return null; end if;
  recentes := array(select t from unnest(k.consultas) t where t > instante - interval '60 seconds');
  if cardinality(recentes) >= 60 then return jsonb_build_object('limite',true); end if;
  update public.driver_api_keys set ultimo_uso_em = instante, consultas = array_append(recentes,instante) where id=k.id;
  return jsonb_build_object('driver_id',k.driver_id);
end $$;
commit;
