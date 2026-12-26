# Sangha — build plan (full scope)

Rewritten 26 December 2026 for the full scope in `docs/SPEC.md` and the owner's eight decisions. Ten tasks. Task 1 is the scaffold; Tasks 2 to 9 are independent of one another and may run in parallel once Task 1 is on disk; Task 10 runs last. **No two tasks write the same file**, with one named exception: `src/sangha-routes.tsx` is created by Task 1 with stub screens and rewritten by Task 10 once every screen exists.

Every task reads `docs/SPEC.md` and this file first. Every path below is relative to `/Users/bhavanisrikrishna/Documents/Stuti/community-app/`. Anushtaanam, the app being copied from, is `/Users/bhavanisrikrishna/Documents/Stuti/stuti-app/`. The server is `supabase/schema.sql` (1,349 lines, already written; **no task edits it**).

## Where the schema overrides the spec

`supabase/schema.sql` is the server as it stands, and the client is built to it. Where `SPEC.md` describes something the schema does not have, the schema wins and the difference is listed here so no task invents a column:

- **Nothing is public.** Every select is gated on `sangha_is_joined()` (or admin). There are no `anon` views. So the app's gate is: signed out → Sign in; signed in without a member row → Join; then everything. The "public faces" in the spec do not exist yet.
- **No `last_seen_at` on the server.** The unread mark per circle is local (`SANGHA_SEEN`, localStorage `sangha-seen`), compared with the card's `last_post_at`. It does not follow the person across devices.
- **No `sangha_circle_blocks`.** Removal from a circle is a delete of the membership row (logged when an admin does it); the person may rejoin. A Sangha-wide `trust = 'suspended'` is the admin's stronger lever and it is built (Admin screen, Members section).
- **Posts and replies have no `edited_at`, `deleted_at`, or edit window.** The author edits or deletes their own post or reply at any time (server guard: author only for text; author, host or admin for delete). A deleted post takes its replies with it (cascade); the thread screen says so before the delete.
- **Reports go to `sangha_reports` only**; there is no copy into `stuti_feedback`.
- **Caps are the schema's**: circles 5, places 10, posts 30, replies 100, sittings 20, events 10, reviews 10, reports 20 a day.
- **No `from_home` on an answer**; the "From home or in person?" second question is not built.
- **Event kinds** are `pravachana | visit | utsava | other` (no homam, satsang: use other). Event status is `planned | cancelled`; a cancelled event is shown with "Cancelled" for seven days after `starts_at`, then dropped by the client (the rpc already drops past events).
- **Places** have `about`, `deity`, `address`, `phone` (purohit only), `link`, `stuti_temple_id`; there are no `timings`, `languages`, `rites`, `contact`, `claimed_by` columns. Timings go in `about`; a purohit's languages and rites go in `about`. The "Listed by a member, not by the purohit" line is shown on every purohit (a client rule). `stuti_temple_id` is left null: Anushtaanam's temple index has only a nearest-by-position lookup, no search by name, so there is nothing to pick from yet; the column waits for the merge.
- **A reviewer may review a place they added**; the schema does not forbid it. The write screen's sentence about "a service received" stands.
- **Positions.** The member's own position is the town's centre from the gazetteer, or a browser position rounded to two decimals before it leaves `gazLocate()` and matched to the nearest gazetteer town. `numeric(5,2)` on the server refuses anything finer.
- **One circle per place** is a unique index; one circle per text per locality is **not** enforced by the server. The Start-a-circle sheet checks `apiCirclesForText(text_id)` and shows any circle in the same `town_key` with "This text already has a circle here" and an Open button, then still allows a second one (two groups in one town may well recite at different hours).
- **Admins must join too.** Admin policies would let an admin read without a member row, but the client gate asks every account to join once, so one rule covers everyone.

## Rules for every task

- Import only from the scaffold files and from the exact names fixed in this plan. If a name you need is not here, do without it; do not add exports to another task's file. If you truly cannot proceed without a new shared name, write it in your handoff note; Task 10 adds it.
- **Every read and write of the server goes through `./sangha-api`.** Feature stores never call `sb()` and never name a table. Screens never import `@supabase/supabase-js` or `./sangha-supabase`.
- A feature task cannot typecheck the whole app until the other tasks land. Check your own files with `cd community-app && npx tsc --noEmit -p tsconfig.app.json` and ignore only errors of the form "Cannot find module './sangha-…'" for files owned by Tasks 2 to 9; every other error is yours. Task 10 does the full build.
- Strings: every user-visible string is a `{ roman, deva, telugu }` triple (English, Hindi, Telugu) registered at the top of your module with `SANGHA_L.add({...})`, keys prefixed as your task says; look them up with `SANGHA_L.t(key, lang)` and `SANGHA_L.tf(key, lang, vars)`. Prose simple, direct, respectful, written for an elder. No emoji.
- CSS: use the classes the scaffold provides (`.view .scroll .topbar .topbar-title .display .eyebrow .icon-btn .cta .ghost .chip .chip-on .set-row .set-row-body .set-row-label .set-row-sub .set-row-ctl .set-panel .set-sect .set-cap .set-note .set-input .set-field .pd-* .hymn-card .hymn-card-main .hymn-card-title .hymn-card-meta .dot .sangha-card .sangha-answer .sangha-zone .sangha-who .sangha-badge .sangha-badge-caution .sangha-post .sangha-post-head .sangha-post-body .sangha-stars .sangha-stars button.on .sangha-pill-row .sangha-meta .sangha-link`). If you need a rule of your own, add a class to your JSX and ask for it in your handoff note; do not create or edit a CSS file. Sizes in rem, colours only through tokens, no `font-style: italic`, no hex, no font family names, headings weight 400.
- localStorage keys start `sangha-`. Every async store method returns `Promise<Result<T>>` and never throws. On `ok: false` the screen shows `error` in a `Note`.
- Two-tap confirm: a destructive `.ghost` button changes its label to "Tap again to confirm" and reverts after five seconds; a `ConfirmSheet` is used only for deleting the account and deleting a thread.
- Code comments name the cause, not the symptom. End with a short handoff note: what you built, what you could not verify, any CSS class you need added, any shared name you lacked.

## Shared types and signatures (fixed; copy them exactly)

