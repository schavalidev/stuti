-- ===========================================================================
-- Sangha — row-level security tests, for the Supabase SQL editor.
--
-- Run AFTER stuti-app/supabase/schema.sql and community-app/supabase/schema.sql
-- in the same project. The whole script is one transaction that ends in
-- ROLLBACK, so nothing it writes survives: not the circles, not the admin
-- rows, not the deletion of account A in step 12. Every helper it creates is
-- rolled back with it.
--
-- Before running, put two real test accounts in the first statement below.
-- auth.users rows cannot be made from the editor, so sign both accounts into
-- Anushtaanam or Sangha once (Authentication → Users shows their ids). Neither
-- account should already be in public.stuti_admins or public.sangha_members,
-- and neither should have started a circle today, because step 2 counts the
-- day's circles and the fifth one is the cap.
--
-- How it reads: sangha_test_as('a') acts as account A, the way PostgREST
-- would (role authenticated, request.jwt.claims carrying the sub); 'postgres'
-- returns to the editor's own role. sangha_test_raises(stmt, words) runs a
-- statement that must fail and checks the error carries those words. Every
-- other check is an ASSERT in a do-block. The script stops at the first check
-- that fails, with the failing message; if it runs to the end it prints one
-- row, "every check passed".
--
-- Two facts about row-level security shape the checks. A statement that a
-- policy refuses on USING does not raise: it touches zero rows. So "B cannot
-- edit A's post" is asserted as zero rows changed, while a WITH CHECK or a
-- guard refusal raises. And now() is the transaction's start time, so within
-- this one transaction every timestamp written by the server is the same
-- instant; last_reply_at is checked for equality with the reply's time.
-- ===========================================================================

begin;

-- ---------------------------------------------------------------------------
-- 0. The two accounts, and the helpers. Replace the two uuids.
-- ---------------------------------------------------------------------------
create table public.sangha_test_ids as
  select 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'::uuid as a,   -- account A: starts the circle, becomes host
         'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'::uuid as b;   -- account B: joins as a member
grant select on public.sangha_test_ids to authenticated;

-- a scratch row for ids the steps hand to one another
create table public.sangha_test_vars (k text primary key, v text);
grant all on public.sangha_test_vars to authenticated;

create or replace function public.sangha_test_as(who text) returns void language plpgsql as $$
declare u uuid;
begin
  perform set_config('role', 'none', true);
  perform set_config('request.jwt.claims', '', true);
  if who = 'postgres' then return; end if;
  select case who when 'a' then a when 'b' then b end into u from public.sangha_test_ids;
  perform set_config('request.jwt.claims', json_build_object('sub', u, 'role', 'authenticated')::text, true);
  perform set_config('role', 'authenticated', true);
end $$;

create or replace function public.sangha_test_raises(stmt text, words text) returns void language plpgsql as $$
begin
  execute stmt;
  raise exception 'TEST FAILED: expected an error with "%" from: %', words, stmt;
exception when others then
  if sqlerrm like 'TEST FAILED%' then raise; end if;
  if position(lower(words) in lower(sqlerrm)) = 0 then
    raise exception 'TEST FAILED: expected "%", got "%" from: %', words, sqlerrm, stmt;
  end if;
end $$;

create or replace function public.sangha_test_put(k text, v text) returns void language sql as $$
  insert into public.sangha_test_vars values (k, v) on conflict (k) do update set v = excluded.v;
$$;
create or replace function public.sangha_test_get(k text) returns uuid language sql stable as $$
  select v::uuid from public.sangha_test_vars where sangha_test_vars.k = sangha_test_get.k;
$$;
create or replace function public.sangha_test_a() returns uuid language sql stable as $$ select a from public.sangha_test_ids $$;
create or replace function public.sangha_test_b() returns uuid language sql stable as $$ select b from public.sangha_test_ids $$;

