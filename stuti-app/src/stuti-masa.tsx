import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";
import { STUTI_EKADASHI } from "./stuti-ekadashi-data";
import { STUTI_VRATA } from "./stuti-vrata-data";
import React from "react";
import { useLensArrange } from "./stuti-library";
import { STUTI } from "./stuti-data";
import { STUTI_L } from "./stuti-i18n";
import { Icon, Seal, deityStyle, tileDown, tileRest } from "./stuti-icons";
import { STUTI_LIB } from "./stuti-library-data";
import { STUTI_MASA } from "./stuti-masa-data";
import { RtuGlyph, SeasonAmbient } from "./stuti-panchanga";

/* ============================================================
   STUTI — the Māsa lens
   Layout borrows the vrata guide's, as the nomu and pārāyaṇa
   lenses already do — a hero for the month running now, a grid
   of the eleven ahead of it, and a guide page that points out at
   whatever else already carries that month: vratas, nomulu and
   pārāyaṇas are read off their own data, not re-typed here.
   ============================================================ */
const maP = (o, lang) => (!o ? "" : lang === "telugu" ? (o.tel || o.roman) : lang === "deva" ? (o.deva || o.roman || o.tel) : o.roman);
const maFont = (lang) => STUTI_L.font(lang);
const maLocale = (lang) => (lang === "telugu" ? "te-IN" : lang === "deva" ? "hi-IN" : undefined);
/* the six ṛtus, in the sidereal order the lunar months fall into — two months
   to a season, which is what gives the year-ahead grid its rhythm. Hue and
   motif come from the pañcāṅga's own season table so a month and the day card
   agree about what Śrāvaṇa looks like. */
const MA_RTU = [
  { ids: ["caitra", "vaisakha"],        name: { roman: "Vasanta", deva: "वसन्त", tel: "వసంత" },   gloss: "spring",       kind: "blossom",  hue: "var(--rtu-vasanta)" },
  { ids: ["jyeshtha", "ashadha"],       name: { roman: "Grīṣma",  deva: "ग्रीष्म", tel: "గ్రీష్మ" }, gloss: "summer",       kind: "sun-hot",  hue: "var(--rtu-grisma)" },
  { ids: ["shravana", "bhadrapada"],    name: { roman: "Varṣā",   deva: "वर्षा",  tel: "వర్ష" },    gloss: "the rains",    kind: "rain",     hue: "var(--rtu-varsa)" },
  { ids: ["ashvina", "kartika"],        name: { roman: "Śarad",   deva: "शरद्",   tel: "శరద్" },    gloss: "autumn",       kind: "leaf",     hue: "var(--rtu-sarad)" },
  { ids: ["margashirsha", "pausha"],    name: { roman: "Hemanta", deva: "हेमन्त", tel: "హేమంత" },   gloss: "early winter", kind: "sun-cold", hue: "var(--rtu-hemanta)" },
  { ids: ["magha", "phalguna"],         name: { roman: "Śiśira",  deva: "शिशिर",  tel: "శిశిర" },   gloss: "late winter",  kind: "mist",     hue: "var(--rtu-sisira)" },
];
const maRtu = (id) => MA_RTU.find((r) => r.ids.indexOf(id) !== -1) || MA_RTU[0];
/* transitional months carry a milder mix of the outgoing and incoming
   season rather than snapping straight over on the same day the group does */
const MASA_MIX = {
  bhadrapada: { kinds: ["rain", "leaf"], hueB: "var(--rtu-sarad)" },
  pausha:     { kinds: ["sun-cold", "mist"],           hueB: "var(--rtu-sisira)" },
  phalguna:   { kinds: ["mist", "blossom"], hueB: "var(--rtu-vasanta)" },
  vaisakha:   { kinds: ["blossom", "sun-hot"],         hueB: "var(--rtu-grisma)", sunBright: true },
  ashadha:    { kinds: ["sun-hot", "rain"], heat: false, hueB: "var(--rtu-varsa)" },
  kartika:    { kinds: ["leaf", "sun-cold"],          hueB: "var(--rtu-hemanta)" },
};
/* how many named days the month carries — parva dinālu and nomulu together,
   read off their own lists rather than counted here */
