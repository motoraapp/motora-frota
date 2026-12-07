-- LISO (07/12/2026, pedido da Dara): ganhos e despesas de aplicativo do Cassio, separados do MOTORA.
-- Cada pessoa só vê e mexe nas próprias linhas (user_id = auth.uid()). O robô do Cassio grava pela função liso-robo.
-- A conta de login (cassio) é criada direto no banco, sem a senha aparecer aqui.

create table if not exists public.liso_ganhos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  app text not null,
  amount numeric(12,2) not null check (amount > 0),
  earning_date date not null default ((now() at time zone 'America/Sao_Paulo')::date),
  description text,
  origem text not null default 'app',
  created_at timestamptz not null default now()
);
create table if not exists public.liso_despesas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  category text not null,
  amount numeric(12,2) not null check (amount > 0),
  expense_date date not null default ((now() at time zone 'America/Sao_Paulo')::date),
  description text,
  origem text not null default 'app',
  created_at timestamptz not null default now()
);
create index if not exists liso_ganhos_user_data on public.liso_ganhos (user_id, earning_date desc);
create index if not exists liso_despesas_user_data on public.liso_despesas (user_id, expense_date desc);

-- perfil: nome e o WhatsApp onde o robô conversa (pedido no primeiro login)
create table if not exists public.liso_perfil (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  nome text,
  whatsapp text check (whatsapp is null or whatsapp ~ '^[0-9]{12,13}$'),
  whatsapp_em timestamptz,
  criado_em timestamptz not null default now()
);

-- situação do robô de cada pessoa (só a função liso-robo grava; a pessoa só lê a própria linha)
create table if not exists public.liso_robo (
  user_id uuid primary key references auth.users(id) on delete cascade,
  chave_hash text unique,           -- sha256 da chave que fica no config.json do robô (fora do Git)
  situacao text,                    -- funcionando, esperando código, desconectado...
  parear_codigo text,               -- código para digitar no WhatsApp (Aparelhos conectados)
  parear_em timestamptz,
  numero_conectado text,
  visto_em timestamptz,
  pendente jsonb,                   -- lançamento esperando o SIM
  pendente_em timestamptz
);

alter table public.liso_ganhos enable row level security;
alter table public.liso_despesas enable row level security;
alter table public.liso_perfil enable row level security;
alter table public.liso_robo enable row level security;

drop policy if exists liso_ganhos_dono on public.liso_ganhos;
create policy liso_ganhos_dono on public.liso_ganhos for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists liso_despesas_dono on public.liso_despesas;
create policy liso_despesas_dono on public.liso_despesas for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists liso_perfil_dono on public.liso_perfil;
create policy liso_perfil_dono on public.liso_perfil for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists liso_robo_le on public.liso_robo;
create policy liso_robo_le on public.liso_robo for select to authenticated using (user_id = auth.uid());

revoke all on public.liso_ganhos, public.liso_despesas, public.liso_perfil, public.liso_robo from anon;
grant select, insert, update, delete on public.liso_ganhos, public.liso_despesas, public.liso_perfil to authenticated;
grant select on public.liso_robo to authenticated;
grant all on public.liso_ganhos, public.liso_despesas, public.liso_perfil, public.liso_robo to service_role;

-- pedir um código novo para conectar o robô (o app chama; o robô vê pela função liso-robo)
create or replace function public.liso_pedir_codigo()
returns void language sql security definer set search_path = public as $$
  update public.liso_robo set parear_codigo = null, parear_em = now(), situacao = 'pedindo código'
  where user_id = auth.uid();
$$;
revoke all on function public.liso_pedir_codigo() from public, anon;
grant execute on function public.liso_pedir_codigo() to authenticated;
