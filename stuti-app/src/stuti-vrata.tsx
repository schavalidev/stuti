import React from "react";
import { useLensArrange } from "./stuti-library";
import { STUTI } from "./stuti-data";
import { STUTI_EKADASHI } from "./stuti-ekadashi-data";
import { STUTI_L } from "./stuti-i18n";
import { DeityLink, Icon, Seal, deityStyle } from "./stuti-icons";
import { STUTI_KEEP } from "./stuti-keep-core";
import { KeepBell, KeepSpan } from "./stuti-keep";
import { STUTI_PARVA_KRIYA } from "./stuti-parva-kriya";
import { STUTI_PARVA_STORIES } from "./stuti-parva-stories";
import { STUTI_PREFS } from "./stuti-prefs";
import { STUTI_PROV } from "./stuti-provenance";
import { STUTI_PURNIMA } from "./stuti-purnima-data";
import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";
import { STUTI_TARPANA } from "./stuti-tarpana";
import { masaSys } from "./stuti-reckoning";
import { STUTI_TRANSLIT } from "./stuti-translit";
import { VidhiJump, vidhiReady } from "./stuti-vidhi-jump";
import { VoiceButton } from "./stuti-voice";
import { STUTI_VRATA } from "./stuti-vrata-data";

/* ============================================================
   STUTI — the Vrata lens
   Not a list of dates: a lens for things you prepare for. Which
   fall this month, how many days away, and for each one the
   samagri to gather (tickable — it is a shopping list before it
   is anything else), the vidhi in order, and the texts.
   ============================================================ */
const { useState: useStateV2, useEffect: useEffectV2, useMemo: useMemoV2 } = React;

const vRule = (v) => {
  if (v.ruleBy && STUTI_VRATA && STUTI_VRATA.southern) return v.ruleBy(STUTI_VRATA.southern());
  return (masaSys && masaSys() === "purnimanta" && v.ruleP) ? v.ruleP : v.rule;
};
export { vRule };
/* the month reckoning can change under a screen that is already open */
/* An ekādaśī's month follows the reader's pañcāṅga (rule, 30 Dec 2026): the roster
   names a dark-fortnight ekādaśī by the pūrṇimānta month; under amānta (Telugu)
   that fortnight belongs to the month before, so its month is taken from the
   previous month's bright-fortnight entry. */
function ekWhen(ek) {
  if (!ek || !ek.when || !ek.key || ek.key.paksha !== "krishna" || masaSys() !== "amanta") return ek && ek.when;
  const prev = (STUTI_EKADASHI.LIST || []).find((e) => e.key && e.key.paksha === "shukla" && e.key.masa === (ek.key.masa + 11) % 12);
  if (!prev || !prev.when) return ek.when;
  const out = {};
  const cut = { roman: " · ", deva: " ", tel: " " };
  Object.keys(ek.when).forEach((k) => {
    const sep = cut[k] || " ", a = ek.when[k], b = prev.when[k] || "";
    const ia = a.indexOf(sep), ib = b.indexOf(sep);
    out[k] = (ia > 0 && ib > 0) ? b.slice(0, ib) + a.slice(ia) : a;
  });
  return out;
}

function useMasaSys() {
  const [s, setS] = useStateV2(() => (masaSys ? masaSys() : "amanta"));
  useEffectV2(() => STUTI_PREFS.subscribe(() => setS(masaSys())), []);
  return s;
}
const vp3 = (o, lang) => (!o ? "" : lang === "telugu" ? (o.tel || o.roman) : lang === "deva" ? (o.deva || o.roman || o.tel) : o.roman);
const vLocale = (lang) => (lang === "telugu" ? "te-IN" : lang === "deva" ? "hi-IN" : undefined);
const vFont = (lang) => STUTI_L.font(lang);

function vDateStr(d, lang, opts) {
  return d.toLocaleDateString(vLocale(lang), opts || { day: "numeric", month: "short" });
}
function vAwayLabel(away, lang) {
  const L = STUTI_L;
  if (away === 0) return L.t("vrataToday", lang);
  if (away === 1) return L.t("vrataTomorrow", lang);
  return L.t("vrataInDays", lang).replace("{n}", away);
}

/* a many-day span is told by its start; while it runs, by which day it is */
function vSpanLabel(entry, lang) {
  const L = STUTI_L;
  if (entry.dayNo) {
    const end = new Date(entry.start.getFullYear(), entry.start.getMonth(), entry.start.getDate() + (entry.days || 1) - 1);
    return L.t("vrataDayOf", lang).replace("{n}", entry.dayNo).replace("{d}", entry.days) + " · " + L.t("vrataEnds", lang).replace("{date}", vDateStr(end, lang));
  }
  return L.t("vrataBegins", lang).replace("{date}", vDateStr(entry.start, lang)) + " · " + vAwayLabel(entry.away, lang);
}

/* a festival of several named days is listed day by day: the parent row
   carries the name and the span, each day below it its own line and date */
