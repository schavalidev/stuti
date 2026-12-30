import React from "react";
import { JanmaCals } from "./stuti-deity-janma";
import { STUTI_GRAHA_JANMA } from "./stuti-graha-janma-core";
import { STUTI_VRATA } from "./stuti-vrata-data";

/* ============================================================
   STUTI — the navagraha janma dinams, on the Navagraha shelf
   Nine rows read down like the shelf's own index: the graha, then its
   tithi and weekday, then gotra, nakṣatra and saṁvatsara. The next date
   the tithi falls on stands at the right with a bell, so the table and
   the calendar are one thing seen from two sides.
   ============================================================ */
const gjPick = (o, lang) => !o ? "" : (lang === "telugu" ? (o.tel || o.roman) : lang === "deva" ? (o.deva || o.roman) : o.roman) || "";
const gjFont = (lang) => lang === "telugu" ? "var(--font-telugu)" : lang === "roman" ? "var(--font-display)" : "var(--font-deva)";

function GrahaJanmaTable({ lang = "deva", form = "all" }) {
  const G = STUTI_GRAHA_JANMA, V = STUTI_VRATA;
  if (!G) return null;
  const rows = G.byForm(form);
  if (!rows.length) return null;
  const font = gjFont(lang);
  const next = (r) => {
    try { const v = V.lookup(G.vratId(r)); return (v && V.nextDate(v)) || null; } catch (e) { return null; }
  };
  const items = rows.map((r) => ({
    id: r.id, pic: "emblems/graha-" + ({ ravi: "surya", kuja: "mangala" }[r.id] || r.id) + ".png", name: gjPick(r.graha, lang), tithi: gjPick(r.tithi, lang), date: next(r), vratId: G.vratId(r),
    detail: (
      <React.Fragment>
        <div className="gj-graha" style={{ fontFamily: font }}>{gjPick(r.graha, lang)}</div>
        <div className="gj-when" style={{ fontFamily: font }}>{gjPick(r.tithi, lang)} · {gjPick(r.vara, lang)}</div>
        <div className="gj-meta" style={{ fontFamily: font }}>{gjPick(r.rishi, lang)} {gjPick(G.T.gotra, lang)} · {gjPick(r.naks, lang)} · {gjPick(r.samv, lang)}</div>
      </React.Fragment>
    ),
  }));
  return <JanmaCals key={form} items={items} lang={lang} />;
}
export { GrahaJanmaTable };
