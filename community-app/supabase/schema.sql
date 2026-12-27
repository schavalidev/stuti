-- ===========================================================================
-- Sangha — the community side of Anushtaanam, in one file.
--
-- Paste into Supabase → SQL Editor → Run, in the SAME project as Anushtaanam
-- and AFTER stuti-app/supabase/schema.sql: this file reuses auth.users,
-- public.stuti_admins, public.stuti_is_admin() and
-- public.stuti_delete_my_account(), and adds nothing to any of them.
-- Safe to run again: every statement is idempotent (create ... if not exists,
-- create or replace, drop ... if exists then create, add column if not exists,
-- drop constraint if exists then add). Every object here is prefixed sangha_
-- so the two schemas live side by side and the later merge into Anushtaanam
-- renames nothing.
--
-- The organising idea is the locality. A member has a town; a circle, a place
-- and an event each carry a town and a position to two decimals (about a
-- kilometre), never finer, and a person never has a position of their own.
-- Circles are formed around a locality, a temple, a gośālā or a pārāyaṇa (a
-- text from the Anushtaanam catalogue). Each circle has a board of posts and
-- replies, and calls sittings. Places (temples, gośālās, purohits) carry
-- reviews. Events are posted to the area. Reports go to the admins.
--
-- What the server holds about a person: a shown name, a town, which circles
-- they are in, and what they wrote (posts, replies, reviews, events, places,
-- sittings, answers, reports). No reading history, no gotra, no exact home,
-- no phone, no e-mail beyond what auth already holds. The one phone number in
-- this schema is a purohit's listing, and it is read only by joined members.
--
-- Who may read anything: only a joined member (a row in sangha_members whose
-- trust is 'member'), and the admins. The two apps share one auth.users, so an
-- Anushtaanam account that never joined the Sangha sees no row of any table.
-- A row marked hidden is read by admins alone; hiding is the admin's only
-- lever on content, and every hide and show is logged with the admin's id.
--
-- Guard triggers begin with `if pg_trigger_depth() > 1 then return new`.
-- A foreign key's cascade and set-null actions, and the server-side triggers
-- below that write rows of their own, run as nested triggers; without the
-- bypass a guard would raise 'not signed in' on a dashboard deletion or pin a
-- column that the server itself was setting. A person's own statement always
-- runs at depth 1 and is guarded in full.
--
-- Order of the file: helpers, then each table with its guard and policies
-- (every function is defined before the policy that calls it), then the
-- views, then the functions that return the views, then export.
-- ===========================================================================

-- ---------------------------------------------------------------------------
-- 0. Views and the functions that return them are dropped first, so that the
--    column changes below can run on a project where an earlier version of
--    this file was pasted. `select t.*` in a view cannot be replaced in place
--    once a column is added underneath, and a function that returns a view's
--    row type goes with the view. They are all made again in sections 12–13.
-- ---------------------------------------------------------------------------
drop function if exists public.sangha_circles_near(double precision, double precision, double precision);
drop function if exists public.sangha_upcoming(double precision, double precision, double precision);
drop function if exists public.sangha_events_near(double precision, double precision, double precision);
drop function if exists public.sangha_places_near(double precision, double precision, double precision, text);
drop function if exists public.sangha_recent_posts(int);
drop view if exists public.sangha_report_cards;
drop view if exists public.sangha_review_cards;
drop view if exists public.sangha_place_cards;
drop view if exists public.sangha_event_cards;
drop view if exists public.sangha_reply_cards;
drop view if exists public.sangha_post_cards;
drop view if exists public.sangha_sitting_cards;
drop view if exists public.sangha_circle_cards;
drop view if exists public.sangha_member_cards;   -- after the cards, which join it

-- ---------------------------------------------------------------------------
-- 1. Helpers.
-- ---------------------------------------------------------------------------

-- Distance. The client filters by a box and the server orders by this, so a
-- position never has to be finer than a kilometre.
create or replace function public.sangha_km(lat1 double precision, lon1 double precision,
                                            lat2 double precision, lon2 double precision)
  returns double precision language sql immutable set search_path = '' as $$
  select 2 * 6371 * asin(least(1.0, sqrt(
    pow(sin(radians(lat2 - lat1) / 2), 2) +
    cos(radians(lat1)) * cos(radians(lat2)) * pow(sin(radians(lon2 - lon1) / 2), 2))));
$$;

-- The locality key every town column derives: one spelling of one town, so a
-- member's town and a circle's town match without a position lookup.
create or replace function public.sangha_town_key(town text, admin text, cc text)
  returns text language sql immutable set search_path = '' as $$
  select lower(left(trim(town), 120) || '|' || left(trim(coalesce(admin, '')), 120) || '|' || upper(cc));
$$;

