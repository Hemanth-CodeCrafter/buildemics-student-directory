create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 slug text unique not null,
 data jsonb not null default '{}'::jsonb,
 consent boolean not null default false,
 published boolean not null default false,
 featured boolean not null default false,
 check (not published or consent)
);
alter table public.profiles enable row level security;
create policy "read public or own" on public.profiles for select using ((consent and published) or auth.uid()=id);
create policy "insert own" on public.profiles for insert to authenticated with check(auth.uid()=id);
create policy "update own" on public.profiles for update to authenticated using(auth.uid()=id) with check(auth.uid()=id);
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant insert(id,slug,data,consent,published), update(data,consent,published) on public.profiles to authenticated;
-- Admin only: update public.profiles set featured=true where slug='...';
-- Enforce valid public data even when a client bypasses the editor.
create function public.valid_profile(d jsonb) returns boolean language sql immutable as $$
select coalesce(jsonb_typeof(d)='object' and jsonb_typeof(d->'name')='string' and length(d->>'name') between 1 and 100 and jsonb_typeof(d->'school')='string' and jsonb_typeof(d->'grade')='string' and jsonb_typeof(d->'headline')='string' and jsonb_typeof(d->'bio')='string' and jsonb_typeof(d->'skills')='array' and jsonb_typeof(d->'subjects')='array' and jsonb_typeof(d->'research')='array' and jsonb_typeof(d->'projects')='array' and jsonb_typeof(d->'links')='array',false)
$$;
alter table public.profiles add constraint valid_public_profile check(not published or public.valid_profile(data));
