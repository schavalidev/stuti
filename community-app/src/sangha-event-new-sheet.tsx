/* ============================================================
   SANGHA — Post an event / Change this event
   One sheet for both, because the form is the same; `edit` prefills
   it and turns Post into Save. The locality is sent only when the
   event is filed under "My locality": with a place or a circle the
   server copies theirs, so the client leaves the fields out.
   ============================================================ */
import { useEffect, useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { Sheet, Chips, Field, Input, TextArea, Note, Row, useLoad, toIso, fromIso, deviceTz } from "./sangha-ui";
import { apiCreateEvent, apiUpdateEvent, apiMyCircles, type EventKind, type EventCard, type EventIn, type Mode, type CircleCard, type PlaceCard } from "./sangha-api";
import { SANGHA_ME } from "./sangha-me";
import { MODES } from "./sangha-sittings";
import { PlacePickSheet } from "./sangha-place-pick-sheet";
import { EVENT_KINDS } from "./sangha-events";

const LOCALITY = "__locality__";
/* the server's own rule: ten digits with optional separators is a phone number */
const PHONE = /[0-9]([ .-]?[0-9]){9,}/;

type Props = { open: boolean; onClose: () => void; onPosted: (id: string) => void; overlayEl: HTMLElement | null; lang: Lang;
  circle?: CircleCard; place?: PlaceCard; edit?: EventCard };

export function EventNewSheet(p: Props) {
  if (!p.open) return null;
  return <EventForm {...p} />;
}

/* a child component so every open starts from a fresh form */
function EventForm({ onClose, onPosted, overlayEl, lang, circle, place, edit }: Props) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const start = edit ? fromIso(edit.starts_at) : { date: "", time: "" };
  const [kind, setKind] = useState<EventKind>(edit?.kind || "pravachana");
  const [title, setTitle] = useState(edit?.title || "");
  const [speaker, setSpeaker] = useState(edit?.speaker || "");
  const [date, setDate] = useState(start.date);
  const [time, setTime] = useState(start.time);
  const [endDate, setEndDate] = useState(edit?.ends_at ? fromIso(edit.ends_at).date : "");
  const [mode, setMode] = useState<Mode>(edit?.mode || "in_person");
  const [placeId, setPlaceId] = useState<string | null>(edit?.place_id || place?.id || null);
  const [placeName, setPlaceName] = useState<string>(edit?.place_name || place?.name || "");
  const [placeWords, setPlaceWords] = useState(edit && !edit.place_id ? edit.place || "" : "");
  const [link, setLink] = useState(edit?.link || "");
  const [about, setAbout] = useState(edit?.about || "");
  const [filing, setFiling] = useState<string>(edit ? (edit.circle_id || LOCALITY) : circle ? circle.id : place ? LOCALITY : "");
  const [picking, setPicking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const circles = useLoad(() => apiMyCircles(), []);
  useEffect(() => {
    /* a circle passed in may not be in the member's own list yet; keep it choosable */
    if (circle && !filing) setFiling(circle.id);
  }, [circle, filing]);

  const filingOptions = [
    ...(circles.data || []).map((c) => ({ value: c.id, label: c.name })),
    ...(circle && !(circles.data || []).some((c) => c.id === circle.id) ? [{ value: circle.id, label: circle.name }] : []),
    { value: LOCALITY, label: place ? t("sangha.events.forplace") : t("sangha.events.mylocality") },
  ];
  const needsPlace = mode !== "online";
  const needsLink = mode !== "in_person";

  const check = (): string | null => {
    if (title.trim().length < 2) return t("sangha.events.need.title");
    if (!date || !time) return t("sangha.events.need.date");
    if (endDate && toIso(endDate, time) <= toIso(date, time)) return t("sangha.events.need.end");
    if (needsPlace && !placeId && !placeWords.trim()) return t("sangha.events.need.place");
    if (needsLink && !/^https:\/\/\S+$/.test(link.trim())) return t("sangha.events.need.link");
    if (!filing) return t("sangha.events.need.filing");
    if (PHONE.test(title) || PHONE.test(about) || PHONE.test(placeWords)) return t("sangha.events.f.nophone");
    return null;
  };

  const submit = async () => {
    const bad = check();
    if (bad) { setError(bad); return; }
    const body: EventIn = {
      kind, title: title.trim(), about: about.trim(), speaker: speaker.trim(),
      starts_at: toIso(date, time), ends_at: endDate ? toIso(endDate, time) : null, tz: deviceTz(), mode,
      place: needsPlace && !placeId ? placeWords.trim() : null,
      place_id: needsPlace ? placeId : null,
      link: needsLink ? link.trim() : null,
      circle_id: filing === LOCALITY ? null : filing,
    };
    if (filing === LOCALITY && !placeId) {
      const me = SANGHA_ME.get();
      if (!me) { setError(t("sangha.events.need.me")); return; }
      Object.assign(body, { town: me.town, admin: me.admin, cc: me.cc, lat: me.lat, lon: me.lon });
    }
    setBusy(true); setError(null);
    const r = edit ? await apiUpdateEvent(edit.id, body) : await apiCreateEvent(body);
    setBusy(false);
    if (!r.ok) { setError(r.error); return; }
    onPosted(edit ? edit.id : (r as { ok: true; data: string }).data);
  };

  return (
    <Sheet open onClose={onClose} overlayEl={overlayEl} label={t(edit ? "sangha.events.change" : "sangha.events.post")}>
      <h2 className="display" style={{ fontWeight: 400 }}>{t(edit ? "sangha.events.change" : "sangha.events.post")}</h2>

      <Field label={t("sangha.events.kind")}>
        <Chips options={EVENT_KINDS.map((k) => ({ value: k.value, label: t(k.key) }))} value={kind} onChange={setKind} />
      </Field>
      <Field label={t("sangha.events.f.title")}>
        <Input value={title} maxLength={140} onChange={(e) => setTitle(e.target.value)} />
      </Field>
      <Field label={t("sangha.events.f.speaker")}>
        <Input value={speaker} maxLength={120} onChange={(e) => setSpeaker(e.target.value)} />
      </Field>
      <Field label={t("sangha.events.f.date")}>
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </Field>
      <Field label={t("sangha.events.f.time")} note={SANGHA_L.tf("sangha.events.f.tz", lang, { tz: deviceTz() })}>
        <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </Field>
      <Field label={t("sangha.events.f.end")}>
        <Input type="date" value={endDate} min={date || undefined} onChange={(e) => setEndDate(e.target.value)} />
      </Field>

      <Field label={t("sangha.events.mode")}>
        <Chips options={MODES.map((m) => ({ value: m.value, label: t(m.key) }))} value={mode} onChange={setMode} />
      </Field>

      {needsPlace && (
        <>
          {placeId
            ? <Row label={placeName} sub={t("sangha.events.f.picked")} ctl={
                <button type="button" className="ghost" onClick={() => { setPlaceId(null); setPlaceName(""); }}>{t("sangha.events.f.unpick")}</button>} />
            : <Row label={t("sangha.events.f.pick")} onClick={() => setPicking(true)} />}
          {!placeId && (
            <Field label={t("sangha.events.f.words")}>
              <Input value={placeWords} maxLength={200} onChange={(e) => setPlaceWords(e.target.value)} />
            </Field>
          )}
        </>
      )}
      {needsLink && (
        <Field label={t("sangha.events.f.link")}>
          <Input type="url" inputMode="url" value={link} maxLength={400} onChange={(e) => setLink(e.target.value)} />
        </Field>
      )}

      <Field label={t("sangha.events.f.about")} note={t("sangha.events.f.nophone")}>
        <TextArea value={about} maxLength={2000} onChange={(e) => setAbout(e.target.value)} />
      </Field>

      <Field label={t("sangha.events.filed")}>
        <Chips options={filingOptions} value={filing || null} onChange={setFiling} />
      </Field>
      {circles.error && <Note caution>{circles.error}</Note>}

      {error && <Note caution>{error}</Note>}
      <button type="button" className="cta" disabled={busy} onClick={() => void submit()}>
        {busy ? t("sangha.events.posting") : t(edit ? "sangha.save" : "sangha.events.post")}
      </button>

      <PlacePickSheet open={picking} onClose={() => setPicking(false)} overlayEl={overlayEl} lang={lang} kind={null}
        onPick={(pl) => { setPlaceId(pl.id); setPlaceName(pl.name); setPicking(false); }} />
    </Sheet>
  );
}
