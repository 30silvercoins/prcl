-- Complete database setup. Safe to run again.
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null check (username ~ '^\w{3,16}$'),
  rp int not null default 0, wins int not null default 0, losses int not null default 0
);
alter table profiles enable row level security;
drop policy if exists "read all" on profiles;
create policy "read all" on profiles for select using (true);
grant select on profiles to anon, authenticated;
grant insert on profiles to authenticated;
drop policy if exists "update own" on profiles;
drop policy if exists "create own" on profiles;
create policy "create own" on profiles for insert with check (auth.uid() = id and rp = 0 and wins = 0 and losses = 0);
revoke update on profiles from anon, authenticated;
-- Reset old, player-editable scores on the first run only
do $$ begin if to_regclass('public.matches') is null then update profiles set rp = 0, wins = 0, losses = 0 where true; end if; end $$;

create table if not exists matches (
  id uuid primary key default gen_random_uuid(),
  a uuid not null references profiles, b uuid references profiles,
  ranked boolean not null, code text, brief jsonb not null,
  status text not null default 'waiting',
  created timestamptz not null default now(), seen timestamptz not null default now(),
  deadline timestamptz, prompt_a text, prompt_b text, result jsonb
);
alter table matches enable row level security;
revoke all on matches from anon, authenticated;

create or replace function enter_match(uid uuid, is_ranked boolean, room text, new_brief jsonb) returns uuid language plpgsql as $$
declare m uuid; mine int;
begin
  perform pg_advisory_xact_lock(7);
  select id into m from matches where status in ('active','judging') and uid in (a, b) limit 1;
  if m is not null then return m; end if;
  delete from matches where status = 'waiting' and (seen < now() - case when ranked then interval '10 seconds' else interval '10 minutes' end or (a = uid and (ranked <> is_ranked or not is_ranked)));
  select rp into mine from profiles where id = uid;
  if is_ranked or room is not null then
    update matches set b = uid, status = 'active', deadline = now() + interval '185 seconds'
    where id = (select w.id from matches w join profiles p on p.id = w.a
      where w.status = 'waiting' and w.a <> uid and w.ranked = is_ranked
      and case when is_ranked then abs(p.rp - mine) <= 150 + extract(epoch from now() - w.created) * 10 else w.code = room end
      order by w.created limit 1) returning id into m;
    if m is not null then delete from matches where status = 'waiting' and a = uid; return m; end if;
    if room is not null then return null; end if;
    update matches set seen = now() where status = 'waiting' and a = uid returning id into m;
    if m is not null then return m; end if;
  end if;
  insert into matches (a, ranked, code, brief) values (uid, is_ranked, substr(md5(gen_random_uuid()::text), 1, 6), new_brief) returning id into m;
  return m;
end $$;

create or replace function settle(m uuid, sa int, sb int, report jsonb) returns void language plpgsql as $$
declare x matches; ra int; rb int; s numeric; d int := 0; n int;
begin
  select * into x from matches where id = m and status = 'judging' for update;
  if not found then return; end if;
  s := case when abs(sa - sb) < 3 then 0.5 when sa > sb then 1 else 0 end;
  if x.ranked then
    select rp into ra from profiles where id = x.a;
    select rp into rb from profiles where id = x.b;
    select count(*) into n from matches where status = 'done' and ranked and created > now() - interval '1 day' and a in (x.a, x.b) and b in (x.a, x.b);
    if n < 3 then d := round(40 * (s - 1 / (1 + power(10, (rb - ra) / 400.0)))); end if;
    update profiles set rp = greatest(0, rp + d), wins = wins + (s = 1)::int, losses = losses + (s = 0)::int where id = x.a;
    update profiles set rp = greatest(0, rp - d), wins = wins + (s = 0)::int, losses = losses + (s = 1)::int where id = x.b;
  end if;
  update matches set status = 'done', result = jsonb_build_object('a', sa, 'b', sb, 'delta', d, 'report', report) where id = m;
end $$;

revoke execute on function enter_match(uuid, boolean, text, jsonb), settle(uuid, int, int, jsonb) from public, anon, authenticated;
grant execute on function enter_match(uuid, boolean, text, jsonb), settle(uuid, int, int, jsonb) to service_role;
grant all on matches to service_role;
grant select, update on profiles to service_role;
-- Keep matchmaking fast as the table grows
create index if not exists matches_waiting on matches (ranked, created) where status = 'waiting';
create index if not exists matches_a on matches (a, created desc);
create index if not exists matches_b on matches (b, created desc);
notify pgrst, 'reload schema';
select proname from pg_proc where proname in ('enter_match', 'settle');
