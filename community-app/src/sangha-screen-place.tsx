/* ============================================================
   SANGHA — one place
   Everything the directory knows about a place on one page: the facts,
   its circle, the reviews, and what is happening there. The phone of a
   purohit is shown as a call row; the server already withholds it from
   anyone not joined, so the client's only duty is the caveat line.
   ============================================================ */
import React, { useState } from "react";
import { SANGHA_L } from "./sangha-i18n";
import { SANGHA_AUTH } from "./sangha-auth";
import { townLabel } from "./sangha-gaz";
import { Screen, Topbar, Eyebrow, Row, Panel, Note, Empty, Busy, Badge, Stars, ConfirmButton, useLoad, fmtAgo } from "./sangha-ui";
import type { ScreenProps } from "./sangha-app";
import { apiReviews, apiSittingsByPlace, apiEventsByPlace, apiDeleteReview, type PlaceCard, type ReviewCard, type SittingCard, type EventCard } from "./sangha-api";
import { okv, type Result } from "./sangha-supabase";
import { SANGHA_PLACES } from "./sangha-places";
import { reviewsLabel } from "./sangha-place-card";
import { PlaceNewSheet } from "./sangha-place-new-sheet";
import { ReviewSheet } from "./sangha-review-sheet";
import { ReportRow, HideRow } from "./sangha-report-sheet";
import { CircleNewSheet } from "./sangha-circle-new-sheet";
import { SittingCardView } from "./sangha-sitting-card";
import { EventCardView } from "./sangha-event-card";
import { EventNewSheet } from "./sangha-event-new-sheet";
import { useVisitor, VisitorCta } from "./sangha-visitor";

type Page = { place: PlaceCard; reviews: ReviewCard[]; sittings: SittingCard[]; events: EventCard[] };

async function loadPage(id: string): Promise<Result<Page>> {
  const [p, r, s, e] = await Promise.all([SANGHA_PLACES.fetchOne(id), apiReviews(id), apiSittingsByPlace(id), apiEventsByPlace(id)]);
  if (!p.ok) return p;
  /* the place is the page; a side list that failed is shown empty rather than blanking the page */
  return okv({ place: p.data, reviews: r.ok ? r.data : [], sittings: s.ok ? s.data : [], events: e.ok ? e.data : [] });
}

