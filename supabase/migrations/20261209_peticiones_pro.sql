-- Peticiones profesionales: revisión, consulta (con conversación), aceptada, construcción con avance real, lista, no por ahora.
alter table public.feedback
  add column if not exists hilo jsonb not null default '[]'::jsonb,
  add column if not exists avance int not null default 0,
  add column if not exists estado_at timestamptz,
  add column if not exists act_at timestamptz;
alter table public.feedback drop constraint if exists feedback_estado_chk;
alter table public.feedback disable trigger feedback_bu;
alter table public.feedback disable trigger feedback_au;
update public.feedback set estado = 'aceptada' where estado = 'entendida';
update public.feedback set estado = 'negada' where estado = 'no';
update public.feedback set pasos = (pasos - 'entendida') || jsonb_build_object('revision', pasos->'entendida', 'aceptada', pasos->'entendida') where pasos ? 'entendida';
update public.feedback set estado_at = coalesce(updated_at, created_at), act_at = coalesce(updated_at, created_at), avance = case when estado = 'publicada' then 100 else avance end;
alter table public.feedback enable trigger feedback_bu;
alter table public.feedback enable trigger feedback_au;
alter table public.feedback add constraint feedback_estado_chk check (estado in ('recibida','revision','consulta','aceptada','haciendo','probando','publicada','negada'));
alter table public.feedback add constraint feedback_avance_chk check (avance between 0 and 100) not valid;

-- Enviar un aviso a los celulares de una persona.
create or replace function app_private.push_user(p_user uuid, p_title text, p_body text, p_tag text, p_url text) returns int
language plpgsql security definer set search_path to 'public', 'app_private' as $$
declare msgs jsonb; n int;
begin
  select coalesce(jsonb_agg(jsonb_build_object('endpoint', s.endpoint, 'p256dh', s.p256dh, 'auth', s.auth, 'title', p_title, 'body', left(coalesce(p_body, ''), 180), 'tag', p_tag, 'url', p_url)), '[]'::jsonb), count(*)
    into msgs, n from public.push_subs s where s.user_id = p_user;
  if n > 0 then
    perform net.http_post(url := (select value from app_private.config where key = 'push_url'),
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron', (select value from app_private.config where key = 'cron_secret')),
      body := jsonb_build_object('msgs', msgs), timeout_milliseconds := 15000);
  end if;
  return n;
end $$;

create or replace function app_private.feedback_quien(p_user uuid) returns text language sql security definer set search_path to 'public' as $$
  select coalesce(nullif(p.name, ''), split_part(u.email, '@', 1), 'Alguien') from auth.users u left join public.profiles p on p.id = u.id where u.id = p_user $$;

