-- Primeiro acesso de novos motoristas e recuperação de senha. Não altera contas existentes.
begin;
create table public.motora_acesso_estado (
  driver_id uuid primary key references auth.users(id) on delete cascade,
  primeiro_pendente boolean not null default false,
  ban_primeiro_ate timestamptz,
  troca_pendente boolean not null default false,
  claim uuid,
  claim_ate timestamptz
);
create table public.motora_acesso_temporarios (
  driver_id uuid not null references auth.users(id) on delete cascade,
  tipo text not null check (tipo in ('primeiro','recuperacao')),
  segredo_hash text not null,
  emitido_em timestamptz not null default now(),
  expira_em timestamptz not null,
  tentativas int not null default 0 check (tentativas between 0 and 5),
  usado_em timestamptz,
  primary key(driver_id,tipo)
);
alter table public.motora_acesso_estado enable row level security;
alter table public.motora_acesso_temporarios enable row level security;
revoke all on public.motora_acesso_estado,public.motora_acesso_temporarios from public,anon,authenticated,service_role;

-- Mantém assinatura e lógica de cadastro anterior. A senha provisória NUNCA autentica no Auth.
alter function public.master_create_driver(text,text,text,uuid,text) rename to master_create_driver_interno;
revoke all on function public.master_create_driver_interno(text,text,text,uuid,text) from public,anon,authenticated,service_role;
create function public.master_create_driver(p_email text,p_password text,p_name text,p_vehicle uuid,p_pix_code text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare uid uuid; bloqueio timestamptz := clock_timestamp()+interval '100 years';
begin
  if public.is_master() is not true then raise exception 'Apenas o master'; end if;
  if p_password is null or char_length(p_password)<6 or octet_length(p_password)>72 then raise exception 'Senha provisória inválida'; end if;
  uid := public.master_create_driver_interno(p_email,encode(extensions.gen_random_bytes(32),'hex'),p_name,p_vehicle,p_pix_code);
  -- Sem sessão normal/OTP antes da troca; compara a marca exata no desbloqueio.
  update auth.users set banned_until=bloqueio where id=uid;
  insert into public.motora_acesso_estado(driver_id,primeiro_pendente,ban_primeiro_ate) values(uid,true,bloqueio);
  insert into public.motora_acesso_temporarios(driver_id,tipo,segredo_hash,expira_em)
    values(uid,'primeiro',extensions.crypt(p_password,extensions.gen_salt('bf',10)),now()+interval '24 hours');
  return uid;
end $$;
revoke all on function public.master_create_driver(text,text,text,uuid,text) from public,anon;
grant execute on function public.master_create_driver(text,text,text,uuid,text) to authenticated;

-- Código de 64 bits, exibido uma vez. Não altera senha, sessão ou Auth do motorista.
create function public.master_gerar_codigo_senha(p_driver uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare st public.motora_acesso_estado; v_codigo text; v_expira timestamptz := clock_timestamp()+interval '15 minutes';
begin
  if public.is_master() is not true then raise exception 'Apenas o master'; end if;
  if not exists(select 1 from public.profiles p join auth.users u on u.id=p.id
      where p.id=p_driver and p.role='driver' and p.deleted_at is null and u.email is not null and u.deleted_at is null
        and p.pix_extra->'muse_demonstracao' is distinct from 'true'::jsonb)
    then raise exception 'Motorista indisponível'; end if;
  insert into public.motora_acesso_estado(driver_id) values(p_driver) on conflict do nothing;
  select * into st from public.motora_acesso_estado where driver_id=p_driver for update;
  if not exists(select 1 from auth.users u where u.id=p_driver and u.deleted_at is null and
    ((st.primeiro_pendente and st.ban_primeiro_ate is not null and u.banned_until=st.ban_primeiro_ate)
      or (not st.primeiro_pendente and (u.banned_until is null or u.banned_until<=clock_timestamp())))) then raise exception 'Motorista indisponível'; end if;
  if st.claim_ate>clock_timestamp() then raise exception 'Redefinição em andamento; tente novamente em alguns minutos'; end if;
  if exists(select 1 from public.motora_acesso_temporarios where driver_id=p_driver and tipo='recuperacao'
      and emitido_em>clock_timestamp()-interval '30 seconds') then raise exception 'Aguarde 30 segundos para gerar outro código'; end if;
  v_codigo := upper(encode(extensions.gen_random_bytes(8),'hex'));
  update public.motora_acesso_temporarios set usado_em=coalesce(usado_em,clock_timestamp()) where driver_id=p_driver and tipo='primeiro';
  insert into public.motora_acesso_temporarios(driver_id,tipo,segredo_hash,emitido_em,expira_em,tentativas,usado_em)
    values(p_driver,'recuperacao',extensions.crypt(v_codigo,extensions.gen_salt('bf',10)),clock_timestamp(),v_expira,0,null)
    on conflict(driver_id,tipo) do update set segredo_hash=excluded.segredo_hash,emitido_em=excluded.emitido_em,expira_em=excluded.expira_em,tentativas=0,usado_em=null;
  return jsonb_build_object('codigo',v_codigo,'expira_em',v_expira);
end $$;
revoke all on function public.master_gerar_codigo_senha(uuid) from public,anon;
grant execute on function public.master_gerar_codigo_senha(uuid) to authenticated;

-- Somente Edge com service_role: valida e consome em uma transação com trava por motorista.
-- Em caso de erro/timeout após consumo, NÃO reabre a credencial. Master gera novo código.
create function public.motora_validar_temporario(p_email text,p_tipo text,p_codigo text,p_consumir boolean)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid; st public.motora_acesso_estado; c public.motora_acesso_temporarios; v_claim uuid;
begin
  if p_tipo is null or p_tipo not in ('primeiro','recuperacao') or p_codigo is null or octet_length(p_codigo)>72 or char_length(p_codigo)<6 or p_email is null or char_length(p_email)>254 then return null; end if;
  select u.id into uid from auth.users u join public.profiles p on p.id=u.id
    where lower(u.email)=lower(trim(p_email)) and p.role='driver' and p.deleted_at is null and u.deleted_at is null;
  if not found then return null; end if;
  select * into st from public.motora_acesso_estado where driver_id=uid for update;
  if not found or st.claim_ate>clock_timestamp() or (p_tipo='primeiro' and not st.primeiro_pendente) then return null; end if;
  if not exists(select 1 from auth.users u where u.id=uid and u.deleted_at is null and
    ((st.primeiro_pendente and st.ban_primeiro_ate is not null and u.banned_until=st.ban_primeiro_ate)
      or (not st.primeiro_pendente and (u.banned_until is null or u.banned_until<=clock_timestamp())))) then return null; end if;
  select * into c from public.motora_acesso_temporarios where driver_id=uid and tipo=p_tipo for update;
  if not found or c.usado_em is not null or c.expira_em<=clock_timestamp() or c.tentativas>=5 then return null; end if;
  if extensions.crypt(p_codigo,c.segredo_hash) is distinct from c.segredo_hash then
    update public.motora_acesso_temporarios set tentativas=tentativas+1 where driver_id=uid and tipo=p_tipo;
    return null;
  end if;
  if p_consumir is not true then return jsonb_build_object('ok',true); end if;
  v_claim := gen_random_uuid();
  update public.motora_acesso_estado set claim=v_claim,claim_ate=clock_timestamp()+interval '5 minutes' where driver_id=uid;
  update public.motora_acesso_temporarios set usado_em=coalesce(usado_em,clock_timestamp()) where driver_id=uid;
  return jsonb_build_object('driver_id',uid,'claim',v_claim);
end $$;
create function public.motora_finalizar_temporario(p_driver uuid,p_claim uuid,p_sucesso boolean)
returns boolean language plpgsql security definer set search_path = '' as $$
declare st public.motora_acesso_estado;
begin
  select * into st from public.motora_acesso_estado where driver_id=p_driver and claim=p_claim for update;
  if not found then return false; end if;
  if p_sucesso is true and st.primeiro_pendente then
    -- Auth já confirmou a nova senha; só remove o bloqueio de onboarding exato, nunca um ban administrativo posterior.
    update auth.users set banned_until=null where id=p_driver and deleted_at is null and banned_until=st.ban_primeiro_ate;
    if not found then
      update public.motora_acesso_estado set claim=null,claim_ate=null where driver_id=p_driver;
      return false;
    end if;
  end if;
  update public.motora_acesso_estado set primeiro_pendente=case when p_sucesso is true then false else primeiro_pendente end,
    ban_primeiro_ate=case when p_sucesso is true then null else ban_primeiro_ate end,
    troca_pendente=case when p_sucesso is true then false else troca_pendente end,claim=null,claim_ate=null where driver_id=p_driver;
  return true;
end $$;
create function public.motora_primeiro_pendente(p_driver uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.motora_acesso_estado where driver_id=p_driver and (primeiro_pendente or troca_pendente));
$$;
-- Marca apenas conta real existente. Não altera Auth, senha, refresh tokens ou sessões.
create function public.master_marcar_troca_senha(p_driver uuid)
returns void language plpgsql security definer set search_path='' as $$
begin
 if public.is_master() is not true then raise exception 'Apenas o master'; end if;
 if not exists(select 1 from public.profiles p join auth.users u on u.id=p.id
   where p.id=p_driver and p.role='driver' and p.deleted_at is null
     and p.pix_extra->'muse_demonstracao' is distinct from 'true'::jsonb) then raise exception 'Motorista indisponível'; end if;
 insert into public.motora_acesso_estado(driver_id,troca_pendente) values(p_driver,true)
   on conflict(driver_id) do update set troca_pendente=true;
end $$;
create function public.motora_minha_troca_pendente()
returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.motora_acesso_estado where driver_id=auth.uid() and (primeiro_pendente or troca_pendente));
$$;
-- Somente após autenticar novamente a senha atual pelo Auth, Edge reserva a troca.
create function public.motora_reivindicar_troca_existente(p_driver uuid)
returns jsonb language plpgsql security definer set search_path='' as $$
declare st public.motora_acesso_estado; v_claim uuid;
begin
 if not exists(select 1 from public.profiles p where p.id=p_driver and p.role='driver' and p.deleted_at is null) then return null; end if;
 select * into st from public.motora_acesso_estado where driver_id=p_driver for update;
 if not found or not st.troca_pendente or st.primeiro_pendente or st.claim_ate>clock_timestamp() then return null; end if;
 v_claim := gen_random_uuid();
 update public.motora_acesso_estado set claim=v_claim,claim_ate=clock_timestamp()+interval '5 minutes' where driver_id=p_driver;
 update public.motora_acesso_temporarios set usado_em=coalesce(usado_em,clock_timestamp()) where driver_id=p_driver;
 return jsonb_build_object('driver_id',p_driver,'claim',v_claim);
end $$;
revoke all on function public.master_marcar_troca_senha(uuid),public.motora_minha_troca_pendente() from public,anon;
grant execute on function public.master_marcar_troca_senha(uuid),public.motora_minha_troca_pendente() to authenticated;
revoke all on function public.motora_reivindicar_troca_existente(uuid) from public,anon,authenticated;
grant execute on function public.motora_reivindicar_troca_existente(uuid) to service_role;
revoke all on function public.motora_validar_temporario(text,text,text,boolean),public.motora_finalizar_temporario(uuid,uuid,boolean),public.motora_primeiro_pendente(uuid) from public,anon,authenticated;
grant execute on function public.motora_validar_temporario(text,text,text,boolean),public.motora_finalizar_temporario(uuid,uuid,boolean),public.motora_primeiro_pendente(uuid) to service_role;
commit;
