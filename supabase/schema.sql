-- Daily use app SD · esquema de Supabase (estado actual)
-- Cualquiera puede crear su cuenta. Cada persona ve solo sus datos;
-- "Nosotros" se comparte únicamente con su pareja (unidos por un código).

-- Datos privados de cada persona (ajustes, movimientos, registros, historial)
create table public.items (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  col text not null, id text not null, data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, col, id)
);
create table public.profiles (id uuid primary key references auth.users on delete cascade, name text);

-- Parejas
create table public.couples (id uuid primary key default gen_random_uuid(), code text unique not null, created_at timestamptz not null default now());
create table public.couple_members (
  user_id uuid primary key references auth.users on delete cascade,
  couple_id uuid not null references public.couples on delete cascade,
  joined_at timestamptz not null default now()
);

-- Espacio Nosotros por pareja
create table public.shared (
  couple_id uuid not null references public.couples on delete cascade,
  id text not null, data jsonb not null,
  by uuid default auth.uid() references auth.users on delete set null,
  updated_at timestamptz not null default now(),
  primary key (couple_id, id)
);

-- Comentarios de quienes prueban la app (Daniel los lee desde Supabase)
create table public.feedback (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  texto text not null check (char_length(texto) between 1 and 2000),
  ctx jsonb, created_at timestamptz not null default now()
);

-- Reglas (RLS) y funciones: ver la migración "open_signup_couples_feedback" en Supabase.
-- items:    user_id = auth.uid()
-- shared:   couple_id = my_couple()
-- profiles: uno mismo y su pareja
-- feedback: cada quien inserta y lee los suyos
-- Funciones: my_couple(), ensure_couple(), join_couple(code), leave_couple()