```ts
// ./sangha-supabase                                                     (Task 1)
export const SANGHA_CLOUD_CONFIG: {
  supabaseUrl: string;            // "https://tusqpofqgneuhrmrmylf.supabase.co" (same project as Anushtaanam)
  supabaseAnonKey: string;        // the same publishable key as stuti-app/src/stuti-cloud-config.ts
  providers: { email: boolean; phone: boolean; google: boolean };   // { email: true, phone: false, google: false }
};
export const SANGHA_TERMS_VERSION: number;       // 1
export const ANUSHTAANAM_URL: string;            // "https://stuti-app.netlify.app"
export const SANGHA_STORAGE_KEY: string;         // "sangha-cloud-auth"
export type Result<T = void> = { ok: true; data: T } | { ok: false; error: string };
export function configured(): boolean;
export function sb(): SupabaseClient | null;     // lazy singleton; null when not configured; called ONLY by sangha-api.ts and sangha-auth.ts
export function fail(e: unknown): { ok: false; error: string };   // PostgrestError | Error | string → plain words; a guard's raise text passes through as is
export function okv<T>(data: T): { ok: true; data: T };

// ./sangha-auth                                                         (Task 1)
export type SanghaUser = { id: string; handle: string; name: string; at: number };   // handle = email, at = created_at ms
export const SANGHA_AUTH: {
  get(): SanghaUser | null;
  signedIn(): boolean;
  configured(): boolean;
  sendCode(email: string): Promise<Result>;                 // signInWithOtp, shouldCreateUser: true, no redirect
  verify(email: string, code: string): Promise<Result>;     // verifyOtp type "email"; strips whitespace from the code
  rename(name: string): Promise<Result>;                    // auth.updateUser({ data: { stuti_name } })
  signOut(): Promise<Result>;
  deleteAccount(): Promise<Result>;                         // rpc stuti_delete_my_account, then signOut
  isAdmin(): Promise<boolean>;                              // rpc stuti_is_admin, cached until sign-out
  subscribe(fn: (u: SanghaUser | null) => void): () => void;
};
export function installSanghaAuth(): void;                  // registers onAuthStateChange once; called from main.tsx

// ./sangha-i18n                                                         (Task 1)
export type Lang = "roman" | "deva" | "telugu";             // roman = English interface, deva = Hindi, telugu = Telugu
export type Triple = { roman: string; deva: string; telugu: string };
export const SANGHA_L: {
  t(key: string, lang: Lang): string;                       // o[lang] || o.roman || key
  tf(key: string, lang: Lang, vars: Record<string, string | number>): string;   // replaces {name} placeholders
  font(lang: Lang): string;                                 // "var(--font-telugu)" | "var(--font-deva)" | "var(--font-display)"
  add(dict: Record<string, Triple>): void;                  // feature modules register their keys at load
  langs: { value: Lang; label: string }[];                  // native labels: English · हिन्दी · తెలుగు
};

// ./sangha-store                                                        (Task 1)
export type Store<T> = {
  get(): T;                                                 // a copy
  set(next: T): void;                                       // saves (when keyed) and emits
  patch(fn: (s: T) => T): void;
  subscribe(fn: () => void): () => void;
};
export function sanghaStore<T>(key: string | null, initial: T, guard?: (v: unknown) => boolean): Store<T>;
                                                            // key "sangha-…" or null for memory only; read once at load in try/catch
export type Prefs = { theme: "day" | "night"; lang: Lang; uiScale: number };    // uiScale in [0.8,0.9,1,1.1,1.2,1.3]
export const SANGHA_PREFS: Store<Prefs> & {
  setTheme(t: Prefs["theme"]): void; setLang(l: Lang): void; setScale(n: number): void;
};                                                          // localStorage "sangha-prefs"
export const SANGHA_SEEN: Store<Record<string, string>> & {  // circle id → ISO of the last time its board was opened; localStorage "sangha-seen"
  mark(circleId: string): void;                             // now
  unread(circleId: string, lastPostAt: string | null): boolean;   // lastPostAt newer than the mark (or no mark and a post exists)
};
export type DeepLink = { view: "circle" | "thread" | "sitting" | "event" | "place" | "admin"; id?: string } | null;
export const SANGHA_ROUTE: {
  fromHash(): DeepLink;                                     // "#sangha/<view>/<id>" | "#sangha/admin"; anything else → null
  subscribe(fn: (d: DeepLink) => void): () => void;         // hashchange; the app never writes the hash
};
export function onReturn(fn: () => void): () => void;       // runs fn on visibilitychange→visible and window focus, at most once per 15 s
export function shortId(prefix: string): string;            // prefix + Date.now().toString(36)

// ./sangha-gaz                                                          (Task 1)
export type Town = { name: string; admin: string; cc: string; lat: number; lon: number; tz: string };
export function gazLoad(): Promise<boolean>;                // injects <script src="/stuti-gazetteer.js"> once; true when window.STUTI_GAZETTEER exists
export function gazSearch(q: string, limit?: number): Promise<Town[]>;   // [] under 3 letters; India first on ties
export function gazNearest(lat: number, lon: number): Promise<Town | null>;   // nearest gazetteer town to a point (the copied gazetteer gains nearest())
export function gazLocate(): Promise<Result<Town>>;         // one browser position, rounded to 2 dp BEFORE anything else, then gazNearest; error text when refused
export function townKey(t: Pick<Town, "name" | "admin" | "cc">): string;  // lower(trim(name)|trim(admin)|upper(cc)), same as sangha_town_key()
export function gazKm(lat1: number, lon1: number, lat2: number, lon2: number): number;   // haversine, km, one decimal
export function townLabel(t: { town: string; admin: string; cc: string }): string;      // "Hyderabad, Telangana" (admin left out when empty; ", IN" left out for India)
export const GAZ_CREDIT: Triple;                            // "Towns from GeoNames, CC BY 4.0"

// ./sangha-catalogue                                                    (Task 1)
export type CatalogueText = { id: string; title: Triple; deity: string; hue: number };   // id = "<deity>/<hymn>"
export function catalogueLoad(): Promise<CatalogueText[]>;  // fetch("/catalogue.json") once
export function catalogueSearch(q: string, lang: Lang, limit?: number): Promise<CatalogueText[]>;   // diacritic-stripped substring on all three titles
export function catalogueTitle(t: CatalogueText, lang: Lang): string;
export function readerLink(textId: string): string;         // ANUSHTAANAM_URL + "/#reader/" + textId

// ./sangha-icons                                                        (Task 1)
export type IconName = "back" | "arrow" | "home" | "circle" | "person" | "pin" | "calendar" | "clock" | "mail"
  | "plus" | "check" | "close" | "cog" | "pray" | "mic" | "book" | "warn" | "globe" | "lock" | "share" | "sun" | "moon"
  | "text" | "bell" | "search" | "chev" | "locate" | "eye" | "eye-off"
  | "star" | "flag" | "link" | "edit" | "trash" | "chat" | "users" | "phone";
export function Icon(p: { name: IconName; size?: number; stroke?: number }): JSX.Element;   // 24-viewBox line icon, currentColor

// ./sangha-ui                                                           (Task 1)
export function Screen(p: { name: string; children: React.ReactNode; style?: React.CSSProperties }): JSX.Element;
                                                            // <div className={"view " + name + " scroll"}>
export function Topbar(p: { title: string; onBack?: () => void; right?: React.ReactNode }): JSX.Element;
export function Eyebrow(p: { children: React.ReactNode; count?: number }): JSX.Element;
export function Row(p: { label: string; sub?: string; onClick?: () => void; ctl?: React.ReactNode; caution?: boolean; href?: string }): JSX.Element;
                                                            // .set-row; a <button> when onClick, an <a target=_blank rel=noopener> when href
export function Panel(p: { children: React.ReactNode }): JSX.Element;    // .set-panel
export function Sheet(p: { open: boolean; onClose: () => void; label: string; overlayEl: HTMLElement | null; children: React.ReactNode }): JSX.Element | null;
                                                            // .pd-wrap/.pd-scrim/.pd-sheet/.pd-grip/.pd-x/.pd-body, portalled into overlayEl
export function Chips<T extends string>(p: { options: { value: T; label: string }[]; value: T | null; onChange: (v: T) => void }): JSX.Element;
export function Field(p: { label: string; note?: string; children: React.ReactNode }): JSX.Element;   // .set-field
export function Input(p: React.InputHTMLAttributes<HTMLInputElement>): JSX.Element;                  // .set-input
export function TextArea(p: React.TextareaHTMLAttributes<HTMLTextAreaElement>): JSX.Element;         // .set-input, rows 3
export function Switch(p: { on: boolean; onChange: (on: boolean) => void; label: string }): JSX.Element;   // role=switch, .ghost sized to --tap
export function Note(p: { children: React.ReactNode; caution?: boolean }): JSX.Element;               // .set-note
export function Empty(p: { text: string; action?: string; onAction?: () => void }): JSX.Element;
export function Busy(p: { text?: string }): JSX.Element;                                              // a quiet one-line "One moment…"
export function Badge(p: { text: string; caution?: boolean }): JSX.Element;                           // .sangha-badge
export function Stars(p: { value: number | null; onChange?: (n: number) => void; size?: number }): JSX.Element;   // .sangha-stars; read-only without onChange
export function ConfirmButton(p: { label: string; confirmLabel: string; onConfirm: () => void | Promise<void>; caution?: boolean; className?: string }): JSX.Element;
                                                            // the two-tap confirm; reverts after 5 s
export function useSub(subscribe: (fn: () => void) => () => void): number;   // re-renders the caller when the store emits
export function useLoad<T>(load: () => Promise<Result<T>>, deps: unknown[]): { data: T | null; error: string | null; busy: boolean; reload: () => void };
                                                            // runs load on mount, on deps change, and on onReturn; never throws
export function fmtWhen(iso: string, lang: Lang): string;   // device zone: "Sun 28 Dec, 10:00"
export function fmtDay(iso: string, lang: Lang): string;    // "Sun 28 Dec"
export function fmtZone(iso: string, tz: string, lang: Lang): string | null;
                                                            // the same instant in tz, "10:00 in Asia/Kolkata", or null when tz is the device zone
export function fmtAgo(iso: string, lang: Lang): string;    // "just now", "3 h ago", "yesterday", "12 Dec"
export function deviceTz(): string;                         // Intl.DateTimeFormat().resolvedOptions().timeZone
export function toIso(dateYmd: string, timeHm: string): string;   // local date+time inputs → ISO string
export function fromIso(iso: string): { date: string; time: string };   // the inverse, for edit forms
export function openExternal(url: string): void;            // window.open(url, "_blank", "noopener")

// ./sangha-app                                                          (Task 1)
export type View = "signin" | "join" | "home" | "circles" | "circle" | "thread" | "sitting"
  | "events" | "event" | "places" | "place" | "me" | "myposts" | "admin";
export type Route = { view: View; from?: View; id?: string; title?: string };
export type Go = (view: View, payload?: { id?: string; title?: string }) => void;
export type ScreenProps = { go: Go; back: () => void; lang: Lang; backView: View; id?: string; title?: string; overlayEl: HTMLElement | null };
export function App(): JSX.Element;
export class SanghaBoundary extends React.Component<{ children: React.ReactNode }> {}

// ./sangha-routes                                                       (Task 1 stub, Task 10 final)
export const SCREENS: Record<View, React.ComponentType<ScreenProps>>;
export const TABS: { view: View; icon: IconName; key: string }[];     // Home, Circles, Events, Places, Me (key = i18n key sangha.tab.*)
export function gate(signedIn: boolean, joined: boolean | null, route: Route): View;
                                                            // signin when signed out; join when joined === false; route.view otherwise; null = still loading → route.view
```

### `./sangha-api` — the one module that knows table names (Task 1)

Every function returns `Promise<Result<T>>`, never throws, and is the only code in the app that calls `sb()` for data. Row types mirror `supabase/schema.sql` exactly; card types mirror the views. Every "near" call passes the member's own `lat/lon`; the caller supplies them.