export function PlaceScreen({ go, back, lang, id, title, overlayEl }: ScreenProps) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const { data, error, busy, reload } = useLoad(() => (id ? loadPage(id) : Promise.resolve({ ok: false as const, error: SANGHA_L.t("sangha.places.notfound", lang) })), [id]);
  const [reviewing, setReviewing] = useState<null | { mine: ReviewCard | null }>(null);
  const [editing, setEditing] = useState(false);
  const [circling, setCircling] = useState(false);
  const [eventing, setEventing] = useState(false);
  const [delError, setDelError] = useState<string | null>(null);
  const me = SANGHA_AUTH.get()?.id || null;
  const visitor = useVisitor();

  if (busy && !data) return <Screen name="place"><Topbar title={title || ""} onBack={back} /><Busy /></Screen>;
  if (!data) return <Screen name="place"><Topbar title={title || ""} onBack={back} /><Note caution>{error || t("sangha.places.notfound")}</Note></Screen>;

  const { place, reviews, sittings, events } = data;
  const mine = me ? reviews.find((r) => r.user_id === me) || null : null;
  const avg = reviews.length ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : (place.rating == null ? null : Number(place.rating));
  const isAdder = !!me && place.created_by === me;

  const removeReview = async (rid: string) => {
    const r = await apiDeleteReview(rid);
    if (!r.ok) { setDelError(r.error); return; }
    setDelError(null); reload();
  };

  return (
    <Screen name="place">
      <Topbar title={place.name} onBack={back} />
      {error && <Note caution>{error}</Note>}
      <div className="set-sect">
        <div className="sangha-pill-row">
          <Badge text={t("sangha.places.kind." + place.kind)} />
          {place.circle_id && <Badge text={t("sangha.places.hascircle")} />}
          {place.hidden && <Badge text={t("sangha.hidden")} caution />}
        </div>
        <div className="sangha-meta">
          <span>{townLabel(place)}</span>
          {place.km != null && <span>{SANGHA_L.tf("sangha.km", lang, { km: place.km })}</span>}
        </div>
        {place.deity && <Note>{t("sangha.places.deity")}: {place.deity}</Note>}
        {place.about && <p className="sangha-post-body">{place.about}</p>}
        {place.address && <Note>{t("sangha.places.address")}: {place.address}</Note>}
      </div>
      <Panel>
        {place.link && <Row label={t("sangha.places.link")} sub={place.link} href={place.link} />}
        {place.kind === "purohit" && place.phone && <Row label={t("sangha.places.call")} sub={place.phone} href={"tel:" + place.phone.replace(/\s+/g, "")} />}
        {place.circle_id
          ? <Row label={t("sangha.places.opencircle")} onClick={() => go("circle", { id: place.circle_id as string })} />
          : null}
      </Panel>
      {place.kind === "purohit" && <Note>{t("sangha.places.listedby")}</Note>}
      {!place.circle_id && !visitor && (
        <div className="set-sect">
          <button type="button" className="ghost" onClick={() => setCircling(true)}>{t("sangha.places.startcircle")}</button>
        </div>
      )}

      <Eyebrow count={reviews.length}>{t("sangha.reviews.title")}</Eyebrow>
      <div className="set-sect">
        <div className="sangha-meta">
          <Stars value={avg == null ? null : Math.round(avg)} size={18} />
          <span>{reviewsLabel(reviews.length || place.reviews, lang)}</span>
        </div>
        {reviews.length === 0 && <Note>{t("sangha.reviews.empty")}</Note>}
        {reviews.map((r) => (
          <div key={r.id} className="sangha-post">
            <div className="sangha-post-head">
              <span>{r.author_name}{r.author_town ? " · " + r.author_town : ""}</span>
              <span>{fmtAgo(r.created_at, lang)}</span>
            </div>
            <Stars value={r.rating} size={16} />
            {r.body && <div className="sangha-post-body">{r.body}</div>}
            {me === r.user_id && (
              <div className="sangha-pill-row">
                <button type="button" className="ghost" onClick={() => setReviewing({ mine: r })}>{t("sangha.reviews.edit")}</button>
                <ConfirmButton label={t("sangha.reviews.delete")} confirmLabel={t("sangha.confirm")} caution onConfirm={() => removeReview(r.id)} />
              </div>
            )}
            {!visitor && <ReportRow kind="review" id={r.id} lang={lang} overlayEl={overlayEl} />}
            <HideRow kind="review" id={r.id} hidden={r.hidden} lang={lang} onChanged={reload} />
          </div>
        ))}
        {delError && <Note caution>{delError}</Note>}
        {!visitor && <button type="button" className="cta" onClick={() => setReviewing({ mine })}>{t(mine || place.my_rating ? "sangha.reviews.change" : "sangha.reviews.write")}</button>}
      </div>
      {visitor && <VisitorCta go={go} lang={lang} />}

      <Eyebrow count={sittings.length}>{t("sangha.places.sittings")}</Eyebrow>
      {sittings.length === 0 && <Empty text={t("sangha.places.nosittings")} />}
      {sittings.map((s) => <SittingCardView key={s.id} s={s} lang={lang} showCircle onOpen={() => go("sitting", { id: s.id, title: s.title })} />)}

      <Eyebrow count={events.length}>{t("sangha.places.events")}</Eyebrow>
      {events.length === 0 && <Empty text={t("sangha.places.noevents")} />}
      {events.map((e) => <EventCardView key={e.id} e={e} lang={lang} onOpen={() => go("event", { id: e.id, title: e.title })} />)}
      {!visitor && (
        <div className="set-sect">
          <button type="button" className="ghost" onClick={() => setEventing(true)}>{t("sangha.places.postevent")}</button>
        </div>
      )}

      <Panel>
        {isAdder && <Row label={t("sangha.places.edit")} onClick={() => setEditing(true)} />}
        {!visitor && <ReportRow kind="place" id={place.id} lang={lang} overlayEl={overlayEl} />}
        <HideRow kind="place" id={place.id} hidden={place.hidden} lang={lang} onChanged={reload} />
      </Panel>

      {reviewing && (
        <ReviewSheet open onClose={() => setReviewing(null)} place={place} mine={reviewing.mine} onSaved={reload} overlayEl={overlayEl} lang={lang} />
      )}
      <PlaceNewSheet open={editing} onClose={() => setEditing(false)} edit={place} overlayEl={overlayEl} lang={lang}
        onAdded={() => { setEditing(false); reload(); }} />
      <CircleNewSheet open={circling} onClose={() => setCircling(false)} overlayEl={overlayEl} lang={lang}
        preset={{ kind: place.kind === "purohit" ? "locality" : place.kind, place }}
        onCreated={(cid) => { setCircling(false); go("circle", { id: cid }); }} />
      <EventNewSheet open={eventing} onClose={() => setEventing(false)} overlayEl={overlayEl} lang={lang} place={place}
        onPosted={(eid) => { setEventing(false); go("event", { id: eid }); }} />
    </Screen>
  );
}