function maKept(m) {
  const MA = STUTI_MASA;
  return maParvas(m, MA.rangeOf ? MA.rangeOf(m.idx) : null).length + MA.nomuOf(m.idx).length;
}
/* the running month's own arithmetic: how far through it is, and what is left */
function maProgress(idx) {
  const MA = STUTI_MASA, r = MA.rangeOf ? MA.rangeOf(idx) : null;
  if (!r) return null;
  const DAY = 86400000, t = new Date(); t.setHours(0, 0, 0, 0);
  const total = Math.round((r.end - r.start) / DAY) + 1;
  const gone = Math.round((t - r.start) / DAY) + 1;
  if (!(total > 0) || gone < 1 || gone > total) return null;
  return { total, gone, left: total - gone, pct: Math.max(4, Math.min(100, (gone / total) * 100)) };
}
/* the engine's own dates for this cycle; the authored greg string only
   when the engine is unreachable — an adhika year moves every month */
function maRange(m, lang) {
  const MA = STUTI_MASA;
  const r = MA.rangeOf ? MA.rangeOf(m.idx) : null;
  if (!r) return m.greg;
  const f = (d) => d.toLocaleDateString(maLocale(lang), { day: "numeric", month: "long" });
  return f(r.start) + " – " + f(r.end);
}

function MasaLens({ lang, onOpen }) {
  const L = STUTI_L, MA = STUTI_MASA;
  const ordered = React.useMemo(() => MA.orderedList(), []);
  const hero = ordered[0], rest = ordered.slice(1);
  const font = maFont(lang);
  const rtu = maRtu(hero.id);
  const prog = maProgress(hero.idx);
  const marks = MA.parvasOf(hero.idx).slice(0, 3);
  const spans = MA.spansOf(hero.idx);

  return (
    <div className="lens-pad">
      <div className="lens-sect"><div className="eyebrow">{L.t("masaNow", lang)}</div></div>
      <button className="masa-now" style={MASA_MIX[hero.id] ? { "--rtu": rtu.hue, "--rtu-b": MASA_MIX[hero.id].hueB, "--i": 0 } : { "--rtu": rtu.hue, "--i": 0 }} data-mix={MASA_MIX[hero.id] ? "1" : undefined} onPointerDown={tileDown} onPointerLeave={tileRest} onPointerUp={tileRest} onPointerCancel={tileRest} onClick={() => onOpen(hero.id)}>
        <SeasonAmbient kind={rtu.kind} dense mix={MASA_MIX[hero.id] && MASA_MIX[hero.id].kinds} heat={MASA_MIX[hero.id] && MASA_MIX[hero.id].heat} sunHue={MASA_MIX[hero.id] && MASA_MIX[hero.id].sunHue} sunBright={MASA_MIX[hero.id] && MASA_MIX[hero.id].sunBright} />
        <span className="niche-sheen" aria-hidden="true"></span>
        <span className="masa-now-top">
          <span className="masa-now-rtu">
            <RtuGlyph kind={rtu.kind} size={17} />
            <span style={{ fontFamily: font }}>{maP(rtu.name, lang)}</span>
            {lang === "roman" && <span className="masa-now-gloss">{rtu.gloss}</span>}
          </span>
          <span className="masa-now-greg">{maRange(hero, lang)}</span>
        </span>
        <span className="masa-now-name display" style={{ fontFamily: font }}>{maP(hero.name, lang)}</span>
        <span className="masa-now-tag">{maP(hero.tagline, lang)}</span>
        {prog && (
          <span className="masa-now-prog">
            <span className="masa-now-bar"><span className="masa-now-fill" style={{ width: prog.pct + "%" }} /></span>
            <span className="masa-now-left">{prog.left + " " + L.t("masaLeft", lang)}</span>
          </span>
        )}
        {(marks.length > 0 || spans.length > 0) && (
          <span className="masa-now-marks">
            {spans.map((s) => <span key={s.id} className="masa-mark masa-mark-span" style={{ fontFamily: font }}>{maP(s.name, lang)}</span>)}
            {marks.map((v) => <span key={v.id} className="masa-mark" style={{ fontFamily: font }}>{maP(v.name, lang)}</span>)}
          </span>
        )}
      </button>

      <div className="lens-sect lens-sect-gap"><div className="eyebrow">{L.t("masaAhead", lang)}</div></div>
      <div className="tile-grid">
        {rest.map((m, n) => {
          const r = maRtu(m.id), kept = maKept(m), mix = MASA_MIX[m.id];
          return (
            <button key={m.id} className="masa-tile masa-tile-plain" onPointerDown={tileDown} onPointerLeave={tileRest} onPointerUp={tileRest} onPointerCancel={tileRest} style={mix ? { "--rtu": r.hue, "--rtu-b": mix.hueB, "--i": n, animationDelay: `${60 + n * 30}ms` } : { "--rtu": r.hue, "--i": n, animationDelay: `${60 + n * 30}ms` }} data-mix={mix ? "1" : undefined} onClick={() => onOpen(m.id)}>
              <span className="niche-sheen" aria-hidden="true"></span>
              <span className="masa-tile-name display" style={{ fontFamily: font }}>{maP(m.name, lang)}</span>
              <span className="masa-tile-greg">{maRange(m, lang)}</span>
              {kept > 0 && <span className="masa-tile-kept">{kept + " " + L.t("masaKept", lang)}</span>}
            </button>
          );
        })}
      </div>
      <div className="vr-caveat">{L.t("masaNote", lang)}</div>
      <div style={{ height: 32 }} />
    </div>
  );
}