```ts
// ---- row and card types ----
export type Trust = "member" | "suspended";
export type Member = { user_id: string; name: string; town: string; admin: string; cc: string; town_key: string;
  lat: number; lon: number; tz: string; trust: Trust; terms_v: number; created_at: string; updated_at: string };
export type MemberIn = { name: string; town: string; admin: string; cc: string; lat: number; lon: number; tz: string; terms_v: number };

export type PlaceKind = "temple" | "gosala" | "purohit";
export type PlaceRow = { id: string; created_by: string | null; kind: PlaceKind; name: string; about: string; deity: string;
  address: string; stuti_temple_id: string | null; phone: string | null; link: string | null;
  town: string; admin: string; cc: string; town_key: string; lat: number; lon: number; hidden: boolean; created_at: string; updated_at: string };
export type PlaceCard = PlaceRow & { reviews: number; rating: number | null; my_rating: number | null; circle_id: string | null; km?: number };
export type PlaceIn = { kind: PlaceKind; name: string; about: string; deity: string; address: string; phone?: string | null; link?: string | null;
  town: string; admin: string; cc: string; lat: number; lon: number };

export type CircleKind = "locality" | "temple" | "gosala" | "parayana";
export type CircleRow = { id: string; created_by: string | null; name: string; about: string; kind: CircleKind;
  place_id: string | null; text_id: string | null; text_title: string | null;
  town: string; admin: string; cc: string; town_key: string; lat: number; lon: number; tz: string; hidden: boolean; created_at: string; updated_at: string };
export type CircleCard = CircleRow & { place_name: string | null; place_kind: PlaceKind | null; members: number; threads: number;
  last_post_at: string | null; next_at: string | null; mine: boolean; host: boolean; km?: number };
export type CircleIn = { name: string; about: string; kind: CircleKind; place_id?: string | null; text_id?: string | null; text_title?: string | null;
  town: string; admin: string; cc: string; lat: number; lon: number; tz: string };
export type CircleMember = { circle_id: string; user_id: string; role: "host" | "member"; joined_at: string; name: string };   // name from sangha_members

export type PostRow = { id: string; circle_id: string; created_by: string | null; title: string; body: string; pinned: boolean; hidden: boolean;
  last_reply_at: string; created_at: string; updated_at: string };
export type PostCard = PostRow & { author_name: string | null; circle_name: string; circle_kind: CircleKind; replies: number; mine: boolean };
export type ReplyRow = { id: string; post_id: string; created_by: string | null; body: string; hidden: boolean; created_at: string; updated_at: string };
export type ReplyCard = ReplyRow & { author_name: string | null };

export type SittingKind = "parayana" | "temple_visit" | "bhajan" | "pravachana" | "other";
export type Mode = "in_person" | "online" | "both";
export type SittingStatus = "planned" | "held" | "cancelled";
export type Answer = "coming" | "maybe" | "no";
export type SittingRow = { id: string; circle_id: string; created_by: string | null; kind: SittingKind; title: string;
  text_id: string | null; text_title: string | null; starts_at: string; tz: string; minutes: number; mode: Mode;
  place: string | null; place_id: string | null; link: string | null; open: boolean; note: string;
  status: SittingStatus; reached: string | null; came: number | null; hidden: boolean; created_at: string; updated_at: string };
export type SittingCard = SittingRow & { circle_name: string; circle_town: string; circle_town_key: string; circle_lat: number; circle_lon: number;
  circle_kind: CircleKind; place_name: string | null; coming: number; my_answer: Answer | null };
export type SittingIn = { circle_id: string; kind: SittingKind; title: string; text_id?: string | null; text_title?: string | null;
  starts_at: string; tz: string; minutes: number; mode: Mode; place?: string | null; place_id?: string | null; link?: string | null; open: boolean; note: string };
export type Rsvp = { sitting_id: string; user_id: string; answer: Answer; updated_at: string; name: string };   // name from sangha_members

export type EventKind = "pravachana" | "visit" | "utsava" | "other";
export type EventRow = { id: string; created_by: string | null; circle_id: string | null; place_id: string | null; kind: EventKind; title: string;
  about: string; speaker: string; starts_at: string; ends_at: string | null; tz: string; mode: Mode; place: string | null; link: string | null;
  town: string; admin: string; cc: string; town_key: string; lat: number; lon: number; status: "planned" | "cancelled"; hidden: boolean;
  created_at: string; updated_at: string };
export type EventCard = EventRow & { author_name: string | null; circle_name: string | null; place_name: string | null; place_kind: PlaceKind | null; km?: number };
export type EventIn = { kind: EventKind; title: string; about: string; speaker: string; starts_at: string; ends_at?: string | null; tz: string; mode: Mode;
  place?: string | null; place_id?: string | null; link?: string | null; circle_id?: string | null;
  town?: string; admin?: string; cc?: string; lat?: number; lon?: number };   // town/position may be left out when place_id or circle_id is given: the guard copies them

export type ReviewRow = { id: string; place_id: string; user_id: string; rating: number; body: string; hidden: boolean; created_at: string; updated_at: string };
export type ReviewCard = ReviewRow & { author_name: string; author_town: string; place_name: string; place_kind: PlaceKind };

export type ReportKind = "member" | "circle" | "post" | "reply" | "sitting" | "event" | "place" | "review";
export type HideKind = Exclude<ReportKind, "member">;
export type ReportRow = { id: string; reporter_id: string | null; target_kind: ReportKind; target_id: string; reason: string;
  status: "open" | "closed"; note: string; closed_by: string | null; closed_at: string | null; created_at: string; updated_at: string };
export type ReportCard = ReportRow & { reporter_name: string | null; closed_by_name: string | null };
export type ReportTarget = { kind: ReportKind; id: string; title: string; body: string; hidden: boolean; circle_id: string | null; user_id: string | null };
                                                            // one shape for the admin screen, whatever the table: title = name/title/author, body = about/body/reason
export type ModLine = { id: number; at: string; admin_id: string | null; action: string; target_kind: string; target_id: string; note: string };
export type HiddenAll = { circles: CircleCard[]; posts: PostCard[]; replies: ReplyCard[]; sittings: SittingCard[]; events: EventCard[]; places: PlaceCard[]; reviews: ReviewCard[] };

// ---- members ----                                       table sangha_members; rpc sangha_export_my_data
export function apiMe(): Promise<Result<Member | null>>;                       // own row or null (no error when none)
export function apiJoin(m: MemberIn): Promise<Result<Member>>;                 // upsert onConflict user_id (user_id = auth user), select single
export function apiUpdateMe(patch: Partial<Pick<Member, "name" | "town" | "admin" | "cc" | "lat" | "lon" | "tz">>): Promise<Result<Member>>;
export function apiNames(ids: string[]): Promise<Result<Record<string, string>>>;   // user_id → name; [] → {}
export function apiMembersSearch(q: string, limit?: number): Promise<Result<Member[]>>;   // name ilike %q%, limit 30
export function apiSetTrust(userId: string, trust: Trust): Promise<Result>;    // admins only (guard logs)
export function apiExportMyData(): Promise<Result<unknown>>;

// ---- hide (admins) ----                                 tables by kind: circle→sangha_circles … review→sangha_reviews
export function apiSetHidden(kind: HideKind, id: string, hidden: boolean): Promise<Result>;

// ---- circles ----                                       tables sangha_circles, sangha_circle_members; view sangha_circle_cards; rpc sangha_circles_near
export function apiCirclesNear(lat: number, lon: number, km?: number): Promise<Result<CircleCard[]>>;   // km default 30; sets card.km on the client
export function apiMyCircles(): Promise<Result<CircleCard[]>>;                 // view where mine = true, order last_post_at desc nulls last
export function apiCircle(id: string): Promise<Result<CircleCard>>;
export function apiCircleByPlace(placeId: string): Promise<Result<CircleCard | null>>;
export function apiCirclesForText(textId: string): Promise<Result<CircleCard[]>>;
export function apiCreateCircle(c: CircleIn): Promise<Result<string>>;         // returns id; the server writes the host row
export function apiUpdateCircle(id: string, patch: { name?: string; about?: string }): Promise<Result>;
export function apiCircleMembers(id: string): Promise<Result<CircleMember[]>>; // hosts first, then by joined_at; names by a second select
export function apiJoinCircle(id: string): Promise<Result>;                    // insert { circle_id } (guard sets user_id and role)
export function apiLeaveCircle(id: string): Promise<Result>;                   // delete where circle_id and user_id = me
export function apiRemoveMember(circleId: string, userId: string): Promise<Result>;   // host or admin; the server logs an admin's removal
export function apiSetRole(circleId: string, userId: string, role: "host" | "member"): Promise<Result>;

// ---- board ----                                         tables sangha_posts, sangha_replies; views sangha_post_cards, sangha_reply_cards; rpc sangha_recent_posts
export function apiBoard(circleId: string): Promise<Result<PostCard[]>>;       // pinned desc, last_reply_at desc
export function apiRecentPosts(limit?: number): Promise<Result<PostCard[]>>;   // rpc, my circles, latest reply first
export function apiPost(id: string): Promise<Result<PostCard>>;
export function apiCreatePost(circleId: string, title: string, body: string): Promise<Result<string>>;
export function apiUpdatePost(id: string, patch: { title?: string; body?: string; pinned?: boolean }): Promise<Result>;
export function apiDeletePost(id: string): Promise<Result>;
export function apiReplies(postId: string): Promise<Result<ReplyCard[]>>;      // created_at asc
export function apiCreateReply(postId: string, body: string): Promise<Result<string>>;
export function apiUpdateReply(id: string, body: string): Promise<Result>;
export function apiDeleteReply(id: string): Promise<Result>;
export function apiMyPosts(): Promise<Result<PostCard[]>>;                     // created_by = me, newest first
export function apiMyReplies(): Promise<Result<ReplyCard[]>>;

// ---- sittings ----                                      tables sangha_sittings, sangha_rsvps; view sangha_sitting_cards; rpc sangha_upcoming
export function apiUpcoming(lat: number, lon: number, km?: number): Promise<Result<SittingCard[]>>;   // km default 50
export function apiSittingsByCircle(circleId: string): Promise<Result<SittingCard[]>>;   // starts_at asc
export function apiSittingsByPlace(placeId: string): Promise<Result<SittingCard[]>>;
export function apiSitting(id: string): Promise<Result<SittingCard>>;
export function apiCallSitting(s: SittingIn): Promise<Result<string>>;
export function apiUpdateSitting(id: string, patch: Partial<Pick<SittingRow, "status" | "came" | "reached" | "title" | "note" | "link" | "place" | "place_id" | "starts_at" | "tz" | "minutes" | "mode" | "open">>): Promise<Result>;
export function apiRsvps(sittingId: string): Promise<Result<Rsvp[]>>;          // coming, maybe, no; names by a second select
export function apiAnswer(sittingId: string, answer: Answer | null): Promise<Result>;   // upsert onConflict sitting_id,user_id; null deletes
export function apiMySittings(): Promise<Result<SittingCard[]>>;

// ---- events ----                                        table sangha_events; view sangha_event_cards; rpc sangha_events_near
export function apiEventsNear(lat: number, lon: number, km?: number): Promise<Result<EventCard[]>>;   // km default 50; sets card.km
export function apiEventsByCircle(circleId: string): Promise<Result<EventCard[]>>;   // starts_at >= now - 7 days, asc
export function apiEventsByPlace(placeId: string): Promise<Result<EventCard[]>>;
export function apiEvent(id: string): Promise<Result<EventCard>>;
export function apiCreateEvent(e: EventIn): Promise<Result<string>>;
export function apiUpdateEvent(id: string, patch: Partial<EventIn> & { status?: "planned" | "cancelled" }): Promise<Result>;
export function apiMyEvents(): Promise<Result<EventCard[]>>;

// ---- places ----                                        table sangha_places; view sangha_place_cards; rpc sangha_places_near
export function apiPlacesNear(lat: number, lon: number, km?: number, kind?: PlaceKind | null): Promise<Result<PlaceCard[]>>;   // km default 30; sets card.km
export function apiPlacesSearch(q: string, kind?: PlaceKind | null, limit?: number): Promise<Result<PlaceCard[]>>;   // name ilike, not hidden, limit 40
export function apiPlace(id: string): Promise<Result<PlaceCard>>;
export function apiCreatePlace(p: PlaceIn): Promise<Result<string>>;
export function apiUpdatePlace(id: string, patch: Partial<PlaceIn>): Promise<Result>;
export function apiMyPlaces(): Promise<Result<PlaceCard[]>>;

// ---- reviews ----                                       table sangha_reviews; view sangha_review_cards
export function apiReviews(placeId: string): Promise<Result<ReviewCard[]>>;    // newest first
export function apiUpsertReview(placeId: string, rating: number, body: string): Promise<Result>;   // onConflict place_id,user_id
export function apiDeleteReview(id: string): Promise<Result>;
export function apiMyReviews(): Promise<Result<ReviewCard[]>>;

// ---- reports ----                                       table sangha_reports; view sangha_report_cards
export function apiReport(kind: ReportKind, id: string, reason: string): Promise<Result<string>>;
export function apiReports(status: "open" | "closed" | "all", limit?: number): Promise<Result<ReportCard[]>>;   // newest first, limit 100
export function apiUpdateReport(id: string, patch: { status?: "open" | "closed"; note?: string }): Promise<Result>;
export function apiReportTarget(kind: ReportKind, id: string): Promise<Result<ReportTarget | null>>;   // the reported row, normalised; null when gone

// ---- admin ----                                         every card view where hidden = true; table sangha_mod_log
export function apiHiddenAll(): Promise<Result<HiddenAll>>;
export function apiModLog(limit?: number): Promise<Result<ModLine[]>>;        // at desc, limit 50
```

