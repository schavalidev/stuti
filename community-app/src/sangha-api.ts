/* ============================================================
   SANGHA — the one seam to the server
   The only module in the app that knows a table, view or rpc name, and
   (with sangha-auth) the only one that calls sb(). Every function returns
   Promise<Result<T>> and never throws; a guard's raise text comes back as
   the error, in the plain words the schema wrote it in.

   Row types mirror supabase/schema.sql; card types mirror its views.
   Names of other members come from a second select on sangha_member_cards
   (name and town only; the whole row is one's own or the admins'):
   there is no foreign key PostgREST could embed through auth.users.
   ============================================================ */
import type { SupabaseClient } from "@supabase/supabase-js";
import { sb, fail, okv, type Result } from "./sangha-supabase";
import { gazKm } from "./sangha-gaz";

/* ---- row and card types ---- */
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
export type CircleMember = { circle_id: string; user_id: string; role: "host" | "member"; joined_at: string; name: string };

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
export type Rsvp = { sitting_id: string; user_id: string; answer: Answer; updated_at: string; name: string };

export type EventKind = "pravachana" | "visit" | "utsava" | "other";
export type EventRow = { id: string; created_by: string | null; circle_id: string | null; place_id: string | null; kind: EventKind; title: string;
  about: string; speaker: string; starts_at: string; ends_at: string | null; tz: string; mode: Mode; place: string | null; link: string | null;
  town: string; admin: string; cc: string; town_key: string; lat: number; lon: number; status: "planned" | "cancelled"; hidden: boolean;
  created_at: string; updated_at: string };
export type EventCard = EventRow & { author_name: string | null; circle_name: string | null; place_name: string | null; place_kind: PlaceKind | null; km?: number };
export type EventIn = { kind: EventKind; title: string; about: string; speaker: string; starts_at: string; ends_at?: string | null; tz: string; mode: Mode;
  place?: string | null; place_id?: string | null; link?: string | null; circle_id?: string | null;
  town?: string; admin?: string; cc?: string; lat?: number; lon?: number };

export type ReviewRow = { id: string; place_id: string; user_id: string; rating: number; body: string; hidden: boolean; created_at: string; updated_at: string };
export type ReviewCard = ReviewRow & { author_name: string; author_town: string; place_name: string; place_kind: PlaceKind };

export type ReportKind = "member" | "circle" | "post" | "reply" | "sitting" | "event" | "place" | "review";
export type HideKind = Exclude<ReportKind, "member">;
export type ReportRow = { id: string; reporter_id: string | null; target_kind: ReportKind; target_id: string; reason: string;
  status: "open" | "closed"; note: string; closed_by: string | null; closed_at: string | null; created_at: string; updated_at: string };
export type ReportCard = ReportRow & { reporter_name: string | null; closed_by_name: string | null };
export type ReportTarget = { kind: ReportKind; id: string; title: string; body: string; hidden: boolean; circle_id: string | null; user_id: string | null; trust: Trust | null };
export type ModLine = { id: number; at: string; admin_id: string | null; action: string; target_kind: string; target_id: string; note: string };
export type HiddenAll = { circles: CircleCard[]; posts: PostCard[]; replies: ReplyCard[]; sittings: SittingCard[]; events: EventCard[]; places: PlaceCard[]; reviews: ReviewCard[] };

/* ---- plumbing ---- */
type Q<T> = PromiseLike<{ data: T | null; error: unknown }>;

/* one shape for every call: client or "not configured", the query, the error or the data */
async function run<T>(q: (c: SupabaseClient) => Q<T>): Promise<Result<T>> {
  try {
    const c = sb(); if (!c) return fail("not configured");
    const { data, error } = await q(c);
    if (error) return fail(error);
    return okv(data as T);
  } catch (e) { return fail(e); }
}
const rows = <T,>(q: (c: SupabaseClient) => Q<T[]>) => run<T[]>(async (c) => { const r = await q(c); return { data: r.data || [], error: r.error }; });
const done = (q: (c: SupabaseClient) => Q<unknown>) => run<void>(async (c) => { const r = await q(c); return { data: undefined, error: r.error }; });
const newId = (q: (c: SupabaseClient) => Q<{ id: string }>) => run<string>(async (c) => { const r = await q(c); return { data: r.data ? r.data.id : null, error: r.error }; });

