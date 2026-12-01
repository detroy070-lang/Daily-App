-- Daily use app SD · esquema de Supabase
-- Solo los correos de la tabla "allowed" pueden leer o escribir algo.

create table if not exists public.allowed (email text primary key);

create or replace function public.is_allowed() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.allowed where email = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;
grant execute on function public.is_allowed() to authenticated;

-- Datos privados de cada persona (ajustes, movimientos, registros, historial)
create table if not exists public.items (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  col text not null,
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, col, id)
);

-- Espacio Nosotros (planes, gastos compartidos, meta, nota)
create table if not exists public.shared (
  id text primary key,
  data jsonb not null,
  by uuid default auth.uid() references auth.users on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text
);

alter table public.allowed enable row level security;
alter table public.items enable row level security;
alter table public.shared enable row level security;
alter table public.profiles enable row level security;

drop policy if exists items_own on public.items;
create policy items_own on public.items for all to authenticated
  using (user_id = auth.uid() and public.is_allowed())
  with check (user_id = auth.uid() and public.is_allowed());

drop policy if exists shared_pair on public.shared;
create policy shared_pair on public.shared for all to authenticated
  using (public.is_allowed()) with check (public.is_allowed());

drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select to authenticated using (public.is_allowed());
drop policy if exists profiles_write on public.profiles;
create policy profiles_write on public.profiles for insert to authenticated with check (id = auth.uid() and public.is_allowed());
drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Tiempo real (cambios de la otra persona aparecen solos)
do $$ begin
  begin alter publication supabase_realtime add table public.items; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.shared; exception when duplicate_object then null; end;
end $$;

-- Correos con acceso (se llenan al configurar):
-- insert into public.allowed (email) values ('correo1@...'), ('correo2@...');