-- ---------------------------------------------------------------------------
-- 2. A joins, starts a circle and is its host; the sixth circle in a day raises.
--    (Step 1 follows, so that B, not yet joined, has rows to be refused.)
-- ---------------------------------------------------------------------------
select public.sangha_test_as('a');
insert into public.sangha_members (name, town, admin, cc, lat, lon, tz, terms_v)
  values ('Test Member A', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49, 'Asia/Kolkata', 1);

insert into public.sangha_circles (name, about, kind, town, admin, cc, lat, lon)
  values ('Test circle one', 'first circle of the tests', 'locality', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49);
select public.sangha_test_put('circle1', id::text) from public.sangha_circles where name = 'Test circle one';

do $$ begin
  assert (select role from public.sangha_circle_members
           where circle_id = public.sangha_test_get('circle1') and user_id = public.sangha_test_a()) = 'host',
    'step 2: the starter is not the host';
  assert (select town_key from public.sangha_circles where id = public.sangha_test_get('circle1')) = 'hyderabad|telangana|in',
    'step 2: town_key was not derived by the guard';
end $$;

-- circles two to five, then the sixth raises
insert into public.sangha_circles (name, kind, town, admin, cc, lat, lon)
  values ('Test circle two',   'locality', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49),
         ('Test circle three', 'locality', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49),
         ('Test circle four',  'locality', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49),
         ('Test circle five',  'locality', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49);
select public.sangha_test_put('circle2', id::text) from public.sangha_circles where name = 'Test circle two';
select public.sangha_test_raises(
  $q$ insert into public.sangha_circles (name, kind, town, admin, cc, lat, lon)
      values ('Test circle six', 'locality', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49) $q$,
  'enough circles for one day');

-- ---------------------------------------------------------------------------
-- 1. An account with no member row sees zero rows of every table.
-- ---------------------------------------------------------------------------
select public.sangha_test_as('b');
do $$ begin
  assert (select count(*) from public.sangha_members)        = 0, 'step 1: members visible before joining';
  assert (select count(*) from public.sangha_mod_log)        = 0, 'step 1: mod_log visible before joining';
  assert (select count(*) from public.sangha_places)         = 0, 'step 1: places visible before joining';
  assert (select count(*) from public.sangha_circles)        = 0, 'step 1: circles visible before joining';
  assert (select count(*) from public.sangha_circle_members) = 0, 'step 1: circle_members visible before joining';
  assert (select count(*) from public.sangha_posts)          = 0, 'step 1: posts visible before joining';
  assert (select count(*) from public.sangha_replies)        = 0, 'step 1: replies visible before joining';
  assert (select count(*) from public.sangha_sittings)       = 0, 'step 1: sittings visible before joining';
  assert (select count(*) from public.sangha_rsvps)          = 0, 'step 1: rsvps visible before joining';
  assert (select count(*) from public.sangha_events)         = 0, 'step 1: events visible before joining';
  assert (select count(*) from public.sangha_reviews)        = 0, 'step 1: reviews visible before joining';
  assert (select count(*) from public.sangha_reports)        = 0, 'step 1: reports visible before joining';
  assert (select count(*) from public.sangha_circle_cards)   = 0, 'step 1: circle cards visible before joining';
end $$;
-- and cannot join a circle without a member row (the insert policy asks sangha_is_joined)
select public.sangha_test_raises(
  format($q$ insert into public.sangha_circle_members (circle_id, user_id) values (%L, %L) $q$,
         public.sangha_test_get('circle1'), public.sangha_test_b()),
  'row-level security');

-- ---------------------------------------------------------------------------
-- 3. B joins as member; a role of host is written down to member; B cannot
--    hide the circle; A, host but not admin, is refused by the guard; an admin
--    can, and a log line appears.
-- ---------------------------------------------------------------------------
insert into public.sangha_members (name, town, admin, cc, lat, lon, tz, terms_v)
  values ('Test Member B', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49, 'Asia/Kolkata', 1);
-- the guard rewrites role before the policy looks, so the insert succeeds as a member
insert into public.sangha_circle_members (circle_id, user_id, role)
  values (public.sangha_test_get('circle1'), public.sangha_test_b(), 'host');
