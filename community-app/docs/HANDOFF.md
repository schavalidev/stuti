# Sangha — handoff after the first full build

Written 27 December 2026 (S118), at the end of Task 10. The app typechecks, lints (warnings only) and builds; the built bundle serves on port 4176 and the sign-in screen renders in all three interfaces and both themes with a clean console.

## The one thing that blocks everything else

**`supabase/schema.sql` has not been run on the Supabase project.** Every Sangha call answers `404 PGRST205 Could not find the table 'public.sangha_circle_cards' in the schema cache` and `PGRST202` for `sangha_circles_near`. Nothing past the sign-in screen can be exercised until the owner runs the schema in the SQL editor (the run order is Anushtaanam's schema first, then this one). This is a server change and a Task 10 run has no business making it.

## What works (seen in the browser)

- `npm run typecheck`, `npm run lint` (warnings only: unused catch parameters in scaffold files, two unused type imports, one regex style note), `npm run build` (15 precache entries, sw.js generated).
- The gate: a signed-out browser lands on Sign in, with or without a deep link in the hash (`#sangha/circle/<id>` tried). Tabs are hidden on Sign in.
- Day and night themes, and the English, Hindi and Telugu interfaces, switch on the sign-in screen through `SANGHA_PREFS`.
- Only `sangha-prefs` and `sangha-me` are written to localStorage before sign-in.
- No request leaves for the server while signed out (after the `onReturn` fix below).

## What was not verified, and why

Everything that needs a session and a server with the schema: join (town pick, Use my position), circles, threads, replies, sittings in each mode, answers, mark held, places, reviews, events, reports, Admin hide and show, export, change locality, deep links on a fresh load while signed in, the back button through real screens, sign out. Two reasons: the schema is not on the server (above), and sign-in by email code needs a mailbox for the test account, which this run did not have. The loop in BUILD_PLAN.md Task 10 should be walked by the owner, or by a later run with a test account, once the schema is in.

The handoff notes of Tasks 2 to 9 were not given to this run, so any CSS class they asked for is unknown. A sweep of every `className` in `src/*.tsx` against `sangha-shell.css` found only one class with no rule, `sangha-post-box` (on the reply box's wrapper, which also carries `set-sect`, so it draws correctly); no rule was added.

Task 9 landed `docs/BACKEND.md`, `supabase/rls-tests.sql` and `public/legal/*` during this run; BACKEND.md holds the run order and the admin seed.

## Files edited that another task owned

- `src/sangha-routes.tsx` (Task 1 stub) — rewritten as the plan says: all fourteen screens, the five tabs, `gate()` with the Join step.
- `src/sangha-notyet.tsx` (Task 1) — deleted, as the plan says.
- `src/sangha-app.tsx` (Task 1) — the scaffold's `joined = true` replaced by `SANGHA_ME.joined()` under `useSub(SANGHA_ME.subscribe)`; an effect calls `SANGHA_ME.load()` once whenever `SANGHA_AUTH` reports a user and `joined()` is null. `SANGHA_ME` clears itself on sign-out, so the next account starts at null again.
- `src/sangha-store.ts` (Task 1) — `onReturn()` now returns early while `SANGHA_AUTH.signedIn()` is false. Cause: the four feature stores register `onReturn(refresh)` at module load, so every window focus on the sign-in screen sent five requests that the server could only refuse (401), filling the console. `sangha-auth` does not import `sangha-store`, so there is no cycle.

Nothing else was touched. No table or column was added.

## Where the schema overrides the spec (unchanged from BUILD_PLAN.md)

- Nothing is public; the gate is Sign in → Join → everything.
- No `last_seen_at`; the unread mark is local (`sangha-seen`).
- No `sangha_circle_blocks`; removal is a delete of the membership row; `trust = 'suspended'` is the stronger lever.
- Posts and replies have no `edited_at`, `deleted_at` or edit window; a deleted post takes its replies.
- Reports go to `sangha_reports` only.
- Caps are the schema's: circles 5, places 10, posts 30, replies 100, sittings 20, events 10, reviews 10, reports 20 a day.
- No `from_home` on an answer.
- Event kinds `pravachana | visit | utsava | other`; status `planned | cancelled`, cancelled shown seven days.
- Places have `about`, `deity`, `address`, `phone` (purohit only), `link`, `stuti_temple_id` (left null); no timings, languages, rites, contact or claimed_by columns.
- A reviewer may review a place they added.
- Positions are the town centre or a browser position rounded to two decimals before anything else.
- One circle per place is enforced; one circle per text per locality is not.
- Admins must join too.

## Next action

Run `supabase/schema.sql` on the project, seed an admin, then walk the Task 10 loop with a test account. Then the question for the owner:

**Should the Netlify site for Sangha be created and the first build published?**