async function myId(c: SupabaseClient): Promise<string | null> {
  const { data } = await c.auth.getSession();
  return data.session ? data.session.user.id : null;
}

const since7 = () => new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString();
const withKm = <T extends { lat: number; lon: number; km?: number }>(lat: number, lon: number, list: T[]) =>
  list.map((x) => ({ ...x, km: gazKm(lat, lon, Number(x.lat), Number(x.lon)) }));

/* the table behind each kind; reports name a kind, admins hide by it */
const TABLE_OF: Record<HideKind, string> = {
  circle: "sangha_circles", post: "sangha_posts", reply: "sangha_replies", sitting: "sangha_sittings",
  event: "sangha_events", place: "sangha_places", review: "sangha_reviews",
};

/* ---- members ---- */
export function apiMe(): Promise<Result<Member | null>> {
  return run<Member | null>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: null, error: null };
    return c.from("sangha_members").select("*").eq("user_id", uid).maybeSingle<Member>();
  });
}
export function apiJoin(m: MemberIn): Promise<Result<Member>> {
  return run<Member>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: null, error: "not signed in" };
    return c.from("sangha_members").upsert({ ...m, user_id: uid }, { onConflict: "user_id" }).select("*").single<Member>();
  });
}
export function apiUpdateMe(patch: Partial<Pick<Member, "name" | "town" | "admin" | "cc" | "lat" | "lon" | "tz">>): Promise<Result<Member>> {
  return run<Member>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: null, error: "not signed in" };
    return c.from("sangha_members").update(patch).eq("user_id", uid).select("*").single<Member>();
  });
}
export async function apiNames(ids: string[]): Promise<Result<Record<string, string>>> {
  const uniq = Array.from(new Set(ids.filter(Boolean)));
  if (!uniq.length) return okv({});
  const r = await rows<{ user_id: string; name: string }>((c) => c.from("sangha_member_cards").select("user_id,name").in("user_id", uniq));
  if (!r.ok) return r;
  const out: Record<string, string> = {};
  for (const m of r.data) out[m.user_id] = m.name;
  return okv(out);
}
export function apiMembersSearch(q: string, limit = 30): Promise<Result<Member[]>> {
  return rows<Member>((c) => c.from("sangha_members").select("*").ilike("name", "%" + q.trim() + "%").order("name").limit(limit));
}
export function apiSetTrust(userId: string, trust: Trust): Promise<Result> {
  return done((c) => c.from("sangha_members").update({ trust }).eq("user_id", userId));
}
export function apiExportMyData(): Promise<Result<unknown>> {
  return run<unknown>((c) => c.rpc("sangha_export_my_data"));
}

/* ---- hide (admins) ---- */
export function apiSetHidden(kind: HideKind, id: string, hidden: boolean): Promise<Result> {
  return done((c) => c.from(TABLE_OF[kind]).update({ hidden }).eq("id", id));
}