do $$ begin
  assert (select role from public.sangha_circle_members
           where circle_id = public.sangha_test_get('circle1') and user_id = public.sangha_test_b()) = 'member',
    'step 3: B joined as host';
  assert (select count(*) from public.sangha_circles) = 5, 'step 3: a joined member does not see the five circles';
end $$;
-- B is not a host: the update policy lets the statement touch nothing
do $$ declare n int; begin
  update public.sangha_circles set hidden = true where id = public.sangha_test_get('circle1');
  get diagnostics n = row_count;
  assert n = 0, 'step 3: B could hide a circle';
end $$;
-- A is the host, so the row is reached and the guard refuses
select public.sangha_test_as('a');
select public.sangha_test_raises(
  format($q$ update public.sangha_circles set hidden = true where id = %L $q$, public.sangha_test_get('circle1')),
  'only an admin may hide or show a circle');
-- make A an admin for the moment
select public.sangha_test_as('postgres');
insert into public.stuti_admins (user_id, note) values (public.sangha_test_a(), 'rls test');
select public.sangha_test_as('a');
update public.sangha_circles set hidden = true  where id = public.sangha_test_get('circle1');
update public.sangha_circles set hidden = false where id = public.sangha_test_get('circle1');
do $$ begin
  assert (select count(*) from public.sangha_mod_log
           where target_kind = 'circle' and target_id = public.sangha_test_get('circle1')
             and admin_id = public.sangha_test_a() and action in ('circle:hide', 'circle:show')) = 2,
    'step 3: hide and show were not logged';
end $$;
select public.sangha_test_as('postgres');
delete from public.stuti_admins where user_id = public.sangha_test_a();

-- ---------------------------------------------------------------------------
-- 4. B posts a thread and a reply; last_reply_at follows the reply; B cannot
--    pin; A, the host, can; B cannot edit A's post.
-- ---------------------------------------------------------------------------
select public.sangha_test_as('a');
insert into public.sangha_posts (circle_id, title, body)
  values (public.sangha_test_get('circle1'), 'Welcome from A', 'The host opens the board.');
select public.sangha_test_put('postA', id::text) from public.sangha_posts where title = 'Welcome from A';

select public.sangha_test_as('b');
insert into public.sangha_posts (circle_id, title, body)
  values (public.sangha_test_get('circle1'), 'A question from B', 'Which text shall we read first?');
select public.sangha_test_put('postB', id::text) from public.sangha_posts where title = 'A question from B';
insert into public.sangha_replies (post_id, body) values (public.sangha_test_get('postA'), 'Thank you, namaskaram.');
do $$ begin
  assert (select created_by from public.sangha_posts where id = public.sangha_test_get('postB')) = public.sangha_test_b(),
    'step 4: created_by was not set to the author';
  -- one transaction, one now(): the bump wrote the reply's time, which equals the post's time here
  assert (select p.last_reply_at from public.sangha_posts p where p.id = public.sangha_test_get('postA'))
       = (select r.created_at from public.sangha_replies r where r.post_id = public.sangha_test_get('postA')),
    'step 4: last_reply_at did not take the reply time';
  assert (select replies from public.sangha_post_cards where id = public.sangha_test_get('postA')) = 1,
    'step 4: the post card does not count the reply';
end $$;
-- B pinning their own thread reaches the row (author) and the guard refuses
select public.sangha_test_raises(
  format($q$ update public.sangha_posts set pinned = true where id = %L $q$, public.sangha_test_get('postB')),
  'only a host may pin a thread');
-- B on A's post: the policy admits neither author nor host, so zero rows
do $$ declare n int; begin
  update public.sangha_posts set body = 'changed by B' where id = public.sangha_test_get('postA');
  get diagnostics n = row_count;
  assert n = 0, 'step 4: B could edit A''s post';
end $$;
-- A, the host, pins B's thread; A may not change B's words
select public.sangha_test_as('a');
update public.sangha_posts set pinned = true where id = public.sangha_test_get('postB');
do $$ begin
  assert (select pinned from public.sangha_posts where id = public.sangha_test_get('postB')), 'step 4: the host could not pin';
