# Sangha — the server side, for the owner

Written 26 December 2026 (Task 9). Everything here is about the Supabase project and the Netlify site; nothing in it needs a code change.

## 1. Run order

Both files go into the same Supabase project as Anushtaanam (`tusqpofqgneuhrmrmylf`), through Dashboard → SQL Editor → New query → paste → Run.

1. `stuti-app/supabase/schema.sql` first. Sangha reuses `auth.users`, `public.stuti_admins`, `public.stuti_is_admin()` and `public.stuti_delete_my_account()` from it. On a project where Anushtaanam already runs, this step is already done.
2. `community-app/supabase/schema.sql` second, as one paste. It is idempotent: every statement is create-if-not-exists, create-or-replace, or drop-then-create, so it may be pasted again after a change without harm. It touches nothing of Anushtaanam's.

## 2. Sign-in

Sangha signs in with an e-mail code (`signInWithOtp`, then `verifyOtp` of type `email`). No link is sent and nothing is redirected, so the Netlify address does not need to be added under Authentication → URL Configuration. The sign-in provider is Anushtaanam's: Authentication → Providers → Email, already on.

## 3. The mailer

The code is sent by Supabase's shared mailer, which is rate limited (a few messages an hour on the free plan) and is the same mailer Anushtaanam uses. Before a wave of invitations, set up custom SMTP under Project Settings → Authentication → SMTP Settings (Resend is already in Anushtaanam's processor list), and then raise the e-mail rate limit under Authentication → Rate Limits. Until then, invite a few people at a time.

## 4. Seeding an admin

Admins are the people in `public.stuti_admins`; the same people are admins in both apps. Find the account's id under Authentication → Users, then in the SQL Editor:

```sql
insert into public.stuti_admins (user_id, note) values ('<uuid>', 'owner');
```

An admin must still join Sangha once (name and town), because the client's gate asks every account to join; the policies would let an admin read without a member row, but the app does not.

## 5. Running the RLS tests

`supabase/rls-tests.sql` is one transaction that ends in `rollback`, so it leaves nothing behind.

1. Make two test accounts by signing in to Anushtaanam or Sangha with two e-mail addresses once (auth.users rows cannot be made from the editor). Neither should be in `stuti_admins` or `sangha_members`, and neither should have started a circle that day.
2. Open the file, put the two ids into the first statement (the `sangha_test_ids` table, marked A and B).
3. Paste the whole file into the SQL Editor and Run. If every check passes, the one result row says `every check passed`. If a check fails, the run stops with that check's message, and the rollback still happens.

The test deletes account A's `auth.users` row inside the transaction to check what the cascade leaves; the rollback brings it back. Do not take the `rollback` off the end.

## 6. The Netlify site

Sangha is its own Netlify site, beside Anushtaanam's, so a deploy of one does not invalidate the other's PWA cache. Create it once (`netlify sites:create`, or in the Netlify UI) and link the folder (`netlify link` in `community-app/`). If the site deploys from the monorepo root, set the base directory to `community-app` in the site settings; `netlify.toml` publishes `dist`.

Deploy only a build that was made and checked locally, and only when the owner says yes:

```
cd community-app && npm run build && netlify deploy --prod --dir=dist
```

Never `--build`: that would make Netlify build the app again, so the web would get a different build from the one checked in the browser. The legal pages are plain files under `dist/legal/`, outside the service worker's fallback.

## 7. What the merge changes on the server

Nothing. Every table, view and function is prefixed `sangha_`, the admins and the account deletion are Anushtaanam's own, and the schema was written to live in the one project from the first day. When the client is folded into Anushtaanam, the server is already there.

## 8. Where the schema overrides the spec

Copied from `docs/BUILD_PLAN.md`, so the owner knows what the client does not do and why. The schema is the server as it stands; the client is built to it.

- Nothing is public. Every select is gated on a joined member (or an admin). There are no anonymous views, so the "public faces" in the spec do not exist yet. The gate is: signed out → Sign in; signed in without a member row → Join; then everything.
- No `last_seen_at` on the server. The unread mark per circle is kept on the device and does not follow a person across devices.
- No `sangha_circle_blocks`. Removal from a circle deletes the membership row (logged when an admin does it); the person may rejoin. A Sangha-wide suspension (`trust = 'suspended'`) is the admin's stronger lever.
- Posts and replies have no `edited_at`, `deleted_at` or edit window. The author edits or deletes their own post or reply at any time; a deleted post takes its replies with it.
- Reports go to `sangha_reports` only; there is no copy into `stuti_feedback`.
- The caps are the schema's: circles 5, places 10, posts 30, replies 100, sittings 20, events 10, reviews 10, reports 20 a day.
- No `from_home` on an answer; the "From home or in person?" question is not built.
- Event kinds are `pravachana | visit | utsava | other`; status is `planned | cancelled`; a cancelled event is shown for seven days after its start, then dropped by the client.
- Places have `about`, `deity`, `address`, `phone` (purohit only), `link`, `stuti_temple_id`; there are no `timings`, `languages`, `rites`, `contact` or `claimed_by` columns. Timings, languages and rites go in `about`. "Listed by a member, not by the purohit" is shown on every purohit by the client. `stuti_temple_id` is left null until the merge.
- A reviewer may review a place they added; the schema does not forbid it.
- Positions are `numeric(5,2)`: the town's centre from the gazetteer, or a browser position rounded on the device and matched to the nearest town.
- One circle per place is enforced by a unique index; one circle per text per locality is not. The client shows an existing circle for the same text in the same town and then still allows a second.
- Admins must join too (see section 4).

## Schema notes

Read for Task 9 against `schema.sql` as it stands. No fault was found that stops the client; these are behaviours the client and the tests take into account.

- A refusal on a policy's `using` clause does not raise: the statement touches zero rows. So when B (not a host) tries to hide a circle, pin A's thread or edit A's post, the update returns no rows and no error. Only a row the policy admits reaches the guard's raise (A as host hiding → "only an admin may hide or show a circle"; B pinning B's own thread → "only a host may pin a thread"). The client should treat "zero rows changed" as a refusal.
- An insert into `sangha_circle_members` with `role = 'host'` does not raise: the guard rewrites the role to `member` before the policy checks it. Harmless, since nobody can become host that way.
- A suspended member still reads their own `sangha_members` row (policy `user_id = auth.uid()`), while every content table shows them nothing. This is what lets the client say why nothing shows.
- Within one transaction `now()` is fixed, so `last_reply_at` written by the reply trigger equals the post's `created_at` in the test; the test asserts it equals the reply's time. In real use the two differ.
- A daily cap counts rows by `created_at`; the tests' fifth circle is the cap, so a test account that started a circle earlier that day fails step 2 for that reason and not for a fault.
- `sangha_export_my_data()` is `security definer` and returns the caller's rows with every column, including a suspended member's own rows; nothing of another member's is reachable through it.