/* ---- circles ---- */
export async function apiCirclesNear(lat: number, lon: number, km = 30): Promise<Result<CircleCard[]>> {
  const r = await rows<CircleCard>((c) => c.rpc("sangha_circles_near", { p_lat: lat, p_lon: lon, p_km: km }));
  return r.ok ? okv(withKm(lat, lon, r.data)) : r;
}
export function apiMyCircles(): Promise<Result<CircleCard[]>> {
  return rows<CircleCard>((c) => c.from("sangha_circle_cards").select("*").eq("mine", true).eq("hidden", false)
    .order("last_post_at", { ascending: false, nullsFirst: false }));
}
export function apiCircle(id: string): Promise<Result<CircleCard>> {
  return run<CircleCard>((c) => c.from("sangha_circle_cards").select("*").eq("id", id).single<CircleCard>());
}
export function apiCircleByPlace(placeId: string): Promise<Result<CircleCard | null>> {
  return run<CircleCard | null>((c) => c.from("sangha_circle_cards").select("*").eq("place_id", placeId).maybeSingle<CircleCard>());
}
export function apiCirclesForText(textId: string): Promise<Result<CircleCard[]>> {
  return rows<CircleCard>((c) => c.from("sangha_circle_cards").select("*").eq("text_id", textId).eq("hidden", false).order("created_at"));
}
export function apiCreateCircle(c0: CircleIn): Promise<Result<string>> {
  return newId((c) => c.from("sangha_circles").insert(c0).select("id").single<{ id: string }>());
}
export function apiUpdateCircle(id: string, patch: { name?: string; about?: string }): Promise<Result> {
  return done((c) => c.from("sangha_circles").update(patch).eq("id", id));
}
export async function apiCircleMembers(id: string): Promise<Result<CircleMember[]>> {
  const r = await rows<Omit<CircleMember, "name">>((c) => c.from("sangha_circle_members").select("circle_id,user_id,role,joined_at").eq("circle_id", id));
  if (!r.ok) return r;
  const names = await apiNames(r.data.map((m) => m.user_id));
  if (!names.ok) return names;
  const list = r.data.map((m) => ({ ...m, name: names.data[m.user_id] || "" }));
  list.sort((a, b) => (a.role === b.role ? a.joined_at.localeCompare(b.joined_at) : a.role === "host" ? -1 : 1));
  return okv(list);
}
export function apiJoinCircle(id: string): Promise<Result> {
  return done((c) => c.from("sangha_circle_members").insert({ circle_id: id }));
}
export function apiLeaveCircle(id: string): Promise<Result> {
  return run<void>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: undefined, error: "not signed in" };
    const r = await c.from("sangha_circle_members").delete().eq("circle_id", id).eq("user_id", uid);
    return { data: undefined, error: r.error };
  });
}
export function apiRemoveMember(circleId: string, userId: string): Promise<Result> {
  return done((c) => c.from("sangha_circle_members").delete().eq("circle_id", circleId).eq("user_id", userId));
}
export function apiSetRole(circleId: string, userId: string, role: "host" | "member"): Promise<Result> {
  return done((c) => c.from("sangha_circle_members").update({ role }).eq("circle_id", circleId).eq("user_id", userId));
}

/* ---- board ---- */
export function apiBoard(circleId: string): Promise<Result<PostCard[]>> {
  return rows<PostCard>((c) => c.from("sangha_post_cards").select("*").eq("circle_id", circleId).eq("hidden", false)
    .order("pinned", { ascending: false }).order("last_reply_at", { ascending: false }));
}
export function apiRecentPosts(limit = 30): Promise<Result<PostCard[]>> {
  return rows<PostCard>((c) => c.rpc("sangha_recent_posts", { p_limit: limit }));
}
export function apiPost(id: string): Promise<Result<PostCard>> {
  return run<PostCard>((c) => c.from("sangha_post_cards").select("*").eq("id", id).single<PostCard>());
}
export function apiCreatePost(circleId: string, title: string, body: string): Promise<Result<string>> {
  return newId((c) => c.from("sangha_posts").insert({ circle_id: circleId, title, body }).select("id").single<{ id: string }>());
}
export function apiUpdatePost(id: string, patch: { title?: string; body?: string; pinned?: boolean }): Promise<Result> {
  return done((c) => c.from("sangha_posts").update(patch).eq("id", id));
}
export function apiDeletePost(id: string): Promise<Result> {
  return done((c) => c.from("sangha_posts").delete().eq("id", id));
}
export function apiReplies(postId: string): Promise<Result<ReplyCard[]>> {
  return rows<ReplyCard>((c) => c.from("sangha_reply_cards").select("*").eq("post_id", postId).eq("hidden", false).order("created_at"));
}
export function apiCreateReply(postId: string, body: string): Promise<Result<string>> {
  return newId((c) => c.from("sangha_replies").insert({ post_id: postId, body }).select("id").single<{ id: string }>());
}
export function apiUpdateReply(id: string, body: string): Promise<Result> {
  return done((c) => c.from("sangha_replies").update({ body }).eq("id", id));
}
export function apiDeleteReply(id: string): Promise<Result> {
  return done((c) => c.from("sangha_replies").delete().eq("id", id));
}
export function apiMyPosts(): Promise<Result<PostCard[]>> {
  return rows<PostCard>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: [], error: null };
    return c.from("sangha_post_cards").select("*").eq("created_by", uid).order("created_at", { ascending: false });
  });
}
export function apiMyReplies(): Promise<Result<ReplyCard[]>> {
  return rows<ReplyCard>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: [], error: null };
    return c.from("sangha_reply_cards").select("*").eq("created_by", uid).order("created_at", { ascending: false });
  });
}