end $$;
select public.sangha_test_raises(
  format($q$ update public.sangha_posts set body = 'changed by the host' where id = %L $q$, public.sangha_test_get('postB')),
  'only the author may change a thread');

-- ---------------------------------------------------------------------------
-- 5. Sittings. Circle two has A alone. Its closed sitting is invisible to B;
--    its open one is visible. Held before it begins raises; held without a
--    count raises; an online sitting without a link raises.
-- ---------------------------------------------------------------------------
insert into public.sangha_sittings (circle_id, kind, title, starts_at, mode, place, open)
  values (public.sangha_test_get('circle2'), 'parayana', 'Closed reading', now() + interval '2 days', 'in_person', 'Sharma garu''s house', false);
insert into public.sangha_sittings (circle_id, kind, title, starts_at, mode, place, open)
  values (public.sangha_test_get('circle2'), 'bhajan', 'Open bhajan', now() + interval '3 days', 'in_person', 'The temple hall', true);
-- in circle one, where B is a member: one in the future, one already begun, one to cancel
insert into public.sangha_sittings (circle_id, kind, title, starts_at, mode, link, open)
  values (public.sangha_test_get('circle1'), 'pravachana', 'Future online talk', now() + interval '1 day', 'online', 'https://example.org/talk', false);
insert into public.sangha_sittings (circle_id, kind, title, starts_at, mode, place, open)
  values (public.sangha_test_get('circle1'), 'temple_visit', 'Visit that has begun', now() - interval '1 hour', 'in_person', 'Chilkur', false);
insert into public.sangha_sittings (circle_id, kind, title, starts_at, mode, place, link, open)
  values (public.sangha_test_get('circle1'), 'other', 'Sitting to cancel', now() + interval '5 days', 'both', 'Hall', 'https://example.org/both', false);
select public.sangha_test_put('sitClosed', id::text) from public.sangha_sittings where title = 'Closed reading';
select public.sangha_test_put('sitOpen',   id::text) from public.sangha_sittings where title = 'Open bhajan';
select public.sangha_test_put('sitFuture', id::text) from public.sangha_sittings where title = 'Future online talk';
select public.sangha_test_put('sitBegun',  id::text) from public.sangha_sittings where title = 'Visit that has begun';
select public.sangha_test_put('sitCancel', id::text) from public.sangha_sittings where title = 'Sitting to cancel';

select public.sangha_test_raises(
  format($q$ update public.sangha_sittings set status = 'held', came = 4 where id = %L $q$, public.sangha_test_get('sitFuture')),
  'marked held after it begins');
select public.sangha_test_raises(
  format($q$ update public.sangha_sittings set status = 'held' where id = %L $q$, public.sangha_test_get('sitBegun')),
  'sangha_sittings_held_has_count');
select public.sangha_test_raises(
  format($q$ insert into public.sangha_sittings (circle_id, kind, title, starts_at, mode, open)
             values (%L, 'pravachana', 'Online with no link', now() + interval '1 day', 'online', false) $q$,
         public.sangha_test_get('circle1')),
  'sangha_sittings_online_has_link');
-- the one that has begun is marked held with a count, as the client does it
update public.sangha_sittings set status = 'held', came = 7, reached = 'sarga 12' where id = public.sangha_test_get('sitBegun');
update public.sangha_sittings set status = 'cancelled' where id = public.sangha_test_get('sitCancel');

select public.sangha_test_as('b');
do $$ begin
  assert (select count(*) from public.sangha_sittings where id = public.sangha_test_get('sitClosed')) = 0,
    'step 5: a closed sitting of a circle B is not in is visible to B';
  assert (select count(*) from public.sangha_sittings where id = public.sangha_test_get('sitOpen')) = 1,
    'step 5: an open sitting is not visible to B';
  assert (select count(*) from public.sangha_sitting_cards where circle_id = public.sangha_test_get('circle1')) = 3,
    'step 5: B does not see the three sittings of their own circle';
  assert (select came from public.sangha_sittings where id = public.sangha_test_get('sitBegun')) = 7,
    'step 5: the held count was not kept';
