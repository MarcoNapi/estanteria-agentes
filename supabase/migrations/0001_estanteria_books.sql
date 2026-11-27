-- Estantería: tabla de libros por usuario.
-- Re-ejecutable: todo usa "if not exists", "or replace" o "drop ... if exists".
-- Los límites de las restricciones coinciden con src/lib/validation/book.ts.

create table if not exists public.estanteria_books (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null,
  author text not null,
  status text not null default 'pendiente',
  rating smallint,
  pages integer,
  notes text,
  finished_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Restricciones de datos (mismos límites que el esquema zod)
alter table public.estanteria_books drop constraint if exists estanteria_books_title_check;
alter table public.estanteria_books add constraint estanteria_books_title_check
  check (char_length(btrim(title)) >= 1 and char_length(title) <= 200);

alter table public.estanteria_books drop constraint if exists estanteria_books_author_check;
alter table public.estanteria_books add constraint estanteria_books_author_check
  check (char_length(btrim(author)) >= 1 and char_length(author) <= 120);

alter table public.estanteria_books drop constraint if exists estanteria_books_status_check;
alter table public.estanteria_books add constraint estanteria_books_status_check
  check (status in ('pendiente', 'leyendo', 'leido'));

alter table public.estanteria_books drop constraint if exists estanteria_books_rating_check;
alter table public.estanteria_books add constraint estanteria_books_rating_check
  check (rating is null or rating between 1 and 5);

alter table public.estanteria_books drop constraint if exists estanteria_books_pages_check;
alter table public.estanteria_books add constraint estanteria_books_pages_check
  check (pages is null or pages between 1 and 20000);

alter table public.estanteria_books drop constraint if exists estanteria_books_notes_check;
alter table public.estanteria_books add constraint estanteria_books_notes_check
  check (notes is null or char_length(notes) <= 2000);

-- Reglas de negocio: valoración y fecha de fin solo en libros leídos
alter table public.estanteria_books drop constraint if exists estanteria_books_rating_only_read_check;
alter table public.estanteria_books add constraint estanteria_books_rating_only_read_check
  check (rating is null or status = 'leido');

alter table public.estanteria_books drop constraint if exists estanteria_books_finished_only_read_check;
alter table public.estanteria_books add constraint estanteria_books_finished_only_read_check
  check (finished_at is null or status = 'leido');

-- Índice para el listado del usuario (más recientes primero)
create index if not exists estanteria_books_user_created_idx
  on public.estanteria_books (user_id, created_at desc);

-- updated_at mantenido por trigger
create or replace function public.estanteria_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists estanteria_books_set_updated_at on public.estanteria_books;
create trigger estanteria_books_set_updated_at
  before update on public.estanteria_books
  for each row execute function public.estanteria_set_updated_at();

-- Seguridad a nivel de fila: cada usuario solo ve y toca sus libros
alter table public.estanteria_books enable row level security;

drop policy if exists estanteria_books_select_own on public.estanteria_books;
create policy estanteria_books_select_own on public.estanteria_books
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists estanteria_books_insert_own on public.estanteria_books;
create policy estanteria_books_insert_own on public.estanteria_books
  for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists estanteria_books_update_own on public.estanteria_books;
create policy estanteria_books_update_own on public.estanteria_books
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists estanteria_books_delete_own on public.estanteria_books;
create policy estanteria_books_delete_own on public.estanteria_books
  for delete to authenticated
  using (user_id = (select auth.uid()));

-- Permisos: anon sin acceso; authenticated solo CRUD (sujeto a RLS)
revoke all on table public.estanteria_books from public;
revoke all on table public.estanteria_books from anon;
revoke all on table public.estanteria_books from authenticated;
grant select, insert, update, delete on table public.estanteria_books to authenticated;