/* a row pointing out of this page — vrata, nomu and pārāyaṇa detail
   already exist in their own lens, so a tap here just opens that */
function MasaRefRow({ name, lang, i, onClick, when }) {
  const font = maFont(lang);
  return (
    <div className="gs-en">
      <button className="gs-main" onClick={onClick}>
        <span className="gs-no" style={{ fontFamily: font }}>{String(i + 1)}</span>
        <span className="gs-ti"><span className="gs-d" style={{ fontFamily: font }}>{name}</span></span>
        <span className="gs-dl" />
        {when && <span className="gs-vc">{when}</span>}
      </button>
    </div>
  );
}

/* the civil date a vrata falls on inside this month's real window; a
   weekly one gives its first day, a span its first day too */
/* every parva day in a month, worked out once per month window: the detail
   page and the tile count read the same list (user, 30 Dec 2026) */
const MA_PARVA_CACHE = {};
function maParvas(m, rng) {
  const MA = STUTI_MASA;
  const key = m.idx + "|" + (rng ? +new Date(rng.start) : "");
  if (MA_PARVA_CACHE[key]) return MA_PARVA_CACHE[key];
  const res = (() => {
    const base = maDated(MA.parvasOf(m.idx), rng);
    if (!rng) return base;
    const have = new Set(base.map((x) => x.v.id));
    const out = base.slice();
    try {
      (STUTI_VRATA.vratas || []).forEach((v) => {
        if (have.has(v.id) || v.everyMonth || v.floating || v.optional || v.weekly !== undefined) return;
        const d = maDateIn(v, rng); if (!d) return;
        have.add(v.id); out.push({ v, d });
      });
    } catch (e) {}
    try {
      const Pa = AKSHARA_PANCHANGA, E = STUTI_EKADASHI;
      const loc = (Pa.locations || []).find((l) => l.id === "ujjain") || Pa.locations[0];
      const t = new Date(rng.start); t.setHours(12, 0, 0, 0);
      const end = new Date(rng.end); end.setHours(23, 0, 0, 0);
      let lastIdx = -1;
      for (; t <= end; t.setDate(t.getDate() + 1)) {
        const pa = Pa.forDay(new Date(t), loc); if (!pa) continue;
        const ti = pa.tithiIndex;
        if ((ti === 10 || ti === 25) && ti !== lastIdx) {
          const e = E.pick(new Date(t));
          const day = new Date(t.getFullYear(), t.getMonth(), t.getDate());
          const dup = out.some((x) => (x.v.asEkadashi || /ekadashi/.test(x.v.id) || /ek[aā]da[sś][iī]/i.test((x.v.name && x.v.name.roman) || "")) && x.d && Math.abs(x.d.getTime() - day.getTime()) <= 86400000 * 1.5);
          if (e && !dup) {
            const sk = ti === 10 ? { roman: "Śukla Ekādaśī", deva: "शुक्ल एकादशी", tel: "శుక్ల ఏకాదశి" } : { roman: "Kṛṣṇa Ekādaśī", deva: "कृष्ण एकादशी", tel: "కృష్ణ ఏకాదశి" };
            out.push({ v: { id: "ekadashi", eka: e.id, deity: "vishnu", name: e.name, rule: sk }, d: day });
          }
        }
        lastIdx = ti;
      }
    } catch (e) {}
    /* one row per name and day: two records for the same day (Bhīṣmāṣṭamī, kept twice) show once */
    const seen = new Set();
    return out.filter((x) => { const k = ((x.v.name && (x.v.name.tel || x.v.name.roman)) || x.v.id); if (seen.has(k)) return false; seen.add(k); return true; })
      .sort((a, b) => (a.d && b.d) ? a.d - b.d : a.d ? -1 : b.d ? 1 : 0);
  })();
  MA_PARVA_CACHE[key] = res;
  return res;
}