end $$;

-- ---------------------------------------------------------------------------
-- 6. B answers coming; B cannot answer a cancelled sitting. A answers too, so
--    step 12 has an answer of A's to check.
-- ---------------------------------------------------------------------------
insert into public.sangha_rsvps (sitting_id, user_id, answer) values (public.sangha_test_get('sitFuture'), public.sangha_test_b(), 'coming');
insert into public.sangha_rsvps (sitting_id, user_id, answer) values (public.sangha_test_get('sitOpen'),   public.sangha_test_b(), 'maybe');
do $$ begin
  assert (select coming from public.sangha_sitting_cards where id = public.sangha_test_get('sitFuture')) = 1,
    'step 6: the card does not count B as coming';
  assert (select my_answer from public.sangha_sitting_cards where id = public.sangha_test_get('sitFuture')) = 'coming',
    'step 6: my_answer is not B''s answer';
end $$;
select public.sangha_test_raises(
  format($q$ insert into public.sangha_rsvps (sitting_id, user_id, answer) values (%L, %L, 'coming') $q$,
         public.sangha_test_get('sitCancel'), public.sangha_test_b()),
  'row-level security');
select public.sangha_test_as('a');
insert into public.sangha_rsvps (sitting_id, user_id, answer) values (public.sangha_test_get('sitFuture'), public.sangha_test_a(), 'coming');

-- ---------------------------------------------------------------------------
-- 7. Places: a temple's phone is dropped, a purohit's is kept. B reviews the
--    temple; a plain second insert is refused by the unique constraint and the
--    client's upsert changes the one row.
-- ---------------------------------------------------------------------------
insert into public.sangha_places (kind, name, about, deity, address, phone, town, admin, cc, lat, lon)
  values ('temple', 'Test temple', 'Open morning and evening.', 'Hanuman', 'Near the tank', '+91 40 1234 5678', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49);
insert into public.sangha_places (kind, name, about, phone, town, admin, cc, lat, lon)
  values ('purohit', 'Test purohit garu', 'Telugu and Sanskrit; grhya rites.', '+91 98765 43210', 'Hyderabad', 'Telangana', 'IN', 17.39, 78.49);
select public.sangha_test_put('temple',  id::text) from public.sangha_places where name = 'Test temple';
select public.sangha_test_put('purohit', id::text) from public.sangha_places where name = 'Test purohit garu';
do $$ begin
  assert (select phone from public.sangha_places where id = public.sangha_test_get('temple')) is null,
    'step 7: a temple kept a phone';
  assert (select phone from public.sangha_places where id = public.sangha_test_get('purohit')) = '+91 98765 43210',
    'step 7: a purohit lost the phone';
end $$;

select public.sangha_test_as('b');
insert into public.sangha_reviews (place_id, user_id, rating, body)
  values (public.sangha_test_get('temple'), public.sangha_test_b(), 4, 'Clean and quiet in the morning.');
select public.sangha_test_raises(
  format($q$ insert into public.sangha_reviews (place_id, user_id, rating, body) values (%L, %L, 5, 'again') $q$,
         public.sangha_test_get('temple'), public.sangha_test_b()),
  'sangha_reviews_one_per_member');
insert into public.sangha_reviews (place_id, user_id, rating, body)
  values (public.sangha_test_get('temple'), public.sangha_test_b(), 5, 'Even better on the second visit.')
  on conflict (place_id, user_id) do update set rating = excluded.rating, body = excluded.body;
do $$ begin
  assert (select count(*) from public.sangha_reviews where place_id = public.sangha_test_get('temple')) = 1,
    'step 7: the upsert made a second review';
  assert (select rating from public.sangha_reviews where place_id = public.sangha_test_get('temple') and user_id = public.sangha_test_b()) = 5,
    'step 7: the upsert did not change the rating';
  assert (select author_name from public.sangha_review_cards where place_id = public.sangha_test_get('temple')) = 'Test Member B',
    'step 7: the review card does not carry the author''s name';
  assert (select rating from public.sangha_place_cards where id = public.sangha_test_get('temple')) = 5.0,
    'step 7: the place card average is wrong';