-- ---------------------------------------------------------------------------
-- 2. Members: the one row other members may see about a person.
--    `name` is copied from auth user_metadata.stuti_name by the client, because
--    other users cannot read user_metadata; the app writes both on a rename so
--    the two apps never show two names. `town`, `admin`, `cc`, `lat`, `lon`
--    and `tz` come from the place picker or a rounded position; numeric(5,2)
--    cannot hold anything finer than about a kilometre. `town_key` is derived
--    by the guard, never trusted from the client. `trust` is the admins' word
--    alone: a suspended member sees and writes nothing. `terms_v` records
--    which version of the terms and the privacy note was agreed to.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_members (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  name       text not null check (length(name) between 1 and 60 and name !~ '@' and name !~ '[0-9]{6,}'),
  town       text not null check (length(town) between 1 and 120),
  admin      text not null default '' check (length(admin) <= 120),
  cc         text not null check (cc ~ '^[A-Z]{2}$'),
  town_key   text not null check (length(town_key) <= 260),
  lat        numeric(5,2) not null check (lat between -90 and 90),
  lon        numeric(5,2) not null check (lon between -180 and 180),
  tz         text not null default 'Asia/Kolkata' check (length(tz) <= 64),
  trust      text not null default 'member' check (trust in ('member','suspended')),
  terms_v    int  not null check (terms_v >= 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists sangha_members_town on public.sangha_members (town_key);
create index if not exists sangha_members_pos  on public.sangha_members (lat, lon);

-- the gate every policy asks: a joined, unsuspended member
create or replace function public.sangha_is_joined() returns boolean
  language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.sangha_members m where m.user_id = auth.uid() and m.trust = 'member');
$$;
revoke all on function public.sangha_is_joined() from public, anon;
grant execute on function public.sangha_is_joined() to authenticated;

-- ---------------------------------------------------------------------------
-- 3. The admin's log. Every hide, show, suspension, reinstatement and removal
--    from a circle leaves a line, written by the guard that made the change.
--    Only an admin can make those changes, so only an admin ever inserts here,
--    and only through sangha_log(): the table has no insert policy, so no line
--    can be added over REST for an action that never happened. The kind check
--    is added after the table so an older table takes the new kinds on a re-run.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_mod_log (
  id          bigint generated always as identity primary key,
  at          timestamptz not null default now(),
  admin_id    uuid references auth.users(id) on delete set null,
  action      text not null check (length(action) <= 40),
  target_kind text not null,
  target_id   uuid not null,
  note        text not null default '' check (length(note) <= 400)
);
alter table public.sangha_mod_log drop constraint if exists sangha_mod_log_target_kind_check;
alter table public.sangha_mod_log add constraint sangha_mod_log_target_kind_check
  check (target_kind in ('member','circle','sitting','post','reply','event','place','review','circle_member'));
create index if not exists sangha_mod_log_target on public.sangha_mod_log (target_kind, target_id, at desc);
create index if not exists sangha_mod_log_admin  on public.sangha_mod_log (admin_id, at desc);
alter table public.sangha_mod_log enable row level security;
drop policy if exists "admins read" on public.sangha_mod_log;
create policy "admins read" on public.sangha_mod_log for select to authenticated using (public.stuti_is_admin());
drop policy if exists "admins write" on public.sangha_mod_log;   -- an older run had a REST insert path; the guards write through sangha_log() now

-- The log's one writer. Runs as the table owner so the guards can insert
-- without an insert policy, and checks the admin itself so the owner's right
-- is never lent to anyone else.
create or replace function public.sangha_log(action text, kind text, target uuid, note text default '')
  returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or not public.stuti_is_admin() then
    raise exception 'only an admin may act on a %', kind;
  end if;
  insert into public.sangha_mod_log (admin_id, action, target_kind, target_id, note)
    values (auth.uid(), action, kind, target, coalesce(note, ''));
end $$;
revoke all on function public.sangha_log(text, text, uuid, text) from public, anon;
grant execute on function public.sangha_log(text, text, uuid, text) to authenticated;

-- Called by every content guard when `hidden` changes: refuses anyone but an
-- admin and writes the line through sangha_log().
create or replace function public.sangha_hidden_changed(kind text, target uuid, now_hidden boolean)
  returns void language plpgsql set search_path = '' as $$
begin
  if not public.stuti_is_admin() then
    raise exception 'only an admin may hide or show a %', kind;
  end if;
  perform public.sangha_log(kind || case when now_hidden then ':hide' else ':show' end, kind, target);
end $$;
revoke all on function public.sangha_hidden_changed(text, uuid, boolean) from public, anon;
grant execute on function public.sangha_hidden_changed(text, uuid, boolean) to authenticated;

-- 2a. member guard: the caller is the row; trust is the admins' alone; the town
--     key is derived here; an admin touching another's row may change only trust
create or replace function public.sangha_members_guard() returns trigger language plpgsql as $$
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.user_id := auth.uid(); new.trust := 'member'; new.created_at := now();
  else
    new.user_id := old.user_id; new.created_at := old.created_at;
    new.terms_v := greatest(old.terms_v, new.terms_v);
    if new.trust is distinct from old.trust then
      if not public.stuti_is_admin() then raise exception 'only an admin may suspend or reinstate'; end if;
      perform public.sangha_log('member:' || new.trust, 'member', new.user_id);
    end if;
    if auth.uid() <> old.user_id then
      -- an admin on another's row: nothing but trust changes
      new.name := old.name; new.town := old.town; new.admin := old.admin; new.cc := old.cc;
      new.lat := old.lat; new.lon := old.lon; new.tz := old.tz; new.terms_v := old.terms_v;
    end if;
  end if;
  new.town  := left(trim(new.town), 120);
  new.admin := left(trim(coalesce(new.admin, '')), 120);
  new.cc    := upper(new.cc);
  new.town_key := public.sangha_town_key(new.town, new.admin, new.cc);
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_members_guard on public.sangha_members;
create trigger sangha_members_guard before insert or update on public.sangha_members
  for each row execute function public.sangha_members_guard();

alter table public.sangha_members enable row level security;
drop policy if exists "members see members" on public.sangha_members;
create policy "members see members" on public.sangha_members for select to authenticated
  using (user_id = auth.uid() or public.stuti_is_admin());   -- the whole row; other members read sangha_member_cards
drop policy if exists "own row in" on public.sangha_members;
create policy "own row in" on public.sangha_members for insert to authenticated
  with check (user_id = auth.uid());
drop policy if exists "own row change" on public.sangha_members;
create policy "own row change" on public.sangha_members for update to authenticated
  using (user_id = auth.uid() and trust = 'member') with check (user_id = auth.uid());
drop policy if exists "admins steward" on public.sangha_members;
create policy "admins steward" on public.sangha_members for update to authenticated
  using (public.stuti_is_admin()) with check (public.stuti_is_admin());
-- no delete policy: a member row goes only when the account goes
-- (public.stuti_delete_my_account() cascades), so a suspension cannot be
-- shed by leaving and joining again

-- What one member may see of another: the name and the locality, nothing
-- else. The view runs as its owner, not as the caller, because the table's
-- own select policy stops at the caller's row; the where clause keeps it to
-- joined members and admins. The card views below take authors' names from
-- here, so a position, a time zone and a terms version never leave the table.
create view public.sangha_member_cards as
  select user_id, name, town, cc from public.sangha_members
  where public.sangha_is_joined() or public.stuti_is_admin();
revoke all on public.sangha_member_cards from public, anon;
grant select on public.sangha_member_cards to authenticated;

-- ---------------------------------------------------------------------------
-- 4. Places: the directory. A temple, a gośālā or a purohit, each in a
--    locality with a position to two decimals. `stuti_temple_id` ties a temple
--    to Anushtaanam's own temple index (an id in the app's bundled data, so no
--    foreign key); it is null for anything that is not a temple. `address` is
--    words for finding the door, never a position finer than the town. `phone`
--    is allowed only on a purohit, because a purohit is reached by telephone
--    and a temple or gośālā by its address; every select here is already gated
--    on a joined member, so a phone is never read anonymously. `link` is the
--    place's own website, https only. Ten listings a day per account. `hidden`
--    is the admin's alone and is logged.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_places (
  id              uuid primary key default gen_random_uuid(),
  created_by      uuid references auth.users(id) on delete set null,   -- a listing outlives its author
  kind            text not null check (kind in ('temple','gosala','purohit')),
  name            text not null check (length(name) between 2 and 120 and name !~ '@' and name !~ '[0-9]([ .-]?[0-9]){9,}'),
  about           text not null default '' check (length(about) <= 1200 and about !~ '[0-9]([ .-]?[0-9]){9,}'),
  deity           text not null default '' check (length(deity) <= 80),
  address         text not null default '' check (length(address) <= 300 and address !~ '[0-9]([ .-]?[0-9]){9,}'),
  stuti_temple_id text check (length(stuti_temple_id) <= 80),
  phone           text check (length(phone) between 6 and 20 and phone ~ '^\+?[0-9][0-9 ()-]*$'),
  link            text check (length(link) <= 400 and link like 'https://%'),
  town            text not null check (length(town) between 1 and 120),
  admin           text not null default '' check (length(admin) <= 120),
  cc              text not null check (cc ~ '^[A-Z]{2}$'),
  town_key        text not null check (length(town_key) <= 260),
  lat             numeric(5,2) not null check (lat between -90 and 90),
  lon             numeric(5,2) not null check (lon between -180 and 180),
  hidden          boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  constraint sangha_places_phone_purohit_only check (kind = 'purohit' or phone is null),
  constraint sangha_places_temple_id_temple_only check (kind = 'temple' or stuti_temple_id is null)
);
create index if not exists sangha_places_town    on public.sangha_places (town_key, kind) where not hidden;
create index if not exists sangha_places_pos     on public.sangha_places (lat, lon) where not hidden;
create index if not exists sangha_places_creator on public.sangha_places (created_by, created_at);
create index if not exists sangha_places_temple  on public.sangha_places (stuti_temple_id) where stuti_temple_id is not null;

-- 4a. place guard: the caller is the author; ten a day; the phone stays with
--     purohits and the temple id with temples; the town key is derived here;
--     hidden is the admin's alone and is logged
create or replace function public.sangha_places_guard() returns trigger language plpgsql as $$
declare n int;
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.created_by := auth.uid(); new.hidden := false; new.created_at := now();
    select count(*) into n from public.sangha_places
      where created_by = auth.uid() and created_at > now() - interval '1 day';
    if n >= 10 and not public.stuti_is_admin() then raise exception 'enough listings for one day'; end if;
  else
    new.id := old.id; new.created_by := old.created_by; new.created_at := old.created_at;
    new.kind := old.kind;   -- a temple does not become a purohit with a phone; a wrong kind is hidden and listed again
    if new.hidden is distinct from old.hidden then
      perform public.sangha_hidden_changed('place', new.id, new.hidden);
    end if;
  end if;
  if new.kind <> 'purohit' then new.phone := null; end if;
  if new.kind <> 'temple'  then new.stuti_temple_id := null; end if;
  new.phone := nullif(trim(coalesce(new.phone, '')), '');
  new.town  := left(trim(new.town), 120);
  new.admin := left(trim(coalesce(new.admin, '')), 120);
  new.cc    := upper(new.cc);
  new.town_key := public.sangha_town_key(new.town, new.admin, new.cc);
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_places_guard on public.sangha_places;
create trigger sangha_places_guard before insert or update on public.sangha_places
  for each row execute function public.sangha_places_guard();

alter table public.sangha_places enable row level security;
drop policy if exists "see places" on public.sangha_places;
create policy "see places" on public.sangha_places for select to authenticated
  using ((public.sangha_is_joined() and (not hidden or created_by = auth.uid())) or public.stuti_is_admin());
drop policy if exists "members list places" on public.sangha_places;
create policy "members list places" on public.sangha_places for insert to authenticated
  with check (public.sangha_is_joined());
drop policy if exists "author and admins change place" on public.sangha_places;
create policy "author and admins change place" on public.sangha_places for update to authenticated
  using ((public.sangha_is_joined() and created_by = auth.uid()) or public.stuti_is_admin())
  with check ((public.sangha_is_joined() and created_by = auth.uid()) or public.stuti_is_admin());
drop policy if exists "admins remove place" on public.sangha_places;
create policy "admins remove place" on public.sangha_places for delete to authenticated
  using (public.stuti_is_admin());
-- the author does not delete a listing: its reviews are other people's words;
-- an admin hides it, or removes it with them

-- ---------------------------------------------------------------------------
-- 5. Circles: a group formed around a locality, a temple, a gośālā or a
--    pārāyaṇa. A temple or gośālā circle carries `place_id` and takes its town
--    and position from the place, one circle per place; a pārāyaṇa circle
--    carries `text_id`/`text_title` copied from the Anushtaanam catalogue so
--    the row stands on its own; a locality circle is simply its town. Town and
--    position are the circle's own, so a circle is found by the people of
--    that town. `hidden` is the admin's only lever on a circle; the guard
--    refuses it from anyone else and logs it.
--    The kind check, the place and text columns are added after the table so
--    an older table takes them on a re-run.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_circles (
  id         uuid primary key default gen_random_uuid(),
  created_by uuid references auth.users(id) on delete set null,   -- a circle outlives its starter
  name       text not null check (length(name) between 2 and 80 and name !~ '@' and name !~ '[0-9]([ .-]?[0-9]){9,}'),
  about      text not null default '' check (length(about) <= 600 and about !~ '[0-9]([ .-]?[0-9]){9,}'),
  kind       text not null,
  town       text not null check (length(town) between 1 and 120),
  admin      text not null default '' check (length(admin) <= 120),
  cc         text not null check (cc ~ '^[A-Z]{2}$'),
  town_key   text not null check (length(town_key) <= 260),
  lat        numeric(5,2) not null check (lat between -90 and 90),
  lon        numeric(5,2) not null check (lon between -180 and 180),
  tz         text not null default 'Asia/Kolkata' check (length(tz) <= 64),
  hidden     boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.sangha_circles drop column if exists mode;   -- a sitting has a mode, a circle does not
alter table public.sangha_circles add column if not exists place_id   uuid references public.sangha_places(id) on delete set null;
alter table public.sangha_circles add column if not exists text_id    text check (length(text_id) <= 80);
alter table public.sangha_circles add column if not exists text_title text check (length(text_title) <= 160);
alter table public.sangha_circles drop constraint if exists sangha_circles_kind_check;
alter table public.sangha_circles add constraint sangha_circles_kind_check
  check (kind in ('locality','temple','gosala','parayana'));
alter table public.sangha_circles drop constraint if exists sangha_circles_kind_needs_place;
alter table public.sangha_circles add constraint sangha_circles_kind_needs_place
  check (kind not in ('temple','gosala') or place_id is not null);
alter table public.sangha_circles drop constraint if exists sangha_circles_kind_needs_text;
alter table public.sangha_circles add constraint sangha_circles_kind_needs_text
  check (kind <> 'parayana' or (text_id is not null and text_title is not null));
create index if not exists sangha_circles_town    on public.sangha_circles (town_key) where not hidden;
create index if not exists sangha_circles_pos     on public.sangha_circles (lat, lon) where not hidden;
create index if not exists sangha_circles_creator on public.sangha_circles (created_by, created_at);
create index if not exists sangha_circles_text    on public.sangha_circles (text_id) where text_id is not null;
create unique index if not exists sangha_circles_one_per_place on public.sangha_circles (place_id) where place_id is not null;

-- ---------------------------------------------------------------------------
-- 6. Who is in a circle. The starter is written in as host by the trigger in
--    5b; everyone else joins as a member. A host may hand the role to another
--    member, and a circle keeps at least one host while anyone is in it.
--    user_id references sangha_members, so when a member's account goes, their
--    memberships go with it.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_circle_members (
  circle_id uuid not null references public.sangha_circles(id) on delete cascade,
  user_id   uuid not null references public.sangha_members(user_id) on delete cascade,
  role      text not null default 'member' check (role in ('host','member')),
  joined_at timestamptz not null default now(),
  primary key (circle_id, user_id)
);
create index if not exists sangha_circle_members_user on public.sangha_circle_members (user_id);

-- Membership questions, answered as the table owner so a policy on
-- sangha_circle_members can ask about sangha_circle_members without recursing.
create or replace function public.sangha_is_member(c uuid) returns boolean
  language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.sangha_circle_members where circle_id = c and user_id = auth.uid());
