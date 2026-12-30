import React from "react";
import { STUTI_DEITY_JANMA } from "./stuti-deity-janma-core";
import { KeepBell } from "./stuti-keep";
import { STUTI_VRATA } from "./stuti-vrata-data";

/* ============================================================
   STUTI — the janma dinams on each deity's shelf
   The same table the Navagraha shelf keeps: the day's name, its month
   and tithi, then the hour and the tradition. The next date the tithi
   falls on stands at the right with a bell. Opens showing the rows when
   the shelf is read through one form, folded when the whole shelf is.
   ============================================================ */
const djPick = (o, lang) => !o ? "" : (lang === "telugu" ? (o.tel || o.roman) : lang === "deva" ? (o.deva || o.roman) : o.roman) || "";
const DJ_LBL = {
  tradition: { roman: "Tradition", deva: "परम्परा", tel: "సంప్రదాయం" },
  parents:   { roman: "Parents", deva: "माता-पिता", tel: "తల్లిదండ్రులు" },
};
const djFont = (lang) => lang === "telugu" ? "var(--font-telugu)" : lang === "roman" ? "var(--font-display)" : "var(--font-deva)";

/* each day as a date leaf (month over day) with its name and year beside it. Tapping one opens what the tradition keeps. */
function JanmaCals({ items, lang }) {
  const [open, setOpen] = React.useState(null);
  const locale = lang === "telugu" ? "te-IN" : lang === "deva" ? "hi-IN" : "en-IN";
  const font = djFont(lang);
  const list = items.slice().sort((a, b) => (a.date ? a.date.getTime() : Infinity) - (b.date ? b.date.getTime() : Infinity));
  const cur = list.find((x) => x.id === open);
  return (
    <div className="jc">
      <div className="jc-strip">
        {list.map((x) => (
          <button key={x.id} type="button" className={"jc-item" + (open === x.id ? " on" : "")} aria-expanded={open === x.id}
            onClick={() => setOpen(open === x.id ? null : x.id)}>
            <span className="jc-cal">
              <span className="jc-month" style={{ fontFamily: font }}>{x.date ? x.date.toLocaleDateString(locale, { month: "short" }) : ""}</span>
              <span className="jc-day">{x.date ? String(x.date.getDate()) : "\u2014"}</span>
            </span>
            <span className="jc-text">
              <span className="jc-name" style={{ fontFamily: font }}>{x.name}</span>
              <span className="jc-year">{x.date ? String(x.date.getFullYear()) : ""}</span>
            </span>
          </button>
        ))}
      </div>
      {cur && (
        <div className="gj-rows">
          <div className="gj-row">
            {KeepBell && <span className="pit-row-bell"><KeepBell kind="vrata" id={cur.vratId} lang={lang} size={18} /></span>}
            <div className="gj-body">{cur.detail}</div>
          </div>
        </div>
      )}
    </div>
  );
}

function DeityJanmaTable({ deity, lang = "deva", form = "all" }) {
  const G = STUTI_DEITY_JANMA, V = STUTI_VRATA;
  if (!G || !deity) return null;
  const rows = G.forDeity(deity, form);
  if (!rows.length) return null;
  const font = djFont(lang);
  const next = (r) => {
    try { const v = V.lookup(G.vratId(r)); return (v && V.nextDate(v)) || null; } catch (e) { return null; }
  };
  const items = rows.map((r) => ({
    id: r.id, name: djPick(r.name, lang), date: next(r), vratId: G.vratId(r),
    detail: (
      <React.Fragment>
        <div className="gj-graha" style={{ fontFamily: font }}>{djPick(r.name, lang)}</div>
        {r.tithi2 && <div className="gj-lbl" style={{ fontFamily: font }}>{djPick(DJ_LBL.tradition, lang)}</div>}
        <div className="gj-when" style={{ fontFamily: font }}>{djPick(r.tithi, lang)}</div>
        {r.tithi2 && <div className="gj-when" style={{ fontFamily: font }}>{djPick(r.tithi2, lang)}</div>}
        {r.naks && <div className="gj-when" style={{ fontFamily: font }}>{djPick(r.naks, lang)}</div>}
        {r.meta && <div className="gj-lbl" style={{ fontFamily: font }}>{djPick(DJ_LBL.parents, lang)}</div>}
        {r.meta && <div className="gj-meta" style={{ fontFamily: font }}>{djPick(r.meta, lang)}</div>}
        {r.origin && <div className="gj-meta" style={{ fontFamily: font }}>{djPick(r.origin, lang)}</div>}
      </React.Fragment>
    ),
  }));
  return <JanmaCals key={deity + form} items={items} lang={lang} />;
}
export { DeityJanmaTable, JanmaCals };