function maDateIn(v, rng) {
  if (!rng) return null;
  /* the window's ends carry a clock time; a found date is midnight — compare days, not instants */
  const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate());
  const r0 = day(rng.start), r1 = day(rng.end);
  /* a lunar find(y) answers for the year that opens at Caitra y, so a January
     date belongs to find(y - 1): ask the year before as well */
  const years = [r0.getFullYear() - 1, r0.getFullYear(), r1.getFullYear()].filter((y, i, a) => a.indexOf(y) === i);
  let inRange = null;
  for (const y of years) {
    let d; try { d = v.everyMonth ? null : v.find(y); } catch (e) { d = null; }
    if (!d) continue;
    d = day(d);
    const s = typeof STUTI_VRATA !== "undefined" && STUTI_VRATA.startOf ? STUTI_VRATA.startOf(v, d) : new Date(d.getFullYear(), d.getMonth(), d.getDate() - (v.lead || 0));
    const span = typeof STUTI_VRATA !== "undefined" && STUTI_VRATA.spanDays ? STUTI_VRATA.spanDays(v, s) : (v.days || 1);
    const e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + span - 1);
    if (s >= r0 && s <= r1) return s;
    /* a span that began before this month opened and is still running: its
       start is the date that answers "when", so that is what is shown */
    if (s < r0 && e >= r0) return s;
    if (!inRange && d >= r0 && d <= r1) inRange = d;
  }
  return inRange;
}
const maDateStr = (d, lang) => (d ? d.toLocaleDateString(lang === "telugu" ? "te-IN" : lang === "deva" ? "hi-IN" : "en-IN", { day: "numeric", month: "short" }) : null);
/* rows carry their date and stand in date order; the undated go last */
function maDated(list, rng) {
  return list.map((v) => ({ v, d: maDateIn(v, rng) })).sort((a, b) => (a.d && b.d) ? a.d - b.d : a.d ? -1 : b.d ? 1 : 0);
}

const MA_TABS = [["gist", "significance", "md-book"], ["nishta", "masaNishtas", "md-scroll"], ["parva", "masaParvaHead", "calendar"], ["nomu", "masaNomuHead", "marigold"], ["vrata", "masaVrathaluHead", "md-kalash"], ["parayana", "masaParayana", "md-diya"], ["dana", "masaDana", "md-dana"]].map(([id, key, icon]) => ({ id, key, icon }));