$$;
revoke all on function public.sangha_is_member(uuid) from public;
grant execute on function public.sangha_is_member(uuid) to anon, authenticated;   -- false for a visitor; sangha_events_near asks it

create or replace function public.sangha_is_host(c uuid) returns boolean
  language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.sangha_circle_members where circle_id = c and user_id = auth.uid() and role = 'host');
$$;
revoke all on function public.sangha_is_host(uuid) from public, anon;
grant execute on function public.sangha_is_host(uuid) to authenticated;

-- Who wrote it: the name and town shown beside a review or an event. Runs as
-- the owner so the public card views (place, event, review) can name an
-- author without a grant on sangha_member_cards, which stays members-only.
-- Takes one id, so a visitor cannot list the membership through it.
create or replace function public.sangha_author(u uuid)
  returns table(name text, town text, cc text)
  language sql stable security definer set search_path = '' as $$
  select m.name, m.town, m.cc from public.sangha_members m where m.user_id = u;
$$;
grant execute on function public.sangha_author(uuid) to anon, authenticated;

-- A circle or place still shown: for the visitor policies below, which may
-- not read those tables as a member would.
create or replace function public.sangha_circle_shown(c uuid) returns boolean
  language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.sangha_circles x where x.id = c and not x.hidden);
$$;
grant execute on function public.sangha_circle_shown(uuid) to anon, authenticated;
create or replace function public.sangha_place_shown(p uuid) returns boolean
  language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.sangha_places x where x.id = p and not x.hidden);
$$;
grant execute on function public.sangha_place_shown(uuid) to anon, authenticated;

-- 5a. circle guard: the caller is the starter; five circles a day; a temple or
--     gośālā circle takes its town from its place and the place must be of
--     that kind; hidden is the admin's alone and is logged; the town key is
--     derived here
create or replace function public.sangha_circles_guard() returns trigger language plpgsql as $$
declare n int; p public.sangha_places%rowtype;
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.created_by := auth.uid(); new.hidden := false; new.created_at := now();
    select count(*) into n from public.sangha_circles
      where created_by = auth.uid() and created_at > now() - interval '1 day';
    if n >= 5 and not public.stuti_is_admin() then raise exception 'enough circles for one day'; end if;
  else
    new.id := old.id; new.created_by := old.created_by; new.created_at := old.created_at;
    new.kind := old.kind; new.place_id := old.place_id; new.text_id := old.text_id; new.text_title := old.text_title;   -- what a circle is around does not change
    if new.hidden is distinct from old.hidden then
      perform public.sangha_hidden_changed('circle', new.id, new.hidden);
    end if;
  end if;
  if new.kind in ('temple','gosala') then
    select * into p from public.sangha_places where id = new.place_id and not hidden;
    if not found then raise exception 'the place for this circle was not found'; end if;
    if p.kind <> new.kind then raise exception 'a % circle needs a % in the directory', new.kind, new.kind; end if;
    new.town := p.town; new.admin := p.admin; new.cc := p.cc; new.lat := p.lat; new.lon := p.lon;
  else
    new.place_id := null;
  end if;
  if new.kind <> 'parayana' then new.text_id := null; new.text_title := null; end if;
  new.town  := left(trim(new.town), 120);
  new.admin := left(trim(coalesce(new.admin, '')), 120);
  new.cc    := upper(new.cc);
  new.town_key := public.sangha_town_key(new.town, new.admin, new.cc);
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_circles_guard on public.sangha_circles;
create trigger sangha_circles_guard before insert or update on public.sangha_circles
  for each row execute function public.sangha_circles_guard();

-- 5b. the starter is the first host. Runs as the owner, so the row is written
--     even though the join policy lets a caller add only a plain member of
--     themselves; the member guard sees it at trigger depth 2 and lets it pass.
create or replace function public.sangha_circles_host() returns trigger
  language plpgsql security definer set search_path = '' as $$
begin
  if new.created_by is not null then
    insert into public.sangha_circle_members (circle_id, user_id, role)
      values (new.id, new.created_by, 'host')
      on conflict (circle_id, user_id) do update set role = 'host';
  end if;
  return new;
end $$;
drop trigger if exists sangha_circles_host on public.sangha_circles;
create trigger sangha_circles_host after insert on public.sangha_circles
  for each row execute function public.sangha_circles_host();

alter table public.sangha_circles enable row level security;
drop policy if exists "see circles" on public.sangha_circles;
create policy "see circles" on public.sangha_circles for select to authenticated
  using ((public.sangha_is_joined() and (not hidden or created_by = auth.uid())) or public.stuti_is_admin());
drop policy if exists "members start circles" on public.sangha_circles;
create policy "members start circles" on public.sangha_circles for insert to authenticated
  with check (public.sangha_is_joined());
drop policy if exists "hosts and admins change" on public.sangha_circles;
create policy "hosts and admins change" on public.sangha_circles for update to authenticated
  using ((public.sangha_is_joined() and public.sangha_is_host(id)) or public.stuti_is_admin())
  with check ((public.sangha_is_joined() and public.sangha_is_host(id)) or public.stuti_is_admin());
drop policy if exists "admins remove" on public.sangha_circles;
create policy "admins remove" on public.sangha_circles for delete to authenticated
  using (public.stuti_is_admin());
-- hosts do not delete a circle: its held sittings and its board are the
-- circle's history

-- 6a. member-row guard: a person joins only as themselves, as a member; the
--     server's own writes (depth 2) pass; a host may hand over the role, and
--     the last host is not demoted while others remain
create or replace function public.sangha_circle_members_guard() returns trigger language plpgsql as $$
declare hosts int;
begin
  if pg_trigger_depth() > 1 then return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.user_id := auth.uid(); new.role := 'member'; new.joined_at := now();
  else
    new.circle_id := old.circle_id; new.user_id := old.user_id; new.joined_at := old.joined_at;
    if new.role is distinct from old.role then
      if not (public.sangha_is_host(old.circle_id) or public.stuti_is_admin()) then
        raise exception 'only a host may hand over';
      end if;
      if old.role = 'host' and new.role = 'member' then
        select count(*) into hosts from public.sangha_circle_members
          where circle_id = old.circle_id and role = 'host';
        if hosts <= 1 then raise exception 'a circle keeps at least one host'; end if;
      end if;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists sangha_circle_members_guard on public.sangha_circle_members;
create trigger sangha_circle_members_guard before insert or update on public.sangha_circle_members
  for each row execute function public.sangha_circle_members_guard();

-- 6b. when the last host leaves (or their account goes), the earliest member
--     still in the circle becomes host, so no circle is left without one. When
--     an admin removes someone else, the removal is logged, because it is a
--     moderation act and not a leaving.
create or replace function public.sangha_circle_members_gone() returns trigger
  language plpgsql security definer set search_path = '' as $$
begin
  if pg_trigger_depth() <= 1 and auth.uid() is not null and auth.uid() <> old.user_id
     and public.stuti_is_admin() then
    perform public.sangha_log('circle_member:remove', 'circle_member', old.user_id, 'circle ' || old.circle_id::text);
  end if;
  if old.role = 'host' and not exists (
       select 1 from public.sangha_circle_members where circle_id = old.circle_id and role = 'host') then
    update public.sangha_circle_members set role = 'host'
      where circle_id = old.circle_id and user_id = (
        select user_id from public.sangha_circle_members
         where circle_id = old.circle_id order by joined_at limit 1);
  end if;
  return old;
end $$;
drop trigger if exists sangha_circle_members_gone on public.sangha_circle_members;
create trigger sangha_circle_members_gone after delete on public.sangha_circle_members
  for each row execute function public.sangha_circle_members_gone();