-- Al entrar: siempre «recibida», sin conversación.
create or replace function app_private.feedback_bi() returns trigger language plpgsql security definer set search_path to 'public' as $$
begin
  new.estado := 'recibida'; new.titulo := null; new.nota := null; new.publicada_en := null; new.hilo := '[]'::jsonb; new.avance := 0;
  new.pasos := jsonb_build_object('recibida', to_char(coalesce(new.created_at, now()) at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'));
  new.estado_at := now(); new.act_at := now(); new.updated_at := now(); return new;
end $$;

-- Al cambiar: hora de cada paso, reinicio del avance y marca de actividad (para el «En proceso ahora»).
create or replace function app_private.feedback_bu() returns trigger language plpgsql security definer set search_path to 'public' as $$
declare orden text[] := array['recibida','revision','aceptada','haciendo','probando','publicada']; t text; i int; k int;
begin
  t := to_char(now() at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"');
  if new.estado is distinct from old.estado then
    k := array_position(orden, new.estado);
    if k is not null then
      for i in 1..k loop if not (coalesce(new.pasos, '{}'::jsonb) ? orden[i]) then new.pasos := coalesce(new.pasos, '{}'::jsonb) || jsonb_build_object(orden[i], t); end if; end loop;
    else new.pasos := coalesce(new.pasos, '{}'::jsonb) || jsonb_build_object(new.estado, t); end if;
    new.estado_at := now();
    if new.avance is not distinct from old.avance then new.avance := case when new.estado = 'publicada' then 100 else 0 end; end if;
  end if;
  new.act_at := now(); new.updated_at := now();
  return new;
end $$;

-- Avisos a quien opinó: aceptada, pregunta, no por ahora, lista.
create or replace function app_private.feedback_au() returns trigger language plpgsql security definer set search_path to 'public', 'app_private' as $$
declare tit text; cuerpo text; preg text;
begin
  if new.estado is not distinct from old.estado or new.estado not in ('aceptada', 'consulta', 'negada', 'publicada') then return null; end if;
  select m->>'t' into preg from jsonb_array_elements(coalesce(new.hilo, '[]'::jsonb)) m where m->>'de' = 'equipo' order by m->>'at' desc limit 1;
  tit := case new.estado when 'publicada' then '🚀 Lo que pediste ya está en Daily App' when 'aceptada' then '✅ Aceptamos tu idea' when 'consulta' then '❓ Tenemos una pregunta sobre tu idea' else '💬 Sobre tu idea' end;
  cuerpo := case new.estado
    when 'publicada' then coalesce(nullif(new.titulo, ''), new.texto) || coalesce(' · ' || nullif(new.nota, ''), '')
    when 'aceptada' then coalesce(nullif(new.titulo, ''), left(new.texto, 80)) || ' · Pronto empezamos a construirla.'
    when 'consulta' then coalesce(preg, 'Toca para ver la pregunta y responder.')
    else coalesce(nullif(new.nota, ''), 'La revisamos y por ahora no la vamos a hacer.') end;
  perform app_private.push_user(new.user_id, tit, cuerpo, 'idea-' || new.id || '-' || new.estado, '/#ideas');
  return null;
end $$;

-- Opinión nueva → aviso a Daniel.
create or replace function app_private.feedback_ai() returns trigger language plpgsql security definer set search_path to 'public', 'app_private' as $$
declare adm uuid;
begin
  select value::uuid into adm from app_private.config where key = 'admin_user_id';
  if adm is not null then perform app_private.push_user(adm, '💬 Nueva opinión de ' || app_private.feedback_quien(new.user_id), new.texto, 'opinion-' || new.id, '/'); end if;
  return null;
end $$;

-- La persona responde una pregunta desde la app → vuelve a «en revisión» y le llega a Daniel.
create or replace function public.feedback_responder(p_id bigint, p_texto text) returns jsonb
language plpgsql security definer set search_path to 'public', 'app_private' as $$
declare r public.feedback; adm uuid; t text := btrim(coalesce(p_texto, ''));
begin
  if auth.uid() is null then raise exception 'auth'; end if;
  if length(t) < 1 or length(t) > 1000 then raise exception 'texto'; end if;
  select * into r from public.feedback where id = p_id and user_id = auth.uid() for update;
  if r.id is null then raise exception 'no_existe'; end if;
  if r.estado <> 'consulta' then raise exception 'estado'; end if;
  update public.feedback set hilo = coalesce(hilo, '[]'::jsonb) || jsonb_build_array(jsonb_build_object('de', 'usuario', 't', t, 'at', to_char(now() at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'))), estado = 'revision' where id = p_id;
  select value::uuid into adm from app_private.config where key = 'admin_user_id';
  if adm is not null then perform app_private.push_user(adm, '💬 ' || app_private.feedback_quien(auth.uid()) || ' respondió sobre su idea', t, 'resp-' || p_id || '-' || extract(epoch from now())::bigint, '/'); end if;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.feedback_responder(bigint, text) from public, anon;
grant execute on function public.feedback_responder(bigint, text) to authenticated;

-- Para Claude: mover una idea (estado, avance, mensaje a la persona, título, nota, versión) en un solo paso.
create or replace function app_private.idea(p_id bigint, p_estado text default null, p_msg text default null, p_avance int default null, p_titulo text default null, p_nota text default null, p_version text default null)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare r public.feedback;
begin
  update public.feedback set
    hilo = case when nullif(btrim(coalesce(p_msg, '')), '') is null then hilo else coalesce(hilo, '[]'::jsonb) || jsonb_build_array(jsonb_build_object('de', 'equipo', 't', btrim(p_msg), 'at', to_char(now() at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'))) end,
    estado = coalesce(p_estado, estado), avance = coalesce(p_avance, avance), titulo = coalesce(p_titulo, titulo), nota = coalesce(p_nota, nota), publicada_en = coalesce(p_version, publicada_en)
  where id = p_id returning * into r;
  return jsonb_build_object('id', r.id, 'estado', r.estado, 'avance', r.avance);
end $$;
revoke all on function app_private.idea(bigint, text, text, int, text, text, text) from public;
