-- Validade de 90 dias para chaves de motorista, inclusive as atuais a partir da migração.
begin;
alter table public.driver_api_keys add column if not exists expira_em timestamptz
  not null default (now() + interval '90 days');

-- Piloto fechado: somente demonstrações ou flag privada estritamente booleana.
create or replace function public.muse_piloto_disponivel(p_driver uuid)
returns boolean language sql stable set search_path = '' as $$
  select exists(select 1 from public.profiles p where p.id=p_driver and p.role='driver'
    and p.deleted_at is null and (p.pix_extra->'muse_demonstracao' = 'true'::jsonb
      or exists(select 1 from public.app_settings s where s.key='muse_api_real_enabled' and s.value='true'::jsonb)));
$$;
revoke all on function public.muse_piloto_disponivel(uuid) from public,anon,authenticated;

create or replace function public.master_gerar_chave_api(p_driver uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare chave text;
begin
  if public.is_master() is not true then raise exception 'Apenas o master'; end if;
  perform 1 from public.profiles where id=p_driver and role='driver' and deleted_at is null for update;
  if not found then raise exception 'Motorista indisponível'; end if;
  if public.muse_piloto_disponivel(p_driver) is not true then raise exception 'Muse disponível somente na demonstração durante o piloto'; end if;
  chave := 'mtr_live_' || encode(extensions.gen_random_bytes(32),'hex');
  update public.driver_api_keys set revogada_em=now() where driver_id=p_driver and revogada_em is null;
  insert into public.driver_api_keys(driver_id,key_hash)
    values(p_driver,encode(sha256(convert_to(chave,'UTF8')),'hex'));
  return chave;
end $$;

create or replace function public.master_status_chave_api(p_driver uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare estado jsonb;
begin
  if public.is_master() is not true then raise exception 'Apenas o master'; end if;
  if public.muse_piloto_disponivel(p_driver) is not true then return jsonb_build_object('ativa',false,'disponivel',false); end if;
  select jsonb_build_object('disponivel',true,'ativa',expira_em > now(),'expira_em',expira_em,'criada_em',criada_em,'ultimo_uso_em',ultimo_uso_em)
    into estado from public.driver_api_keys where driver_id = p_driver and revogada_em is null;
  return coalesce(estado, jsonb_build_object('ativa',false,'disponivel',true));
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
