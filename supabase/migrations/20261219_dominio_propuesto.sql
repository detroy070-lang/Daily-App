-- APLICADA en producción el 2026-12-19 (migración "dominio_pilares_propositos_metas"), tras backup en el esquema backup_20261219 y prueba con rollback. Solo agrega tablas; no modifica datos existentes.
-- Añade el dominio de pilares › propósitos › metas sin tocar `items` ni datos existentes. Reversión al final.
begin;
create table if not exists public.pilar (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 80), espacio_id text, orden int not null default 0,
  created_at timestamptz not null default now());
create table if not exists public.proposito (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  pilar_id uuid references public.pilar on delete set null,
  nombre text not null check (char_length(nombre) between 1 and 120), descripcion text, created_at timestamptz not null default now());
create table if not exists public.meta (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  proposito_id uuid references public.proposito on delete set null,
  pilar_id uuid references public.pilar on delete set null,
  nombre text not null check (char_length(nombre) between 1 and 120), descripcion text,
  tipo text not null check (tipo in ('subir','bajar','mantener','rango','acumular','frecuencia','binario')),
  unidad text, valor_inicial numeric(14,2), valor_objetivo numeric(14,2), minimo numeric(14,2), maximo numeric(14,2),
  desde date, hasta date, prioridad smallint not null default 2 check (prioridad between 1 and 3),
  estado text not null default 'activa' check (estado in ('activa','pausada','lograda','archivada')),
  version int not null default 1, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check (hasta is null or desde is null or hasta >= desde));
-- Lo planeado originalmente nunca se sobrescribe: cada cambio de meta guarda su versión anterior.
create table if not exists public.meta_version (
  meta_id uuid not null references public.meta on delete cascade, version int not null,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  datos jsonb not null, cambiado_at timestamptz not null default now(), primary key (meta_id, version));
create table if not exists public.hito (
  id uuid primary key default gen_random_uuid(), meta_id uuid not null references public.meta on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  nombre text not null, fecha date, valor_esperado numeric(14,2), logrado_at timestamptz);
-- Relaciones muchos a muchos: un hábito/actividad/movimiento puede aportar a varias metas, o a ninguna.
create table if not exists public.meta_vinculo (
  meta_id uuid not null references public.meta on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  tipo text not null check (tipo in ('habito','actividad','movimiento')), ref_id text not null,
  primary key (meta_id, tipo, ref_id));
create index if not exists meta_user_estado_idx on public.meta (user_id, estado);
create index if not exists hito_meta_idx on public.hito (meta_id);
create index if not exists meta_vinculo_ref_idx on public.meta_vinculo (user_id, tipo, ref_id);
do $$ declare t text; begin
  foreach t in array array['pilar','proposito','meta','meta_version','hito','meta_vinculo'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists %I on public.%I', t||'_own', t);
    execute format('create policy %I on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t||'_own', t);
  end loop; end $$;
commit;
-- REVERSIÓN: drop table public.meta_vinculo, public.hito, public.meta_version, public.meta, public.proposito, public.pilar;