alter table public.sangha_circle_members enable row level security;
drop policy if exists "see who is in" on public.sangha_circle_members;
create policy "see who is in" on public.sangha_circle_members for select to authenticated
  using ((public.sangha_is_joined()
          and exists (select 1 from public.sangha_circles c where c.id = circle_id))   -- the circle's own policy hides hidden ones
         or public.stuti_is_admin());
drop policy if exists "join" on public.sangha_circle_members;
create policy "join" on public.sangha_circle_members for insert to authenticated
  with check (public.sangha_is_joined() and user_id = auth.uid() and role = 'member'
    and exists (select 1 from public.sangha_circles c where c.id = circle_id and not c.hidden));
drop policy if exists "hosts hand over" on public.sangha_circle_members;
create policy "hosts hand over" on public.sangha_circle_members for update to authenticated
  using ((public.sangha_is_joined() and public.sangha_is_host(circle_id)) or public.stuti_is_admin())
  with check ((public.sangha_is_joined() and public.sangha_is_host(circle_id)) or public.stuti_is_admin());
drop policy if exists "leave or be removed" on public.sangha_circle_members;
create policy "leave or be removed" on public.sangha_circle_members for delete to authenticated
  using (user_id = auth.uid() or (public.sangha_is_joined() and public.sangha_is_host(circle_id)) or public.stuti_is_admin());