/* ---- sittings ---- */
export function apiUpcoming(lat: number, lon: number, km = 50): Promise<Result<SittingCard[]>> {
  return rows<SittingCard>((c) => c.rpc("sangha_upcoming", { p_lat: lat, p_lon: lon, p_km: km }));
}
export function apiSittingsByCircle(circleId: string): Promise<Result<SittingCard[]>> {
  return rows<SittingCard>((c) => c.from("sangha_sitting_cards").select("*").eq("circle_id", circleId).eq("hidden", false).order("starts_at"));
}
export function apiSittingsByPlace(placeId: string): Promise<Result<SittingCard[]>> {
  return rows<SittingCard>((c) => c.from("sangha_sitting_cards").select("*").eq("place_id", placeId).eq("hidden", false).order("starts_at"));
}
export function apiSitting(id: string): Promise<Result<SittingCard>> {
  return run<SittingCard>((c) => c.from("sangha_sitting_cards").select("*").eq("id", id).single<SittingCard>());
}
export function apiCallSitting(s: SittingIn): Promise<Result<string>> {
  return newId((c) => c.from("sangha_sittings").insert(s).select("id").single<{ id: string }>());
}
export function apiUpdateSitting(id: string, patch: Partial<Pick<SittingRow, "status" | "came" | "reached" | "title" | "note" | "link" | "place" | "place_id" | "starts_at" | "tz" | "minutes" | "mode" | "open">>): Promise<Result> {
  return done((c) => c.from("sangha_sittings").update(patch).eq("id", id));
}
export async function apiRsvps(sittingId: string): Promise<Result<Rsvp[]>> {
  const r = await rows<Omit<Rsvp, "name">>((c) => c.from("sangha_rsvps").select("sitting_id,user_id,answer,updated_at").eq("sitting_id", sittingId));
  if (!r.ok) return r;
  const names = await apiNames(r.data.map((x) => x.user_id));
  if (!names.ok) return names;
  const order: Record<Answer, number> = { coming: 0, maybe: 1, no: 2 };
  const list = r.data.map((x) => ({ ...x, name: names.data[x.user_id] || "" }));
  list.sort((a, b) => order[a.answer] - order[b.answer] || a.name.localeCompare(b.name));
  return okv(list);
}
export function apiAnswer(sittingId: string, answer: Answer | null): Promise<Result> {
  return run<void>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: undefined, error: "not signed in" };
    const r = answer === null
      ? await c.from("sangha_rsvps").delete().eq("sitting_id", sittingId).eq("user_id", uid)
      : await c.from("sangha_rsvps").upsert({ sitting_id: sittingId, user_id: uid, answer }, { onConflict: "sitting_id,user_id" });
    return { data: undefined, error: r.error };
  });
}
export function apiMySittings(): Promise<Result<SittingCard[]>> {
  return rows<SittingCard>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: [], error: null };
    return c.from("sangha_sitting_cards").select("*").eq("created_by", uid).order("starts_at", { ascending: false });
  });
}

