/* ============================================================
   SANGHA — Home: what is near the person
   One screen gathers the latest talk in the person's circles, the
   sittings coming up, the events and the places near their locality.
   It writes nothing of its own; the only server write it can cause is
   the member's town, when the person changes locality here.
   ============================================================ */
import { useCallback, useState } from "react";
import { SANGHA_AUTH } from "./sangha-auth";
import { SANGHA_L } from "./sangha-i18n";
import { townLabel } from "./sangha-gaz";
import type { Town } from "./sangha-gaz";
import { Icon } from "./sangha-icons";
import { Screen, Eyebrow, Row, Note, Empty, Busy, useSub, useLoad } from "./sangha-ui";
import type { ScreenProps } from "./sangha-app";
import { apiRecentPosts } from "./sangha-api";
import type { Result } from "./sangha-supabase";
import { SANGHA_ME } from "./sangha-me";
import { TownSheet } from "./sangha-town-sheet";
import { SANGHA_CIRCLES } from "./sangha-circles";
import { ThreadCardView } from "./sangha-thread-card";
import { SANGHA_SITTINGS } from "./sangha-sittings";
import { SittingCardView } from "./sangha-sitting-card";
import { SANGHA_EVENTS } from "./sangha-events";
import { EventCardView } from "./sangha-event-card";
import { SANGHA_PLACES } from "./sangha-places";
import { PlaceCardView } from "./sangha-place-card";

SANGHA_L.add({
  "sangha.home.greeting": { roman: "Namaste, {name}", deva: "नमस्ते, {name}", telugu: "నమస్తే, {name}" },
  "sangha.home.locality": { roman: "Your locality", deva: "आपका क्षेत्र", telugu: "మీ ప్రాంతం" },
  "sangha.home.change": { roman: "Change locality", deva: "क्षेत्र बदलें", telugu: "ప్రాంతం మార్చండి" },
  "sangha.home.change.sub": { roman: "What you see here is chosen by your locality.", deva: "यहाँ जो दिखता है वह आपके क्षेत्र के अनुसार चुना जाता है।", telugu: "ఇక్కడ కనిపించేది మీ ప్రాంతాన్ని బట్టి ఎంచుకోబడుతుంది." },
  "sangha.home.settings": { roman: "Settings", deva: "सेटिंग", telugu: "అమరికలు" },
  "sangha.home.boards": { roman: "On the boards", deva: "मण्डलों की चर्चा", telugu: "మండలాల చర్చ" },
  "sangha.home.boards.empty": { roman: "Join a circle and the talk appears here.", deva: "किसी मण्डल में जुड़ें, चर्चा यहाँ दिखेगी।", telugu: "ఒక మండలంలో చేరండి, చర్చ ఇక్కడ కనిపిస్తుంది." },
  "sangha.home.coming": { roman: "Coming up", deva: "आने वाली बैठकें", telugu: "రాబోయే సమావేశాలు" },
  "sangha.home.events": { roman: "On the board", deva: "सूचना पट्ट", telugu: "ప్రకటనల పలక" },
  "sangha.home.near": { roman: "Near you", deva: "आपके पास", telugu: "మీ దగ్గర" },
  "sangha.home.seeall": { roman: "See all", deva: "सब देखें", telugu: "అన్నీ చూడండి" },
  "sangha.home.seeall.circles": { roman: "All your circles", deva: "आपके सभी मण्डल", telugu: "మీ అన్ని మండలాలు" },
  "sangha.home.seeall.events": { roman: "All events", deva: "सभी कार्यक्रम", telugu: "అన్ని కార్యక్రమాలు" },
  "sangha.home.seeall.places": { roman: "All places", deva: "सभी स्थान", telugu: "అన్ని స్థలాలు" },
  "sangha.home.empty": { roman: "Nothing is near you yet. Start a circle for your locality.", deva: "आपके पास अभी कुछ नहीं है। अपने क्षेत्र के लिए एक मण्डल शुरू करें।", telugu: "మీ దగ్గర ఇంకా ఏమీ లేదు. మీ ప్రాంతం కోసం ఒక మండలం ప్రారంభించండి." },
  "sangha.home.empty.action": { roman: "Go to circles", deva: "मण्डलों पर जाएँ", telugu: "మండలాలకు వెళ్ళండి" },
  "sangha.home.town.saved": { roman: "Your locality is changed. The lists below are being refreshed.", deva: "आपका क्षेत्र बदल गया है। नीचे की सूचियाँ फिर से लाई जा रही हैं।", telugu: "మీ ప్రాంతం మారింది. కింది జాబితాలు మళ్ళీ తెస్తున్నాము." },
});

type StoreErrors = { circles: string | null; sittings: string | null; events: string | null; places: string | null };

/* Each store keeps its own list; Home only asks all four to refresh and
   remembers which of them answered with an error, so the Note can sit
   under the eyebrow it belongs to instead of one message for all. */
async function refreshStores(): Promise<Result<StoreErrors>> {
  const [c, s, e, p] = await Promise.all([
    SANGHA_CIRCLES.refresh(), SANGHA_SITTINGS.refresh(), SANGHA_EVENTS.refresh(), SANGHA_PLACES.refresh(),
  ]);
  return { ok: true, data: {
    circles: c.ok ? null : c.error,
    sittings: s.ok ? null : s.error,
    events: e.ok ? null : e.error,
    places: p.ok ? null : p.error,
  } };
}

function SeeAll({ label, onClick }: { label: string; onClick: () => void }) {
  return <Row label={label} onClick={onClick} />;
}

