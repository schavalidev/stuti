import React from "react";
import { Icon } from "./stuti-icons";
import { STUTI_DEITY_JANMA } from "./stuti-deity-janma-core";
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
};
const djFont = (lang) => lang === "telugu" ? "var(--font-telugu)" : lang === "roman" ? "var(--font-display)" : "var(--font-deva)";

/* each day as a date leaf (year, date, month) the name shows on a tap. Tapping one opens what the tradition keeps. */
function JanmaCals({ items, lang, lead }) {
  const [open, setOpen] = React.useState(null);
  const [shown, setShown] = React.useState(false);
  const locale = lang === "telugu" ? "te-IN" : lang === "deva" ? "hi-IN" : "en-IN";
  const font = djFont(lang);
  const list = items.slice().sort((a, b) => (a.date ? a.date.getTime() : Infinity) - (b.date ? b.date.getTime() : Infinity));
  const cur = list.find((x) => x.id === open);
  return (
    <div className="jc">
      <div className="jc-head">
        {lead}
      <button type="button" className={"jc-toggle" + (shown ? " on" : "")} aria-expanded={shown} aria-label={djPick(STUTI_DEITY_JANMA.T.cap, lang)}
        onClick={() => { setShown(!shown); setOpen(null); }}><Icon name="calendar" size={18} /></button>
      </div>
      {/* each day as one dated row: year ◆ date ◆ month over the tithi and the day's name (user, 30 Dec 2026) */}
      {shown && <div className="jc-rows">
        {list.map((x) => (
          <button key={x.id} type="button" className={"jc-row" + (open === x.id ? " on" : "")} aria-expanded={open === x.id}
            onClick={() => setOpen(open === x.id ? null : x.id)}>
            <span className="jc-date">
              <span className="jc-y">{x.date ? String(x.date.getFullYear()) : ""}</span>
              <span className="jc-dia" aria-hidden="true" />
              <span className="jc-d">{x.date ? String(x.date.getDate()) : "\u2014"}</span>
              <span className="jc-dia" aria-hidden="true" />
              <span className="jc-m" style={{ fontFamily: font }}>{x.date ? x.date.toLocaleDateString(locale, { month: "long" }) : ""}</span>
            </span>
            <span className="jc-what" style={{ fontFamily: font }}>
              {x.tithi && <span className="jc-tithi">{/* the month on top, the fortnight and tithi below */}<span className="jc-tm">{x.tithi.split(" ")[0]}</span><span className="jc-tt">{x.tithi.split(" ").slice(1).join(" ")}</span></span>}
              <span className="jc-name">{x.pic && <img className="jc-pic" src={x.pic} alt="" aria-hidden="true" />}{(() => { const n = x.name.split(" · ")[0], k = n.lastIndexOf(" "); /* the deity on top, జయంతి below */ return k > 0 ? <React.Fragment><span className="jc-nm">{n.slice(0, k)}</span><span className="jc-nm">{n.slice(k + 1)}</span></React.Fragment> : n; })()}</span>
            </span>
            {/* a second tradition's day ("· Śrāvaṇa tradition") runs as one line across the foot */}
            {x.name.indexOf(" · ") > 0 && <span className="jc-foot" style={{ fontFamily: font }}>{x.name.split(" · ").slice(1).join(" · ")}</span>}
          </button>
        ))}
      </div>}
      {cur && (
        <div className="gj-rows">
          <div className="gj-row">
            <div className="gj-body">{cur.detail}</div>
          </div>
        </div>
      )}
    </div>
  );
}

function DeityJanmaTable({ deity, lang = "deva", form = "all", lead }) {
  const G = STUTI_DEITY_JANMA, V = STUTI_VRATA;
  if (!G || !deity) return null;
  const rows = G.forDeity(deity, form);
  if (!rows.length) return null;
  const font = djFont(lang);
  const next = (r) => {
    try { const v = V.lookup(G.vratId(r)); return (v && V.nextDate(v)) || null; } catch (e) { return null; }
  };
  const items = rows.map((r) => ({
    id: r.id, name: djPick(r.name, lang), tithi: djPick(r.tithi, lang), date: next(r), vratId: G.vratId(r),
    detail: (
      <React.Fragment>
        <div className="gj-graha" style={{ fontFamily: font }}>{djPick(r.name, lang)}</div>
        {r.tithi2 && <div className="gj-lbl" style={{ fontFamily: font }}>{djPick(DJ_LBL.tradition, lang)}</div>}
        <div className="gj-when" style={{ fontFamily: font }}>{djPick(r.tithi, lang)}</div>
        {r.tithi2 && <div className="gj-when" style={{ fontFamily: font }}>{djPick(r.tithi2, lang)}</div>}
        {r.naks && <div className="gj-when" style={{ fontFamily: font }}>{djPick(r.naks, lang)}</div>}
        {r.origin && <div className="gj-meta" style={{ fontFamily: font }}>{djPick(r.origin, lang)}</div>}
      </React.Fragment>
    ),
  }));
  return <JanmaCals key={deity + form} items={items} lang={lang} lead={lead} />;
}
export { DeityJanmaTable, JanmaCals };
