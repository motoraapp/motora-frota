-- Muse pessoal: a chave em texto só sai na resposta de geração.
create table public.driver_api_keys (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null references public.profiles(id) on delete cascade,
  key_hash text not null unique check (key_hash ~ '^[0-9a-f]{64}$'),
  rotulo text not null default 'Muse pessoal',
  criada_em timestamptz not null default now(),
  ultimo_uso_em timestamptz,
  revogada_em timestamptz,
  consultas timestamptz[] not null default '{}'
);
create unique index driver_api_ativa on public.driver_api_keys(driver_id) where revogada_em is null;
alter table public.driver_api_keys enable row level security;
revoke all on public.driver_api_keys from public, anon, authenticated;
grant select, update on public.driver_api_keys to service_role;

create function public.master_gerar_chave_api(p_driver uuid)
returns text language plpgsql security definer set search_path = '' as $$
declare chave text;
begin
  if not public.is_master() then raise exception 'Apenas o master'; end if;
  perform 1 from public.profiles where id = p_driver and role = 'driver' and deleted_at is null for update;
  if not found then raise exception 'Motorista indisponível'; end if;
  chave := 'mtr_live_' || encode(extensions.gen_random_bytes(32),'hex');
  update public.driver_api_keys set revogada_em = now() where driver_id = p_driver and revogada_em is null;
  insert into public.driver_api_keys(driver_id,key_hash)
    values (p_driver, encode(sha256(convert_to(chave,'UTF8')),'hex'));
  return chave;
end $$;

create function public.master_revogar_chave_api(p_driver uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_master() then raise exception 'Apenas o master'; end if;
  perform 1 from public.profiles where id = p_driver for update;
  update public.driver_api_keys set revogada_em = now() where driver_id = p_driver and revogada_em is null;
end $$;

create function public.master_status_chave_api(p_driver uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare estado jsonb;
begin
  if not public.is_master() then raise exception 'Apenas o master'; end if;
  select jsonb_build_object('ativa',true,'criada_em',criada_em,'ultimo_uso_em',ultimo_uso_em)
    into estado from public.driver_api_keys where driver_id = p_driver and revogada_em is null;
  return coalesce(estado, jsonb_build_object('ativa',false));
end $$;

-- Somente a função do servidor pode validar o hash. O bloqueio por chave impede
-- que consultas simultâneas ultrapassem 60 em qualquer janela de 60 segundos.
create function public.validar_chave_motorista(p_hash text)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare k public.driver_api_keys; recentes timestamptz[]; instante timestamptz;
begin
  select * into k from public.driver_api_keys where key_hash = p_hash and revogada_em is null for update;
  if not found then return null; end if;
  instante := clock_timestamp();
  recentes := array(select t from unnest(k.consultas) t where t > instante - interval '60 seconds');
  if cardinality(recentes) >= 60 then return jsonb_build_object('limite',true); end if;
  update public.driver_api_keys set ultimo_uso_em = instante, consultas = array_append(recentes,instante) where id=k.id;
  return jsonb_build_object('driver_id',k.driver_id);
end $$;
revoke all on function public.validar_chave_motorista(text) from public,anon,authenticated;
grant execute on function public.validar_chave_motorista(text) to service_role;
revoke all on function public.master_gerar_chave_api(uuid), public.master_revogar_chave_api(uuid), public.master_status_chave_api(uuid) from public,anon;
grant execute on function public.master_gerar_chave_api(uuid), public.master_revogar_chave_api(uuid), public.master_status_chave_api(uuid) to authenticated;