### Feature-task exports (fixed; a task may import only what is listed under another task's heading)

```ts
// ./sangha-me                                                           (Task 2)
export const SANGHA_ME: {
  get(): Member | null;                                     // cached under localStorage "sangha-me"
  joined(): boolean | null;                                 // null until load() has answered once this session
  load(): Promise<Result<Member | null>>;                   // apiMe(); clears the cache when none
  join(name: string, town: Town): Promise<Result<Member>>;  // apiJoin with terms_v = SANGHA_TERMS_VERSION; then SANGHA_AUTH.rename(name)
  rename(name: string): Promise<Result>;                    // apiUpdateMe({ name }) and SANGHA_AUTH.rename
  setTown(town: Town): Promise<Result>;                     // apiUpdateMe({ town, admin, cc, lat, lon, tz })
  pos(): { lat: number; lon: number };                      // the member's position, or Hyderabad (17.38, 78.49) when no row yet
  exportData(): Promise<Result<unknown>>;
  clear(): void;                                            // on sign-out
  subscribe(fn: () => void): () => void;
};
export function nameOk(name: string): boolean;             // the server's rule: 1–60 chars, no "@", no run of six digits
export function SigninScreen(p: ScreenProps): JSX.Element;  // ./sangha-screen-signin
export function JoinScreen(p: ScreenProps): JSX.Element;    // ./sangha-screen-join
export function MeScreen(p: ScreenProps): JSX.Element;      // ./sangha-screen-me
export function MyPostsScreen(p: ScreenProps): JSX.Element; // ./sangha-screen-myposts
export function TownSheet(p: { open: boolean; onClose: () => void; onPick: (t: Town) => void; overlayEl: HTMLElement | null; lang: Lang }): JSX.Element | null;
                                                            // ./sangha-town-sheet; search rows and a "Use my position" row (gazLocate)
export function ConfirmSheet(p: { open: boolean; onClose: () => void; title: string; body: string; action: string; caution?: boolean;
  onConfirm: () => void | Promise<void>; overlayEl: HTMLElement | null; lang: Lang }): JSX.Element | null;   // ./sangha-confirm-sheet

// ./sangha-circles                                                      (Task 3)
export const SANGHA_CIRCLES: {
  near(): CircleCard[];  mine(): CircleCard[];  one(id: string): CircleCard | undefined;
  refresh(): Promise<Result>;                               // both lists from SANGHA_ME.pos(); onReturn(refresh) at module load
  fetchOne(id: string): Promise<Result<CircleCard>>;        // also updates the caches
  create(c: CircleIn): Promise<Result<string>>;
  join(id: string): Promise<Result>;  leave(id: string): Promise<Result>;
  subscribe(fn: () => void): () => void;
};
export const CIRCLE_KINDS: { value: CircleKind; key: string }[];   // i18n keys sangha.circles.kind.<value>
export function CircleCardView(p: { c: CircleCard; lang: Lang; onOpen: () => void }): JSX.Element;   // ./sangha-circle-card
export function CirclesScreen(p: ScreenProps): JSX.Element;      // ./sangha-screen-circles
export function CircleScreen(p: ScreenProps): JSX.Element;       // ./sangha-screen-circle; p.id = circle id
export function ThreadScreen(p: ScreenProps): JSX.Element;       // ./sangha-screen-thread; p.id = post id
export function ThreadCardView(p: { t: PostCard; lang: Lang; onOpen: () => void; showCircle?: boolean }): JSX.Element;   // ./sangha-thread-card
export function CircleNewSheet(p: { open: boolean; onClose: () => void; onCreated: (id: string) => void; overlayEl: HTMLElement | null; lang: Lang;
  preset?: { kind: CircleKind; place?: PlaceCard; text?: CatalogueText } }): JSX.Element | null;   // ./sangha-circle-new-sheet; preset from a place page

// ./sangha-sittings                                                     (Task 4)
export const SANGHA_SITTINGS: {
  upcoming(): SittingCard[];  one(id: string): SittingCard | undefined;
  refresh(): Promise<Result>;                               // apiUpcoming(SANGHA_ME.pos(), 50); onReturn(refresh) at module load
  fetchOne(id: string): Promise<Result<SittingCard>>;
  subscribe(fn: () => void): () => void;
};
export const SITTING_KINDS: { value: SittingKind; key: string }[];   // sangha.sittings.kind.<value>
export const MODES: { value: Mode; key: string }[];                  // sangha.sittings.mode.<value>  (shared with events)
export function SittingCardView(p: { s: SittingCard; lang: Lang; onOpen: () => void; showCircle?: boolean }): JSX.Element;   // ./sangha-sitting-card
export function SittingScreen(p: ScreenProps): JSX.Element;         // ./sangha-screen-sitting; p.id = sitting id
export function SittingNewSheet(p: { open: boolean; onClose: () => void; circle: CircleCard; onCalled: (id: string) => void;
  overlayEl: HTMLElement | null; lang: Lang }): JSX.Element | null;   // ./sangha-sitting-new-sheet

// ./sangha-events                                                       (Task 5)
export const SANGHA_EVENTS: {
  near(): EventCard[];  one(id: string): EventCard | undefined;
  refresh(): Promise<Result>;                               // apiEventsNear(SANGHA_ME.pos(), 50); onReturn(refresh)
  fetchOne(id: string): Promise<Result<EventCard>>;
  subscribe(fn: () => void): () => void;
};
export const EVENT_KINDS: { value: EventKind; key: string }[];       // sangha.events.kind.<value>
export function EventCardView(p: { e: EventCard; lang: Lang; onOpen: () => void }): JSX.Element;   // ./sangha-event-card
export function EventsScreen(p: ScreenProps): JSX.Element;          // ./sangha-screen-events
export function EventScreen(p: ScreenProps): JSX.Element;           // ./sangha-screen-event; p.id = event id
export function EventNewSheet(p: { open: boolean; onClose: () => void; onPosted: (id: string) => void; overlayEl: HTMLElement | null; lang: Lang;
  circle?: CircleCard; place?: PlaceCard; edit?: EventCard }): JSX.Element | null;   // ./sangha-event-new-sheet; edit = the poster changing it

// ./sangha-places                                                       (Task 6)
export const SANGHA_PLACES: {
  near(): PlaceCard[];  one(id: string): PlaceCard | undefined;
  refresh(kind?: PlaceKind | null): Promise<Result>;        // apiPlacesNear(SANGHA_ME.pos(), 30, kind); onReturn(refresh)
  fetchOne(id: string): Promise<Result<PlaceCard>>;
  subscribe(fn: () => void): () => void;
};
export const PLACE_KINDS: { value: PlaceKind; key: string }[];       // sangha.places.kind.<value>
export function PlaceCardView(p: { pl: PlaceCard; lang: Lang; onOpen: () => void }): JSX.Element;   // ./sangha-place-card
export function PlacesScreen(p: ScreenProps): JSX.Element;          // ./sangha-screen-places
export function PlaceScreen(p: ScreenProps): JSX.Element;           // ./sangha-screen-place; p.id = place id
export function PlaceNewSheet(p: { open: boolean; onClose: () => void; onAdded: (id: string) => void; overlayEl: HTMLElement | null; lang: Lang;
  kind?: PlaceKind; edit?: PlaceCard }): JSX.Element | null;         // ./sangha-place-new-sheet
export function PlacePickSheet(p: { open: boolean; onClose: () => void; onPick: (pl: PlaceCard) => void; overlayEl: HTMLElement | null; lang: Lang;
  kind?: PlaceKind | null }): JSX.Element | null;                   // ./sangha-place-pick-sheet; nearby list + name search; used by circle, sitting and event sheets
export function ReviewSheet(p: { open: boolean; onClose: () => void; place: PlaceCard; mine?: ReviewCard | null; onSaved: () => void;
  overlayEl: HTMLElement | null; lang: Lang }): JSX.Element | null;  // ./sangha-review-sheet
export function ReportSheet(p: { open: boolean; onClose: () => void; kind: ReportKind; id: string; overlayEl: HTMLElement | null; lang: Lang }): JSX.Element | null;
                                                                    // ./sangha-report-sheet
export function ReportRow(p: { kind: ReportKind; id: string; lang: Lang; overlayEl: HTMLElement | null }): JSX.Element;
                                                                    // ./sangha-report-sheet; a Row "Report this" that owns its own ReportSheet
export function HideRow(p: { kind: HideKind; id: string; hidden: boolean; lang: Lang; onChanged: () => void }): JSX.Element | null;
                                                                    // ./sangha-report-sheet; renders only when SANGHA_AUTH.isAdmin() is true; calls apiSetHidden

// ./sangha-admin                                                        (Task 7)
export function AdminScreen(p: ScreenProps): JSX.Element;           // ./sangha-screen-admin

// ./sangha-screen-home                                                  (Task 8)
export function HomeScreen(p: ScreenProps): JSX.Element;
```

---

## Task 1 — Scaffold

Creates:
`package.json`, `vite.config.ts`, `index.html`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `netlify.toml`, `.gitignore`, `README.md`, `.claude/launch.json`,
`public/fonts/**`, `public/fonts/google/**`, `public/icons/*`, `public/favicon.svg`, `public/stuti-gazetteer.js` (copied, plus `nearest()`), `public/catalogue.json`, `tools/catalogue-build.mjs`,
`src/main.tsx`, `src/sangha-tokens.css`, `src/sangha-shell.css`, `src/sangha-supabase.ts`, `src/sangha-api.ts`, `src/sangha-auth.ts`, `src/sangha-i18n.ts`, `src/sangha-store.ts`, `src/sangha-gaz.ts`, `src/sangha-catalogue.ts`, `src/sangha-icons.tsx`, `src/sangha-ui.tsx`, `src/sangha-app.tsx`, `src/sangha-routes.tsx` (stub version), `src/sangha-notyet.tsx` (a plain placeholder screen used only by the stub routes).