function VrataSpanRows({ entry, lang, onOpen, no }) {
  const S = STUTI, L = STUTI_L;
  const v = entry.v, font = vFont(lang);
  const end = new Date(entry.start.getFullYear(), entry.start.getMonth(), entry.start.getDate() + entry.days - 1);
  const t0 = new Date(); t0.setHours(0, 0, 0, 0);
  return (
    <div className="gs-span">
      <div className="gs-en">
        {vIsVratam(v) && <KeepBell kind="vrata" id={v.id} lang={lang} />}
        <button className="gs-main" onClick={() => onOpen(v.id)}>
          <span className="gs-no" style={{ fontFamily: font }}>{String(no)}</span>
          <span className="gs-ti"><span className="gs-d" style={{ fontFamily: font }}>{vp3(v.name, lang)}</span></span>
          <span className="gs-dl" />
          <span className="gs-vc">{vDateStr(entry.start, lang)} – {vDateStr(end, lang)}</span>
        </button>
      </div>
      {Array.from({ length: entry.days }, (_, i) => i).map((i) => {
        /* each day's line is read for that day; a day with no rite of its
           own (Dīpāvalī 2026's doubled amāvāsyā) has no row */
        const dl = STUTI_VRATA.dayLineOf ? STUTI_VRATA.dayLineOf(v, entry.start, i + 1) : v.dayLines[i];
        if (!dl) return null;
        const d = new Date(entry.start.getFullYear(), entry.start.getMonth(), entry.start.getDate() + i);
        const away = Math.round((d - t0) / 86400000);
        const past = away < 0;
        const dayNo = lang === "telugu" ? (i + 1) + "వ రోజు" : lang === "deva" ? "दिन " + (i + 1) : "Day " + (i + 1);
        return (
          <div key={i} className={"gs-en gs-en-day" + (past ? " soon" : "")}>
            <button className="gs-main" onClick={() => onOpen(v.id)}>
              <span className="gs-no gs-day-no" style={{ fontFamily: font }}>{dayNo}</span>
              <span className="gs-ti">
                <span className="gs-day-line">{vp3(dl, lang)}</span>
                {dl.mark && <span className="gs-day-mark">{vp3(dl.mark, lang)}</span>}
              </span>
              <span className="gs-dl" />
              <span className={"gs-vc" + (!past && away <= 10 ? " gs-vc-soon" : "")}>{vDateStr(d, lang)}{past ? "" : " · " + vAwayLabel(away, lang)}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- one row in the lens: granthasūcī entry, not a card ---------------- */
/* a full-moon row reads "[month] Pūrṇimā · [viśeṣa tithi]"; colour the
   month's pūrṇimā apart from the day's own occasion so the eye finds the
   month at once. Only when both halves are present — a plain name stays one
   colour. */
function vNameColored(name, lang) {
  const txt = vp3(name, lang);
  const fold = (s) => (STUTI_TRANSLIT ? STUTI_TRANSLIT.fold(s) : String(s).toLowerCase());
  const isPur = (p) => fold(p).indexOf("purnima") !== -1 || /పౌర్ణమ|పూర్ణిమ|पूर्णिम/.test(p);
  const parts = String(txt).split(" · ");
  const masaIdx = parts.findIndex(isPur);
  if (masaIdx === -1) return txt;
  return parts.map((p, i) => (
    <React.Fragment key={i}>
      {i > 0 && <span className="gs-nsep"> · </span>}
      <span className={i === masaIdx ? "gs-n-masa" : "gs-n-visesha"}>{p}</span>
    </React.Fragment>
  ));
}

function VrataRow({ entry, lang, onOpen, no }) {
  if (entry.days > 1 && entry.v.dayLines && entry.v.dayLines.length) return <VrataSpanRows entry={entry} lang={lang} onOpen={onOpen} no={no} />;
  const S = STUTI;
  const v = entry.v, d = S.deityById[v.deity];
  const soon = entry.away <= 10;
  const font = vFont(lang);
  return (
    <div className="gs-en">
      {vIsVratam(v) && <KeepBell kind="vrata" id={v.id} lang={lang} />}
      <button className="gs-main" onClick={() => onOpen(v.id)}>
        <span className="gs-no" style={{ fontFamily: font }}>{String(no)}</span>
        <span className="gs-ti"><span className="gs-d" style={{ fontFamily: font }}>{vNameColored(v.name, lang)}</span></span>
        <span className="gs-dl" />
        <span className={"gs-vc" + (soon ? " gs-vc-soon" : "")}>{entry.days > 1 ? vSpanLabel(entry, lang) : vDateStr(entry.date, lang) + " · " + vAwayLabel(entry.away, lang)}</span>
      </button>
    </div>
  );
}


/* ---- a grahaṇa on the festival list (user, 31 Dec 2026) ----
   A grahaṇa is not derived from a tithi, so STUTI_VRATA never held one, and
   the Festivals tab said nothing about the two or three days in a year that
   stop a house's cooking and worship outright. The days come from the same
   reader the tarpaṇa calendar uses, so the two screens cannot disagree: seen
   from HERE, and no upacchāyā, because an eclipse nobody here can see brings
   no observance with it. They are rows and not entries — there is no vidhi
   page behind a grahaṇa — so the hours are printed on the row itself. */
/* The name on this list is the grahaṇa, not the tarpaṇam: the tarpaṇa
   calendar's own name ends in Tarpaṇam because that is what the day is FOR
   there, while here the day itself is the entry and the rite is named after
   it. The type words keep their attributive form — ఖగ్రాస, not ఖగ్రాసం. */
const GR_NAME = {
  type: { total: { roman: "Khagrāsa", deva: "खग्रास", tel: "ఖగ్రాస" },
          annular: { roman: "Valayākāra", deva: "वलयाकार", tel: "వలయాకార" },
          partial: { roman: "Khaṇḍa", deva: "खण्ड", tel: "ఖండ" } },
  kind: { solar: { roman: "Sūrya Grahaṇam", deva: "सूर्य ग्रहण", tel: "సూర్య గ్రహణం" },
          lunar: { roman: "Candra Grahaṇam", deva: "चन्द्र ग्रहण", tel: "చంద్ర గ్రహణం" } },
  tarpana: { roman: "Grahaṇa Tarpaṇam", deva: "ग्रहण तर्पणम्", tel: "గ్రహణ తర్పణం" },
};
const grName = (gr) => {
  const k = GR_NAME.kind[gr && gr.kind], t = GR_NAME.type[gr && gr.type];
  if (!k) return { roman: "Grahaṇam", deva: "ग्रहण", tel: "గ్రహణం" };
  const j = (f) => [t ? t[f] : "", k[f]].filter(Boolean).join(" ");
  return { roman: j("roman"), deva: j("deva"), tel: j("tel") };
};
function GrahanaRow({ entry, lang, no }) {
  const gr = entry.grahana, font = vFont(lang), P = AKSHARA_PANCHANGA;
  const soon = entry.away <= 10;
  const hours = gr && gr.seenFromMin != null && gr.seenToMin != null
    ? P.fmtTime(gr.seenFromMin) + " – " + P.fmtTime(gr.seenToMin) : null;
  /* the hours first, because they are what the day asks of a household, and
     the rite beside them, so the tarpaṇam is not hidden a screen away */
  const span = [hours, vp3(GR_NAME.tarpana, lang)].filter(Boolean).join(" · ");
  return (
    <div className="gs-en">
      <div className="gs-main">
        <span className="gs-no" style={{ fontFamily: font }}>{String(no)}</span>
        <span className="gs-ti">
          <span className="gs-d" style={{ fontFamily: font }}>{vp3(entry.v.name, lang)}</span>
          {span && <span className="gs-day-line" style={{ fontFamily: font }}>{span}</span>}
        </span>
        <span className="gs-dl" />
        <span className={"gs-vc" + (soon ? " gs-vc-soon" : "")}>{vDateStr(entry.date, lang) + " · " + vAwayLabel(entry.away, lang)}</span>
      </div>
    </div>
  );
}

/* ---------------- the lens ---------------- */
/* One engine, two lenses. A vratam is something you keep — fast, niyama,
   samagri — and a parva is something the whole house observes; the same
   almanac finds both dates, so they share the row, the search and the guide,
   and differ only in which half of the pool they draw from. */
const vIsVratam = (v) => (STUTI_PROV ? STUTI_PROV.isType(v, "vratam", "cycle", "diksha") : v.kind === "vratam");
/* a vow bound to no month: begun on any week, kept every fortnight, or on any
   favourable day. It has no place in a list ordered by date. */
const vIsVow = (v) => !!(v.floating || v.optional || v.everyMonth || (STUTI_PROV && STUTI_PROV.isType(v, "diksha")));
/* the vows that come round every month — the ekādaśīs of both fortnights, the
   pradoṣa, the pūrṇimā vows — fill a dated list with the same four names over
   and over, so they keep a tab of their own (user, 31 Dec 2026) */
const vIsEkadashi = (v) => /ekadashi/i.test(v.id) || !!v.asEkadashi;
const vIsMonthly = (v) => !!v.everyMonth || vIsEkadashi(v);
const vVowGroup = (v) => (v.optional && !v.floating ? "vrataGrpAny" : v.everyMonth ? "vrataGrpFortnight" : STUTI_PROV && STUTI_PROV.isType(v, "diksha") ? "vrataGrpDiksha" : "vrataGrpCycle");

/* one row on the vow tab: name and rule, no date; a dīkṣā with a fixed span adds it */
function VowRow({ v, lang, onOpen, no, entry }) {
  const font = vFont(lang);
  const span = entry && entry.days > 1 && !v.floating ? vSpanLabel(entry, lang) : null;
  return (
    <div className="gs-en">
      <KeepBell kind="vrata" id={v.id} lang={lang} />
      <button className="gs-main" onClick={() => onOpen(v.id)}>
        <span className="gs-no" style={{ fontFamily: font }}>{String(no)}</span>
        <span className="gs-ti">
          <span className="gs-d" style={{ fontFamily: font }}>{vp3(v.name, lang)}</span>
          <span className="gs-vow-rule">{vp3(vRule(v), lang)}</span>
        </span>
        {span && <span className="gs-dl" />}
        {span && <span className="gs-vc">{span}</span>}
      </button>
    </div>
  );
}

/* the lens search query outlives a trip into a detail and back, so opening
   an Ekādaśī from a search and returning lands on the same results */
const vrataLensQ = {};
function VrataLens({ go, lang, onOpen, only = "vratam", ph = "vrataSearchPh", none = "vrataNoMatch" }) {
  const L = STUTI_L, V = STUTI_VRATA;
  useMasaSys();
  const [q, setQ0] = useStateV2(() => vrataLensQ[only] || "");
  const setQ = (val) => { const v = typeof val === "function" ? val(vrataLensQ[only] || "") : val; vrataLensQ[only] = v; setQ0(v); };
  const [tab, setTab] = useStateV2("year");
  const arr = useLensArrange({ lenses: [{ id: "year", key: "vrataTabYear" }, { id: "month", key: "vrataTabMonth" }, { id: "vow", key: "vrataTabVow" }], storageKey: "stuti-vrata-tab-order", lang });
  const now = new Date();
  /* Pitṛ Tarpaṇam stands among the parvas again (user, 31 Dec 2026). It is
     the day three generations are given water, and a reciter looking for it
     looks where the other parva days are. */
  const poolBase = V.upcoming().filter((x) => (only === "vratam" ? vIsVratam(x.v) : !vIsVratam(x.v)));
  /* the grahaṇas of the year ahead join the parva list, dated among it */
  const grahanas = useMemoV2(() => {
    if (only !== "parva" || !STUTI_TARPANA) return [];
    let days = [];
    try { days = STUTI_TARPANA.grahanaDaysAhead(14) || []; } catch (e) { return []; }
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    return days.map((g) => ({
      grahana: g.gr, date: g.date, start: g.date, days: 1,
      away: Math.round((new Date(g.date.getFullYear(), g.date.getMonth(), g.date.getDate()) - t0) / 86400000),
      v: { id: "grahana|" + g.date.toDateString(), kind: "grahana", name: grName(g.gr) },
    }));
  }, [only]);
  const pool = grahanas.length ? poolBase.concat(grahanas).sort((a, b) => (a.date || 0) - (b.date || 0)) : poolBase;
  /* the vows bound to no month sit on their own tab; the dated list is annual */
  const monthly = only === "vratam" ? pool.filter((x) => vIsMonthly(x.v)) : [];
  const vows = only === "vratam" ? pool.filter((x) => vIsVow(x.v) && !vIsMonthly(x.v)) : [];
  const all = only === "vratam" ? pool.filter((x) => !vIsVow(x.v) && !vIsMonthly(x.v)) : pool;
  /* the list is a calendar until someone types: then it is a name lookup,
     flat and date-ordered, because "when is Varalakṣmī" is the only
     question a search on this lens is ever asked. */
  const fold = (s) => (STUTI_TRANSLIT ? STUTI_TRANSLIT.fold(s) : String(s).toLowerCase());
  const qf = fold(q).trim().replace(/pournn?am[ia]|poornn?am[ia]|punn?am[ia]|purnami|pornima|pornami|punima|punami/g, "purnima");
  const hayOf = (v) => { let h = fold([v.name.roman, v.name.deva, v.name.tel].filter(Boolean).join(" ")); if (h.indexOf("purnima") !== -1) h += " " + fold("poornima pournima pournami punnami poornnima pournnami"); return h; };
  const hits = qf ? pool.filter((x) => hayOf(x.v).indexOf(qf) !== -1)
    .sort((a, b) => (b.v.everyMonth ? 1 : 0) - (a.v.everyMonth ? 1 : 0)) : null;
  /* a span that began last month but is still running belongs with this month,
     not dumped into "coming" behind every later date */
  const spanEndOf = (x) => new Date(x.start.getFullYear(), x.start.getMonth(), x.start.getDate() + (x.days || 1) - 1);
  const inThisMonth = (x) => (x.start.getFullYear() === now.getFullYear() && x.start.getMonth() === now.getMonth()) || (x.dayNo && spanEndOf(x) >= now);
  const thisMonth = all.filter(inThisMonth);
  const later = all.filter((x) => thisMonth.indexOf(x) === -1);
  const monthName = now.toLocaleDateString(vLocale(lang), { month: "long" });
  const rowOf = (x, n2) => (x.grahana ? <GrahanaRow key={x.v.id} entry={x} lang={lang} no={n2} /> : <VrataRow key={x.v.id} entry={x} lang={lang} onOpen={onOpen} no={n2} />);
  let n = 0;
  return (
    <div className="lens-pad">
      <div className="nomu-lens-head">
        {only === "vratam" && <div className="gs-wm gs-wm-nomu gs-wm-vrata">
          <img className="emblem-img emblem-img--day" src="emblems/kalasham-inkday.png" alt="" draggable="false" />
          <img className="emblem-img emblem-img--night" src="emblems/kalasham-inknight.png" alt="" draggable="false" />
        </div>}
        {only === "parva" && <div className="gs-wm gs-wm-nomu gs-wm-parva">
          <img className="emblem-img emblem-img--day" src="emblems/harathi-inkday.png" alt="" draggable="false" />
          <img className="emblem-img emblem-img--night" src="emblems/harathi-inknight.png" alt="" draggable="false" />
        </div>}
        <div className="vr-find vr-find-compact vr-find-side">
          <div className="search-field search-field-sm">
            <Icon name="search" size={18} />
            <input className="search-input" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={L.t(ph, lang)} aria-label={L.t(ph, lang)} style={{ fontFamily: vFont(lang) }} />
            <VoiceButton lang={lang} onInterim={setQ} onResult={setQ} />
            {q && <button className="icon-btn vr-find-x" onClick={() => setQ("")} aria-label={L.t("startOver", lang)}><Icon name="close" size={17} /></button>}
          </div>
        </div>
      </div>

      {only === "vratam" && !hits && (
        <React.Fragment>
        <div className={"cal-lenses vr-tabs" + (arr.arranging ? " arranging" : "")} role="tablist">
          {arr.ordered.map(({ id, key }) => (
            <button key={id} role="tab" aria-selected={tab === id} data-lens={id} {...arr.pill(id)} className={"cal-lens" + (tab === id ? " on" : "") + (arr.dragId === id ? " dragging" : "")} style={{ fontFamily: vFont(lang) }} onClick={() => { if (!arr.arranging) setTab(id); }}>{L.t(key, lang)}</button>
          ))}
        </div>
        {arr.note}
        </React.Fragment>
      )}

      {hits ? (
        <div className="gs-ix">
          <div className="gs-sec">{hits.length ? L.t("vrataFound", lang).replace("{n}", hits.length) : L.t(none, lang)}</div>
          {hits.map((x) => (vIsVow(x.v) && only === "vratam" ? <VowRow key={x.v.id} v={x.v} entry={x} lang={lang} onOpen={onOpen} no={++n} /> : rowOf(x, ++n)))}
        </div>
      ) : tab === "month" && only === "vratam" ? (
      <div className="gs-ix">
        {[["vrataGrpEveryMonth", (x) => x.v.everyMonth], ["vrataGrpEkadashiYear", (x) => !x.v.everyMonth]].map(([g, test]) => {
          const rows = monthly.filter(test);
          if (!rows.length) return null;
          return (
            <React.Fragment key={g}>
              <div className="gs-sec">{L.t(g, lang)}</div>
              {rows.map((x) => (vIsVow(x.v) ? <VowRow key={x.v.id} v={x.v} entry={x} lang={lang} onOpen={onOpen} no={++n} /> : <VrataRow key={x.v.id} entry={x} lang={lang} onOpen={onOpen} no={++n} />))}
            </React.Fragment>
          );
        })}
      </div>
      ) : tab === "vow" && only === "vratam" ? (
      <div className="gs-ix">
        {["vrataGrpCycle", "vrataGrpDiksha", "vrataGrpFortnight", "vrataGrpAny"].map((g) => {
          const rows = vows.filter((x) => vVowGroup(x.v) === g);
          if (!rows.length) return null;
          return (
            <React.Fragment key={g}>
              <div className="gs-sec">{L.t(g, lang)}</div>
              {rows.map((x) => <VowRow key={x.v.id} v={x.v} entry={x} lang={lang} onOpen={onOpen} no={++n} />)}
            </React.Fragment>
          );
        })}
        <div className="vr-caveat">{L.t("vrataVowNote", lang)}</div>
      </div>
      ) : (
      <div className="gs-ix">
        {thisMonth.length > 0 && (
          <React.Fragment>
            <div className="gs-sec">{monthName}</div>
            {thisMonth.map((x) => rowOf(x, ++n))}
          </React.Fragment>
        )}
        <div className="gs-sec">{L.t("vrataComing", lang)}</div>
        {later.map((x) => rowOf(x, ++n))}
      </div>
      )}

      {tab !== "vow" && <div className="vr-caveat">{L.t("vrataDateNote", lang)}</div>}
      <div style={{ height: 32 }} />
    </div>
  );
}

/* ---------------- samagri: a list you tick while shopping ---------------- */
function SamagriList({ vrataId, items, lang }) {
  const L = STUTI_L;
  const key = "stuti-samagri-" + vrataId;
  const [done, setDone] = useStateV2(() => {
    try { const a = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  });
  useEffectV2(() => { try { localStorage.setItem(key, JSON.stringify(done)); } catch (e) {} }, [done, key]);
  const toggle = (i) => setDone((d) => (d.indexOf(i) !== -1 ? d.filter((x) => x !== i) : d.concat([i])));
  const left = items.length - done.length;
  return (
    <div className="sam-block">
      <div className="sam-head">
        <span className="eyebrow">{L.t("samagri", lang)}</span>
        <span className="sam-count">{left > 0 ? L.t("samagriLeft", lang).replace("{n}", left) : L.t("samagriAll", lang)}</span>
      </div>
      <ul className="sam-list">
        {items.map((it, i) => {
          const on = done.indexOf(i) !== -1;
          return (
            <li key={i} className={"sam-item" + (on ? " on" : "")}>
              <button onClick={() => toggle(i)} aria-pressed={on}>
                <span className="sam-box">{on && <Icon name="check" size={15} />}</span>
                <span className="sam-text">{vp3(it, lang)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {done.length > 0 && (
        <button className="sam-clear" onClick={() => setDone([])}>
          <Icon name="repeat" size={14} /> {L.t("startOver", lang)}
        </button>
      )}
    </div>
  );
}

/* ---------------- the named Ekādaśī of this fortnight ----------------
   The Ekādaśī vratam is one row, but each fortnight's fast has its own
   name, story and source — and a few are kept their own way. The page
   reads the pañcāṅga for the coming Ekādaśī, names it, tells it, and
   closes with the keeping shared by all twenty-six. */
function EkadashiNamed({ v, lang, font }) {
  const [ekTab, setEkTab] = React.useState("katha");
  const E = STUTI_EKADASHI, V = STUTI_VRATA;
  if (!E) return null;
  const named = E.byId(v.id);
  const date = V.nextDate(v);
  const ek = named || (date ? E.pick(date) : null);
  if (!ek) return null;
  const g = (o) => vp3(o, lang);
  const lbl = (r, d, t) => (lang === "telugu" ? t : lang === "deva" ? d : r);
  return (
    <React.Fragment>
      {/* the band above already names this ekādaśī and its month: the card repeated it (user, 30 Dec 2026) */}
      {!named && (
        <div className="vr-sect ek-named">
          <div className="eyebrow">{named ? lbl("The Ekādaśī", "एकादशी", "ఏకాదశి") : lbl("This fortnight’s Ekādaśī", "इस पक्ष की एकादशी", "ఈ పక్షపు ఏకాదశి")}</div>
          <h2 className="ek-name display" style={{ fontFamily: font }}>{g(ek.name)}</h2>
          <div className="ek-when">{g(ekWhen(ek))}</div>
          {ek.also && <div className="ek-also">{lbl("Also", "अन्य नाम", "ఇతర పేర్లు")} · {g(ek.also)}</div>}
          {ek.differs && <div className="ek-flag">{lbl("Kept its own way", "अपने ढंग से रखी जाती है", "దీనికి సొంత నియమం ఉంది")}</div>}
        </div>
      )}
      {/* two tabs on a flat bar, as the daily-recitation bar: the story with its introduction, and the keeping (user, 30 Dec 2026) */}
      <div className="ek-tabbar" role="tablist">
        {[["katha", lbl("Katha", "कथा", "కథ")], ["niyama", lbl("Niyama", "नियम", "నియమం")]].map(([id, t]) => (
          <button key={id} type="button" role="tab" aria-selected={ekTab === id} className={"ek-tab display" + (ekTab === id ? " on" : "")} style={{ fontFamily: font }} onClick={() => setEkTab(id)}>{t}</button>
        ))}
      </div>
      {ekTab === "katha" && (<React.Fragment>
      <div className="vr-sect">
        <div className="eyebrow">{lbl("Introduction", "आरंभिक संवाद", "పూర్వభాగం")}</div>
        <p className="vr-para">{g(ek.meaning)}</p>
      </div>
      <div className="vr-sect">
        <div className="eyebrow">{lbl("The story", "कथा", "కథ")}</div>
        <p className="vr-para">{g(ek.story)}</p>
        <div className="vr-source" style={{ marginTop: 12 }}>{g(ek.source)}</div>
      </div>
      </React.Fragment>)}
      {ekTab === "niyama" && (<React.Fragment>
      {ek.differs && ek.niyama && (
        <div className="vr-sect ek-differs">
          <div className="eyebrow">{lbl("How this one is kept", "इसका अपना नियम", "దీని ప్రత్యేక నియమం")}</div>
          <p className="vr-para">{g(ek.niyama)}</p>
        </div>
      )}
      <div className="vr-sect ek-shared">
        <div className="eyebrow">{lbl("The keeping, for every Ekādaśī", "नियम, हर एकादशी के लिए", "ప్రతి ఏకాదశికీ నియమం")}</div>
        {[["The fast", "उपवास", "ఉపవాసం", E.shared.fast],
          ["Which day — the viddha rule", "कौन-सा दिन — विद्धा नियम", "ఏ రోజు — విద్ధ నియమం", E.shared.viddha],
          ["Breaking the fast — the pāraṇa", "पारण", "పారణ", E.shared.parana]].map(([r, d, t, body], i) => (
          <div className="ek-rule" key={i}>
            <div className="ek-rule-h display" style={{ fontFamily: font }}>{lbl(r, d, t)}</div>
            <p className="vr-para">{g(body)}</p>
          </div>
        ))}
      </div>
      </React.Fragment>)}
    </React.Fragment>
  );
}

/* ---------------- the pūrṇimā of this month ----------------
   Most full moons carry a story the elders tell — Hanumān on Caitra,
   Vyāsa on Āṣāḍha, the three cities on Kārtika. A roster entry that
   is a pūrṇimā, or a jayantī kept on one, opens with that month's
   account; Satyanārāyaṇa opens with its own vratakathā instead. */
function PurnimaNamed({ v, lang, font }) {
  const Pu = STUTI_PURNIMA, V = STUTI_VRATA;
  const [puTab, setPuTab] = React.useState("katha");
  if (!Pu) return null;
  const g = (o) => vp3(o, lang);
  const lbl = (r, d, t) => (lang === "telugu" ? t : lang === "deva" ? d : r);
  const paras = (s) => String(s || "").split(/\n\n+/).map((x) => x.trim()).filter(Boolean);
  const Para = ({ src }) => paras(g(src)).map((p, i) => <p className="vr-para" key={i}>{p}</p>);

  if (v.id === "satyanarayana") {
    const s = Pu.satya;
    return (
      <React.Fragment>
        <div className="vr-sect ek-named">
          <div className="eyebrow">{lbl("The vratakathā", "व्रतकथा", "వ్రతకథ")}</div>
          <h2 className="ek-name display" style={{ fontFamily: font }}>{g(s.name)}</h2>
          <div className="ek-when">{g(s.lead)}</div>
        </div>
        {/* the same two tabs as an ekādaśī page (user, 30 Dec 2026) */}
        {s.niyama && g(s.niyama) && (
        <div className="ek-tabbar" role="tablist">
          {[["katha", lbl("Katha", "कथा", "కథ")], ["niyama", lbl("Niyama", "नियम", "నియమం")]].map(([id, t]) => (
            <button key={id} type="button" role="tab" aria-selected={puTab === id} className={"ek-tab display" + (puTab === id ? " on" : "")} style={{ fontFamily: font }} onClick={() => setPuTab(id)}>{t}</button>
          ))}
        </div>
        )}
        {(puTab === "katha" || !(s.niyama && g(s.niyama))) && (<React.Fragment>
        {s.chapters.map((c, i) => (
          <div className="vr-sect" key={i}>
            <div className="eyebrow">{lbl("Chapter", "अध्याय", "అధ్యాయం")} {c.num}</div>
            <div className="ek-rule-h display" style={{ fontFamily: font }}>{g(c.title)}</div>
            <Para src={c.body} />
          </div>
        ))}
        </React.Fragment>)}
        {puTab === "niyama" && (<React.Fragment>
        {s.niyama && g(s.niyama) && (
          <div className="vr-sect ek-differs">
            <div className="eyebrow">{lbl("How it is kept", "इसका नियम", "దీని నియమం")}</div>
            <Para src={s.niyama} />
          </div>
        )}
        </React.Fragment>)}
        <div className="vr-sect"><div className="vr-source">{g(s.source)}</div></div>
      </React.Fragment>
    );
  }

  const purNamed = !!Pu.forVrata(v.id);
  const pur = Pu.forVrata(v.id) || (V.nextDate(v) ? Pu.pick(V.nextDate(v)) : null);
  if (!pur) return null;
  return (
    <React.Fragment>
      {!purNamed && (
      <div className="vr-sect ek-named">
        <div className="eyebrow">{lbl("The Pūrṇimā", "पूर्णिमा", "పౌర్ణమి")}</div>
        <h2 className="ek-name display" style={{ fontFamily: font }}>{g(pur.name)}</h2>
        <div className="ek-when">{g(ekWhen(pur))}</div>
      </div>
      )}
      {(pur.differs && pur.niyama && g(pur.niyama)) && (
        <div className="ek-tabbar" role="tablist">
          {[["katha", lbl("Katha", "कथा", "కథ")], ["niyama", lbl("Niyama", "नियम", "నియమం")]].map(([id, t]) => (
            <button key={id} type="button" role="tab" aria-selected={puTab === id} className={"ek-tab display" + (puTab === id ? " on" : "")} style={{ fontFamily: font }} onClick={() => setPuTab(id)}>{t}</button>
          ))}
        </div>
      )}
      {(puTab === "katha" || !(pur.differs && pur.niyama && g(pur.niyama))) && (<React.Fragment>
      {g(pur.meaning) && (
        <div className="vr-sect">
          <div className="eyebrow">{lbl("Introduction", "आरंभिक संवाद", "పూర్వభాగం")}</div>
          <Para src={pur.meaning} />
        </div>
      )}
      <div className="vr-sect">
        <div className="eyebrow">{lbl("The story", "कथा", "కథ")}</div>
        <Para src={pur.story} />
        <div className="vr-source" style={{ marginTop: 12 }}>{g(pur.source)}</div>
      </div>
      {g(pur.connection) && (
        <div className="vr-sect">
          <div className="eyebrow">{lbl("The full-moon connection", "पूर्णिमा से संबंध", "పౌర్ణమి సంబంధం")}</div>
          <Para src={pur.connection} />
        </div>
      )}
      {pur.festival && g(pur.festival) && (
        <div className="vr-sect">
          <div className="eyebrow">{lbl("The festival account", "उत्सव-परम्परा", "పండుగ కథ")}</div>
          <Para src={pur.festival} />
        </div>
      )}
      </React.Fragment>)}
      {puTab === "niyama" && (<React.Fragment>
      {pur.differs && pur.niyama && g(pur.niyama) && (
        <div className="vr-sect ek-differs">
          <div className="eyebrow">{lbl("How this one is kept", "इसका अपना नियम", "దీని నియమం")}</div>
          <Para src={pur.niyama} />
        </div>
      )}
      </React.Fragment>)}
    </React.Fragment>
  );
}

/* ---------------- a parva's story, loaded on demand ----------------
   Most parva dinams carry only a tagline; some carry a sourced story
   held in a month chunk that is fetched the first time this page opens
   for that day. Until it resolves the section shows a quiet line. */
function ParvaStory({ v, lang, font }) {
  const PS = STUTI_PARVA_STORIES;
  const g = (o) => vp3(o, lang);
  const lbl = (r, d, t) => (lang === "telugu" ? t : lang === "deva" ? d : r);
  const [st, setSt] = React.useState(() => (PS ? PS.get(v.id) : null));
  React.useEffect(() => {
    if (!PS || st) return;
    let live = true;
    PS.load(v.id).then((r) => { if (live) setSt(r); });
    return () => { live = false; };
  }, [v.id]);
  if (!PS || !PS.has(v.id)) return null;
  return (
    <div className="vr-sect">
      <div className="eyebrow">{lbl("The story", "कथा", "కథ")}</div>
      {st
        ? g(st.story).split("\n").filter(Boolean).map((p, i) => <p className="vr-para" key={i}>{p}</p>)
        : <p className="vr-para vr-para-wait">{lbl("Opening the story…", "कथा खुल रही है…", "కథ వస్తోంది…")}</p>}
      {st && <div className="vr-source" style={{ marginTop: 12 }}>{g(st.source)}</div>}
    </div>
  );
}

/* ---------------- a parva's recitation, loaded on demand ----------------
   The words the rite itself prescribes for one act of the day — the line
   said while tying the rakṣā, offering the sky-lamp, giving the pot. Not
   the stotras of the deity shelf, which the reader chooses; this is the
   one text a source fixes to the act. Held in a month chunk fetched the
   first time this page opens for a day in that month. A day may carry
   several. */
function ParvaKriya({ v, lang, font }) {
  const PK = STUTI_PARVA_KRIYA;
  const g = (o) => vp3(o, lang);
  const lbl = (r, d, t) => (lang === "telugu" ? t : lang === "deva" ? d : r);
  const sc = lang === "telugu" ? "tel" : "deva";
  const [items, setItems] = React.useState(() => (PK ? PK.get(v.id) : null));
  React.useEffect(() => {
    if (!PK || items) return;
    let live = true;
    PK.load(v.id).then((r) => { if (live) setItems(r); });
    return () => { live = false; };
  }, [v.id]);
  if (!PK || !PK.has(v.id)) return null;
  return (
    <div className="vr-sect">
      <div className="eyebrow">{lbl("The recitation", "क्रिया मन्त्र", "క్రియా మంత్రం")}</div>
      {items
        ? items.map((it, i) => (
            <div className="vr-kriya" key={i}>
              <div className="vr-kriya-act">{g(it.act)}</div>
              <div className={"vr-kriya-verse " + sc}>
                {(sc === "tel" ? it.verse.tel : it.verse.deva).split("\n").map((ln, j) => <div key={j}>{ln}</div>)}
              </div>
              <p className="vr-kriya-mean">{g(it.meaning)}</p>
              <div className="vr-kriya-src">{g(it.source)}</div>
            </div>
          ))
        : <p className="vr-para vr-para-wait">{lbl("Opening the recitation…", "मन्त्र खुल रहा है…", "మంత్రం వస్తోంది…")}</p>}
    </div>
  );
}

/* The pārāyaṇa named on a day is a text in the corpus, not a promise: the row
   finds it by name and opens it, and only says "soon" where nothing answers
   to that name (user, 31 Dec 2026) */
function parayanaHymn(p) {
  const S = STUTI;
  if (!p || !S || !S.hymns) return null;
  const fold = (s) => (STUTI_TRANSLIT ? STUTI_TRANSLIT.fold(String(s)) : String(s).toLowerCase());
  const want = fold(String((p.name && p.name.roman) || "").split("·")[0]).replace(/[^a-z0-9]+/g, " ").trim();
  if (!want) return null;
  const hit = S.hymns.filter((h) => !h.catalog).find((h) => fold(h.title).replace(/[^a-z0-9]+/g, " ").indexOf(want) !== -1);
  return hit || null;
}

/* A parva's medallion is the hārati plate its own shelf carries, not a deity
   seal: the day belongs to the whole house (user, 31 Dec 2026) */
function ParvaSeal({ size = 118 }) {
  return (
    <div className="seal nomu-seal" style={{ width: size, height: size }}>
      <img className="seal-emblem seal-emblem--day" src="emblems/harathi-inkday.png" alt="" draggable="false" />
      <img className="seal-emblem seal-emblem--night" src="emblems/harathi-inknight.png" alt="" draggable="false" />
    </div>
  );
}

/* ---------------- the guide ---------------- */
function VrataDetail({ vrataId, go, lang, onBack }) {
  const S = STUTI, L = STUTI_L, V = STUTI_VRATA;
  useMasaSys();
  const v = V.lookup ? V.lookup(vrataId) : V.byId[vrataId];
  if (!v) return null;
  const d = S.deityById[v.deity];
  const isParva = !vIsVratam(v);
  const date = V.nextDate(v);
  const away = date ? V.daysAway(date) : null;
  const font = vFont(lang);
  const vLbl = (r, d, t) => (lang === "telugu" ? t : lang === "deva" ? d : r);
  /* a tarpaṇa rite carries the same write-up as any other parva day — its
     prāśastyam, and where it has one its dinakramam (user, 31 Dec 2026).
     Two tabs stay withheld: the kathā, because the story and kriyā indexes
     carry nothing for any of these rites, and the vidhānam, because the one
     held here is a single household’s worked prayoga and not the procedure;
     the screen’s own stotra links carry the tarpaṇa vidhi text. */
  const isTarp = !!(v && v.kind === "tarpana");
  const vTabs = !v ? [] : [
    !isTarp && ["katha", vLbl("Katha", "कथा", "కథ")],
    v.samagri && ["samagri", L.t("samagri", lang)],
    v.patri && ["patri", L.t("patri", lang)],
    v.vidhi && !isTarp && ["vidhi", L.t("vidhi", lang)],
    v.sankalpas && ["sankalpas", L.t("sankalpas", lang)],
    v.recipients && ["recipients", L.t("recipients", lang)],
    v.significance && ["significance", L.t("significance", lang)],
    v.timeline && ["timeline", L.t("howTheDayRuns", lang)],
    v.naivedya && ["naivedya", L.t("naivedya", lang)],
    (v.dos || v.donts) && ["rules", vLbl("Niyama", "नियम", "నియమం")],
  ].filter(Boolean);
  const [vTab, setVTab] = React.useState("katha");
  const vt = vTabs.some((x) => x[0] === vTab) ? vTab : (vTabs[0] ? vTabs[0][0] : "katha");
  const E = STUTI_EKADASHI;
  const isEk = !!(E && (v.id === "ekadashi" || E.byId(v.id) || v.asEkadashi));
  const Pu = STUTI_PURNIMA;
  const isPur = !isEk && !!(Pu && Pu.hasVrata(v.id));

  return (
    <div className="view libhub scroll" style={deityStyle(d, { flex: 1 })}>
      <div className="lens-pad">
        <header className={"vr-hero" + (isParva ? " parva-head" : "")}>
          {/* back at the page's left, before the medallion; the band as it was (user, 31 Dec 2026) */}
          <button className="icon-btn hero-back-l hero-back-word" onClick={onBack}>{lang === "roman" ? "BACK" : STUTI_L.a("aBack")}</button>
          <div className="deity-hero-row">
            {isParva ? <ParvaSeal /> : <Seal d={d} size={56} />}
            <div className="deity-hero-text">
              <h1 className="deity-hero-name display" style={{ fontFamily: font }}>{vp3(v.name, lang)}</h1>
              <div className="deity-hero-epithet">{vp3(vRule(v), lang)}</div>
            </div>
            {/* the day as a plain round medallion at the band's right end: month, day, year; the countdown under it (user, 30 Dec 2026) */}
            {date && (
              <div className="vr-medal">
                <div className="vr-medal-disc">
                  <span className="vr-medal-m">{vDateStr(date, lang, { month: "long" })}</span>
                  <span className="vr-medal-d">{date.getDate()}</span>
                  <span className="vr-medal-y">{vDateStr(date, lang, { weekday: "long" })}</span>
                </div>
              </div>
            )}
            {VidhiJump && !isEk && !isPur && vidhiReady && vidhiReady(v.vidhiText) && <VidhiJump hymnId={v.vidhiText} deity={v.deity} go={go} lang={lang} />}
          </div>
          {KeepSpan && STUTI_KEEP.spanOf(v.id) && <KeepSpan vrataId={v.id} lang={lang} />}
          {/* no tagline, time or who-performs lines: the page says it below (user, 31 Dec 2026) */}
        </header>

        {/* the two things a reciter opens the page for: the vidhānam of the day and,
           where the day carries one, its pārāyaṇa. Both stand at the top rather
           than under the reading; neither is written yet, so both say so. */}
        {/* no Vidhānam placeholder (user, 30 Dec 2026) */ v.parayana && (
        <div className="vr-sect vr-open">
          {/* the placeholder only stands where no procedure has been keyed yet — a
             rite that carries its own vidhi says so ten steps further down */}
          {false && (
          <div className="vr-open-row is-soon" aria-disabled="true">
            <span className="vr-open-mark"><Icon name="diya" size={22} /></span>
            <span className="vr-row-body">
              <span className="vr-row-name display" style={{ fontFamily: font }}>{L.t("vidhanamOpen", lang)}</span>
              <span className="vr-row-rule">{L.t("vidhanamOpenSub", lang)}</span>
            </span>
            <span className="vr-open-soon">{L.t("comingSoon", lang)}</span>
          </div>
          )}
          {v.parayana && (() => {
            const ph = parayanaHymn(v.parayana);
            const body = (
              <React.Fragment>
                <span className="vr-open-mark"><Icon name="book" size={22} /></span>
                <span className="vr-row-body">
                  <span className="vr-row-name display" style={{ fontFamily: font }}>{vp3(v.parayana.name, lang)}</span>
                  <span className="vr-row-rule">{vp3(v.parayana.sub, lang)}</span>
                </span>
                {!ph && <span className="vr-open-soon">{L.t("comingSoon", lang)}</span>}
              </React.Fragment>
            );
            return ph
              ? <button type="button" className="vr-open-row" onClick={() => go && go("reader", { hymn: ph.id, deity: v.deity || ph.deity, from: "browse" })}>{body}</button>
              : <div className="vr-open-row is-soon" aria-disabled="true">{body}</div>;
          })()}
        </div>
        )}

        {/* every section of a vrata page is a tab (user, 31 Dec 2026) */}
        {(() => { const T = vTabs; return T.length > 1 && (
          <div className="ek-tabbar vr-tabbar" role="tablist">
            {T.map(([id, t]) => (
              <button key={id} type="button" role="tab" aria-selected={vt === id} className={"ek-tab display" + (vt === id ? " on" : "")} style={{ fontFamily: font }} onClick={() => setVTab(id)}>{t}</button>
            ))}
          </div>
        ); })()}
        {vt === "katha" && isEk && <EkadashiNamed v={v} lang={lang} font={font} />}
        {vt === "katha" && isPur && <PurnimaNamed v={v} lang={lang} font={font} />}
        {vt === "katha" && !isEk && !isPur && <ParvaStory key={"story-" + v.id} v={v} lang={lang} font={font} />}
        {vt === "katha" && <ParvaKriya key={"kriya-" + v.id} v={v} lang={lang} font={font} />}

        {vt === "katha" && v.brief && !isEk && !isPur && !(STUTI_PARVA_STORIES && STUTI_PARVA_STORIES.has(v.id)) && <div className="vr-brief">{L.t("vrataBrief", lang)}</div>}

        {v.samagri && vt === "samagri" && <SamagriList vrataId={v.id} items={v.samagri} lang={lang} />}

        {v.patri && vt === "patri" && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("patri", lang)}</div>
            <div className="vr-patri-sub">{L.t("patriLeaves", lang)}</div>
            <ol className="vr-patri">
              {v.patri.map((p, i) => (
                <li key={i}><span className="vr-patri-n">{i + 1}</span><span className="vr-patri-name">{vp3(p, lang)}</span></li>
              ))}
            </ol>
            {v.pushpa && (
              <React.Fragment>
                <div className="vr-patri-sub">{L.t("patriFlowers", lang)}</div>
                <ol className="vr-patri">
                  {v.pushpa.map((p, i) => (
                    <li key={i}><span className="vr-patri-n">{i + 1}</span><span className="vr-patri-name">{vp3(p, lang)}</span></li>
                  ))}
                </ol>
              </React.Fragment>
            )}
            {v.durva && (
              <React.Fragment>
                <div className="vr-patri-sub">{L.t("patriDurva", lang)}</div>
                <ol className="vr-patri">
                  {v.durva.map((p, i) => (
                    <li key={i}><span className="vr-patri-n">{i + 1}</span><span className="vr-patri-name">{vp3(p, lang)}</span></li>
                  ))}
                </ol>
              </React.Fragment>
            )}
            {v.patriNote && <p className="vr-para" style={{ marginTop: 10 }}>{vp3(v.patriNote, lang)}</p>}
          </div>
        )}

        {v.vidhi && vt === "vidhi" && (
          <div className="vr-sect" id={"vidhi-" + v.id}>
            <div className="eyebrow">{L.t("vidhi", lang)}</div>
            <ol className="vr-vidhi">
              {v.vidhi.map((s, i) => (
                <li key={i}>
                  <span className="vr-vidhi-n">{i + 1}</span>
                  <span className="vr-vidhi-body">
                    <span className="vr-vidhi-step display" style={{ fontFamily: font }}>{vp3(s.step, lang)}</span>
                    <span className="vr-vidhi-detail">{vp3(s.detail, lang)}</span>
                  </span>
                </li>
              ))}
            </ol>
            {v.slokas && (
              <div className="vr-kriya">
                <div className="vr-kriya-act">{vp3(v.slokasHead, lang)}</div>
                {v.slokas.map((sl, i) => (
                  <div key={i} className={"vr-kriya-verse " + (lang === "telugu" ? "tel" : "deva")}>
                    {(lang === "telugu" ? sl.tel : sl.deva).split("\n").map((ln, j) => <div key={j}>{ln}</div>)}
                  </div>
                ))}
                {v.slokasMeaning && <p className="vr-kriya-mean">{vp3(v.slokasMeaning, lang)}</p>}
              </div>
            )}
            {v.prayer && (
              <div className="vr-kriya">
                <div className="vr-kriya-act">{vp3(v.prayerHead, lang)}</div>
                {v.prayer.map((sl, i) => (
                  <div key={i} className={"vr-kriya-verse " + (lang === "telugu" ? "tel" : "deva")}>
                    {(lang === "telugu" ? sl.tel : sl.deva).split("\n").map((ln, j) => <div key={j}>{ln}</div>)}
                  </div>
                ))}
                {v.prayerMeaning && <p className="vr-kriya-mean">{vp3(v.prayerMeaning, lang)}</p>}
              </div>
            )}
          </div>
        )}

        {v.sankalpas && vt === "sankalpas" && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("sankalpas", lang)}</div>
            <div className="vr-sank">
              {v.sankalpas.map((s, i) => (
                <div key={i} className="vr-sank-row">
                  <span className="vr-sank-when display" style={{ fontFamily: font }}>{vp3(s.when, lang)}</span>
                  <span className="vr-sank-text">{vp3(s.text, lang)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {v.recipients && vt === "recipients" && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("recipients", lang)}</div>
            {v.recipientsNote && <p className="vr-para">{vp3(v.recipientsNote, lang)}</p>}
            <div className="vr-recip">
              {v.recipients.map((r, i) => (
                <div key={i} className="vr-recip-row">
                  <span className="vr-recip-head">
                    <span className="vr-recip-name">{vp3(r.name, lang)}</span>
                    <span className="vr-recip-kin">{vp3(r.kin, lang)}</span>
                  </span>
                  <span className="vr-recip-form">{vp3(r.form, lang)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {v.significance && vt === "significance" && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("significance", lang)}</div>
            {v.significance.map((s, i) => <p key={i} className="vr-para">{vp3(s, lang)}</p>)}
          </div>
        )}

        {v.timeline && vt === "timeline" && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("howTheDayRuns", lang)}</div>
            <ol className="vr-timeline">
              {v.timeline.map((t, i) => (
                <li key={i}>
                  <span className="vr-tl-t">{vp3(t.t, lang)}</span>
                  <span className="vr-tl-d">{vp3(t.d, lang)}</span>
                </li>
              ))}
            </ol>
          </div>
        )}


        {v.naivedya && vt === "naivedya" && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("naivedya", lang)}</div>
            <div className="vr-naiv">
              {v.naivedya.map((n, i) => (
                <div key={i} className="vr-naiv-row">
                  <span className="vr-naiv-item">{vp3(n.item, lang)}</span>
                  <span className="vr-naiv-note">{vp3(n.note, lang)}</span>
                </div>
              ))}
            </div>
          </div>
        )}


        {(v.dos || v.donts) && vt === "rules" && (
          <div className="vr-sect vr-rules">
            {v.dos && (
              <div className="vr-rule vr-do">
                <div className="eyebrow">{L.t("dos", lang)}</div>
                <ul>{v.dos.map((x, i) => <li key={i}>{vp3(x, lang)}</li>)}</ul>
              </div>
            )}
            {v.donts && (
              <div className="vr-rule vr-dont">
                <div className="eyebrow">{L.t("donts", lang)}</div>
                <ul>{v.donts.map((x, i) => <li key={i}>{vp3(x, lang)}</li>)}</ul>
              </div>
            )}
          </div>
        )}

        {/* the house-practice line and the date caveat are gone: the reader is told how the rite is kept, not where it was written down or how the date was reckoned (user, 31 Dec 2026) */}
        {/* a festival page closes on one short P.S., as a nomu page does (user, 31 Dec 2026) */}
        {v.prov && STUTI_PROV && !isEk && !isParva && <div className="vr-source vr-prov">{STUTI_PROV.typeName(v, lang)} · {STUTI_PROV.line(v, lang)}</div>}
        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}

function FestivalLens(props) {
  return <VrataLens {...props} only="parva" ph="festSearchPh" none="festNoMatch" />;
}

export { VrataLens, FestivalLens, VrataDetail, SamagriList };
