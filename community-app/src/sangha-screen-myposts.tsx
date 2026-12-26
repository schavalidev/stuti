/* ============================================================
   SANGHA — My posts
   Everything the member has written, in six lists fetched together.
   A reply has no screen of its own, so it opens its thread; a review
   opens its place.
   ============================================================ */
import type { ScreenProps } from "./sangha-app";
import { apiMyEvents, apiMyPlaces, apiMyPosts, apiMyReplies, apiMyReviews, apiMySittings,
  type EventCard, type PlaceCard, type PostCard, type ReplyCard, type ReviewCard, type SittingCard } from "./sangha-api";
import { SANGHA_L } from "./sangha-i18n";
import { fail, okv, type Result } from "./sangha-supabase";
import { Busy, Empty, Eyebrow, fmtAgo, Note, Panel, Row, Screen, Topbar, useLoad } from "./sangha-ui";

SANGHA_L.add({
  "sangha.myposts.title": { roman: "My posts", deva: "मेरी पोस्ट", telugu: "నా పోస్టులు" },
  "sangha.myposts.threads": { roman: "Threads", deva: "चर्चाएँ", telugu: "చర్చలు" },
  "sangha.myposts.replies": { roman: "Replies", deva: "उत्तर", telugu: "జవాబులు" },
  "sangha.myposts.sittings": { roman: "Sittings", deva: "बैठकें", telugu: "సమావేశాలు" },
  "sangha.myposts.events": { roman: "Events", deva: "कार्यक्रम", telugu: "కార్యక్రమాలు" },
  "sangha.myposts.places": { roman: "Places", deva: "स्थान", telugu: "స్థలాలు" },
  "sangha.myposts.reviews": { roman: "Reviews", deva: "समीक्षाएँ", telugu: "సమీక్షలు" },
  "sangha.myposts.empty": { roman: "You have not written anything yet.", deva: "आपने अभी तक कुछ नहीं लिखा है।", telugu: "మీరు ఇంకా ఏమీ రాయలేదు." },
});

type Mine = { posts: PostCard[]; replies: ReplyCard[]; sittings: SittingCard[]; events: EventCard[]; places: PlaceCard[]; reviews: ReviewCard[] };

async function loadMine(): Promise<Result<Mine>> {
  try {
    const [posts, replies, sittings, events, places, reviews] = await Promise.all([
      apiMyPosts(), apiMyReplies(), apiMySittings(), apiMyEvents(), apiMyPlaces(), apiMyReviews(),
    ]);
    const bad = [posts, replies, sittings, events, places, reviews].find((r) => !r.ok);
    if (bad && !bad.ok) return fail(bad.error);
    return okv({
      posts: posts.ok ? posts.data : [], replies: replies.ok ? replies.data : [], sittings: sittings.ok ? sittings.data : [],
      events: events.ok ? events.data : [], places: places.ok ? places.data : [], reviews: reviews.ok ? reviews.data : [],
    });
  } catch (e) { return fail(e); }
}

/* a reply or review has no title: its first line stands in */
const firstLine = (s: string) => (s || "").split("\n").find((l) => l.trim())?.trim().slice(0, 80) || "";

export function MyPostsScreen({ go, back, lang }: ScreenProps) {
  const { data, error, busy } = useLoad(loadMine, []);
  const t = (k: string) => SANGHA_L.t(k, lang);
  const n = data ? data.posts.length + data.replies.length + data.sittings.length + data.events.length + data.places.length + data.reviews.length : 0;

  return (
    <Screen name="myposts">
      <Topbar title={t("sangha.myposts.title")} onBack={back} />
      <div style={{ padding: "0 var(--gut)" }}>
        {error && <Note caution>{error}</Note>}
        {busy && !data && <Busy />}
        {data && n === 0 && <Empty text={t("sangha.myposts.empty")} />}
        {data && data.posts.length > 0 && (
          <>
            <Eyebrow count={data.posts.length}>{t("sangha.myposts.threads")}</Eyebrow>
            <Panel>{data.posts.map((p) => <Row key={p.id} label={p.title} sub={p.circle_name + " · " + fmtAgo(p.created_at, lang)} onClick={() => go("thread", { id: p.id, title: p.title })} />)}</Panel>
          </>
        )}
        {data && data.replies.length > 0 && (
          <>
            <Eyebrow count={data.replies.length}>{t("sangha.myposts.replies")}</Eyebrow>
            <Panel>{data.replies.map((r) => <Row key={r.id} label={firstLine(r.body)} sub={fmtAgo(r.created_at, lang)} onClick={() => go("thread", { id: r.post_id })} />)}</Panel>
          </>
        )}
        {data && data.sittings.length > 0 && (
          <>
            <Eyebrow count={data.sittings.length}>{t("sangha.myposts.sittings")}</Eyebrow>
            <Panel>{data.sittings.map((s) => <Row key={s.id} label={s.title} sub={s.circle_name + " · " + fmtAgo(s.created_at, lang)} onClick={() => go("sitting", { id: s.id, title: s.title })} />)}</Panel>
          </>
        )}
        {data && data.events.length > 0 && (
          <>
            <Eyebrow count={data.events.length}>{t("sangha.myposts.events")}</Eyebrow>
            <Panel>{data.events.map((e) => <Row key={e.id} label={e.title} sub={fmtAgo(e.created_at, lang)} onClick={() => go("event", { id: e.id, title: e.title })} />)}</Panel>
          </>
        )}
        {data && data.places.length > 0 && (
          <>
            <Eyebrow count={data.places.length}>{t("sangha.myposts.places")}</Eyebrow>
            <Panel>{data.places.map((p) => <Row key={p.id} label={p.name} sub={fmtAgo(p.created_at, lang)} onClick={() => go("place", { id: p.id, title: p.name })} />)}</Panel>
          </>
        )}
        {data && data.reviews.length > 0 && (
          <>
            <Eyebrow count={data.reviews.length}>{t("sangha.myposts.reviews")}</Eyebrow>
            <Panel>{data.reviews.map((r) => <Row key={r.id} label={r.place_name} sub={firstLine(r.body) + " · " + fmtAgo(r.created_at, lang)} onClick={() => go("place", { id: r.place_id, title: r.place_name })} />)}</Panel>
          </>
        )}
      </div>
    </Screen>
  );
}
