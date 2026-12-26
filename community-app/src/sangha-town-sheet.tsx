/* ============================================================
   SANGHA — town sheet
   Picks the town a member is placed in: a gazetteer search from three
   letters, or one browser position that gazLocate has already rounded
   to about a kilometre before this sheet sees it.
   ============================================================ */
import { useEffect, useState } from "react";
import { GAZ_CREDIT, gazLocate, gazSearch, townLabel, type Town } from "./sangha-gaz";
import { Icon } from "./sangha-icons";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { Busy, Input, Note, Row, Sheet } from "./sangha-ui";

SANGHA_L.add({
  "sangha.town.title": { roman: "Your town", deva: "आपका नगर", telugu: "మీ ఊరు" },
  "sangha.town.search": { roman: "Type the name of your town", deva: "अपने नगर का नाम लिखें", telugu: "మీ ఊరి పేరు టైప్ చేయండి" },
  "sangha.town.locate": { roman: "Use my position", deva: "मेरी स्थिति का उपयोग करें", telugu: "నా స్థానాన్ని వాడండి" },
  "sangha.town.locate.sub": { roman: "Rounded to about a kilometre and matched to the nearest town", deva: "लगभग एक किलोमीटर तक गोल करके निकटतम नगर से मिलाया जाता है", telugu: "సుమారు ఒక కిలోమీటరుకు సవరించి దగ్గరి ఊరితో సరిపోల్చబడుతుంది" },
  "sangha.town.none": { roman: "No town was found with this name. Try another spelling.", deva: "इस नाम का कोई नगर नहीं मिला। दूसरी वर्तनी आज़माएँ।", telugu: "ఈ పేరుతో ఊరు దొరకలేదు. మరో స్పెల్లింగ్ ప్రయత్నించండి." },
  "sangha.town.more": { roman: "Type at least three letters.", deva: "कम से कम तीन अक्षर लिखें।", telugu: "కనీసం మూడు అక్షరాలు టైప్ చేయండి." },
});

export function TownSheet({ open, onClose, onPick, overlayEl, lang }:
  { open: boolean; onClose: () => void; onPick: (t: Town) => void; overlayEl: HTMLElement | null; lang: Lang }) {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Town[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { if (!open) { setQ(""); setRows([]); setError(null); } }, [open]);

  /* the search runs on every keystroke past three letters; a stale answer is dropped */
  useEffect(() => {
    let live = true;
    if (q.trim().length < 3) { setRows([]); return; }
    gazSearch(q, 20).then((r) => { if (live) setRows(r); });
    return () => { live = false; };
  }, [q]);

  const pick = (t: Town) => { onPick(t); onClose(); };

  const locate = async () => {
    setBusy(true); setError(null);
    const r = await gazLocate();
    setBusy(false);
    if (r.ok) pick(r.data); else setError(r.error);
  };

  return (
    <Sheet open={open} onClose={onClose} label={SANGHA_L.t("sangha.town.title", lang)} overlayEl={overlayEl}>
      <h2 className="display" style={{ fontWeight: 400, margin: "0 0 8px" }}>{SANGHA_L.t("sangha.town.title", lang)}</h2>
      <Input type="search" value={q} autoFocus placeholder={SANGHA_L.t("sangha.town.search", lang)} onChange={(e) => setQ(e.target.value)} />
      {error && <Note caution>{error}</Note>}
      <div className="set-panel" style={{ marginTop: 12 }}>
        <Row label={SANGHA_L.t("sangha.town.locate", lang)} sub={SANGHA_L.t("sangha.town.locate.sub", lang)}
          onClick={() => void locate()} ctl={<Icon name="locate" size={18} />} />
        {busy && <Busy />}
        {rows.map((t) => (
          <Row key={t.name + t.admin + t.cc + t.lat} label={t.name} sub={townLabel({ town: t.name, admin: t.admin, cc: t.cc })} onClick={() => pick(t)} />
        ))}
      </div>
      {q.trim().length > 0 && q.trim().length < 3 && <Note>{SANGHA_L.t("sangha.town.more", lang)}</Note>}
      {q.trim().length >= 3 && rows.length === 0 && <Note>{SANGHA_L.t("sangha.town.none", lang)}</Note>}
      <Note>{GAZ_CREDIT[lang]}</Note>
    </Sheet>
  );
}
