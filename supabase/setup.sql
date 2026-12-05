-- 在 Supabase 的 SQL Editor 貼上並按 Run（只需執行一次）
create table if not exists public.progress (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null check (octet_length(data::text) < 200000),
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
grant select, insert, update on public.progress to authenticated;
create policy "own select" on public.progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "own insert" on public.progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own update" on public.progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