end $$;

-- ---------------------------------------------------------------------------
-- 8. Events: one with neither place nor circle nor town raises; one with a
--    place takes the place's town.
-- ---------------------------------------------------------------------------
select public.sangha_test_raises(
  $q$ insert into public.sangha_events (kind, title, starts_at, mode, link)
      values ('pravachana', 'Nowhere talk', now() + interval '1 day', 'online', 'https://example.org/nowhere') $q$,
  'an event needs a locality');
insert into public.sangha_events (kind, title, starts_at, mode, place_id)
  values ('utsava', 'Hanuman Jayanti', now() + interval '10 days', 'in_person', public.sangha_test_get('temple'));
do $$ begin
  assert (select town from public.sangha_events where title = 'Hanuman Jayanti') = 'Hyderabad', 'step 8: the town was not copied from the place';
  assert (select place from public.sangha_events where title = 'Hanuman Jayanti') = 'Test temple', 'step 8: the place name was not copied';
  assert (select town_key from public.sangha_events where title = 'Hanuman Jayanti') = 'hyderabad|telangana|in', 'step 8: town_key not derived';
end $$;

-- ---------------------------------------------------------------------------
-- 9. Reports: B's report is seen by B and by an admin, not by A; closing it
--    stamps closed_by.
-- ---------------------------------------------------------------------------
insert into public.sangha_reports (reporter_id, target_kind, target_id, reason)
  values (public.sangha_test_b(), 'post', public.sangha_test_get('postA'), 'Test report of A''s thread.');
select public.sangha_test_put('report', id::text) from public.sangha_reports where target_id = public.sangha_test_get('postA');
do $$ begin
  assert (select count(*) from public.sangha_reports where id = public.sangha_test_get('report')) = 1, 'step 9: B cannot see their own report';
end $$;
select public.sangha_test_as('a');
do $$ begin
  assert (select count(*) from public.sangha_reports where id = public.sangha_test_get('report')) = 0, 'step 9: A sees a report about them';
end $$;
select public.sangha_test_as('postgres');
insert into public.stuti_admins (user_id, note) values (public.sangha_test_a(), 'rls test');
select public.sangha_test_as('a');
do $$ begin
  assert (select count(*) from public.sangha_report_cards where id = public.sangha_test_get('report')) = 1, 'step 9: an admin does not see the report';
end $$;
update public.sangha_reports set status = 'closed', note = 'Looked at; nothing to do.' where id = public.sangha_test_get('report');
do $$ begin
  assert (select closed_by from public.sangha_reports where id = public.sangha_test_get('report')) = public.sangha_test_a(), 'step 9: closed_by not stamped';
  assert (select closed_at from public.sangha_reports where id = public.sangha_test_get('report')) is not null, 'step 9: closed_at not stamped';
end $$;
select public.sangha_test_as('postgres');
delete from public.stuti_admins where user_id = public.sangha_test_a();

-- ---------------------------------------------------------------------------
-- 10. The text checks: a name with @, a body with a ten-digit run.
-- ---------------------------------------------------------------------------
select public.sangha_test_as('a');
select public.sangha_test_raises(
  format($q$ update public.sangha_members set name = 'a@b' where user_id = %L $q$, public.sangha_test_a()),
  'sangha_members_name_check');
select public.sangha_test_raises(
  format($q$ insert into public.sangha_posts (circle_id, title, body) values (%L, 'Call me', 'Ring 9876543210 any time') $q$,
         public.sangha_test_get('circle1')),
  'sangha_posts_body_check');
select public.sangha_test_raises(
  format($q$ insert into public.sangha_posts (circle_id, title, body) values (%L, 'Call me', 'Ring 98765 43210 any time') $q$,
         public.sangha_test_get('circle1')),
  'sangha_posts_body_check');

