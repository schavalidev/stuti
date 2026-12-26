/* ============================================================
   SANGHA — one sitting as a card
   Used by Home, the circle page and the place page; the circle name is
   shown only where the list mixes circles.
   ============================================================ */
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { Badge, fmtWhen, fmtZone } from "./sangha-ui";
import type { SittingCard } from "./sangha-api";

SANGHA_L.add({
  "sangha.sittings.coming": { roman: "{n} coming", deva: "{n} आ रहे हैं", telugu: "{n} వస్తున్నారు" },
  "sangha.sittings.held": { roman: "Held · {n} came", deva: "हो चुकी · {n} आए", telugu: "జరిగింది · {n} వచ్చారు" },
  "sangha.sittings.cancelled": { roman: "Cancelled", deva: "रद्द", telugu: "రద్దు చేయబడింది" },
  "sangha.sittings.answer.coming": { roman: "I am coming", deva: "मैं आ रहा हूँ", telugu: "నేను వస్తున్నాను" },
  "sangha.sittings.answer.maybe": { roman: "Maybe", deva: "शायद", telugu: "బహుశా" },
  "sangha.sittings.answer.no": { roman: "No", deva: "नहीं", telugu: "రాలేను" },
  "sangha.sittings.online": { roman: "Online", deva: "ऑनलाइन", telugu: "ఆన్‌లైన్" },
});

/* where the sitting is, in one line: a directory place, words, or Online */
export function sittingWhere(s: SittingCard, lang: Lang): string {
  const place = s.place_name || s.place || "";
  const online = SANGHA_L.t("sangha.sittings.online", lang);
  if (s.mode === "online") return online;
  if (s.mode === "both") return place ? place + " · " + online : online;
  return place;
}

export function SittingCardView({ s, lang, onOpen, showCircle }: { s: SittingCard; lang: Lang; onOpen: () => void; showCircle?: boolean }) {
  const zone = fmtZone(s.starts_at, s.tz, lang);
  const where = sittingWhere(s, lang);
  return (
    <button type="button" className="hymn-card sangha-card" onClick={onOpen}>
      <div className="hymn-card-title">{s.title}</div>
      {showCircle && <div className="sangha-meta">{s.circle_name}</div>}
      <div className="sangha-meta">
        <span>{fmtWhen(s.starts_at, lang)}</span>
        {where && <span>{where}</span>}
      </div>
      {zone && <div className="sangha-zone">{zone}</div>}
      <div className="sangha-meta" style={{ alignItems: "center" }}>
        {s.status === "planned" && <span>{SANGHA_L.tf("sangha.sittings.coming", lang, { n: s.coming })}</span>}
        {s.status === "planned" && s.my_answer && <span className="chip chip-on">{SANGHA_L.t("sangha.sittings.answer." + s.my_answer, lang)}</span>}
        {s.status === "held" && <Badge text={SANGHA_L.tf("sangha.sittings.held", lang, { n: s.came ?? 0 })} />}
        {s.status === "cancelled" && <Badge caution text={SANGHA_L.t("sangha.sittings.cancelled", lang)} />}
      </div>
    </button>
  );
}