function MasaDetail({ masaId, go, lang, onBack, onOpen }) {
  const S = STUTI, L = STUTI_L, MA = STUTI_MASA, LIB = STUTI_LIB;
  const m = MA.byId[masaId];
  /* one section at a time, as tabs, in the reciter's own order */
  const [sec, setSec] = React.useState(null);
  const bodyRef = React.useRef(null);
  const arr = useLensArrange({ lenses: MA_TABS, storageKey: "stuti-masa-tab-order", lang });
  if (!m) return null;
  const font = maFont(lang);
  const rng = MA.rangeOf ? MA.rangeOf(m.idx) : null;
  const vratas = maDated(MA.vratasOf(m.idx), rng);
  /* every parva day that falls inside this month's dates is listed here, not
     only those mapped to it by name, and each ekādaśī of the month is listed
     by its own name — a day that moves between months shows in whichever it
     lands (user, 30 Dec 2026) */
  const parvas = maParvas(m, rng);
  const parayanas = MA.parayanaOf(m.idx);
  const nomus = MA.nomuOf(m.idx);
  const has = { gist: !!m.gist, nishta: !!(m.nishtas && m.nishtas.length), parva: parvas.length > 0, nomu: nomus.length > 0, vrata: vratas.length > 0, parayana: parayanas.length > 0, dana: !!m.dana };
  const tabs = arr.ordered.filter((t) => has[t.id]);
  const cur = (tabs.find((t) => t.id === sec) || tabs[0] || {}).id;
  const curTab = tabs.find((t) => t.id === cur);
  /* the line under each row is the section's own first words */
  const names = (list, of) => list.map((x) => maP(of(x), lang)).join(" · ");
  const peek = {
    gist: has.gist ? maP(m.gist[0], lang) : "",
    nishta: has.nishta ? names(m.nishtas, (n) => (n.span && MA.spans[n.span] ? MA.spans[n.span].name : n.name || {})) : "",
    parva: names(parvas, (x) => x.v.name), nomu: names(nomus, (n) => n.name), vrata: names(vratas, (x) => x.v.name),
    parayana: names(parayanas, (x) => x.name), dana: has.dana ? maP(m.dana, lang) : "",
  };
  const open = (id) => { setSec(id); setTimeout(() => bodyRef.current && bodyRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" }), 30); };
  const prog = maProgress(m.idx);
  const rtu = maRtu(m.id);

  return (
    <div className="view libhub scroll masa-detail-page" data-mix={MASA_MIX[m.id] ? "1" : undefined} style={MASA_MIX[m.id] ? { "--rtu": maRtu(m.id).hue, "--rtu-b": MASA_MIX[m.id].hueB } : { "--rtu": maRtu(m.id).hue }}>
      <SeasonAmbient kind={maRtu(m.id).kind} dense mix={MASA_MIX[m.id] && MASA_MIX[m.id].kinds} heat={MASA_MIX[m.id] && MASA_MIX[m.id].heat} sunHue={MASA_MIX[m.id] && MASA_MIX[m.id].sunHue} sunBright={MASA_MIX[m.id] && MASA_MIX[m.id].sunBright} />
      <div className="topbar">
        <button className="icon-btn" onClick={onBack} aria-label={STUTI_L.a("aBack")}><Icon name="back" /></button>
        <h1 className="topbar-title md-name display" style={{ fontFamily: font }}>{maP(m.name, lang)}</h1>
        <div style={{ width: 50 }} />
      </div>
      <div className="md-orn" aria-hidden="true"><span /><Icon name="lotus" size={18} /><span /></div>
      <div className="lens-pad">
        <header className="md-hero">
          <div className="md-meta">
            <div className="md-rtu">
              <RtuGlyph kind={rtu.kind} size={15} />
              <span style={{ fontFamily: font }}>{maP(rtu.name, lang)}</span>
              {lang === "roman" && <span className="md-rtu-gloss">{rtu.gloss}</span>}
            </div>
            <div className="md-range">{maRange(m, lang)}</div>
          </div>
          <p className="md-tag">{maP(m.tagline, lang)}</p>
          {prog && (
            <div className="md-prog">
              <span className="md-bar"><span className="md-fill" style={{ width: prog.pct + "%" }} /></span>
              <span className="md-left">{prog.left + " " + L.t("masaLeft", lang)}</span>
            </div>
          )}
        </header>

        {rng && rng.adhikaShifted && <div className="vr-brief">{L.t("masaAdhikaNote", lang)}</div>}

        <div className="md-panel md-index">
          <div className="md-ph"><Icon name="md-book" size={20} /><span style={{ fontFamily: font }}>{L.t("masaIn", lang)}</span></div>
          {tabs.map((t) => (
            <button key={t.id} type="button" data-lens={t.id} {...arr.pill(t.id)} aria-current={cur === t.id}
              className={"md-row" + (cur === t.id ? " on" : "") + (arr.dragId === t.id ? " dragging" : "")}
              onClick={() => { if (!arr.arranging) open(t.id); }}>
              <span className="md-row-ic"><Icon name={t.icon} size={26} /></span>
              <span className="md-row-tx">
                <b style={{ fontFamily: font }}>{L.t(t.key, lang)}</b>
                <span style={{ fontFamily: font }}>{peek[t.id]}</span>
              </span>
              <Icon name="chevron-right" size={18} />
            </button>
          ))}
          {arr.note}
        </div>

        <div className="md-panel" ref={bodyRef}>
        {curTab && <div className="md-ph"><Icon name={curTab.icon} size={20} /><span style={{ fontFamily: font }}>{L.t(curTab.key, lang)}</span></div>}
        <div className="md-tabbed">
        {cur === "gist" && (
          <div className="md-card">
            <div className="eyebrow">{L.t("significance", lang)}</div>
            {m.gist.map((g, i) => <p key={i} className="vr-para">{maP(g, lang)}</p>)}
          </div>
        )}

        {cur === "nishta" && (
          <div className="md-card">
            <div className="eyebrow">{L.t("masaNishtas", lang)}</div>
            {m.nishtas.map((n, i) => {
              if (n.span) {
                const sp = MA.spans[n.span];
                if (!sp) return null;
                return (
                  <div key={i} className="masa-nishta masa-nishta-span">
                    <div className="masa-nishta-name display" style={{ fontFamily: font }}>{maP(sp.name, lang)}</div>
                    <div className="masa-nishta-rule">{maP(sp.rule, lang)}</div>
                    <div className="masa-nishta-detail">{maP(sp.gist[0], lang)}</div>
                  </div>
                );
              }
              return (
                <div key={i} className="masa-nishta">
                  <div className="masa-nishta-name display" style={{ fontFamily: font }}>{maP(n.name, lang)}</div>
                  <div className="masa-nishta-detail">{maP(n.detail, lang)}</div>
                </div>
              );
            })}
          </div>
        )}

        {cur === "parva" && (
          <div className="md-list">
            <div className="eyebrow">{L.t("masaParvaHead", lang)}</div>
            <div className="gs-ix">
              {parvas.map(({ v, d }, i) => (
                <MasaRefRow key={v.eka || v.id} d={S.deityById[v.deity]} name={maP(v.name, lang)} sub={maP(v.rule, lang)} lang={lang} i={i} when={maDateStr(d, lang)}
                  onClick={() => onOpen("vrata", v.id)} />
              ))}
            </div>
          </div>
        )}

        {cur === "nomu" && (
          <div className="md-list">
            <div className="eyebrow">{L.t("masaNomuHead", lang)}</div>
            <div className="gs-ix">
              {nomus.map((n, i) => (
                <MasaRefRow key={n.id} d={S.deityById[n.deity]} name={maP(n.name, lang)} sub={maP(n.when, lang)} lang={lang} i={i}
                  onClick={() => onOpen("nomu", n.id)} />
              ))}
            </div>
          </div>
        )}

        {cur === "vrata" && (
          <div className="md-list">
            <div className="eyebrow">{L.t("masaVrathaluHead", lang)}</div>
            <div className="gs-ix">
              {vratas.map(({ v, d }, i) => (
                <MasaRefRow key={v.eka || v.id} d={S.deityById[v.deity]} name={maP(v.name, lang)} sub={maP(v.rule, lang)} lang={lang} i={i} when={maDateStr(d, lang)}
                  onClick={() => onOpen("vrata", v.id)} />
              ))}
            </div>
          </div>
        )}

        {cur === "parayana" && (
          <div className="md-list">
            <div className="eyebrow">{L.t("masaParayana", lang)}</div>
            <div className="gs-ix">
              {parayanas.map((p, i) => (
                <MasaRefRow key={p.id} d={S.deityById[p.deity]} name={maP(p.name, lang)} sub={maP(p.source, lang)} lang={lang} i={i}
                  onClick={() => onOpen("parayana", p.id)} />
              ))}
            </div>
          </div>
        )}

        {cur === "dana" && (
          <div className="md-card">
            <div className="eyebrow">{L.t("masaDana", lang)}</div>
            <p className="vr-para">{maP(m.dana, lang)}</p>
          </div>
        )}

        </div>
        </div>

        <div className="vr-caveat">{L.t("masaNote", lang)}</div>
        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}

/* the calendar backdrop asks by the masa's roman name — same mix table */
const MASA_MIX_IAST = { "Bhādrapada": MASA_MIX.bhadrapada, "Puṣya": MASA_MIX.pausha, "Pauṣa": MASA_MIX.pausha, "Phālguna": MASA_MIX.phalguna, "Vaiśākha": MASA_MIX.vaisakha, "Kārtika": MASA_MIX.kartika, "Āṣāḍha": MASA_MIX.ashadha };
const masaMixFor = (iast) => (iast && MASA_MIX_IAST[iast]) || null;
export { MasaLens, MasaDetail, masaMixFor };