/* ---- events ---- */
export async function apiEventsNear(lat: number, lon: number, km = 50): Promise<Result<EventCard[]>> {
  const r = await rows<EventCard>((c) => c.rpc("sangha_events_near", { p_lat: lat, p_lon: lon, p_km: km }));
  return r.ok ? okv(withKm(lat, lon, r.data)) : r;
}
export function apiEventsByCircle(circleId: string): Promise<Result<EventCard[]>> {
  return rows<EventCard>((c) => c.from("sangha_event_cards").select("*").eq("circle_id", circleId).eq("hidden", false).gte("starts_at", since7()).order("starts_at"));
}
export function apiEventsByPlace(placeId: string): Promise<Result<EventCard[]>> {
  return rows<EventCard>((c) => c.from("sangha_event_cards").select("*").eq("place_id", placeId).eq("hidden", false).gte("starts_at", since7()).order("starts_at"));
}
export function apiEvent(id: string): Promise<Result<EventCard>> {
  return run<EventCard>((c) => c.from("sangha_event_cards").select("*").eq("id", id).single<EventCard>());
}
export function apiCreateEvent(e: EventIn): Promise<Result<string>> {
  return newId((c) => c.from("sangha_events").insert(e).select("id").single<{ id: string }>());
}
export function apiUpdateEvent(id: string, patch: Partial<Omit<EventIn, "circle_id">> & { status?: "planned" | "cancelled" }): Promise<Result> {
  return done((c) => c.from("sangha_events").update(patch).eq("id", id));
}
export function apiMyEvents(): Promise<Result<EventCard[]>> {
  return rows<EventCard>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: [], error: null };
    return c.from("sangha_event_cards").select("*").eq("created_by", uid).order("starts_at", { ascending: false });
  });
}

/* ---- places ---- */
export async function apiPlacesNear(lat: number, lon: number, km = 30, kind: PlaceKind | null = null): Promise<Result<PlaceCard[]>> {
  const r = await rows<PlaceCard>((c) => c.rpc("sangha_places_near", { p_lat: lat, p_lon: lon, p_km: km, p_kind: kind }));
  return r.ok ? okv(withKm(lat, lon, r.data)) : r;
}
export function apiPlacesSearch(q: string, kind: PlaceKind | null = null, limit = 40): Promise<Result<PlaceCard[]>> {
  return rows<PlaceCard>((c) => {
    let s = c.from("sangha_place_cards").select("*").ilike("name", "%" + q.trim() + "%").eq("hidden", false);
    if (kind) s = s.eq("kind", kind);
    return s.order("name").limit(limit);
  });
}
export function apiPlace(id: string): Promise<Result<PlaceCard>> {
  return run<PlaceCard>((c) => c.from("sangha_place_cards").select("*").eq("id", id).single<PlaceCard>());
}
export function apiCreatePlace(p: PlaceIn): Promise<Result<string>> {
  return newId((c) => c.from("sangha_places").insert(p).select("id").single<{ id: string }>());
}
export function apiUpdatePlace(id: string, patch: Partial<PlaceIn>): Promise<Result> {
  return done((c) => c.from("sangha_places").update(patch).eq("id", id));
}
export function apiMyPlaces(): Promise<Result<PlaceCard[]>> {
  return rows<PlaceCard>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: [], error: null };
    return c.from("sangha_place_cards").select("*").eq("created_by", uid).order("created_at", { ascending: false });
  });
}

/* ---- reviews ---- */
export function apiReviews(placeId: string): Promise<Result<ReviewCard[]>> {
  return rows<ReviewCard>((c) => c.from("sangha_review_cards").select("*").eq("place_id", placeId).eq("hidden", false).order("created_at", { ascending: false }));
}
export function apiUpsertReview(placeId: string, rating: number, body: string): Promise<Result> {
  return run<void>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: undefined, error: "not signed in" };
    const r = await c.from("sangha_reviews").upsert({ place_id: placeId, user_id: uid, rating, body }, { onConflict: "place_id,user_id" });
    return { data: undefined, error: r.error };
  });
}
export function apiDeleteReview(id: string): Promise<Result> {
  return done((c) => c.from("sangha_reviews").delete().eq("id", id));
}
export function apiMyReviews(): Promise<Result<ReviewCard[]>> {
  return rows<ReviewCard>(async (c) => {
    const uid = await myId(c);
    if (!uid) return { data: [], error: null };
    return c.from("sangha_review_cards").select("*").eq("user_id", uid).order("created_at", { ascending: false });
  });
}

