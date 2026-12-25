create table profiles (
  id uuid primary key references auth.users on delete cascade,
  username text unique not null check (username ~ '^\w{3,16}$'),
  rp int not null default 0, wins int not null default 0, losses int not null default 0
);
alter table profiles enable row level security;
create policy "read all" on profiles for select using (true);
create policy "create own" on profiles for insert with check (auth.uid() = id);
create policy "update own" on profiles for update using (auth.uid() = id);
grant select on profiles to anon, authenticated;
grant insert, update on profiles to authenticated;
