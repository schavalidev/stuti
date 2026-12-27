/* ============================================================
   SANGHA — the Start-a-circle sheet
   Name, a line about it, what it is around, and the town. A temple or
   gośālā circle is tied to a directory place and takes its town; one
   circle per place is the server's rule, so a place that has one shows
   Open instead of Start. A pārāyaṇa circle names a catalogue text; a
   second circle for the same text in one town is allowed, with a word
   of warning, because two groups may well recite at different hours.
   ============================================================ */
import { useEffect, useState } from "react";
import { apiCirclesForText, type CircleCard, type CircleIn, type CircleKind, type PlaceCard } from "./sangha-api";
import { catalogueSearch, catalogueTitle, type CatalogueText } from "./sangha-catalogue";
import { CIRCLE_KINDS, SANGHA_CIRCLES } from "./sangha-circles";
import { townKey, townLabel, type Town } from "./sangha-gaz";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { SANGHA_ME } from "./sangha-me";
import { PlacePickSheet } from "./sangha-place-pick-sheet";
import { TownSheet } from "./sangha-town-sheet";
import { Chips, Field, Input, Note, Row, Sheet, TextArea } from "./sangha-ui";

type Preset = { kind: CircleKind; place?: PlaceCard; text?: CatalogueText };

/* the member's own town as a Town, the default for a locality or pārāyaṇa circle */
function myTown(): Town | null {
  const me = SANGHA_ME.get();
  if (!me) return null;
  return { name: me.town, admin: me.admin, cc: me.cc, lat: Number(me.lat), lon: Number(me.lon), tz: me.tz };
}