export function HomeScreen(p: ScreenProps) {
  const { go, lang, overlayEl } = p;
  const t = (k: string) => SANGHA_L.t(k, lang);

  useSub(SANGHA_ME.subscribe);
  useSub(SANGHA_CIRCLES.subscribe);
  useSub(SANGHA_SITTINGS.subscribe);
  useSub(SANGHA_EVENTS.subscribe);
  useSub(SANGHA_PLACES.subscribe);

  const me = SANGHA_ME.get();
  const name = me?.name || SANGHA_AUTH.get()?.name || "";

  /* The lists depend on the member's position, so a changed town re-runs both loads. */
  const posKey = me ? me.lat + "," + me.lon : "";
  const posts = useLoad(() => apiRecentPosts(10), [posKey]);
  const stores = useLoad(refreshStores, [posKey]);

  const [townOpen, setTownOpen] = useState(false);
  const [townError, setTownError] = useState<string | null>(null);
  const [townSaved, setTownSaved] = useState(false);
  const pickTown = useCallback(async (town: Town) => {
    setTownOpen(false);
    setTownError(null);
    const r = await SANGHA_ME.setTown(town);
    if (!r.ok) { setTownError(r.error); return; }
    setTownSaved(true);
    // SANGHA_ME emits with the new position, so posKey changes and both loads run again on their own.
    window.setTimeout(() => setTownSaved(false), 5000);
  }, []);

  const threads = posts.data || [];
  const sittings = SANGHA_SITTINGS.upcoming();
  const events = SANGHA_EVENTS.near().slice(0, 5);
  const places = SANGHA_PLACES.near().slice(0, 5);
  const err = stores.data || { circles: null, sittings: null, events: null, places: null };

  const loading = (posts.busy && posts.data == null) || (stores.busy && stores.data == null);
  const allEmpty = !loading && threads.length === 0 && sittings.length === 0 && events.length === 0 && places.length === 0;
  const anyError = posts.error || err.circles || err.sittings || err.events || err.places;

  return (
    <Screen name="home">
      <header className="brandbar">
        <h1 className="brand display"><span className="brand-name">{t("sangha.brand")}</span></h1>
        <button type="button" className="icon-btn" aria-label={t("sangha.home.settings")} onClick={() => go("me")}><Icon name="cog" /></button>
      </header>

      <div style={{ padding: "0 var(--gut)" }}>
        {name && <p className="set-cap" style={{ marginBottom: 4 }}>{SANGHA_L.tf("sangha.home.greeting", lang, { name })}</p>}
        <h2 className="display" style={{ margin: "0 0 8px" }}>{me ? townLabel(me) : t("sangha.home.locality")}</h2>
        <div className="set-panel">
          <Row label={t("sangha.home.change")} sub={t("sangha.home.change.sub")} onClick={() => setTownOpen(true)} />
        </div>
        {townError && <Note caution>{townError}</Note>}
        {townSaved && <Note>{t("sangha.home.town.saved")}</Note>}
      </div>

      {loading && !anyError && <Busy />}

      {allEmpty && !anyError && (
        <Empty text={t("sangha.home.empty")} action={t("sangha.home.empty.action")} onAction={() => go("circles")} />
      )}

      {!(allEmpty && !anyError) && !loading && (
        <>
          <section className="set-sect">
            <Eyebrow count={threads.length || undefined}>{t("sangha.home.boards")}</Eyebrow>
            {posts.error && <Note caution>{posts.error}</Note>}
            {err.circles && <Note caution>{err.circles}</Note>}
            {!posts.error && threads.length === 0 && <Note>{t("sangha.home.boards.empty")}</Note>}
            {threads.map((th) => (
              <ThreadCardView key={th.id} t={th} lang={lang} showCircle onOpen={() => go("thread", { id: th.id, title: th.title })} />
            ))}
            <div className="set-panel"><SeeAll label={t("sangha.home.seeall.circles")} onClick={() => go("circles")} /></div>
          </section>

          <section className="set-sect">
            <Eyebrow count={sittings.length || undefined}>{t("sangha.home.coming")}</Eyebrow>
            {err.sittings && <Note caution>{err.sittings}</Note>}
            {sittings.map((s) => (
              <SittingCardView key={s.id} s={s} lang={lang} showCircle onOpen={() => go("sitting", { id: s.id, title: s.title })} />
            ))}
            <div className="set-panel"><SeeAll label={t("sangha.home.seeall")} onClick={() => go("circles")} /></div>
          </section>

          <section className="set-sect">
            <Eyebrow count={events.length || undefined}>{t("sangha.home.events")}</Eyebrow>
            {err.events && <Note caution>{err.events}</Note>}
            {events.map((e) => (
              <EventCardView key={e.id} e={e} lang={lang} onOpen={() => go("event", { id: e.id, title: e.title })} />
            ))}
            <div className="set-panel"><SeeAll label={t("sangha.home.seeall.events")} onClick={() => go("events")} /></div>
          </section>

          <section className="set-sect">
            <Eyebrow count={places.length || undefined}>{t("sangha.home.near")}</Eyebrow>
            {err.places && <Note caution>{err.places}</Note>}
            {places.map((pl) => (
              <PlaceCardView key={pl.id} pl={pl} lang={lang} onOpen={() => go("place", { id: pl.id, title: pl.name })} />
            ))}
            <div className="set-panel"><SeeAll label={t("sangha.home.seeall.places")} onClick={() => go("places")} /></div>
          </section>
        </>
      )}

      <TownSheet open={townOpen} onClose={() => setTownOpen(false)} onPick={pickTown} overlayEl={overlayEl} lang={lang} />
    </Screen>
  );
}