-- ---------------------------------------------------------------------------
-- 7. Posts: the threads of a circle's board. A member of the circle opens a
--    thread; any joined member who can see the circle reads it. `pinned` is
--    the hosts' lever so a standing notice stays at the top. `last_reply_at`
--    is kept by the reply trigger (7b) so a board orders by where the talk is.
--    Thirty a day per account. `hidden` is the admin's alone and is logged.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_posts (
  id            uuid primary key default gen_random_uuid(),
  circle_id     uuid not null references public.sangha_circles(id) on delete cascade,
  created_by    uuid references auth.users(id) on delete set null,   -- a thread outlives its author
  title         text not null check (length(title) between 2 and 140 and title !~ '[0-9]([ .-]?[0-9]){9,}'),
  body          text not null check (length(body) between 1 and 4000 and body !~ '[0-9]([ .-]?[0-9]){9,}'),
  pinned        boolean not null default false,
  hidden        boolean not null default false,
  last_reply_at timestamptz not null default now(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists sangha_posts_board   on public.sangha_posts (circle_id, pinned desc, last_reply_at desc) where not hidden;
create index if not exists sangha_posts_creator on public.sangha_posts (created_by, created_at);

-- 7a. post guard: the caller is the author; thirty a day; pinned is the hosts'
--     and admins'; the title and body are the author's alone; hidden is the
--     admin's alone and is logged
create or replace function public.sangha_posts_guard() returns trigger language plpgsql as $$
declare n int;
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.created_by := auth.uid(); new.hidden := false; new.pinned := false;
    new.created_at := now(); new.last_reply_at := now();
    select count(*) into n from public.sangha_posts
      where created_by = auth.uid() and created_at > now() - interval '1 day';
    if n >= 30 and not public.stuti_is_admin() then raise exception 'enough threads for one day'; end if;
  else
    new.id := old.id; new.circle_id := old.circle_id; new.created_by := old.created_by;
    new.created_at := old.created_at; new.last_reply_at := old.last_reply_at;
    if new.hidden is distinct from old.hidden then
      perform public.sangha_hidden_changed('post', new.id, new.hidden);
    end if;
    if new.pinned is distinct from old.pinned
       and not (public.sangha_is_host(old.circle_id) or public.stuti_is_admin()) then
      raise exception 'only a host may pin a thread';
    end if;
    if (new.title is distinct from old.title or new.body is distinct from old.body)
       and old.created_by is distinct from auth.uid() then
      raise exception 'only the author may change a thread';
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_posts_guard on public.sangha_posts;
create trigger sangha_posts_guard before insert or update on public.sangha_posts
  for each row execute function public.sangha_posts_guard();

alter table public.sangha_posts enable row level security;
drop policy if exists "see posts" on public.sangha_posts;
create policy "see posts" on public.sangha_posts for select to authenticated
  using ((public.sangha_is_joined() and public.sangha_is_member(circle_id)   -- a board is for the circle's own members
          and (not hidden or created_by = auth.uid())
          and exists (select 1 from public.sangha_circles c where c.id = circle_id))   -- a hidden circle hides its board
         or public.stuti_is_admin());
drop policy if exists "members open threads" on public.sangha_posts;
create policy "members open threads" on public.sangha_posts for insert to authenticated
  with check (public.sangha_is_joined() and public.sangha_is_member(circle_id)
    and exists (select 1 from public.sangha_circles c where c.id = circle_id and not c.hidden));
drop policy if exists "author hosts admins change post" on public.sangha_posts;
create policy "author hosts admins change post" on public.sangha_posts for update to authenticated
  using ((public.sangha_is_joined() and (created_by = auth.uid() or public.sangha_is_host(circle_id))) or public.stuti_is_admin())
  with check ((public.sangha_is_joined() and (created_by = auth.uid() or public.sangha_is_host(circle_id))) or public.stuti_is_admin());
drop policy if exists "author hosts admins remove post" on public.sangha_posts;
drop policy if exists "author within a day and admins remove post" on public.sangha_posts;
-- The board is the circle's history and a reply belongs to the one who wrote
-- it, so a host does not delete threads: hiding is the lever. The author may
-- take back a thread for a day, while nobody has answered.
create policy "author within a day and admins remove post" on public.sangha_posts for delete to authenticated
  using ((public.sangha_is_joined() and created_by = auth.uid() and created_at > now() - interval '1 day'
          and not exists (select 1 from public.sangha_replies r where r.post_id = sangha_posts.id))   -- a bare `id` would be the reply's
         or public.stuti_is_admin());

-- ---------------------------------------------------------------------------
-- 8. Replies: the answers in a thread. A member of the circle replies; whoever
--    sees the thread sees them. A hundred a day per account. `hidden` is the
--    admin's alone and is logged.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_replies (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.sangha_posts(id) on delete cascade,
  created_by uuid references auth.users(id) on delete set null,
  body       text not null check (length(body) between 1 and 4000 and body !~ '[0-9]([ .-]?[0-9]){9,}'),
  hidden     boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists sangha_replies_thread  on public.sangha_replies (post_id, created_at);
create index if not exists sangha_replies_creator on public.sangha_replies (created_by, created_at);

-- the circle a thread belongs to, as the owner, so a reply policy can ask
-- about membership without reading the post table under its own policy
create or replace function public.sangha_post_circle(p uuid) returns uuid
  language sql stable security definer set search_path = '' as $$
  select circle_id from public.sangha_posts where id = p;
$$;
revoke all on function public.sangha_post_circle(uuid) from public, anon;
grant execute on function public.sangha_post_circle(uuid) to authenticated;

-- 8a. reply guard: the caller is the author; a hundred a day; the body is the
--     author's alone; hidden is the admin's alone and is logged
create or replace function public.sangha_replies_guard() returns trigger language plpgsql as $$
declare n int;
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.created_by := auth.uid(); new.hidden := false; new.created_at := now();
    select count(*) into n from public.sangha_replies
      where created_by = auth.uid() and created_at > now() - interval '1 day';
    if n >= 100 and not public.stuti_is_admin() then raise exception 'enough replies for one day'; end if;
  else
    new.id := old.id; new.post_id := old.post_id; new.created_by := old.created_by; new.created_at := old.created_at;
    if new.hidden is distinct from old.hidden then
      perform public.sangha_hidden_changed('reply', new.id, new.hidden);
    end if;
    if new.body is distinct from old.body and old.created_by is distinct from auth.uid() then
      raise exception 'only the author may change a reply';
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_replies_guard on public.sangha_replies;
create trigger sangha_replies_guard before insert or update on public.sangha_replies
  for each row execute function public.sangha_replies_guard();

-- 8b. a new reply brings its thread to the top of the board. Runs as the owner
--     because the replier may not be allowed to update the post row; the post
--     guard sees it at depth 2 and lets it pass.
create or replace function public.sangha_replies_bump() returns trigger
  language plpgsql security definer set search_path = '' as $$
begin
  update public.sangha_posts set last_reply_at = new.created_at where id = new.post_id;
  return new;
end $$;
drop trigger if exists sangha_replies_bump on public.sangha_replies;
create trigger sangha_replies_bump after insert on public.sangha_replies
  for each row execute function public.sangha_replies_bump();

alter table public.sangha_replies enable row level security;
drop policy if exists "see replies" on public.sangha_replies;
create policy "see replies" on public.sangha_replies for select to authenticated
  using ((public.sangha_is_joined() and public.sangha_is_member(public.sangha_post_circle(post_id))
          and (not hidden or created_by = auth.uid())
          and exists (select 1 from public.sangha_posts p where p.id = post_id))   -- the thread's own policy decides
         or public.stuti_is_admin());
drop policy if exists "members reply" on public.sangha_replies;
create policy "members reply" on public.sangha_replies for insert to authenticated
  with check (public.sangha_is_joined() and public.sangha_is_member(public.sangha_post_circle(post_id))
    and exists (select 1 from public.sangha_posts p where p.id = post_id and not p.hidden));
drop policy if exists "author hosts admins change reply" on public.sangha_replies;
create policy "author hosts admins change reply" on public.sangha_replies for update to authenticated
  using ((public.sangha_is_joined() and (created_by = auth.uid() or public.sangha_is_host(public.sangha_post_circle(post_id)))) or public.stuti_is_admin())
  with check ((public.sangha_is_joined() and (created_by = auth.uid() or public.sangha_is_host(public.sangha_post_circle(post_id)))) or public.stuti_is_admin());
drop policy if exists "author hosts admins remove reply" on public.sangha_replies;
drop policy if exists "author within a day and admins remove reply" on public.sangha_replies;
create policy "author within a day and admins remove reply" on public.sangha_replies for delete to authenticated
  using ((public.sangha_is_joined() and created_by = auth.uid() and created_at > now() - interval '1 day')
         or public.stuti_is_admin());

-- ---------------------------------------------------------------------------
-- 9. Sittings: one gathering of a circle. A pārāyaṇa sitting, a temple visit,
--    a bhajan, a pravachana listened to together, or other. `text_id`/
--    `text_title` are copied from the Anushtaanam catalogue when a text is
--    read, so the row stands on its own. `mode` is in person, online, or both:
--    an in-person sitting names a place in words (a temple, a hall, "Sharma
--    garu's house"), never a position, and may point at a directory place; an
--    online sitting carries an https link; both carries both, so the person
--    who wants the comfort of home joins from home. `tz` is the caller's zone,
--    so every card can show the sitting's hour beside the viewer's. `open`
--    lets anyone in the Sangha see it and come. The caller or a host marks it
--    held (how many came; for a reading, where it reached) or cancelled.
--    `hidden` is the admin's alone and is logged.
--    The kind check, the mode and the place column are added after the table
--    so an older table takes them on a re-run.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_sittings (
  id         uuid primary key default gen_random_uuid(),
  circle_id  uuid not null references public.sangha_circles(id) on delete cascade,
  created_by uuid references auth.users(id) on delete set null,
  kind       text not null,
  title      text not null check (length(title) between 2 and 120 and title !~ '[0-9]([ .-]?[0-9]){9,}'),
  text_id    text check (length(text_id) <= 80),
  text_title text check (length(text_title) <= 160),
  starts_at  timestamptz not null,
  tz         text not null default 'Asia/Kolkata' check (length(tz) <= 64),
  minutes    int  not null default 60 check (minutes between 10 and 720),
  place      text check (length(place) <= 200 and place !~ '[0-9]([ .-]?[0-9]){9,}'),
  link       text check (length(link) <= 400 and link like 'https://%'),
  open       boolean not null default false,
  note       text not null default '' check (length(note) <= 1000 and note !~ '[0-9]([ .-]?[0-9]){9,}'),
  status     text not null default 'planned' check (status in ('planned','held','cancelled')),
  reached    text check (length(reached) <= 200),
  came       int  check (came between 0 and 10000),
  hidden     boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- an older table had where_kind ('place' | 'online') and unnamed table checks;
-- the checks are dropped before the column so the column can go
alter table public.sangha_sittings drop constraint if exists sangha_sittings_kind_check;
alter table public.sangha_sittings drop constraint if exists sangha_sittings_check;
alter table public.sangha_sittings drop constraint if exists sangha_sittings_check1;
alter table public.sangha_sittings drop constraint if exists sangha_sittings_check2;
alter table public.sangha_sittings drop constraint if exists sangha_sittings_check3;
alter table public.sangha_sittings add column if not exists mode     text;
alter table public.sangha_sittings add column if not exists place_id uuid references public.sangha_places(id) on delete set null;
-- the guard would refuse the SQL editor's own update (no auth.uid()); it is made again in 9a
drop trigger if exists sangha_sittings_guard on public.sangha_sittings;
do $$
begin
  if exists (select 1 from information_schema.columns
             where table_schema = 'public' and table_name = 'sangha_sittings' and column_name = 'where_kind') then
    update public.sangha_sittings set mode = case when where_kind = 'online' then 'online' else 'in_person' end where mode is null;
    alter table public.sangha_sittings drop column where_kind;
  end if;
end $$;
update public.sangha_sittings set mode = 'in_person' where mode is null;
alter table public.sangha_sittings alter column mode set not null;
alter table public.sangha_sittings add constraint sangha_sittings_kind_check
  check (kind in ('parayana','temple_visit','bhajan','pravachana','other'));
alter table public.sangha_sittings drop constraint if exists sangha_sittings_mode_check;
alter table public.sangha_sittings add constraint sangha_sittings_mode_check
  check (mode in ('in_person','online','both'));
alter table public.sangha_sittings drop constraint if exists sangha_sittings_held_has_count;
alter table public.sangha_sittings add constraint sangha_sittings_held_has_count
  check (status <> 'held' or came is not null);
alter table public.sangha_sittings drop constraint if exists sangha_sittings_unheld_no_count;
alter table public.sangha_sittings add constraint sangha_sittings_unheld_no_count
  check (status = 'held' or (came is null and reached is null));
alter table public.sangha_sittings drop constraint if exists sangha_sittings_in_person_has_place;
alter table public.sangha_sittings add constraint sangha_sittings_in_person_has_place
  check (mode = 'online' or place is not null or place_id is not null);
alter table public.sangha_sittings drop constraint if exists sangha_sittings_online_has_link;
alter table public.sangha_sittings add constraint sangha_sittings_online_has_link
  check (mode = 'in_person' or link is not null);
create index if not exists sangha_sittings_circle_when on public.sangha_sittings (circle_id, starts_at);
create index if not exists sangha_sittings_open_when   on public.sangha_sittings (starts_at) where open and not hidden;
create index if not exists sangha_sittings_creator     on public.sangha_sittings (created_by, created_at);
create index if not exists sangha_sittings_place       on public.sangha_sittings (place_id) where place_id is not null;

-- 9a. sitting guard: the caller is the caller; twenty a day; held only after
--     it begins and only with a count; an in-person sitting has no link and an
--     online one no place; hidden is the admin's alone and logged
create or replace function public.sangha_sittings_guard() returns trigger language plpgsql as $$
declare n int;
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.created_by := auth.uid(); new.hidden := false; new.status := 'planned';
    new.came := null; new.reached := null; new.created_at := now();
    select count(*) into n from public.sangha_sittings
      where created_by = auth.uid() and created_at > now() - interval '1 day';
    if n >= 20 and not public.stuti_is_admin() then raise exception 'enough sittings for one day'; end if;
  else
    new.id := old.id; new.circle_id := old.circle_id; new.created_by := old.created_by; new.created_at := old.created_at;
    if new.hidden is distinct from old.hidden then
      perform public.sangha_hidden_changed('sitting', new.id, new.hidden);
    end if;
    if new.status = 'held' and old.status <> 'held' and new.starts_at > now() then
      raise exception 'a sitting is marked held after it begins';
    end if;
  end if;
  if new.status <> 'held' then new.came := null; new.reached := null; end if;
  if new.mode = 'online' then new.place := null; new.place_id := null; end if;
  if new.mode = 'in_person' then new.link := null; end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_sittings_guard on public.sangha_sittings;
create trigger sangha_sittings_guard before insert or update on public.sangha_sittings
  for each row execute function public.sangha_sittings_guard();

alter table public.sangha_sittings enable row level security;
drop policy if exists "see sittings" on public.sangha_sittings;
create policy "see sittings" on public.sangha_sittings for select to authenticated
  using ((public.sangha_is_joined() and (not hidden or created_by = auth.uid())
          and (open or public.sangha_is_member(circle_id))
          and exists (select 1 from public.sangha_circles c where c.id = circle_id))   -- a hidden circle hides its sittings
         or public.stuti_is_admin());
drop policy if exists "members call sittings" on public.sangha_sittings;
create policy "members call sittings" on public.sangha_sittings for insert to authenticated
  with check (public.sangha_is_joined() and public.sangha_is_member(circle_id)
    and exists (select 1 from public.sangha_circles c where c.id = circle_id and not c.hidden));
drop policy if exists "caller hosts admins change" on public.sangha_sittings;
create policy "caller hosts admins change" on public.sangha_sittings for update to authenticated
  using ((public.sangha_is_joined() and (created_by = auth.uid() or public.sangha_is_host(circle_id))) or public.stuti_is_admin())
  with check ((public.sangha_is_joined() and (created_by = auth.uid() or public.sangha_is_host(circle_id))) or public.stuti_is_admin());
drop policy if exists "caller hosts remove unheld" on public.sangha_sittings;
create policy "caller hosts remove unheld" on public.sangha_sittings for delete to authenticated
  using ((public.sangha_is_joined() and status <> 'held'
          and (created_by = auth.uid() or public.sangha_is_host(circle_id)))
         or public.stuti_is_admin());

-- ---------------------------------------------------------------------------
-- 10. Answers: I am coming, maybe, no. One row per person per sitting; the
--     caller is the row; only while the sitting is planned. Visible to whoever
--     can see the sitting. user_id references sangha_members, so a nameless
--     answer cannot exist.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_rsvps (
  sitting_id uuid not null references public.sangha_sittings(id) on delete cascade,
  user_id    uuid not null references public.sangha_members(user_id) on delete cascade,
  answer     text not null check (answer in ('coming','maybe','no')),
  updated_at timestamptz not null default now(),
  primary key (sitting_id, user_id)
);
create index if not exists sangha_rsvps_user on public.sangha_rsvps (user_id);

create or replace function public.sangha_rsvps_guard() returns trigger language plpgsql as $$
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then new.user_id := auth.uid();
  else new.sitting_id := old.sitting_id; new.user_id := old.user_id; end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_rsvps_guard on public.sangha_rsvps;
create trigger sangha_rsvps_guard before insert or update on public.sangha_rsvps
  for each row execute function public.sangha_rsvps_guard();

alter table public.sangha_rsvps enable row level security;
drop policy if exists "see answers" on public.sangha_rsvps;
create policy "see answers" on public.sangha_rsvps for select to authenticated
  using ((public.sangha_is_joined()
          and exists (select 1 from public.sangha_sittings s where s.id = sitting_id))   -- the sitting's own policy decides
         or public.stuti_is_admin());
drop policy if exists "own answer in" on public.sangha_rsvps;
create policy "own answer in" on public.sangha_rsvps for insert to authenticated
  with check (public.sangha_is_joined() and user_id = auth.uid()
    and exists (select 1 from public.sangha_sittings s where s.id = sitting_id and s.status = 'planned'));
drop policy if exists "own answer change" on public.sangha_rsvps;
create policy "own answer change" on public.sangha_rsvps for update to authenticated
  using (public.sangha_is_joined() and user_id = auth.uid())
  with check (user_id = auth.uid()
    and exists (select 1 from public.sangha_sittings s where s.id = sitting_id and s.status = 'planned'));
drop policy if exists "own answer out" on public.sangha_rsvps;
create policy "own answer out" on public.sangha_rsvps for delete to authenticated
  using (public.sangha_is_joined() and user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- 11. Events: the area's board. A pravachana, a visit of a Jagadguru or an
--     ācārya, an utsava, or other, posted by any member. An event may belong
--     to a circle or stand on its own in a locality. `mode` is in person,
--     online or both; an in-person event names a place in words or points at
--     a directory place, an online one carries an https link. The locality is
--     taken from the directory place when one is given, else from the circle
--     when the client sends no town, so an event always has a town and a
--     position to two decimals. Ten a day per account. `hidden` is the
--     admin's alone and is logged.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_events (
  id         uuid primary key default gen_random_uuid(),
  created_by uuid references auth.users(id) on delete set null,
  circle_id  uuid references public.sangha_circles(id) on delete set null,   -- an event outlives its circle
  place_id   uuid references public.sangha_places(id) on delete set null,
  kind       text not null check (kind in ('pravachana','visit','utsava','other')),
  title      text not null check (length(title) between 2 and 140 and title !~ '[0-9]([ .-]?[0-9]){9,}'),
  about      text not null default '' check (length(about) <= 2000 and about !~ '[0-9]([ .-]?[0-9]){9,}'),
  speaker    text not null default '' check (length(speaker) <= 120),
  starts_at  timestamptz not null,
  ends_at    timestamptz,
  tz         text not null default 'Asia/Kolkata' check (length(tz) <= 64),
  mode       text not null check (mode in ('in_person','online','both')),
  place      text check (length(place) <= 200 and place !~ '[0-9]([ .-]?[0-9]){9,}'),
  link       text check (length(link) <= 400 and link like 'https://%'),
  town       text not null check (length(town) between 1 and 120),
  admin      text not null default '' check (length(admin) <= 120),
  cc         text not null check (cc ~ '^[A-Z]{2}$'),
  town_key   text not null check (length(town_key) <= 260),
  lat        numeric(5,2) not null check (lat between -90 and 90),
  lon        numeric(5,2) not null check (lon between -180 and 180),
  status     text not null default 'planned' check (status in ('planned','cancelled')),
  hidden     boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sangha_events_ends_after_start check (ends_at is null or ends_at > starts_at),
  constraint sangha_events_in_person_has_place check (mode = 'online' or place is not null or place_id is not null),
  constraint sangha_events_online_has_link check (mode = 'in_person' or link is not null)
);
create index if not exists sangha_events_when    on public.sangha_events (starts_at) where not hidden;
create index if not exists sangha_events_town    on public.sangha_events (town_key, starts_at) where not hidden;
create index if not exists sangha_events_pos     on public.sangha_events (lat, lon) where not hidden;
create index if not exists sangha_events_circle  on public.sangha_events (circle_id, starts_at);
create index if not exists sangha_events_place   on public.sangha_events (place_id) where place_id is not null;
create index if not exists sangha_events_creator on public.sangha_events (created_by, created_at);

-- 11a. event guard: the caller is the author; ten a day; the locality comes
--      from the place, else the circle, else the client; an in-person event
--      has no link and an online one no place; hidden is the admin's alone
--      and logged
create or replace function public.sangha_events_guard() returns trigger language plpgsql as $$
declare n int; p public.sangha_places%rowtype; c public.sangha_circles%rowtype;
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.created_by := auth.uid(); new.hidden := false; new.status := 'planned'; new.created_at := now();
    select count(*) into n from public.sangha_events
      where created_by = auth.uid() and created_at > now() - interval '1 day';
    if n >= 10 and not public.stuti_is_admin() then raise exception 'enough events for one day'; end if;
  else
    new.id := old.id; new.created_by := old.created_by; new.created_at := old.created_at;
    new.circle_id := old.circle_id;   -- an event is not moved into a circle its author never joined
    if new.hidden is distinct from old.hidden then
      perform public.sangha_hidden_changed('event', new.id, new.hidden);
    end if;
  end if;
  if new.mode = 'online' then new.place := null; new.place_id := null; end if;
  if new.mode = 'in_person' then new.link := null; end if;
  if new.place_id is not null then
    select * into p from public.sangha_places where id = new.place_id and not hidden;
    if not found then raise exception 'the place for this event was not found'; end if;
    new.town := p.town; new.admin := p.admin; new.cc := p.cc; new.lat := p.lat; new.lon := p.lon;
    if new.place is null then new.place := p.name; end if;
  elsif new.circle_id is not null and (new.town is null or new.cc is null or new.lat is null or new.lon is null) then
    select * into c from public.sangha_circles where id = new.circle_id and not hidden;
    if not found then raise exception 'the circle for this event was not found'; end if;
    new.town := c.town; new.admin := c.admin; new.cc := c.cc; new.lat := c.lat; new.lon := c.lon;
  end if;
  if new.town is null or new.cc is null or new.lat is null or new.lon is null then
    raise exception 'an event needs a locality';
  end if;
  new.town  := left(trim(new.town), 120);
  new.admin := left(trim(coalesce(new.admin, '')), 120);
  new.cc    := upper(new.cc);
  new.town_key := public.sangha_town_key(new.town, new.admin, new.cc);
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_events_guard on public.sangha_events;
create trigger sangha_events_guard before insert or update on public.sangha_events
  for each row execute function public.sangha_events_guard();

alter table public.sangha_events enable row level security;
drop policy if exists "see events" on public.sangha_events;
create policy "see events" on public.sangha_events for select to authenticated
  using ((public.sangha_is_joined() and (not hidden or created_by = auth.uid())
          and (circle_id is null or exists (select 1 from public.sangha_circles c where c.id = circle_id)))   -- a hidden circle hides its events
         or public.stuti_is_admin());
drop policy if exists "members post events" on public.sangha_events;
create policy "members post events" on public.sangha_events for insert to authenticated
  with check (public.sangha_is_joined()
    and (circle_id is null or (public.sangha_is_member(circle_id)
         and exists (select 1 from public.sangha_circles c where c.id = circle_id and not c.hidden))));
drop policy if exists "author hosts admins change event" on public.sangha_events;
create policy "author hosts admins change event" on public.sangha_events for update to authenticated
  using ((public.sangha_is_joined() and (created_by = auth.uid() or (circle_id is not null and public.sangha_is_host(circle_id)))) or public.stuti_is_admin())
  with check ((public.sangha_is_joined() and (created_by = auth.uid() or (circle_id is not null and public.sangha_is_host(circle_id)))) or public.stuti_is_admin());
drop policy if exists "author hosts admins remove event" on public.sangha_events;
create policy "author hosts admins remove event" on public.sangha_events for delete to authenticated
  using ((public.sangha_is_joined() and (created_by = auth.uid() or (circle_id is not null and public.sangha_is_host(circle_id)))) or public.stuti_is_admin());

-- ---------------------------------------------------------------------------
-- 12. Reviews: one per member per place, 1 to 5 and words, editable by its
--     author. Never anonymous: user_id references sangha_members and is not
--     null, and the card view shows the name, because a review of a purohit
--     is a review of a real person and must be owned by a real member. A
--     report button and the admin's hide are the safeguards; a right of reply
--     by a verified owner is deferred (SPEC.md section 3 and 8). Ten a day
--     per account. `hidden` is the admin's alone and is logged.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_reviews (
  id         uuid primary key default gen_random_uuid(),
  place_id   uuid not null references public.sangha_places(id) on delete cascade,
  user_id    uuid not null references public.sangha_members(user_id) on delete cascade,
  rating     int  not null check (rating between 1 and 5),
  body       text not null check (length(body) between 1 and 2000 and body !~ '[0-9]([ .-]?[0-9]){9,}'),
  hidden     boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint sangha_reviews_one_per_member unique (place_id, user_id)
);
create index if not exists sangha_reviews_place on public.sangha_reviews (place_id, created_at desc) where not hidden;
create index if not exists sangha_reviews_user  on public.sangha_reviews (user_id, created_at);

-- 12a. review guard: the caller is the row; ten a day; the words and the
--      rating are the author's alone; hidden is the admin's alone and logged
create or replace function public.sangha_reviews_guard() returns trigger language plpgsql as $$
declare n int;
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.user_id := auth.uid(); new.hidden := false; new.created_at := now();
    select count(*) into n from public.sangha_reviews
      where user_id = auth.uid() and created_at > now() - interval '1 day';
    if n >= 10 and not public.stuti_is_admin() then raise exception 'enough reviews for one day'; end if;
  else
    new.id := old.id; new.place_id := old.place_id; new.user_id := old.user_id; new.created_at := old.created_at;
    if new.hidden is distinct from old.hidden then
      perform public.sangha_hidden_changed('review', new.id, new.hidden);
    end if;
    if (new.body is distinct from old.body or new.rating is distinct from old.rating) and old.user_id <> auth.uid() then
      raise exception 'only the author may change a review';
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_reviews_guard on public.sangha_reviews;
create trigger sangha_reviews_guard before insert or update on public.sangha_reviews
  for each row execute function public.sangha_reviews_guard();

alter table public.sangha_reviews enable row level security;
drop policy if exists "see reviews" on public.sangha_reviews;
create policy "see reviews" on public.sangha_reviews for select to authenticated
  using ((public.sangha_is_joined() and (not hidden or user_id = auth.uid())
          and exists (select 1 from public.sangha_places p where p.id = place_id))   -- a hidden place hides its reviews
         or public.stuti_is_admin());
drop policy if exists "members review" on public.sangha_reviews;
create policy "members review" on public.sangha_reviews for insert to authenticated
  with check (public.sangha_is_joined() and user_id = auth.uid()
    and exists (select 1 from public.sangha_places p where p.id = place_id and not p.hidden)
    and not exists (select 1 from public.sangha_places p where p.id = place_id and p.created_by = auth.uid()));   -- nobody rates their own listing
drop policy if exists "author and admins change review" on public.sangha_reviews;
create policy "author and admins change review" on public.sangha_reviews for update to authenticated
  using ((public.sangha_is_joined() and user_id = auth.uid()) or public.stuti_is_admin())
  with check ((public.sangha_is_joined() and user_id = auth.uid()) or public.stuti_is_admin());
drop policy if exists "author and admins remove review" on public.sangha_reviews;
create policy "author and admins remove review" on public.sangha_reviews for delete to authenticated
  using (user_id = auth.uid() or public.stuti_is_admin());

-- ---------------------------------------------------------------------------
-- 13. Reports: a member points an admin at something. The target is a table
--     name and a row id, so one button serves every kind of content and a
--     member too. The reporter sees their own reports; admins see all, and
--     close them with a note. Twenty a day per account. No hidden flag: a
--     report is for admins by nature.
-- ---------------------------------------------------------------------------
create table if not exists public.sangha_reports (
  id          uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.sangha_members(user_id) on delete set null,   -- the report outlives the reporter
  target_kind text not null check (target_kind in ('member','circle','post','reply','sitting','event','place','review')),
  target_id   uuid not null,
  reason      text not null check (length(reason) between 1 and 1000),
  status      text not null default 'open' check (status in ('open','closed')),
  note        text not null default '' check (length(note) <= 1000),
  closed_by   uuid references auth.users(id) on delete set null,
  closed_at   timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists sangha_reports_open     on public.sangha_reports (status, created_at desc);
create index if not exists sangha_reports_target   on public.sangha_reports (target_kind, target_id);
create index if not exists sangha_reports_reporter on public.sangha_reports (reporter_id, created_at);

-- 13a. report guard: the caller is the reporter; twenty a day; only an admin
--      changes a report, and only its status and note
create or replace function public.sangha_reports_guard() returns trigger language plpgsql as $$
declare n int;
begin
  if pg_trigger_depth() > 1 then new.updated_at := now(); return new; end if;
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if tg_op = 'INSERT' then
    new.reporter_id := auth.uid(); new.status := 'open'; new.note := '';
    new.closed_by := null; new.closed_at := null; new.created_at := now();
    select count(*) into n from public.sangha_reports
      where reporter_id = auth.uid() and created_at > now() - interval '1 day';
    if n >= 20 and not public.stuti_is_admin() then raise exception 'enough reports for one day'; end if;
  else
    if not public.stuti_is_admin() then raise exception 'only an admin may change a report'; end if;
    new.id := old.id; new.reporter_id := old.reporter_id; new.target_kind := old.target_kind;
    new.target_id := old.target_id; new.reason := old.reason; new.created_at := old.created_at;
    if new.status = 'closed' and old.status <> 'closed' then new.closed_by := auth.uid(); new.closed_at := now(); end if;
    if new.status = 'open' then new.closed_by := null; new.closed_at := null; end if;
  end if;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists sangha_reports_guard on public.sangha_reports;
create trigger sangha_reports_guard before insert or update on public.sangha_reports
  for each row execute function public.sangha_reports_guard();

alter table public.sangha_reports enable row level security;
drop policy if exists "reporter and admins see reports" on public.sangha_reports;
create policy "reporter and admins see reports" on public.sangha_reports for select to authenticated
  using (reporter_id = auth.uid() or public.stuti_is_admin());
drop policy if exists "members report" on public.sangha_reports;
create policy "members report" on public.sangha_reports for insert to authenticated
  with check (public.sangha_is_joined() and reporter_id = auth.uid());
drop policy if exists "admins close reports" on public.sangha_reports;
create policy "admins close reports" on public.sangha_reports for update to authenticated
  using (public.stuti_is_admin()) with check (public.stuti_is_admin());
drop policy if exists "admins remove reports" on public.sangha_reports;
create policy "admins remove reports" on public.sangha_reports for delete to authenticated
  using (public.stuti_is_admin());

-- ---------------------------------------------------------------------------
-- 14. Cards: what a list row needs in one read. security_invoker, so every
--     count is of rows the caller may see and a hidden row is counted by an
--     admin alone. Dropped in section 0 before they are made.
-- ---------------------------------------------------------------------------
create view public.sangha_place_cards with (security_invoker = true) as
  select p.id, p.kind, p.name, p.about, p.deity, p.address, p.stuti_temple_id, p.link,
    p.town, p.admin, p.cc, p.town_key, p.lat, p.lon, p.hidden, p.created_at, p.updated_at,
    /* a visitor (18) reads the listing but never the purohit's phone nor who listed it */
    case when auth.uid() is not null then p.phone      end as phone,
    case when auth.uid() is not null then p.created_by end as created_by,
    (select count(*) from public.sangha_reviews r where r.place_id = p.id and not r.hidden)::int as reviews,
    (select round(avg(r.rating)::numeric, 1) from public.sangha_reviews r where r.place_id = p.id and not r.hidden) as rating,
    (select r.rating from public.sangha_reviews r where r.place_id = p.id and r.user_id = auth.uid()) as my_rating,
    (select c.id from public.sangha_circles c where c.place_id = p.id limit 1) as circle_id
  from public.sangha_places p;
grant select on public.sangha_place_cards to anon, authenticated;   -- a visitor reads it under the visitor policies (18)

create view public.sangha_circle_cards with (security_invoker = true) as
  select c.*,
    p.name as place_name, p.kind as place_kind,
    (select count(*) from public.sangha_circle_members m where m.circle_id = c.id)::int as members,
    (select count(*) from public.sangha_posts po where po.circle_id = c.id and not po.hidden)::int as threads,
    (select max(po.last_reply_at) from public.sangha_posts po where po.circle_id = c.id and not po.hidden) as last_post_at,
    (select min(s.starts_at) from public.sangha_sittings s
       where s.circle_id = c.id and s.status = 'planned' and s.starts_at > now()) as next_at,
    public.sangha_is_member(c.id) as mine,
    public.sangha_is_host(c.id)   as host
  from public.sangha_circles c
  left join public.sangha_places p on p.id = c.place_id;
revoke all on public.sangha_circle_cards from anon;
grant select on public.sangha_circle_cards to authenticated;

create view public.sangha_sitting_cards with (security_invoker = true) as
  select s.*,
    c.name as circle_name, c.town as circle_town, c.town_key as circle_town_key,
    c.lat as circle_lat, c.lon as circle_lon, c.kind as circle_kind,
    p.name as place_name,
    (select count(*) from public.sangha_rsvps r where r.sitting_id = s.id and r.answer = 'coming')::int as coming,
    (select r.answer from public.sangha_rsvps r where r.sitting_id = s.id and r.user_id = auth.uid()) as my_answer
  from public.sangha_sittings s
  join public.sangha_circles c on c.id = s.circle_id
  left join public.sangha_places p on p.id = s.place_id;
revoke all on public.sangha_sitting_cards from anon;
grant select on public.sangha_sitting_cards to authenticated;

create view public.sangha_post_cards with (security_invoker = true) as
  select po.*,
    m.name as author_name,
    c.name as circle_name, c.kind as circle_kind,
    (select count(*) from public.sangha_replies r where r.post_id = po.id and not r.hidden)::int as replies,
    public.sangha_is_member(po.circle_id) as mine
  from public.sangha_posts po
  join public.sangha_circles c on c.id = po.circle_id
  left join public.sangha_member_cards m on m.user_id = po.created_by;
revoke all on public.sangha_post_cards from anon;
grant select on public.sangha_post_cards to authenticated;

create view public.sangha_reply_cards with (security_invoker = true) as
  select r.*,
    m.name as author_name
  from public.sangha_replies r
  left join public.sangha_member_cards m on m.user_id = r.created_by;
revoke all on public.sangha_reply_cards from anon;
grant select on public.sangha_reply_cards to authenticated;

create view public.sangha_event_cards with (security_invoker = true) as
  select e.*,
    m.name as author_name,
    c.name as circle_name,
    p.name as place_name, p.kind as place_kind
  from public.sangha_events e
  left join lateral public.sangha_author(e.created_by) m on true
  left join public.sangha_circles c on c.id = e.circle_id
  left join public.sangha_places  p on p.id = e.place_id;
grant select on public.sangha_event_cards to anon, authenticated;   -- a visitor reads it under the visitor policies (18)

create view public.sangha_review_cards with (security_invoker = true) as
  select r.*,
    m.name as author_name, m.town as author_town,
    p.name as place_name, p.kind as place_kind
  from public.sangha_reviews r
  left join lateral public.sangha_author(r.user_id) m on true
  join public.sangha_places  p on p.id = r.place_id;
grant select on public.sangha_review_cards to anon, authenticated;   -- a visitor reads it under the visitor policies (18)

-- for the admin screen: the report with the reporter's name
create view public.sangha_report_cards with (security_invoker = true) as
  select r.*,
    m.name as reporter_name,
    a.name as closed_by_name
  from public.sangha_reports r
  left join public.sangha_member_cards m on m.user_id = r.reporter_id
  left join public.sangha_member_cards a on a.user_id = r.closed_by;
revoke all on public.sangha_report_cards from anon;
grant select on public.sangha_report_cards to authenticated;

-- ---------------------------------------------------------------------------
-- 15. Near you. All run as the caller, so hidden rows and other people's
--     closed sittings are already gone. The radius is clamped at 200 km so a
--     client cannot page the whole table; a box narrows by index first and the
--     true distance orders.
-- ---------------------------------------------------------------------------
create or replace function public.sangha_circles_near(p_lat double precision, p_lon double precision, p_km double precision default 30)
  returns setof public.sangha_circle_cards
  language sql stable set search_path = '' as $$
  with k as (select least(greatest(coalesce(p_km, 30), 1), 200) as km)
  select cc.*
  from public.sangha_circle_cards cc, k
  where not cc.hidden
    and cc.lat between p_lat - k.km / 111.0 and p_lat + k.km / 111.0
    and cc.lon between p_lon - k.km / (111.0 * greatest(cos(radians(p_lat)), 0.2))
                   and p_lon + k.km / (111.0 * greatest(cos(radians(p_lat)), 0.2))
    and public.sangha_km(p_lat, p_lon, cc.lat::double precision, cc.lon::double precision) <= k.km
  order by public.sangha_km(p_lat, p_lon, cc.lat::double precision, cc.lon::double precision), cc.name
  limit 60;
$$;
revoke all on function public.sangha_circles_near(double precision, double precision, double precision) from public, anon;
grant execute on function public.sangha_circles_near(double precision, double precision, double precision) to authenticated;

-- the directory near a point, one kind or all (p_kind null)
create or replace function public.sangha_places_near(p_lat double precision, p_lon double precision, p_km double precision default 30, p_kind text default null)
  returns setof public.sangha_place_cards
  language sql stable set search_path = '' as $$
  with k as (select least(greatest(coalesce(p_km, 30), 1), 200) as km)
  select pc.*
  from public.sangha_place_cards pc, k
  where not pc.hidden
    and (p_kind is null or pc.kind = p_kind)
    and pc.lat between p_lat - k.km / 111.0 and p_lat + k.km / 111.0
    and pc.lon between p_lon - k.km / (111.0 * greatest(cos(radians(p_lat)), 0.2))
                   and p_lon + k.km / (111.0 * greatest(cos(radians(p_lat)), 0.2))
    and public.sangha_km(p_lat, p_lon, pc.lat::double precision, pc.lon::double precision) <= k.km
  order by public.sangha_km(p_lat, p_lon, pc.lat::double precision, pc.lon::double precision), pc.name
  limit 100;
$$;
revoke all on function public.sangha_places_near(double precision, double precision, double precision, text) from public;
grant execute on function public.sangha_places_near(double precision, double precision, double precision, text) to anon, authenticated;

-- what Home shows: my circles' planned sittings, and open sittings of circles
-- within p_km, from three hours ago (a sitting under way still shows) to sixty
-- days ahead, soonest first
create or replace function public.sangha_upcoming(p_lat double precision, p_lon double precision, p_km double precision default 50)
  returns setof public.sangha_sitting_cards
  language sql stable set search_path = '' as $$
  with k as (select least(greatest(coalesce(p_km, 50), 1), 200) as km)
  select sc.*
  from public.sangha_sitting_cards sc, k
  where not sc.hidden and sc.status = 'planned'
    and sc.starts_at between now() - interval '3 hours' and now() + interval '60 days'
    and (public.sangha_is_member(sc.circle_id)
         or (sc.open and public.sangha_km(p_lat, p_lon, sc.circle_lat::double precision, sc.circle_lon::double precision) <= k.km))
  order by sc.starts_at
  limit 100;
$$;
revoke all on function public.sangha_upcoming(double precision, double precision, double precision) from public, anon;
grant execute on function public.sangha_upcoming(double precision, double precision, double precision) to authenticated;

-- the events board: planned events within p_km, and every event of my own
-- circles wherever it is, from three hours ago to ninety days ahead
create or replace function public.sangha_events_near(p_lat double precision, p_lon double precision, p_km double precision default 50)
  returns setof public.sangha_event_cards
  language sql stable set search_path = '' as $$
  with k as (select least(greatest(coalesce(p_km, 50), 1), 200) as km)
  select ec.*
  from public.sangha_event_cards ec, k
  where not ec.hidden and ec.status = 'planned'
    and ec.starts_at between now() - interval '3 hours' and now() + interval '90 days'
    and ((ec.circle_id is not null and public.sangha_is_member(ec.circle_id))
         or public.sangha_km(p_lat, p_lon, ec.lat::double precision, ec.lon::double precision) <= k.km)
  order by ec.starts_at
  limit 100;
$$;
revoke all on function public.sangha_events_near(double precision, double precision, double precision) from public;
grant execute on function public.sangha_events_near(double precision, double precision, double precision) to anon, authenticated;

-- the talk in my circles: threads with the latest reply first, across every
-- circle I am in, for the Home screen
create or replace function public.sangha_recent_posts(p_limit int default 30)
  returns setof public.sangha_post_cards
  language sql stable set search_path = '' as $$
  select pc.*
  from public.sangha_post_cards pc
  where not pc.hidden and public.sangha_is_member(pc.circle_id)
  order by pc.last_reply_at desc
  limit least(greatest(coalesce(p_limit, 30), 1), 100);
$$;
revoke all on function public.sangha_recent_posts(int) from public, anon;
grant execute on function public.sangha_recent_posts(int) to authenticated;

-- ---------------------------------------------------------------------------
-- 16. A member's own data: everything that is theirs, as one document, the
--     way a request from abroad expects to receive it.
-- ---------------------------------------------------------------------------
create or replace function public.sangha_export_my_data() returns jsonb
  language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'exported_at', now(),
    'member',   (select to_jsonb(m) from public.sangha_members m where m.user_id = auth.uid()),
    'circles',  (select coalesce(jsonb_agg(to_jsonb(cm)), '[]'::jsonb) from public.sangha_circle_members cm where cm.user_id = auth.uid()),
    'started',  (select coalesce(jsonb_agg(to_jsonb(c)), '[]'::jsonb)  from public.sangha_circles c where c.created_by = auth.uid()),
    'posts',    (select coalesce(jsonb_agg(to_jsonb(p)), '[]'::jsonb)  from public.sangha_posts p where p.created_by = auth.uid()),
    'replies',  (select coalesce(jsonb_agg(to_jsonb(r)), '[]'::jsonb)  from public.sangha_replies r where r.created_by = auth.uid()),
    'called',   (select coalesce(jsonb_agg(to_jsonb(s)), '[]'::jsonb)  from public.sangha_sittings s where s.created_by = auth.uid()),
    'answers',  (select coalesce(jsonb_agg(to_jsonb(r)), '[]'::jsonb)  from public.sangha_rsvps r where r.user_id = auth.uid()),
    'events',   (select coalesce(jsonb_agg(to_jsonb(e)), '[]'::jsonb)  from public.sangha_events e where e.created_by = auth.uid()),
    'places',   (select coalesce(jsonb_agg(to_jsonb(p)), '[]'::jsonb)  from public.sangha_places p where p.created_by = auth.uid()),
    'reviews',  (select coalesce(jsonb_agg(to_jsonb(r)), '[]'::jsonb)  from public.sangha_reviews r where r.user_id = auth.uid()),
    'reports',  (select coalesce(jsonb_agg(to_jsonb(r)), '[]'::jsonb)  from public.sangha_reports r where r.reporter_id = auth.uid())
  );
$$;
revoke all on function public.sangha_export_my_data() from public, anon;
grant execute on function public.sangha_export_my_data() to authenticated;

-- ---------------------------------------------------------------------------
-- 17. Admins and deleting an account: nothing new.
--     Admins are public.stuti_admins through public.stuti_is_admin() (above);
--     their levers here are hide/show on a circle, post, reply, sitting,
--     event, place or review, suspend/reinstate on a member, removal of a
--     member from a circle, and closing a report; every one of them logged in
--     sangha_mod_log or recorded on the report.
--     public.stuti_delete_my_account() deletes the auth.users row, which
--     cascades sangha_members, and through it sangha_circle_members,
--     sangha_rsvps and sangha_reviews; created_by on circles, posts, replies,
--     sittings, events and places is set to null so what was said to others
--     stays in its thread, and 6b hands a host role to the earliest member.
-- ---------------------------------------------------------------------------

-- ---------------------------------------------------------------------------
-- 18. Visitors. The directory of temples, gośālās and purohits, the reviews
--     and the events board are readable without an account (ruled 27 Dec
--     2026): a neighbourhood listing is only useful if the neighbourhood can
--     read it. A visitor sees shown rows alone, never a hidden one, and
--     nothing of circles, boards, sittings or members. Writing still needs a
--     joined member (the policies above are to authenticated only). The
--     purohit's phone and the lister's id are nulled in sangha_place_cards
--     when there is no caller.
-- ---------------------------------------------------------------------------
drop policy if exists "visitors see places" on public.sangha_places;
create policy "visitors see places" on public.sangha_places for select to anon
  using (not hidden);
drop policy if exists "visitors see events" on public.sangha_events;
create policy "visitors see events" on public.sangha_events for select to anon
  using (not hidden and (circle_id is null or public.sangha_circle_shown(circle_id)));
drop policy if exists "visitors see reviews" on public.sangha_reviews;
create policy "visitors see reviews" on public.sangha_reviews for select to anon
  using (not hidden and public.sangha_place_shown(place_id));
