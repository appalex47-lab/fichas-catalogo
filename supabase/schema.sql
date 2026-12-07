-- SmartCatalog Manager · esquema de Supabase
-- Pégalo completo en «SQL Editor» de tu proyecto y pulsa «Run». Se puede ejecutar más de una vez sin romper nada.
--
-- Antes: en Authentication → Users crea tu usuario (correo y contraseña) y, en Sign In / Providers,
-- desactiva «Allow new users to sign up». Cualquier usuario que tenga sesión puede leer y escribir todo;
-- sin sesión (la clave anon sola) no se puede nada.

-- ---------- Tablas ----------

-- Un producto por fila. «data» es el producto completo (con aprobación, marcas de carga y fecha de creación).
create table if not exists public.productos (
  id         text primary key,
  sku        text not null default '',
  data       jsonb not null,
  deleted    boolean not null default false,   -- al borrar en la app solo se marca; nada se pierde
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);
create index if not exists productos_updated_idx on public.productos (updated_at);
create index if not exists productos_sku_idx on public.productos (sku);

-- Trazabilidad: un evento por fila, sin el tope de 500 de la app. Solo se agregan, nunca se editan ni se borran.
create table if not exists public.eventos (
  id         text primary key,
  at         timestamptz not null,
  action     text not null,
  sku        text not null default '',
  data       jsonb not null,
  created_at timestamptz not null default now(),
  user_id    uuid default auth.uid()
);
create index if not exists eventos_created_idx on public.eventos (created_at);
create index if not exists eventos_sku_idx on public.eventos (sku);

-- Todo lo demás que guarda la app: catálogo de vínculos, diccionario ATC, categorías, ajustes, etc.
create table if not exists public.datos (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);

-- Conocimiento aprendido: un registro por fila (entidades, alias, relaciones, evidencia, correcciones…).
create table if not exists public.conocimiento (
  store      text not null,
  id         text not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (store, id)
);
create index if not exists conocimiento_updated_idx on public.conocimiento (updated_at);

-- Historial: cada vez que un producto o un dato cambia, se guarda aquí la versión anterior.
create table if not exists public.versiones (
  id       bigint generated always as identity primary key,
  tabla    text not null,
  clave    text not null,
  data     jsonb not null,
  saved_at timestamptz not null default now(),
  saved_by uuid default auth.uid()
);
create index if not exists versiones_clave_idx on public.versiones (tabla, clave, saved_at desc);

-- ---------- Disparadores ----------

-- La fecha de cambio la pone el servidor, no el navegador (así no importa si un reloj está mal).
create or replace function public.fichas_touch() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  if to_jsonb(new) ? 'updated_by' then new.updated_by := auth.uid(); end if;
  return new;
end $$;

create or replace function public.fichas_version() returns trigger
language plpgsql security definer set search_path = public as $$
declare v jsonb; k text;
begin
  v := case when tg_table_name = 'productos' then old.data else to_jsonb(old) -> 'value' end;
  k := case when tg_table_name = 'productos' then old.id else to_jsonb(old) ->> 'key' end;
  if tg_table_name = 'productos' then
    if old.data is distinct from new.data or old.deleted is distinct from new.deleted then
      insert into public.versiones (tabla, clave, data) values (tg_table_name, k, jsonb_build_object('deleted', old.deleted, 'data', v));
    end if;
  elsif old.value is distinct from new.value then
    insert into public.versiones (tabla, clave, data) values (tg_table_name, k, v);
  end if;
  return new;
end $$;

drop trigger if exists productos_touch on public.productos;
create trigger productos_touch before insert or update on public.productos for each row execute function public.fichas_touch();
drop trigger if exists productos_version on public.productos;
create trigger productos_version before update on public.productos for each row execute function public.fichas_version();

drop trigger if exists datos_touch on public.datos;
create trigger datos_touch before insert or update on public.datos for each row execute function public.fichas_touch();
drop trigger if exists datos_version on public.datos;
create trigger datos_version before update on public.datos for each row execute function public.fichas_version();

drop trigger if exists conocimiento_touch on public.conocimiento;
create trigger conocimiento_touch before insert or update on public.conocimiento for each row execute function public.fichas_touch();

-- ---------- Permisos (RLS) ----------

alter table public.productos    enable row level security;
alter table public.eventos      enable row level security;
alter table public.datos        enable row level security;
alter table public.conocimiento enable row level security;
alter table public.versiones    enable row level security;

revoke all on public.productos, public.eventos, public.datos, public.conocimiento, public.versiones from anon;

drop policy if exists productos_todo on public.productos;
create policy productos_todo on public.productos for all to authenticated using (true) with check (true);

drop policy if exists datos_todo on public.datos;
create policy datos_todo on public.datos for all to authenticated using (true) with check (true);

drop policy if exists conocimiento_todo on public.conocimiento;
create policy conocimiento_todo on public.conocimiento for all to authenticated using (true) with check (true);

-- Eventos: se leen y se agregan; no se editan ni se borran.
drop policy if exists eventos_leer on public.eventos;
create policy eventos_leer on public.eventos for select to authenticated using (true);
drop policy if exists eventos_agregar on public.eventos;
create policy eventos_agregar on public.eventos for insert to authenticated with check (true);

-- Versiones: solo lectura (las escribe el disparador).
drop policy if exists versiones_leer on public.versiones;
create policy versiones_leer on public.versiones for select to authenticated using (true);

grant select, insert, update, delete on public.productos, public.datos, public.conocimiento to authenticated;
grant select, insert on public.eventos to authenticated;
grant select on public.versiones to authenticated;
