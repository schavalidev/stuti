/* ============================================================
   SANGHA — Call a sitting
   A sheet inside a circle. The circle's own text and place are offered
   first, because most sittings of a pārāyaṇa or temple circle are about
   that text or at that place. The server's checks are mirrored here only
   so far as a clear sentence goes; its own words are shown when it refuses.
   ============================================================ */
import { useEffect, useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { catalogueSearch, catalogueTitle, type CatalogueText } from "./sangha-catalogue";
import { Sheet, Chips, Field, Input, TextArea, Switch, Note, Row, Panel, deviceTz, toIso } from "./sangha-ui";
import { apiCallSitting, type SittingKind, type Mode, type CircleCard, type PlaceCard } from "./sangha-api";
import { SITTING_KINDS, MODES } from "./sangha-sittings";
import { PlacePickSheet } from "./sangha-place-pick-sheet";

SANGHA_L.add({
  "sangha.sittings.new.title": { roman: "Call a sitting", deva: "बैठक बुलाएँ", telugu: "సమావేశానికి పిలవండి" },
  "sangha.sittings.new.kind": { roman: "What kind of sitting", deva: "किस प्रकार की बैठक", telugu: "ఏ రకమైన సమావేశం" },
  "sangha.sittings.new.name": { roman: "Title", deva: "शीर्षक", telugu: "శీర్షిక" },
  "sangha.sittings.new.text": { roman: "Text from Anushtaanam", deva: "अनुष्ठानम् से पाठ", telugu: "అనుష్ఠానం నుండి పాఠం" },
  "sangha.sittings.new.textsearch": { roman: "Search by name", deva: "नाम से खोजें", telugu: "పేరుతో వెతకండి" },
  "sangha.sittings.new.textclear": { roman: "Change", deva: "बदलें", telugu: "మార్చండి" },
  "sangha.sittings.new.date": { roman: "Date", deva: "तारीख", telugu: "తేదీ" },
  "sangha.sittings.new.time": { roman: "Time", deva: "समय", telugu: "సమయం" },
  "sangha.sittings.new.tz": { roman: "Time in {tz}", deva: "{tz} का समय", telugu: "{tz} సమయంలో" },
  "sangha.sittings.new.minutes": { roman: "How long, in minutes", deva: "कितनी देर, मिनटों में", telugu: "ఎంతసేపు, నిమిషాలలో" },
  "sangha.sittings.new.mode": { roman: "How people join", deva: "लोग कैसे जुड़ेंगे", telugu: "ప్రజలు ఎలా చేరతారు" },
  "sangha.sittings.new.place": { roman: "Place", deva: "स्थान", telugu: "స్థలం" },
  "sangha.sittings.new.fromdir": { roman: "Choose from the directory", deva: "सूची से चुनें", telugu: "జాబితా నుండి ఎంచుకోండి" },
  "sangha.sittings.new.placewords": { roman: "Or a place in words", deva: "या शब्दों में स्थान", telugu: "లేదా మాటల్లో స్థలం" },
  "sangha.sittings.new.placenote": { roman: "A name, never an address with a phone number", deva: "एक नाम, फ़ोन नम्बर वाला पता कभी नहीं", telugu: "ఒక పేరు మాత్రమే, ఫోన్ నంబరుతో చిరునామా ఎప్పుడూ కాదు" },
  "sangha.sittings.new.link": { roman: "Link to join online", deva: "ऑनलाइन जुड़ने की कड़ी", telugu: "ఆన్‌లైన్‌లో చేరడానికి లింకు" },
  "sangha.sittings.new.linknote": { roman: "It must begin with https://", deva: "यह https:// से शुरू होनी चाहिए", telugu: "ఇది https:// తో మొదలవ్వాలి" },
  "sangha.sittings.new.note": { roman: "A note for those coming", deva: "आने वालों के लिए टिप्पणी", telugu: "వచ్చేవారికి గమనిక" },
  "sangha.sittings.new.open": { roman: "Open to anyone in the Sangha", deva: "सङ्घ में सबके लिए खुली", telugu: "సంఘంలో ఎవరికైనా తెరిచి ఉంది" },
  "sangha.sittings.new.opensub": { roman: "Home shows it to people within 50 km", deva: "घर पृष्ठ इसे 50 कि.मी. के भीतर के लोगों को दिखाएगा", telugu: "50 కి.మీ. లోపు ఉన్నవారికి ఇంటి తెరలో కనిపిస్తుంది" },
  "sangha.sittings.new.call": { roman: "Call", deva: "बुलाएँ", telugu: "పిలవండి" },
  "sangha.sittings.new.needtitle": { roman: "Please give the sitting a title.", deva: "कृपया बैठक को एक शीर्षक दें।", telugu: "దయచేసి సమావేశానికి శీర్షిక ఇవ్వండి." },
  "sangha.sittings.new.needwhen": { roman: "Please choose the date and time.", deva: "कृपया तारीख और समय चुनें।", telugu: "దయచేసి తేదీ, సమయం ఎంచుకోండి." },
  "sangha.sittings.new.needplace": { roman: "Please name a place for a sitting in person.", deva: "प्रत्यक्ष बैठक के लिए कृपया स्थान बताएँ।", telugu: "ప్రత్యక్ష సమావేశానికి దయచేసి స్థలం తెలపండి." },
  "sangha.sittings.new.needlink": { roman: "Please give an https link for an online sitting.", deva: "ऑनलाइन बैठक के लिए कृपया https कड़ी दें।", telugu: "ఆన్‌లైన్ సమావేశానికి దయచేసి https లింకు ఇవ్వండి." },
});

const MINUTES = [30, 60, 90, 120, 180] as const;
type Min = `${(typeof MINUTES)[number]}`;

export function SittingNewSheet({ open, onClose, circle, onCalled, overlayEl, lang }:
  { open: boolean; onClose: () => void; circle: CircleCard; onCalled: (id: string) => void; overlayEl: HTMLElement | null; lang: Lang }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [kind, setKind] = useState<SittingKind>(circle.kind === "parayana" ? "parayana" : circle.kind === "temple" ? "temple_visit" : "other");
  const [title, setTitle] = useState("");
  const [text, setText] = useState<{ id: string; title: string } | null>(null);
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<CatalogueText[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [minutes, setMinutes] = useState<Min>("60");
  const [mode, setMode] = useState<Mode>("in_person");
  const [place, setPlace] = useState<PlaceCard | { id: string; name: string } | null>(null);
  const [placeWords, setPlaceWords] = useState("");
  const [pick, setPick] = useState(false);
  const [link, setLink] = useState("");
  const [note, setNote] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const tz = deviceTz();

  /* the circle's own text and place are the first offer each time the sheet opens */
  useEffect(() => {
    if (!open) return;
    setErr(null);
    setText(circle.kind === "parayana" && circle.text_id && circle.text_title ? { id: circle.text_id, title: circle.text_title } : null);
    setPlace(circle.place_id && circle.place_name ? { id: circle.place_id, name: circle.place_name } : null);
  }, [open, circle.kind, circle.text_id, circle.text_title, circle.place_id, circle.place_name]);

  useEffect(() => {
    let live = true;
    if (q.trim().length < 2) { setHits([]); return; }
    void catalogueSearch(q, lang, 8).then((r) => { if (live) setHits(r); });
    return () => { live = false; };
  }, [q, lang]);

  const wantsText = kind === "parayana" || kind === "pravachana";
  const wantsPlace = mode === "in_person" || mode === "both";
  const wantsLink = mode === "online" || mode === "both";

  const call = async () => {
    setErr(null);
    if (title.trim().length < 2) { setErr(t("sangha.sittings.new.needtitle")); return; }
    if (!date || !time) { setErr(t("sangha.sittings.new.needwhen")); return; }
    if (wantsPlace && !place && !placeWords.trim()) { setErr(t("sangha.sittings.new.needplace")); return; }
    if (wantsLink && !/^https:\/\//.test(link.trim())) { setErr(t("sangha.sittings.new.needlink")); return; }
    setBusy(true);
    const r = await apiCallSitting({
      circle_id: circle.id, kind, title: title.trim(),
      text_id: wantsText && text ? text.id : null, text_title: wantsText && text ? text.title : null,
      starts_at: toIso(date, time), tz, minutes: Number(minutes), mode,
      place: wantsPlace ? (place ? place.name : placeWords.trim()) : null,
      place_id: wantsPlace && place ? place.id : null,
      link: wantsLink ? link.trim() : null,
      open: isOpen, note: note.trim(),
    });
    setBusy(false);
    if (!r.ok) { setErr(r.error); return; }
    onCalled(r.data);
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose} label={t("sangha.sittings.new.title")} overlayEl={overlayEl}>
      <h2 className="display" style={{ fontWeight: 400, margin: "0 0 12px" }}>{t("sangha.sittings.new.title")}</h2>

      <Field label={t("sangha.sittings.new.kind")}>
        <Chips options={SITTING_KINDS.map((k) => ({ value: k.value, label: t(k.key) }))} value={kind} onChange={setKind} />
      </Field>
      <Field label={t("sangha.sittings.new.name")}>
        <Input maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} />
      </Field>

      {wantsText && (
        <Field label={t("sangha.sittings.new.text")}>
          {text ? (
            <Row label={text.title} ctl={<button type="button" className="ghost" onClick={() => setText(null)}>{t("sangha.sittings.new.textclear")}</button>} />
          ) : (
            <>
              <Input placeholder={t("sangha.sittings.new.textsearch")} value={q} onChange={(e) => setQ(e.target.value)} />
              {hits.length > 0 && (
                <Panel>
                  {hits.map((h) => (
                    <Row key={h.id} label={catalogueTitle(h, lang)} onClick={() => { setText({ id: h.id, title: catalogueTitle(h, lang) }); setQ(""); }} />
                  ))}
                </Panel>
              )}
            </>
          )}
        </Field>
      )}

      <Field label={t("sangha.sittings.new.date")}>
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </Field>
      <Field label={t("sangha.sittings.new.time")} note={SANGHA_L.tf("sangha.sittings.new.tz", lang, { tz })}>
        <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </Field>
      <Field label={t("sangha.sittings.new.minutes")}>
        <Chips<Min> options={MINUTES.map((m) => ({ value: String(m) as Min, label: String(m) }))} value={minutes} onChange={setMinutes} />
      </Field>
      <Field label={t("sangha.sittings.new.mode")}>
        <Chips options={MODES.map((m) => ({ value: m.value, label: t(m.key) }))} value={mode} onChange={setMode} />
      </Field>

      {wantsPlace && (
        <div className="set-sect">
          <Panel>
            <Row label={place ? place.name : t("sangha.sittings.new.fromdir")} sub={place ? t("sangha.sittings.new.fromdir") : undefined} onClick={() => setPick(true)} />
          </Panel>
          {!place && (
            <Field label={t("sangha.sittings.new.placewords")} note={t("sangha.sittings.new.placenote")}>
              <Input maxLength={200} value={placeWords} onChange={(e) => setPlaceWords(e.target.value)} />
            </Field>
          )}
          {place && <button type="button" className="ghost" onClick={() => setPlace(null)}>{t("sangha.sittings.new.textclear")}</button>}
        </div>
      )}
      {wantsLink && (
        <Field label={t("sangha.sittings.new.link")} note={t("sangha.sittings.new.linknote")}>
          <Input type="url" inputMode="url" maxLength={400} placeholder="https://" value={link} onChange={(e) => setLink(e.target.value)} />
        </Field>
      )}

      <Field label={t("sangha.sittings.new.note")}>
        <TextArea maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>

      <div className="set-sect">
        <Switch on={isOpen} onChange={setIsOpen} label={t("sangha.sittings.new.open")} />
        <Note>{t("sangha.sittings.new.opensub")}</Note>
      </div>

      {err && <Note caution>{err}</Note>}
      <button type="button" className="cta" disabled={busy} onClick={() => void call()}>{t("sangha.sittings.new.call")}</button>

      <PlacePickSheet open={pick} onClose={() => setPick(false)} overlayEl={overlayEl} lang={lang}
        onPick={(pl) => { setPlace(pl); setPick(false); }} />
    </Sheet>
  );
}
