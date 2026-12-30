-- Code Jeepney: one saved game for each player.
-- Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.game_saves (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) < 300000),
  updated_at timestamptz not null default now()
);

-- Players can only see and change their own saved game.
alter table public.game_saves enable row level security;

drop policy if exists "Read own save" on public.game_saves;
create policy "Read own save" on public.game_saves
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Create own save" on public.game_saves;
create policy "Create own save" on public.game_saves
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Update own save" on public.game_saves;
create policy "Update own save" on public.game_saves
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

revoke all on public.game_saves from anon;
grant select, insert, update on public.game_saves to authenticated;