-- ---------------------------------------------------------------------------
-- 11. A suspended A sees nothing and cannot update. B is made admin for the
--     suspension and the log line.
-- ---------------------------------------------------------------------------
select public.sangha_test_as('postgres');
insert into public.stuti_admins (user_id, note) values (public.sangha_test_b(), 'rls test');
select public.sangha_test_as('b');
update public.sangha_members set trust = 'suspended' where user_id = public.sangha_test_a();
do $$ begin
  assert (select trust from public.sangha_members where user_id = public.sangha_test_a()) = 'suspended', 'step 11: not suspended';
  assert (select count(*) from public.sangha_mod_log where action = 'member:suspended' and target_id = public.sangha_test_a()
            and admin_id = public.sangha_test_b()) = 1, 'step 11: the suspension was not logged';
end $$;
select public.sangha_test_as('postgres');
delete from public.stuti_admins where user_id = public.sangha_test_b();

select public.sangha_test_as('a');
do $$ declare n int; begin
  assert (select count(*) from public.sangha_circles) = 0, 'step 11: a suspended member sees circles';
  assert (select count(*) from public.sangha_posts)   = 0, 'step 11: a suspended member sees posts';
  assert (select count(*) from public.sangha_places)  = 0, 'step 11: a suspended member sees places';
  assert (select count(*) from public.sangha_events)  = 0, 'step 11: a suspended member sees events';
  -- the own member row stays readable, so the client can say why nothing shows
  assert (select count(*) from public.sangha_members) = 1, 'step 11: own row gone';
  update public.sangha_members set town = 'Elsewhere' where user_id = public.sangha_test_a();
  get diagnostics n = row_count;
  assert n = 0, 'step 11: a suspended member could change their row';
end $$;
select public.sangha_test_raises(
  format($q$ insert into public.sangha_posts (circle_id, title, body) values (%L, 'From suspension', 'should not land') $q$,
         public.sangha_test_get('circle1')),
  'row-level security');

-- ---------------------------------------------------------------------------
-- 12. Deleting A's auth.users row, as postgres: the circle keeps B as host, no
--     answer of A's remains, A's posts have created_by null and still stand.
-- ---------------------------------------------------------------------------
select public.sangha_test_as('postgres');
delete from auth.users where id = public.sangha_test_a();
do $$ begin
  assert (select count(*) from public.sangha_members where user_id = public.sangha_test_a()) = 0, 'step 12: member row survived';
  assert (select role from public.sangha_circle_members
           where circle_id = public.sangha_test_get('circle1') and user_id = public.sangha_test_b()) = 'host',
    'step 12: B did not become host';
  assert (select count(*) from public.sangha_circles where id = public.sangha_test_get('circle1')) = 1, 'step 12: the circle went with A';
  assert (select created_by from public.sangha_circles where id = public.sangha_test_get('circle1')) is null, 'step 12: circle created_by not nulled';
  assert (select count(*) from public.sangha_rsvps where user_id = public.sangha_test_a()) = 0, 'step 12: an orphan answer remains';
  assert (select count(*) from public.sangha_rsvps r where not exists (select 1 from public.sangha_members m where m.user_id = r.user_id)) = 0,
    'step 12: an answer without a member remains';
  assert (select created_by from public.sangha_posts where id = public.sangha_test_get('postA')) is null, 'step 12: post created_by not nulled';
  assert (select count(*) from public.sangha_replies where post_id = public.sangha_test_get('postA')) = 1, 'step 12: the reply under A''s post is gone';
  assert (select count(*) from public.sangha_sittings where circle_id = public.sangha_test_get('circle2')) = 2, 'step 12: A''s sittings went with A';
  assert (select count(*) from public.sangha_places where created_by is null) = 2, 'step 12: A''s listings did not outlive A';
end $$;
-- B now reads the orphaned thread with no author name
select public.sangha_test_as('b');
do $$ begin
  assert (select author_name from public.sangha_post_cards where id = public.sangha_test_get('postA')) is null,
    'step 12: a deleted author still has a name on the card';
end $$;

select public.sangha_test_as('postgres');
select 'every check passed' as result;

rollback;
