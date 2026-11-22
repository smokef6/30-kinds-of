-- 30-Sorten-Challenge: schema, security rules and RPCs.
-- Run once in the Supabase SQL editor (or via `supabase db push`).
-- A challenge week runs Monday 00:00 to Sunday 24:00 Europe/Berlin.

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------

create or replace function public.current_week_start()
returns date
language sql
stable
as $$
  select date_trunc('week', now() at time zone 'Europe/Berlin')::date;
$$;

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 1 and 30),
  created_at timestamptz not null default now()
);

create table public.entries (
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  week_start date not null default public.current_week_start(),
  item_id text not null check (char_length(item_id) between 1 and 80),
  item_name text check (item_name is null or char_length(btrim(item_name)) between 1 and 40),
  category text not null check (category in ('fruit', 'vegetable')),
  created_at timestamptz not null default now(),
  primary key (user_id, week_start, item_id)
);

create index entries_week_idx on public.entries (week_start);

create table public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  invite_code text not null unique check (invite_code ~ '^[A-Z0-9]{6}$'),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.group_members (
  group_id uuid not null references public.groups (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

create index group_members_user_idx on public.group_members (user_id);

-- ---------------------------------------------------------------------------
-- Membership helpers (security definer to avoid recursive RLS)
-- ---------------------------------------------------------------------------

create or replace function public.is_group_member(p_group uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.group_members
    where group_id = p_group and user_id = auth.uid()
  );
$$;

create or replace function public.shares_group_with(p_user uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select p_user = auth.uid() or exists (
    select 1
    from public.group_members mine
    join public.group_members theirs on theirs.group_id = mine.group_id
    where mine.user_id = auth.uid() and theirs.user_id = p_user
  );
$$;

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.entries enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;

create policy "profiles visible to self and co-players" on public.profiles
  for select to authenticated using (public.shares_group_with(id));
create policy "create own profile" on public.profiles
  for insert to authenticated with check (id = auth.uid());
create policy "update own profile" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "entries visible to self and co-players" on public.entries
  for select to authenticated using (public.shares_group_with(user_id));
-- Only the running week can be changed: the game ends Sunday midnight Berlin time.
create policy "add own entries in running week" on public.entries
  for insert to authenticated
  with check (user_id = auth.uid() and week_start = public.current_week_start());
create policy "remove own entries in running week" on public.entries
  for delete to authenticated
  using (user_id = auth.uid() and week_start = public.current_week_start());

create policy "groups visible to members" on public.groups
  for select to authenticated using (public.is_group_member(id));

create policy "members visible to members" on public.group_members
  for select to authenticated using (public.is_group_member(group_id));

grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.entries to authenticated;
grant select on public.groups to authenticated;
grant select on public.group_members to authenticated;

-- ---------------------------------------------------------------------------
-- RPCs
-- ---------------------------------------------------------------------------

create or replace function public.create_group(p_name text)
returns public.groups
language plpgsql
security definer
set search_path = public
as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  v_code text;
  v_group public.groups;
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;

  loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from public.groups where invite_code = v_code);
  end loop;

  insert into public.groups (name, invite_code, created_by)
  values (btrim(p_name), v_code, auth.uid())
  returning * into v_group;

  insert into public.group_members (group_id, user_id) values (v_group.id, auth.uid());
  return v_group;
end;
$$;

create or replace function public.join_group(p_code text)
returns public.groups
language plpgsql
security definer
set search_path = public
as $$
declare
  v_group public.groups;
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;

  select * into v_group from public.groups where invite_code = upper(btrim(p_code));
  if not found then
    raise exception 'invalid invite code' using errcode = 'P0002';
  end if;

  insert into public.group_members (group_id, user_id)
  values (v_group.id, auth.uid())
  on conflict do nothing;
  return v_group;
end;
$$;

create or replace function public.leave_group(p_group uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  delete from public.group_members where group_id = p_group and user_id = auth.uid();
  delete from public.groups g
  where g.id = p_group
    and not exists (select 1 from public.group_members m where m.group_id = g.id);
end;
$$;

-- Leaderboard of a group for one week, including members without entries.
-- Ties are broken by who reached the count first.
create or replace function public.group_leaderboard(p_group uuid, p_week date default null)
returns table (
  user_id uuid,
  display_name text,
  item_count int,
  fruit_count int,
  vegetable_count int,
  last_entry_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    p.id,
    p.display_name,
    count(e.item_id)::int,
    (count(e.item_id) filter (where e.category = 'fruit'))::int,
    (count(e.item_id) filter (where e.category = 'vegetable'))::int,
    max(e.created_at)
  from public.group_members m
  join public.profiles p on p.id = m.user_id
  left join public.entries e
    on e.user_id = m.user_id
   and e.week_start = coalesce(p_week, public.current_week_start())
  where m.group_id = p_group
    and public.is_group_member(p_group)
  group by p.id, p.display_name
  order by count(e.item_id) desc, max(e.created_at) asc nulls last, p.display_name;
$$;

-- Overview of all groups of the current user for the running week.
create or replace function public.my_groups()
returns table (
  id uuid,
  name text,
  invite_code text,
  member_count int,
  my_rank int,
  leader_count int
)
language sql
stable
security definer
set search_path = public
as $$
  with mine as (
    select g.* from public.groups g
    join public.group_members m on m.group_id = g.id and m.user_id = auth.uid()
  ),
  counts as (
    select m.group_id, m.user_id, count(e.item_id) as n
    from public.group_members m
    join mine on mine.id = m.group_id
    left join public.entries e
      on e.user_id = m.user_id and e.week_start = public.current_week_start()
    group by m.group_id, m.user_id
  ),
  ranked as (
    select group_id, user_id, n, rank() over (partition by group_id order by n desc) as r
    from counts
  )
  select
    mine.id,
    mine.name,
    mine.invite_code,
    (select count(*) from ranked where ranked.group_id = mine.id)::int,
    (select r from ranked where ranked.group_id = mine.id and ranked.user_id = auth.uid())::int,
    (select max(n) from ranked where ranked.group_id = mine.id)::int
  from mine
  order by mine.created_at;
$$;

revoke execute on function public.create_group(text) from public, anon;
revoke execute on function public.join_group(text) from public, anon;
revoke execute on function public.leave_group(uuid) from public, anon;
revoke execute on function public.group_leaderboard(uuid, date) from public, anon;
revoke execute on function public.my_groups() from public, anon;
grant execute on function public.create_group(text) to authenticated;
grant execute on function public.join_group(text) to authenticated;
grant execute on function public.leave_group(uuid) to authenticated;
grant execute on function public.group_leaderboard(uuid, date) to authenticated;
grant execute on function public.my_groups() to authenticated;
grant execute on function public.current_week_start() to authenticated;

-- ---------------------------------------------------------------------------
-- Realtime: live leaderboard updates
-- ---------------------------------------------------------------------------

alter publication supabase_realtime add table public.entries;
alter publication supabase_realtime add table public.group_members;