- `package.json`: copy `stuti-app/package.json`, name `sangha-app`, remove every `@capacitor/*` and `@capacitor-community/*` dependency and the `sweep` script; keep react, react-dom, @supabase/supabase-js, vite, @vitejs/plugin-react, vite-plugin-pwa, typescript, oxlint, @types/*. Drop playwright. Add script `"catalogue": "node tools/catalogue-build.mjs"`. Run `npm install`.
- `vite.config.ts`: react + VitePWA (registerType autoUpdate, injectRegister null, inline manifest: name "Sangha", short_name "Sangha", background and theme `#FAF5EB` (the manifest is the one place a hex is allowed), icons from `public/icons`), `workbox.globIgnores: ['stuti-gazetteer.js']`, `navigateFallbackDenylist: [/^\/legal\//]`, `maximumFileSizeToCacheInBytes: 6 * 1024 * 1024`.
- `index.html`: copy Anushtaanam's; title "Sangha · सङ्घ"; keep `viewport-fit=cover`, both theme-color metas, `<link rel="stylesheet" href="/fonts/google/fonts.css">`; no request to fonts.googleapis.com.
- `tsconfig*.json`: copy from stuti-app unchanged.
- `netlify.toml`: `[build] command = "npm run build"`, `publish = "dist"`, `NODE_VERSION = "24"`; headers `/sw.js` `Cache-Control: no-cache` and `/manifest.webmanifest` content-type. A comment: the app routes by hash, no SPA fallback rule; deploy with `netlify deploy --prod --dir=dist`, never `--build`, only when asked.
- `.claude/launch.json` (inside community-app): entries `sangha-dev` (`npm run dev -- --port 5174 --strictPort`, port 5174) and `sangha-built` (`npm run preview -- --port 4176 --strictPort`, port 4176; 4173–4175 are Anushtaanam's).
- `public/`: copy `stuti-app/public/fonts` (including `google/`), `stuti-app/public/icons`, `favicon.svg`. Copy `stuti-gazetteer.js` and add to its returned object a `nearest(lat, lon)` function: parse every packed row once (same split as `search`), return the row with the smallest haversine distance as `{ name, lat, lon, admin, country, countryCode, tz }`. Icons are placeholders until a Sangha mark exists; say so in README.
- `tools/catalogue-build.mjs`: Node 24 strips types natively, but `stuti-data.ts` imports `./stotra-index-data` without an extension, which Node's loader refuses. So: copy `stuti-app/src/stuti-data.ts` and `stuti-app/src/stotra-index-data.ts` into `os.tmpdir()`, rewrite the one import to `./stotra-index-data.ts`, `import()` the copy, and write `public/catalogue.json` as `CatalogueText[]`: `id = h.deity + "/" + h.id` (the shape `#reader/<deity>/<hymn>` from `stuti-store.ts` `STUTI_ROUTE.target`), `title = { roman: h.title, deva: h.deva || h.title, telugu: h.tel || h.title }`, `deity = h.deity`, `hue = deityById[h.deity].hue`. Run it; commit the JSON. Header comment with the command.
- `src/sangha-tokens.css`: from `stuti-app/src/stuti.css`, copy verbatim: the `@font-face` and `@font-palette-values` rules, the first `:root` (fonts), the `[data-ui-lang="telugu"]` and `[data-ui-lang="deva"]` blocks, the second `:root` (radii, motion, frame), `:root, [data-theme="day"]`, `[data-theme="night"]`, and the `--deity-hue` block with its day/night accent derivation. Nothing else. Add the two root fallbacks from `stuti-app.css`: `--accent-soft: color-mix(in oklab, var(--gold) 22%, var(--surface)); --accent-ink: var(--gold-deep);` in a `:root` block placed before the theme blocks.
- `src/sangha-shell.css`: copy verbatim from `stuti.css` the reset (`*`, `html:has(.app)`, `body`, and `i, em, cite, var, dfn, address { font-style: normal; }` from `stuti-components.css`), `.stage`, `.app`, `.eyebrow`, `.display`, `.cta` (+night rule), `.ghost`, `.icon-btn`, `.view`, `.scroll`, the `[data-theme] .hymn-card` accent re-derivation; from `stuti-components.css` the `.viewport/.d-fwd/.d-back/.topbar/.topbar-title/.tabbar/.tab/.tab-on/.brandbar/.brand/.brand-name`, and the `.hymn-card*`, `.chip*`, `.pd-wrap/.pd-scrim/.pd-sheet/.pd-grip/.pd-x/.pd-body`, `.set-sect/.set-cap/.set-note/.set-body/.set-row*/.set-panel/.set-field*/.set-input/.set-opt*` blocks (grep the class names; copy each rule whole; keep the `.topbar { padding-top: 8px }` override from `stuti-app.css`). Then the Sangha-only rules, all sizes in rem, colours by token:
  `.tabbar-5 { grid-template-columns: repeat(5, 1fr); }`;
  `.sangha-card` (a `.hymn-card` variant: `padding: 14px 16px; flex-direction: column; align-items: stretch; gap: 4px`);
  `.sangha-answer { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }` with `.sangha-answer .ghost.on { background: var(--accent-soft); border-color: var(--accent); color: var(--accent-ink); }`;
  `.sangha-zone { font-size: 0.8125rem; color: var(--ink-faint); }`;
  `.sangha-meta { font-size: 0.875rem; color: var(--ink-soft); display: flex; flex-wrap: wrap; gap: 4px 10px; }`;
  `.sangha-who { display: flex; flex-wrap: wrap; gap: 6px; }` with `.sangha-who span` a small pill (`border: 1px solid var(--line); border-radius: 999px; padding: 4px 10px; font-size: 0.875rem;`);
  `.sangha-badge { display: inline-block; border-radius: 999px; padding: 2px 10px; font-size: 0.8125rem; background: var(--accent-soft); color: var(--accent-ink); }` and `.sangha-badge-caution { background: color-mix(in oklab, var(--caution) 18%, var(--surface)); color: var(--caution); }`;
  `.sangha-post { padding: 12px 0; border-bottom: 1px solid var(--line); }`, `.sangha-post-head { display: flex; justify-content: space-between; gap: 8px; font-size: 0.875rem; color: var(--ink-soft); }`, `.sangha-post-body { white-space: pre-wrap; overflow-wrap: anywhere; margin-top: 4px; }`;
  `.sangha-stars { display: inline-flex; gap: 2px; }` with `.sangha-stars button { background: none; border: 0; color: var(--line-2); padding: 4px; min-width: 44px; min-height: 44px; }` and `.sangha-stars button.on { color: var(--gold); }`;
  `.sangha-pill-row { display: flex; gap: 8px; flex-wrap: wrap; }`;
  `.sangha-link { color: var(--accent-ink); text-decoration: underline; overflow-wrap: anywhere; }`;
  `.sangha-switch[aria-checked="true"] { background: var(--accent-soft); border-color: var(--accent); color: var(--accent-ink); }`.
- `src/sangha-supabase.ts`: header comment as in `stuti-cloud-config.ts` ("no secret ever goes in this file"); the exports above; `sb()` creates the client once with `{ auth: { storageKey: SANGHA_STORAGE_KEY, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" } }`. `fail()` maps a PostgrestError to its `message` (a guard's raise text like "enough circles for one day" is already plain words), a `"PGRST116"` code to "Not found", a network failure to "The server could not be reached."
- `src/sangha-api.ts`: every function in the block above, each `try { const c = sb(); if (!c) return fail("not configured"); … return okv(data) } catch (e) { return fail(e) }`. One `TABLE_OF: Record<HideKind, string>` map for `apiSetHidden` and `apiReportTarget`. Names of other members come from a second select on `sangha_members` by `user_id in (...)` (`apiNames`), because there is no foreign key for PostgREST to embed through `auth.users`. `apiReportTarget` selects from the kind's own table (admins see hidden rows) and normalises: circle → name/about; post → title/body; reply → first 80 chars/body; sitting → title/note; event → title/about; place → name/about; review → `rating + " stars"`/body; member → name/town. The near functions compute `km` with `gazKm` on the client for display. `apiEventsByCircle` and `apiEventsByPlace` filter `starts_at >= now - 7 days`.
- `src/sangha-auth.ts`: module-level `session`, `snap`, `subs`; `shape(user)` reads `user_metadata.stuti_name || full_name || name || ""`; every method returns `Result`; `installSanghaAuth()` sets `session` from `getSession()` and `onAuthStateChange`, emitting after each.
- `src/sangha-i18n.ts`: the shell's strings: `sangha.tab.home/circles/events/places/me`, `sangha.back`, `sangha.onemoment`, `sangha.save`, `sangha.cancel`, `sangha.close`, `sangha.done`, `sangha.confirm` ("Tap again to confirm"), `sangha.online` ("Online"), `sangha.km` ("{km} km"), `sangha.former` ("A former member"), `sangha.hidden` ("Hidden"), `sangha.stopped` = "This screen stopped.", `sangha.openagain` = "Open again", `sangha.brand` = Sangha / सङ्घ / సంఘ, `sangha.notfound` = "This was not found. It may have been removed.", `sangha.mode.in_person/online/both` ("In person", "Online", "In person and online"). `t()` reads nothing from the DOM; `lang` is always passed.
- `src/sangha-store.ts`: as in the signatures; `SANGHA_PREFS` default `{ theme: "day", lang: "roman", uiScale: 1 }`; `SANGHA_SEEN` as specified.
- `src/sangha-gaz.ts`: as in the signatures; `gazSearch` maps `{ name, lat, lon, admin, country, countryCode, tz }` to `Town` (`cc = countryCode`); `gazLocate` calls `navigator.geolocation.getCurrentPosition` once with `{ enableHighAccuracy: false, maximumAge: 600000, timeout: 15000 }`, rounds to two decimals in the callback before any other variable holds the value, then `gazNearest`; a refusal returns `fail("Your browser did not share a position. Pick a town instead.")`.
- `src/sangha-catalogue.ts`: as in the signatures.
- `src/sangha-icons.tsx`: `Icon` copied from `stuti-icons.tsx` as the plain line-icon half only (no `pig2` miniatures; redraw `home`, `book`, `calendar` as simple paths); include every case in `IconName`; add `circle` (a ring of three dots), `person`, `eye`, `eye-off`, `star`, `flag`, `link`, `edit`, `trash`, `chat`, `users`, `phone` as simple paths.
- `src/sangha-ui.tsx`: the primitives above, each a thin wrapper over the copied classes. `Sheet` portals into `overlayEl` with `createPortal`, closes on scrim tap and on the `.pd-x`. `useLoad` wraps a load in state and re-runs it through `onReturn`. `Stars` renders five buttons.
- `src/sangha-app.tsx`: `App` holds `route` in state; `go(view, payload)` computes direction from a depth table (home/circles/events/places/me 0; circle, event, place, admin, myposts 1; thread, sitting 2), sets the route and `history.pushState({ __sangha: route }, "")`; `popstate` restores; `back()` goes to `route.from` or the tab root. During render it sets `document.documentElement.setAttribute("data-theme", prefs.theme)`, `data-ui-lang` = prefs.lang, and `style.fontSize = 16 * prefs.uiScale + "px"`. It reads `SANGHA_ROUTE.fromHash()` once at mount and on change, mapping a deep link to a route (`from` = the matching tab: circle/thread → circles, sitting → home, event → events, place → places, admin → me). It subscribes to `SANGHA_AUTH` and asks `gate(signedIn, joined, route)` from `./sangha-routes`; in the scaffold `joined` is passed as `true` (Task 10 wires `SANGHA_ME`). Shell JSX: `<div className="stage"><div className="app" data-screen-label={view}><div className={"viewport " + (dir === "fwd" ? "d-fwd" : "d-back")}>{body}</div>{showTabs && <nav className="tabbar tabbar-5">…</nav>}<div className="app-overlay" ref={setOverlayEl} /></div></div>`. Tabs show for every view but signin and join; the lit tab is the route's tab root. `SanghaBoundary` renders "This screen stopped." and an Open again button styled from tokens.
- `src/sangha-routes.tsx` (stub): `SCREENS` maps every view to `NotYetScreen` except `home`, which maps to a tiny inline component that shows the brand and the five tab names so the shell is visibly alive; `TABS` = home/circles/events/places/me with icons `home`/`circle`/`calendar`/`locate`/`person`; `gate` returns `"signin"` when signed out, else `route.view`.
- `src/sangha-notyet.tsx`: `Screen` + `Topbar(title)` + one `Note` "This screen is being built." Used by the stub only; Task 10 deletes it.
- `src/main.tsx`: imports `./sangha-tokens.css`, `./sangha-shell.css`, calls `installSanghaAuth()`, renders without StrictMode, registers `/sw.js` when `"serviceWorker" in navigator` and not localhost.

Verify: `npm run build` succeeds, `npm run preview` renders the shell in the browser with day and night themes and the five tab labels in all three languages (switch `SANGHA_PREFS` from the console); `gazSearch("hyde")` returns Hyderabad; `catalogueSearch("hanuman", "roman")` returns texts. Commit.

## Task 2 — Accounts: sign in, join, Me, My posts

Creates: `src/sangha-me.ts`, `src/sangha-screen-signin.tsx`, `src/sangha-screen-join.tsx`, `src/sangha-town-sheet.tsx`, `src/sangha-screen-me.tsx`, `src/sangha-screen-myposts.tsx`, `src/sangha-confirm-sheet.tsx`.
i18n prefixes: `sangha.auth.`, `sangha.join.`, `sangha.me.`, `sangha.myposts.`, `sangha.town.`.
Tables touched (through sangha-api only): `sangha_members`; rpcs `sangha_export_my_data`, `stuti_delete_my_account` (via SANGHA_AUTH).

- `sangha-me.ts`: cached member row (`sanghaStore("sangha-me", null)`); `join()` builds `MemberIn` from the `Town` (`town = t.name, admin = t.admin, cc = t.cc, lat/lon = round2, tz = t.tz, terms_v = SANGHA_TERMS_VERSION`), calls `apiJoin`, then `SANGHA_AUTH.rename(name)`; `load()` is called by the app after sign-in and sets `joined()`; `clear()` is called on sign-out. Subscribes to `SANGHA_AUTH` itself: when the user becomes null it clears. `nameOk` mirrors the server check so the Join button is off until the name passes.
- `sangha-screen-signin.tsx`: the wordmark (`sangha.brand` in `.display`), one email field, "We will send a code to this address.", a Send button; then the code field (`inputMode="numeric" autoComplete="one-time-code" maxLength={10}`, button enabled at six digits) with "We have sent a code to {email}. Type it here." and the one extra line: "The mail is headed Stuti. Anushtaanam and Sangha share one account." Errors as `Note`.
- `sangha-screen-join.tsx`: shown name (prefilled from `SANGHA_AUTH.get()?.name`; a caution `Note` when `!nameOk`), town row opening `TownSheet`, the sentence "Other members will see this name and your town. The town is kept to about a kilometre. Nothing else about you is stored.", a `Row` with `href` to `/legal/privacy.html` and one to `/legal/terms.html`, one `.cta` "Join" (off until name and town are set) that calls `SANGHA_ME.join` then `go("home")`. A Sign out `Row` for a person who signed into the wrong address.
- `sangha-town-sheet.tsx`: a `Sheet` with a search input; after three letters calls `gazSearch`; rows show name, `townLabel`; tapping calls `onPick` and closes; a first row "Use my position" with sub "Rounded to about a kilometre and matched to the nearest town" calling `gazLocate`; footer `Note` with `GAZ_CREDIT`.
- `sangha-confirm-sheet.tsx`: `Sheet` with title (`.display`), body text, a `.cta` (caution when `caution`) with `action`, and a `.ghost` Cancel.
- `sangha-screen-me.tsx`: `Screen name="me"`, `Topbar` without back; a `Panel` of `Row`s: Name (tap → inline `Input` + Save → `SANGHA_ME.rename`), Town (→ `TownSheet` → `SANGHA_ME.setTown`); a `Panel`: Theme (`Chips` day/night), Language (`Chips` from `SANGHA_L.langs`), Text size (`Chips` of the six scales); a `Panel`: "My posts" → `go("myposts")`, "Export my data" (calls `exportData`, downloads `sangha-data.json` via a Blob URL), "Sign out" (`SANGHA_AUTH.signOut` then `SANGHA_ME.clear`), "Delete account" (caution; `ConfirmSheet` body: "This removes your account from Anushtaanam and from Sangha: your circles, posts, answers, reviews and synced settings go with it. It cannot be undone." → `SANGHA_AUTH.deleteAccount`); when `SANGHA_AUTH.isAdmin()` resolves true, a `Row` "Admin" → `go("admin")`; an About `Note` with `GAZ_CREDIT`, a link to `ANUSHTAANAM_URL`, and links to `/legal/privacy.html` and `/legal/terms.html`.
- `sangha-screen-myposts.tsx`: `useLoad` over `apiMyPosts`, `apiMyReplies`, `apiMySittings`, `apiMyEvents`, `apiMyPlaces`, `apiMyReviews` (in one `Promise.all`); eyebrows Threads, Replies, Sittings, Events, Places, Reviews; each row a `Row` with the title (or first line) and `fmtAgo`, tapping → `go("thread" | "sitting" | "event" | "place", { id })` (a reply opens its thread by `post_id`; a review opens its place). Empty: "You have not written anything yet."

Imports from other tasks: none (Task 2 depends only on the scaffold).

## Task 3 — Circles and boards

Creates: `src/sangha-circles.ts`, `src/sangha-circle-card.tsx`, `src/sangha-screen-circles.tsx`, `src/sangha-screen-circle.tsx`, `src/sangha-circle-new-sheet.tsx`, `src/sangha-thread-card.tsx`, `src/sangha-screen-thread.tsx`, `src/sangha-thread-new-sheet.tsx`, `src/sangha-post-box.tsx`.
i18n prefixes: `sangha.circles.`, `sangha.board.`.
Tables (through sangha-api): `sangha_circles`, `sangha_circle_members`, `sangha_posts`, `sangha_replies`; views `sangha_circle_cards`, `sangha_post_cards`, `sangha_reply_cards`; rpcs `sangha_circles_near`, `sangha_recent_posts`.

- `sangha-circles.ts`: two caches (`sangha-circles-near`, `sangha-circles-mine`); `refresh()` reads `SANGHA_ME.pos()` and calls `apiCirclesNear(lat, lon, 30)` and `apiMyCircles()`; `onReturn(refresh)` at module load. `create()` → `apiCreateCircle`.
- `sangha-circle-card.tsx`: `.hymn-card.sangha-card` with name (`.hymn-card-title`), a `.sangha-meta` line: kind label (for temple/gosala the place name, for parayana the text title), `townLabel`, "{n} members", "{threads} threads"; a `Badge` "New replies" when `SANGHA_SEEN.unread(c.id, c.last_post_at)` and `c.mine`; next sitting via `fmtWhen(next_at)`; `km` when present.
- `sangha-screen-circles.tsx`: `Screen name="circles"`, `Topbar` without back, eyebrow "Yours" with `mine()` then "Near you" with `near()` (those not already mine), an `Empty` for each ("No circle near you yet. You could start the first."), a `.cta` "Start a circle" opening `CircleNewSheet`; on created, `go("circle", { id })`.
- `sangha-circle-new-sheet.tsx`: name, about (`TextArea`), `Chips` for kind (`CIRCLE_KINDS`); for temple/gosala a row "Choose from the directory" opening `PlacePickSheet` (kind fixed), showing the chosen place and its town (the server copies the town; one circle per place: when `place.circle_id` is set, show "This place already has a circle" and an Open button instead of Start); for parayana a search over `catalogueSearch` filling `text_id`/`text_title`, then `apiCirclesForText` and, for any hit with the same `town_key` as the member, a `Note` "This text already has a circle here" with an Open row (Start stays enabled); for locality and parayana a town row (defaults to the member's town; a tap opens `TownSheet`); "Start" button; the server's error text shown as is. `preset` prefills kind and place or text.
- `sangha-screen-circle.tsx`: loads `SANGHA_CIRCLES.fetchOne(id)`, `apiCircleMembers(id)`, `apiBoard(id)`, `apiSittingsByCircle(id)`, `apiEventsByCircle(id)` with `useLoad`; on mount calls `SANGHA_SEEN.mark(id)` once the board has loaded. Shows name, about, `townLabel`, what it is around: for a place a `Row` → `go("place", { id: place_id })`, for a text a `Row` "Open in Anushtaanam" (`readerLink`, `href`); `.sangha-who` of member names with "(host)" marked; Join / Leave `.ghost` (Leave is a `ConfirmButton`; a lone host sees "Hand over first" when others remain); eyebrow "Board" with `ThreadCardView` rows (pinned first with a `Badge` "Pinned") → `go("thread", { id })`, and for members a `.cta` "Start a thread" opening `ThreadNewSheet`; eyebrow "Sittings" with planned first (`SittingCardView`, `showCircle: false`), then held and cancelled, and for members a `.ghost` "Call a sitting" opening `SittingNewSheet`; eyebrow "Events" with `EventCardView` rows and for members "Post an event" opening `EventNewSheet({ circle })`; for a host: per member a `ConfirmButton` "Make host" (`apiSetRole`) and "Remove" (`apiRemoveMember`); `ReportRow kind="circle"`; `HideRow kind="circle"`. Back → `back()`.
- `sangha-thread-card.tsx`: `.hymn-card.sangha-card`: title, `.sangha-meta` with circle name when `showCircle`, `author_name || "A former member"`, "{replies} replies", `fmtAgo(last_reply_at)`.
- `sangha-thread-new-sheet.tsx`: title, body (`TextArea`), "Post" → `apiCreatePost`; on created `go("thread", { id })`.
- `sangha-screen-thread.tsx`: `useLoad` over `apiPost(id)` and `apiReplies(id)`; the first post as a `.sangha-post` with author, `fmtAgo`, body; replies in order, each `.sangha-post`; the author of a post or reply sees Edit (inline `TextArea` + Save) and Delete (`ConfirmButton`; the post's delete goes through `ConfirmSheet` with "Its replies go with it."); a host sees Pin / Unpin on the post; `ReportRow` on the post and a small `ReportRow` under each reply; `HideRow` on each for admins; at the bottom `PostBox` for members (`apiCreateReply` then reload). Title row shows the circle name, tappable → `go("circle", { id: circle_id })`.
- `sangha-post-box.tsx`: `PostBox(p: { onSend: (body: string) => Promise<Result<unknown>>; lang: Lang; placeholder: string })`: a `TextArea` and a Send `.cta`; clears on `ok`; shows error in a `Note`. (Exported for this task's own use only.)

Imports from other tasks: `SANGHA_ME` (Task 2), `TownSheet` (Task 2), `ConfirmSheet` (Task 2); `SittingCardView`, `SittingNewSheet` (Task 4); `EventCardView`, `EventNewSheet` (Task 5); `PlacePickSheet`, `ReportRow`, `HideRow` (Task 6).

## Task 4 — Sittings

Creates: `src/sangha-sittings.ts`, `src/sangha-sitting-card.tsx`, `src/sangha-screen-sitting.tsx`, `src/sangha-sitting-new-sheet.tsx`.
i18n prefix: `sangha.sittings.`.
Tables (through sangha-api): `sangha_sittings`, `sangha_rsvps`; view `sangha_sitting_cards`; rpc `sangha_upcoming`.

- `sangha-sittings.ts`: cache `sangha-sittings-upcoming`; `refresh()` → `apiUpcoming(SANGHA_ME.pos(), 50)`; `onReturn(refresh)` at module load. `SITTING_KINDS` and `MODES` as fixed.
- `sangha-sitting-card.tsx`: `.hymn-card.sangha-card`: title, optional circle name, `fmtWhen` line and a `.sangha-zone` second line from `fmtZone(s.starts_at, s.tz, lang)` when not null, place name or place words or "Online" (both: "{place} · Online"), "{coming} coming", my answer as a `.chip.chip-on` when set, `Badge` for held ("Held · {came} came") and cancelled (caution).
- `sangha-screen-sitting.tsx`: `useLoad` over `SANGHA_SITTINGS.fetchOne(id)`, `apiRsvps(id)`, `apiCircle(circle_id)` (for `host`); shows title, circle (tappable → `go("circle", …)`), kind, both times, mode; place (a directory place is a `Row` → `go("place", …)`) and link (`Row` with `href`, shown for online and both, with the caller's name beside it from `apiNames([created_by])`); text title with "Open in Anushtaanam" (`readerLink`); note; the `.sangha-answer` row of three `.ghost` buttons (lit when `my_answer` matches; tapping the lit one clears via `apiAnswer(id, null)`) only while planned; eyebrow "Coming" with names (then "Maybe"); for the caller or host while planned: "Mark held" (inline fields came and, for parayana, reached; disabled with the note "After it begins" until `starts_at <= now`; then `apiUpdateSitting(id, { status: "held", came, reached })`) and "Cancel" (`ConfirmButton` → status cancelled); when held/cancelled "Reopen" (status planned); `ReportRow kind="sitting"`; `HideRow kind="sitting"`.
- `sangha-sitting-new-sheet.tsx`: `Chips` kind; title; for parayana and pravachana a text search over `catalogueSearch` that fills `text_id`/`text_title` (prefilled from `circle.text_id/text_title` when the circle is a parayana circle); date and time inputs (`type="date"`, `type="time"`) → `toIso`; `tz = deviceTz()` shown as a note "Time in {tz}"; minutes (`Chips` 30/60/90/120/180); `Chips` mode from `MODES`; for in_person and both a place: a `Row` "Choose from the directory" (`PlacePickSheet`, prefilled with the circle's place when it has one) or a text field "Or a place in words" ("A name, never an address with a phone number"); for online and both an https link field; note; a `Switch` "Open to anyone in the Sangha" (sub: "Home shows it to people within 50 km"); "Call" button; server errors shown as is.

Imports from other tasks: `SANGHA_ME` (Task 2); `PlacePickSheet`, `ReportRow`, `HideRow` (Task 6).

## Task 5 — Events board

Creates: `src/sangha-events.ts`, `src/sangha-event-card.tsx`, `src/sangha-screen-events.tsx`, `src/sangha-screen-event.tsx`, `src/sangha-event-new-sheet.tsx`.
i18n prefix: `sangha.events.`.
Tables (through sangha-api): `sangha_events`; view `sangha_event_cards`; rpc `sangha_events_near`.

- `sangha-events.ts`: cache `sangha-events-near`; `refresh()` → `apiEventsNear(SANGHA_ME.pos(), 50)`; `onReturn(refresh)`. `EVENT_KINDS` as fixed (labels: Pravachanam, Visit of an ācārya, Utsava, Other).
- `sangha-event-card.tsx`: `.hymn-card.sangha-card`: title, `Badge` kind, `fmtWhen` and `fmtZone`, "to {fmtDay(ends_at)}" when set, place name or words or "Online", speaker when set, `.sangha-meta` "Posted by {author_name}" and the circle name or `townLabel`; `Badge` caution "Cancelled" when status is cancelled; `km` when present.
- `sangha-screen-events.tsx`: `Screen name="events"`, `Topbar` without back, the list from `near()` soonest first, dropping cancelled events older than seven days; `Empty` "Nothing is on the board near you yet. Post what you know of."; `.cta` "Post an event" → `EventNewSheet`; on posted `go("event", { id })`.
- `sangha-screen-event.tsx`: `useLoad` over `SANGHA_EVENTS.fetchOne(id)`; title, kind, both times, end day, speaker, about, mode, place (`Row` → place page when `place_id`) and link (`Row href`), "Filed under" the circle (`Row` → circle) or the locality; "Posted by"; for the poster: Edit (opens `EventNewSheet({ edit })`) and Cancel (`ConfirmButton` → `apiUpdateEvent(id, { status: "cancelled" })`), and "Restore" when cancelled; `ReportRow kind="event"`; `HideRow kind="event"`.
- `sangha-event-new-sheet.tsx`: `Chips` kind; title; speaker (optional); date and time → `toIso`, `tz = deviceTz()` noted; an optional end date; `Chips` mode (`MODES` from Task 4); for in_person/both a directory place (`PlacePickSheet`) or words; for online/both an https link; about (`TextArea`); "Filed under": `Chips` of the member's circles (`apiMyCircles()`) plus "My locality" (then town/admin/cc/lat/lon are sent from `SANGHA_ME.get()`; with a place or a circle they are left out and the server copies them); "Post" → `apiCreateEvent`, or `apiUpdateEvent` when `edit` is set; `circle` or `place` props preset the filing.

Imports from other tasks: `SANGHA_ME` (Task 2); `MODES` (Task 4); `PlacePickSheet`, `ReportRow`, `HideRow` (Task 6).

## Task 6 — Places directory, reviews, reports

Creates: `src/sangha-places.ts`, `src/sangha-place-card.tsx`, `src/sangha-screen-places.tsx`, `src/sangha-screen-place.tsx`, `src/sangha-place-new-sheet.tsx`, `src/sangha-place-pick-sheet.tsx`, `src/sangha-review-sheet.tsx`, `src/sangha-report-sheet.tsx`.
i18n prefixes: `sangha.places.`, `sangha.reviews.`, `sangha.report.`.
Tables (through sangha-api): `sangha_places`, `sangha_reviews`, `sangha_reports`; views `sangha_place_cards`, `sangha_review_cards`; rpc `sangha_places_near`; `apiSetHidden` on every kind.

- `sangha-places.ts`: cache `sangha-places-near` and the current kind filter in memory; `refresh(kind)` → `apiPlacesNear(SANGHA_ME.pos(), 30, kind)`; `onReturn(() => refresh(currentKind))`. `PLACE_KINDS` (Temple, Gośālā, Purohit).
- `sangha-place-card.tsx`: `.hymn-card.sangha-card`: name, `Badge` kind, `Stars value=rating` read-only with "{reviews} reviews" (or "No reviews yet"), `townLabel`, deity when set, `km`, a `Badge` "Has a circle" when `circle_id`.
- `sangha-screen-places.tsx`: `Screen name="places"`, `Topbar` without back; `Chips` kind filter (All + the three) → `refresh(kind)`; a search `Input` that, from three letters, shows `apiPlacesSearch(q, kind)` instead of the near list; cards → `go("place", { id })`; `Empty` "No {kind} is listed near you yet. Add one you know."; `.cta` "Add a place" → `PlaceNewSheet`; on added `go("place", { id })`.
- `sangha-screen-place.tsx`: `useLoad` over `SANGHA_PLACES.fetchOne(id)`, `apiReviews(id)`, `apiSittingsByPlace(id)`, `apiEventsByPlace(id)`; name, kind, deity, about, address, link (`Row href`), for a purohit the phone as a `Row` with `href="tel:…"` and the line "Listed by a member, not by the purohit" (the server already withholds the phone from anyone not joined); the circle: `Row` "Open the circle" when `circle_id`, else `.ghost` "Start a circle for this place" → `CircleNewSheet({ preset: { kind: place.kind === "purohit" ? "locality" : place.kind, place } })` (a purohit has no circle kind of its own; the preset falls back to a locality circle in the place's town); eyebrow "Reviews" with `Stars` average and count, each review as a `.sangha-post` (author, town, `fmtAgo`, stars, body; the author sees Edit → `ReviewSheet({ mine })` and Delete; `ReportRow kind="review"` and `HideRow kind="review"` on each); a `.cta` "Write a review" (or "Change my review" when `my_rating`) → `ReviewSheet`; eyebrow "Sittings here" and "Events here" with `SittingCardView` / `EventCardView`, and `.ghost` "Post an event here" → `EventNewSheet({ place })`; for the adder: Edit → `PlaceNewSheet({ edit })`; `ReportRow kind="place"`; `HideRow kind="place"`.
- `sangha-place-new-sheet.tsx`: `Chips` kind (fixed when `kind` or `edit` is given); name; deity (temple only); about (`TextArea`; the note says "Timings, and for a purohit the languages and rites served, go here"); address (words); for a purohit an optional phone (`inputMode="tel"`, note "Shown only to signed-in members of the Sangha"); https link; town row (defaults to the member's town; `TownSheet`); "Add" → `apiCreatePlace` or `apiUpdatePlace`; server errors as is.
- `sangha-place-pick-sheet.tsx`: `Sheet` with the near list for `kind` (from `apiPlacesNear(SANGHA_ME.pos(), 50, kind)`) and a search `Input` over `apiPlacesSearch`; rows show name, kind, `townLabel`; tap → `onPick` and close; a footer `Note` "Not listed? Add it under Places first."
- `sangha-review-sheet.tsx`: `Stars` (1 to 5, required), body (`TextArea`), the sentence "Your name will be shown with this review. A review is for a service you received, not for what you have heard." (for a purohit; for others "Your name will be shown with this review."), "Save" → `apiUpsertReview` then `onSaved` and close.
- `sangha-report-sheet.tsx`: `ReportSheet`: a `TextArea` ("What is wrong, in a few words.") and "Send" → `apiReport`; after sending "Thank you. An admin will look at it." and Close. `ReportRow`: a `Row` labelled "Report this" (caution) that opens its own `ReportSheet`. `HideRow`: asks `SANGHA_AUTH.isAdmin()` once; renders nothing until true; then a `Row` "Hide from everyone" / "Show again" (caution) → `apiSetHidden(kind, id, !hidden)` then `onChanged()`.

Imports from other tasks: `SANGHA_ME`, `TownSheet` (Task 2); `CircleNewSheet` (Task 3); `SittingCardView` (Task 4); `EventCardView`, `EventNewSheet` (Task 5).

## Task 7 — Admin

Creates: `src/sangha-admin.ts`, `src/sangha-screen-admin.tsx`.
i18n prefix: `sangha.admin.`.
Tables (through sangha-api): `sangha_reports` (view `sangha_report_cards`), `sangha_mod_log`, `sangha_members` (trust), `sangha_circle_members` (removal), every card view where hidden; `apiSetHidden`, `apiReportTarget`.

- `sangha-admin.ts`: `SANGHA_ADMIN` (used only by this task's screen): `reports(status)`, `close(id, note)`, `reopen(id)`, `target(kind, id)`, `hide(kind, id, on)`, `setTrust`, `members(q)`, `removeMember(circleId, userId)`, `circleMembers(circleId)`, `hidden()`, `log()` — each a thin call into sangha-api.
- `sangha-screen-admin.tsx`: `Screen name="admin"`; if `SANGHA_AUTH.isAdmin()` resolves false, a `Note` "This screen is for the admins." and nothing else. Sections: eyebrow "Open reports" (newest first): each report shows the reporter's name, `fmtAgo`, kind, the reason, and the target inline from `apiReportTarget` (title and body, `Badge` "Hidden" when hidden, "Removed" when null), with buttons Open (→ `go` to the target's screen: circle/thread/sitting/event/place; a reply opens its thread; a review opens its place; a member opens nothing), Hide / Show (`apiSetHidden`), and Close (an optional note `Input` + `apiUpdateReport(id, { status: "closed", note })`); a toggle to show closed reports with Reopen. Eyebrow "Hidden now": every hidden item from `apiHiddenAll()` with a Show button. Eyebrow "Members": a search `Input` → `apiMembersSearch`, rows with name, `townLabel`, trust and a `ConfirmButton` Suspend / Reinstate (`apiSetTrust`); under a member, "Circles" is not available server-side by user, so instead an eyebrow "Remove from a circle": a circle id or name search (`apiCirclesNear` is positional, so use `apiMyCircles` plus a paste field for a circle id from a report) → `apiCircleMembers` → per member a `ConfirmButton` "Remove" (`apiRemoveMember`). Eyebrow "Log": the last 50 `ModLine`s (`fmtWhen(at)`, action, kind, shortened id, note).

Imports from other tasks: `SANGHA_ME` (Task 2) for `pos()`; everything else from the scaffold.

## Task 8 — Home

Creates: `src/sangha-screen-home.tsx`.
i18n prefix: `sangha.home.`.
Tables (through sangha-api): rpcs `sangha_recent_posts`, `sangha_upcoming`, `sangha_events_near`, `sangha_places_near` (through the feature stores where they exist).

- `Screen name="home"`, a brand bar (`.brandbar` with `.brand-name.display` showing `sangha.brand` and a right `.icon-btn` cog → `go("me")`); the heading is `townLabel(SANGHA_ME.get())` in `.display` with a `Row` "Change locality" → `TownSheet` → `SANGHA_ME.setTown` then refresh everything; greeting "Namaste, {name}". Sections, each with a small "See all" row to its tab: eyebrow "On the boards" with `apiRecentPosts(10)` as `ThreadCardView` (`showCircle: true`) → `go("thread", { id })` (empty: "Join a circle and the talk appears here."); eyebrow "Coming up" with `SANGHA_SITTINGS.upcoming()` as `SittingCardView` (`showCircle: true`) → `go("sitting", { id })`; eyebrow "On the board" with the first five of `SANGHA_EVENTS.near()` as `EventCardView` → `go("event", { id })`; eyebrow "Near you" with the first five of `SANGHA_PLACES.near()` as `PlaceCardView` → `go("place", { id })`; when everything is empty one `Empty` "Nothing is near you yet. Start a circle for your locality." with action → `go("circles")`. Calls `SANGHA_CIRCLES.refresh()`, `SANGHA_SITTINGS.refresh()`, `SANGHA_EVENTS.refresh()`, `SANGHA_PLACES.refresh()` on mount; `useLoad` re-runs on return.

Imports from other tasks: `SANGHA_ME`, `TownSheet` (Task 2); `SANGHA_CIRCLES`, `ThreadCardView` (Task 3); `SANGHA_SITTINGS`, `SittingCardView` (Task 4); `SANGHA_EVENTS`, `EventCardView` (Task 5); `SANGHA_PLACES`, `PlaceCardView` (Task 6).

## Task 9 — Server side: RLS tests, dashboard steps, legal pages

Creates: `supabase/rls-tests.sql`, `docs/BACKEND.md`, `public/legal/privacy.html`, `public/legal/terms.html`, `public/legal/legal.css`.
(`supabase/schema.sql` already exists; read it, do not edit it. If you find a fault, write it in `docs/BACKEND.md` under "Schema notes" for the owner.)

- `supabase/rls-tests.sql`: a script for the SQL editor, inside a transaction that is rolled back, as `set local role authenticated; set local request.jwt.claims = '{"sub":"<uuid-a>","role":"authenticated"}';` blocks with two placeholder uuids the owner replaces by two real test accounts. Cover, as `do $$ … assert … $$` blocks or selects with the expected count in a comment: (1) an account with no member row sees zero rows of every table; (2) A joins, starts a circle and is its host; the sixth circle in a day raises; (3) B joins the circle as member, cannot insert role host, cannot hide the circle (raises); an admin can and a log line appears; (4) B posts a thread and a reply; `last_reply_at` moves; B cannot pin; A (host) can; B cannot edit A's post; (5) a closed sitting of A's circle is invisible to a non-member; an open one is visible; held before `starts_at` raises; held without `came` raises; an online sitting without a link raises; (6) B answers coming; B cannot answer a cancelled sitting; (7) a place with a phone on a temple loses the phone; a purohit keeps it; a review by B; a second review by B upserts rather than duplicates; (8) an event with neither place nor circle nor town raises; one with a place copies its town; (9) a report by B is seen by B and an admin, not by A; closing it stamps `closed_by`; (10) a name with `@` or a body with a ten-digit run is refused; (11) a suspended A sees nothing and cannot update; (12) deleting A's `auth.users` row (run as postgres) leaves the circle with B as host, no orphan rsvps, and `created_by` null on A's posts.
- `docs/BACKEND.md`: run order (Anushtaanam schema first, then this one); the sign-in needs no redirect URL; the mailer is shared and rate limited, so custom SMTP before an invite wave; how to seed an admin (`insert into public.stuti_admins (user_id, note) values ('<uuid>', 'owner')`); how to run the RLS tests with two real accounts; the second Netlify site and its deploy command; what the merge changes on the server (nothing); the "schema overrides spec" list from this plan, so the owner knows what the client does not do.
- `public/legal/privacy.html`, `terms.html`, `legal.css`: plain HTML pages in the house voice (no app shell, system fonts fine, no italics; copy the structure of `stuti-app/public/legal/`), stating in plain words what is stored (name, town to about a kilometre, circles joined, what was written: threads, replies, sittings, answers, events, places, reviews, reports), what is never stored, who sees it (joined members only; a purohit's phone to joined members only), how to export and delete, that admins may hide content and suspend a member and that every such act is logged, that a review names its author, that the account is shared with Anushtaanam, the GeoNames credit, and the support address used by Anushtaanam (copy it from `stuti-app/public/legal/`). Version 1, dated 26 December 2026.

## Task 10 — Integration and verification (after Tasks 1–9)

Creates: `docs/HANDOFF.md`. Rewrites: `src/sangha-routes.tsx` (the one exception). Deletes: `src/sangha-notyet.tsx`.

- `sangha-routes.tsx`: import every screen by the fixed names and fill `SCREENS` (signin → SigninScreen, join → JoinScreen, home → HomeScreen, circles → CirclesScreen, circle → CircleScreen, thread → ThreadScreen, sitting → SittingScreen, events → EventsScreen, event → EventScreen, places → PlacesScreen, place → PlaceScreen, me → MeScreen, myposts → MyPostsScreen, admin → AdminScreen); `TABS` as in the stub; `gate()` returns `signin` when signed out, `join` when `joined === false`, otherwise the route's view. In `sangha-app.tsx`, replace the scaffold's `joined = true` with `SANGHA_ME.joined()` (subscribe to `SANGHA_ME`), and call `SANGHA_ME.load()` once whenever `SANGHA_AUTH` reports a user and `joined()` is null. Every such edit is listed in HANDOFF.md.
- Run `npm run typecheck`, `npm run lint`, `npm run build`; fix type errors in any file (this task may touch any file to fix an integration error, and lists every edit). Add any CSS class the handoff notes asked for to `sangha-shell.css`.
- Serve `dist` (`sangha-built` launch entry) and walk the loop in the browser against the real project with a test account: sign in, join (pick a town; try Use my position), start a locality circle, start a thread, reply, call a sitting (both modes), answer, mark held, add a temple, start its circle from the place page, review it, post an event filed under the circle, report something, open Admin (if the test account is in `stuti_admins`) and hide/show it, export data, change locality, night theme, Telugu and Hindi, deep links `#sangha/circle/<id>` and `#sangha/thread/<id>` on a fresh load, back button, sign out → sign-in screen. Check the console is clean.
- Do not deploy. Commit. `docs/HANDOFF.md`: what works, what was not verified, the one-line question for the owner (whether to create the Netlify site and publish).