export function CircleNewSheet({ open, onClose, onCreated, overlayEl, lang, preset }:
  { open: boolean; onClose: () => void; onCreated: (id: string) => void; overlayEl: HTMLElement | null; lang: Lang; preset?: Preset }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [kind, setKind] = useState<CircleKind>(preset?.kind || "locality");
  const [place, setPlace] = useState<PlaceCard | null>(preset?.place || null);
  const [text, setText] = useState<CatalogueText | null>(preset?.text || null);
  const [town, setTown] = useState<Town | null>(() => myTown());
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<CatalogueText[]>([]);
  const [twins, setTwins] = useState<CircleCard[]>([]);
  const [pick, setPick] = useState<"place" | "town" | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* a preset arriving after mount (a place page opening the sheet) takes effect when the sheet opens */
  useEffect(() => {
    if (!open) return;
    if (preset?.kind) setKind(preset.kind);
    if (preset?.place) setPlace(preset.place);
    if (preset?.text) setText(preset.text);
    if (!town) setTown(myTown());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    let live = true;
    if (q.trim().length < 2) { setHits([]); return; }
    catalogueSearch(q, lang, 12).then((h) => { if (live) setHits(h); });
    return () => { live = false; };
  }, [q, lang]);

  /* which circles already recite this text in the member's own town */
  useEffect(() => {
    let live = true;
    if (!text) { setTwins([]); return; }
    const me = SANGHA_ME.get();
    const key = town ? townKey(town) : me ? me.town_key : "";
    apiCirclesForText(text.id).then((r) => { if (live) setTwins(r.ok ? r.data.filter((c) => c.town_key === key) : []); });
    return () => { live = false; };
  }, [text, town]);

  const needsPlace = kind === "temple" || kind === "gosala";
  const placeTaken = needsPlace && !!place && !!place.circle_id;
  const ready = !busy && name.trim().length > 0
    && (needsPlace ? !!place && !placeTaken : true)
    && (kind === "parayana" ? !!text : true)
    && (needsPlace ? true : !!town);

  /* an existing circle is opened the same way a new one is: the caller goes to it by id */
  const openCircle = (id: string) => { setName(""); setAbout(""); setText(null); setPlace(null); setQ(""); onCreated(id); };

  const start = async () => {
    if (!ready) return;
    setBusy(true); setError(null);
    const src = needsPlace && place ? place : town!;
    const tz = needsPlace ? (town?.tz || SANGHA_ME.get()?.tz || Intl.DateTimeFormat().resolvedOptions().timeZone) : town!.tz;
    const c: CircleIn = {
      name: name.trim(), about: about.trim(), kind,
      place_id: needsPlace && place ? place.id : null,
      text_id: kind === "parayana" && text ? text.id : null,
      text_title: kind === "parayana" && text ? catalogueTitle(text, "roman") : null,
      town: "town" in src ? src.town : src.name, admin: src.admin, cc: src.cc,
      lat: Number(src.lat), lon: Number(src.lon), tz,
    };
    const r = await SANGHA_CIRCLES.create(c);
    setBusy(false);
    if (!r.ok) { setError(r.error); return; }
    setName(""); setAbout(""); setText(null); setPlace(null); setQ("");
    onCreated(r.data);
  };

  return (
    <>
      <Sheet open={open && !pick} onClose={onClose} label={t("sangha.circles.new.title")} overlayEl={overlayEl}>
        <h2 className="display" style={{ fontSize: "1.375rem", fontWeight: 400, margin: "0 0 8px" }}>{t("sangha.circles.new.title")}</h2>
        <Field label={t("sangha.circles.new.name")}>
          <Input value={name} maxLength={80} placeholder={t("sangha.circles.new.namePh")} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label={t("sangha.circles.new.about")}>
          <TextArea value={about} placeholder={t("sangha.circles.new.aboutPh")} onChange={(e) => setAbout(e.target.value)} />
        </Field>
        <div className="set-field">
          <span className="set-field-top"><span className="set-field-label">{t("sangha.circles.new.kind")}</span></span>
          <Chips options={CIRCLE_KINDS.map((k) => ({ value: k.value, label: t(k.key) }))} value={kind}
            onChange={(k) => { setKind(k); if (k !== "temple" && k !== "gosala") setPlace(null); if (k !== "parayana") setText(null); }} />
        </div>

        {needsPlace && (
          <div className="set-body" style={{ marginTop: 8 }}>
            <Row label={place ? place.name : t("sangha.circles.new.choosePlace")} sub={place ? townLabel(place) : undefined} onClick={() => setPick("place")} />
            {place && !placeTaken && <Note>{t("sangha.circles.new.placeNote")}</Note>}
            {placeTaken && (
              <>
                <Note caution>{t("sangha.circles.new.placeHas")}</Note>
                <button type="button" className="cta" onClick={() => openCircle(place!.circle_id!)}>{t("sangha.circles.new.open")}</button>
              </>
            )}
          </div>
        )}

        {kind === "parayana" && (
          <div style={{ marginTop: 8 }}>
            {text ? (
              <Row label={catalogueTitle(text, lang)} sub={t("sangha.circles.new.text")} onClick={() => { setText(null); setQ(""); }}
                ctl={<span className="chip">{t("sangha.board.edit")}</span>} />
            ) : (
              <>
                <Field label={t("sangha.circles.new.text")}>
                  <Input value={q} placeholder={t("sangha.circles.new.textPh")} onChange={(e) => setQ(e.target.value)} />
                </Field>
                <div className="set-body">
                  {hits.map((h) => <Row key={h.id} label={catalogueTitle(h, lang)} sub={h.deity} onClick={() => { setText(h); setHits([]); setQ(""); }} />)}
                </div>
              </>
            )}
            {twins.length > 0 && (
              <div style={{ marginTop: 10 }}>
                <Note caution>{t("sangha.circles.new.textHas")}</Note>
                <div className="set-body">
                  {twins.map((c) => <Row key={c.id} label={c.name} sub={townLabel(c)} onClick={() => openCircle(c.id)} />)}
                </div>
              </div>
            )}
          </div>
        )}

        {!needsPlace && (
          <div style={{ marginTop: 8 }}>
            <Row label={town ? townLabel({ town: town.name, admin: town.admin, cc: town.cc }) : t("sangha.circles.new.townPick")}
              sub={t("sangha.circles.new.town")} onClick={() => setPick("town")} />
          </div>
        )}

        {error && <div style={{ marginTop: 12 }}><Note caution>{error}</Note></div>}
        {!placeTaken && (
          <button type="button" className="cta" style={{ marginTop: 16 }} disabled={!ready} onClick={() => void start()}>{t("sangha.circles.new.go")}</button>
        )}
      </Sheet>

      <PlacePickSheet open={pick === "place"} onClose={() => setPick(null)} overlayEl={overlayEl} lang={lang}
        kind={kind === "gosala" ? "gosala" : kind === "temple" ? "temple" : null}
        onPick={(pl) => { setPlace(pl); setPick(null); }} />
      <TownSheet open={pick === "town"} onClose={() => setPick(null)} overlayEl={overlayEl} lang={lang}
        onPick={(tw) => { setTown(tw); setPick(null); }} />
    </>
  );
}