/* ---- reports ---- */
export function apiReport(kind: ReportKind, id: string, reason: string): Promise<Result<string>> {
  return newId((c) => c.from("sangha_reports").insert({ target_kind: kind, target_id: id, reason }).select("id").single<{ id: string }>());
}
export function apiReports(status: "open" | "closed" | "all", limit = 100): Promise<Result<ReportCard[]>> {
  return rows<ReportCard>((c) => {
    let s = c.from("sangha_report_cards").select("*");
    if (status !== "all") s = s.eq("status", status);
    return s.order("created_at", { ascending: false }).limit(limit);
  });
}
export function apiUpdateReport(id: string, patch: { status?: "open" | "closed"; note?: string }): Promise<Result> {
  return done((c) => c.from("sangha_reports").update(patch).eq("id", id));
}
/* the reported row itself, read from its own table (admins see hidden rows), in one shape whatever the kind */
export async function apiReportTarget(kind: ReportKind, id: string): Promise<Result<ReportTarget | null>> {
  type Any = Record<string, unknown>;
  const r = await run<Any | null>((c) => {
    if (kind === "member") return c.from("sangha_members").select("*").eq("user_id", id).maybeSingle<Any>();   // the admin reads the whole row, trust included
    return c.from(TABLE_OF[kind]).select("*").eq("id", id).maybeSingle<Any>();
  });
  if (!r.ok) return r;
  const row = r.data;
  if (!row) return okv(null);
  const s = (k: string) => (row[k] == null ? "" : String(row[k]));
  let title = "", body = "", circle_id: string | null = null, user_id: string | null = null;
  switch (kind) {
    case "circle": title = s("name"); body = s("about"); circle_id = s("id"); user_id = s("created_by") || null; break;
    case "post": title = s("title"); body = s("body"); circle_id = s("circle_id") || null; user_id = s("created_by") || null; break;
    case "reply": title = s("body").slice(0, 80); body = s("body"); circle_id = s("post_id") || null; user_id = s("created_by") || null; break;
    case "sitting": title = s("title"); body = s("note"); circle_id = s("circle_id") || null; user_id = s("created_by") || null; break;
    case "event": title = s("title"); body = s("about"); circle_id = s("circle_id") || null; user_id = s("created_by") || null; break;
    case "place": title = s("name"); body = s("about"); user_id = s("created_by") || null; break;
    case "review": title = s("rating") + " stars"; body = s("body"); circle_id = s("place_id") || null; user_id = s("user_id") || null; break;
    case "member": title = s("name"); body = s("town"); user_id = s("user_id") || null; break;
  }
  const trust = kind === "member" && (row.trust === "member" || row.trust === "suspended") ? (row.trust as Trust) : null;
  return okv({ kind, id, title, body, hidden: row.hidden === true, circle_id, user_id, trust });
}

/* ---- admin ---- */
export async function apiHiddenAll(): Promise<Result<HiddenAll>> {
  const hid = <T,>(view: string) => rows<T>((c) => c.from(view).select("*").eq("hidden", true).order("updated_at", { ascending: false }).limit(100));
  const [circles, posts, replies, sittings, events, places, reviews] = await Promise.all([
    hid<CircleCard>("sangha_circle_cards"), hid<PostCard>("sangha_post_cards"), hid<ReplyCard>("sangha_reply_cards"),
    hid<SittingCard>("sangha_sitting_cards"), hid<EventCard>("sangha_event_cards"), hid<PlaceCard>("sangha_place_cards"), hid<ReviewCard>("sangha_review_cards"),
  ]);
  for (const r of [circles, posts, replies, sittings, events, places, reviews]) if (!r.ok) return r;
  return okv({
    circles: circles.ok ? circles.data : [], posts: posts.ok ? posts.data : [], replies: replies.ok ? replies.data : [],
    sittings: sittings.ok ? sittings.data : [], events: events.ok ? events.data : [], places: places.ok ? places.data : [], reviews: reviews.ok ? reviews.data : [],
  });
}
export function apiModLog(limit = 50): Promise<Result<ModLine[]>> {
  return rows<ModLine>((c) => c.from("sangha_mod_log").select("*").order("at", { ascending: false }).limit(limit));
}
