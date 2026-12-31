import React from "react";
import { STUTI } from "./stuti-data";
import { STUTI_L } from "./stuti-i18n";
import { DeityLink, Icon, Seal, deityStyle } from "./stuti-icons";
import { STUTI_KEEP } from "./stuti-keep-core";
import { KeepBell } from "./stuti-keep";
import { STUTI_NOMU } from "./stuti-nomu-data";
import { STUTI_PROV } from "./stuti-provenance";
import { STUTI_TRANSLIT } from "./stuti-translit";
import { STUTI_VRATA } from "./stuti-vrata-data";
import { VidhiJump } from "./stuti-vidhi-jump";
import { VoiceButton } from "./stuti-voice";

/* ============================================================
   STUTI — the Nomulu lens

   Deliberately not a second Vrata lens. A vrata answers "when",
   so its lens is a calendar; a nomu answers "how many years, and
   who did I give it to", so its lens is a shelf. No dates are
   reckoned here — most nomulu are named by month and day the way
   an elder names them, and a computed date would claim more
   precision than the custom has.

   The guide reuses the vrata guide's own classes so the two read as
   one book with two chapters, and adds nothing to the stylesheet.
   ============================================================ */
const nomP = (o, lang) => (!o ? "" : lang === "telugu" ? (o.tel || o.roman) : lang === "deva" ? (o.deva || o.roman || o.tel) : o.roman);
const nomFont = (lang) => STUTI_L.font(lang);

/* the classifier lives in STUTI_KEEP so the bell and these chips agree */
const NOMU_CADENCE = STUTI_KEEP.NOMU_CADENCE;
const nomuCadence = (n) => STUTI_KEEP.nomuCadence(n);

function NomuRow({ n, lang, onOpen, no }) {
  const S = STUTI, d = S.deityById[n.deity];
  const font = nomFont(lang);
  return (
    <div className="gs-en">
      <KeepBell kind="nomu" id={n.id} lang={lang} />
      <button className="gs-main" onClick={() => onOpen(n.id)}>
        <span className="gs-no" style={{ fontFamily: font }}>{String(no)}</span>
        <span className="gs-ti"><span className="gs-d" style={{ fontFamily: font }}>{nomP(n.name, lang)}</span></span>
      </button>
    </div>
  );
}

function NomuLens({ go, lang, onOpen }) {
  const L = STUTI_L, N = STUTI_NOMU;
  const [q, setQ] = React.useState("");
  const [whatOpen, setWhatOpen] = React.useState(false);
  const [cadence, setCadence] = React.useState("all");
  const fold = (s) => (STUTI_TRANSLIT ? STUTI_TRANSLIT.fold(s) : String(s).toLowerCase());
  const qf = fold(q).trim();
  const hits = qf ? N.list.filter((n) => fold([n.name.roman, n.name.deva, n.name.tel, nomP(n.when, lang) || "", nomP(n.years, lang) || ""].join(" ")).indexOf(qf) !== -1) : null;
  const base = hits || N.list;
  const shown = cadence === "all" ? base : base.filter((n) => nomuCadence(n) === cadence);
  const groups = NOMU_CADENCE.filter((g) => g.key === "daily" || g.key === "multiyear");
  return (
    <div className="lens-pad" style={{ "--deity-hue": 25 }}>
      <div className="nomu-lens-head">
        <div className="gs-wm gs-wm-nomu gs-wm-vrata">
          <img className="emblem-img emblem-img--day" src="emblems/vayanam-inkday.png" alt="" draggable="false" />
          <img className="emblem-img emblem-img--night" src="emblems/vayanam-inknight.png" alt="" draggable="false" />
        </div>
        <div className="vr-find vr-find-compact vr-find-side">
          <div className="search-field search-field-sm">
            <Icon name="search" size={17} />
            <input className="search-input" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={L.t("nomuSearchPh", lang)} aria-label={L.t("nomuSearchPh", lang)} style={{ fontFamily: nomFont(lang) }} />
            <VoiceButton lang={lang} size={17} onInterim={setQ} onResult={setQ} />
            {q && <button className="icon-btn vr-find-x" onClick={() => setQ("")} aria-label={L.t("startOver", lang)}><Icon name="close" size={17} /></button>}
          </div>
          <button type="button" className={"vr-q-btn" + (whatOpen ? " is-open" : "")} onClick={() => setWhatOpen((v) => !v)} aria-expanded={whatOpen} aria-label={L.t("nomuWhatQ", lang)}>?</button>
        </div>
        {whatOpen && <div className="vr-brief vr-brief-tight">{L.t("nomuWhat", lang)}</div>}
      </div>
      <div className="nomu-cad">
      {[{ key: "all", labelKey: "nomuCadAll" }, ...groups].map((g) => {
      const n = g.key === "all" ? base.length : base.filter((x) => nomuCadence(x) === g.key).length;
      if (g.key !== "all" && !n) return null;
      const active = cadence === g.key;
      return (
      <button key={g.key} className={"chip" + (active ? " on" : "")} onClick={() => setCadence(g.key)} aria-pressed={active}>
      {L.t(g.labelKey, lang)} · {n}
      </button>
      );
      })}
      </div>
      <div className="gs-ix">
        {hits && <div className="gs-sec">{hits.length ? L.t("vrataFound", lang).replace("{n}", hits.length) : L.t("nomuNoMatch", lang)}</div>}
        {shown.map((n, i) => <NomuRow key={n.id} n={n} lang={lang} onOpen={onOpen} no={i + 1} />)}
      </div>
      <div className="vr-caveat">{L.t("nomuCaveat", lang)}</div>
      <div style={{ height: 32 }} />
    </div>
  );
}

/* vāyanam and udyāpana as a numbered checklist: vāyanam split at its commas,
   udyāpana at its sentences; ticks kept per nomu (user, 31 Dec 2026) */
function nomItems(txt, by) {
  if (!txt) return [];
  const parts = by === "comma" ? txt.split(/\s*[,،]\s*/) : by === "both" ? txt.split(/\s*[,،]\s*|(?<=[.!?।])\s+(?=\S)/) : txt.split(/(?<=[.!?।])\s+(?=\S)/);
  return parts.map((x) => x.replace(/^\s+|\s+$/g, "").replace(/[.。]$/, "")).filter(Boolean);
}
function NomuChecklist({ id, items }) {
  const key = "stuti-nomu-chk-" + id;
  const [done, setDone] = React.useState(() => {
    try { const a = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  });
  React.useEffect(() => { try { localStorage.setItem(key, JSON.stringify(done)); } catch (e) {} }, [done, key]);
  const toggle = (i) => setDone((d) => (d.indexOf(i) !== -1 ? d.filter((x) => x !== i) : d.concat([i])));
  return (
    <ol className="sam-list nomu-chk">
      {items.map((it, i) => {
        const on = done.indexOf(i) !== -1;
        return (
          <li key={i} className={"sam-item" + (on ? " on" : "")}>
            <button onClick={() => toggle(i)} aria-pressed={on}>
              <span className="nomu-chk-n">{i + 1}</span>
              <span className="sam-box">{on && <Icon name="check" size={15} />}</span>
              <span className="sam-text">{it}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/* a taken-up nomu counts down to Mahāśivarātri of the year after it was
   taken up: kept by then, or taken up again (user, 31 Dec 2026) */
function NomuCountdown({ id, lang }) {
  const [, bump] = React.useState(0);
  React.useEffect(() => STUTI_KEEP.subscribe(() => bump((x) => x + 1)), []);
  const rec = STUTI_KEEP.find("nomu", id);
  const info = React.useMemo(() => {
    if (!rec || rec.kept) return null;
    const VV = STUTI_VRATA; const sv = VV && (VV.lookup ? VV.lookup("shivaratri") : VV.byId["shivaratri"]);
    if (!sv) return null;
    const st = rec.start ? new Date(rec.start + "T12:00:00") : new Date();
    /* the first Mahāśivarātri that falls in a later calendar year than the taking-up */
    let due; try { due = VV.nextDate(sv, st); while (due && due.getFullYear() <= st.getFullYear()) due = VV.nextDate(sv, new Date(due.getFullYear(), due.getMonth(), due.getDate() + 1)); } catch (e) { return null; }
    if (!due) return null;
    const t = new Date(); t.setHours(12, 0, 0, 0);
    const n = Math.round((new Date(due).setHours(12, 0, 0, 0) - t.getTime()) / 86400000);
    return { n, late: n < 0 };
  }, [rec && rec.start, rec && rec.kept]);
  if (!info) return null;
  const lb = (r, dv, t) => (lang === "telugu" ? t : lang === "deva" ? dv : r);
  if (info.late) return (
    <div className="nomu-cd late"><span className="nomu-cd-t">{lb("take up", "फिर से", "మళ్ళీ")}</span><span className="nomu-cd-b">{lb("again", "लें", "పట్టాలి")}</span></div>
  );
  return (
    <div className="nomu-cd" title={lb("Days left to complete, by Mahāśivarātri", "महाशिवरात्रि तक शेष दिन", "మహాశివరాత్రి లోపు పూర్తికి మిగిలిన రోజులు")}>
      <span className="nomu-cd-t">{lb("in", "शेष", "ఇంకా")}</span>
      <span className="nomu-cd-n">{info.n}</span>
      <span className="nomu-cd-b">{lb("days", "दिन", "రోజులు")}</span>
    </div>
  );
}

/* the p.s. under the band of a taken-up nomu (user, 31 Dec 2026) */
function NomuPS({ id, lang }) {
  const [, bump] = React.useState(0);
  React.useEffect(() => STUTI_KEEP.subscribe(() => bump((x) => x + 1)), []);
  const rec = STUTI_KEEP.find("nomu", id);
  if (!rec || rec.kept) return null;
  const lb = (r, dv, t) => (lang === "telugu" ? t : lang === "deva" ? dv : r);
  return <div className="nomu-cd-ps">{lb("P.S. Usually finished by Ratha Saptamī; Mahāśivarātri is the last day. Past it, take the nomu up again.", "पुनश्च: प्रायः रथ सप्तमी तक पूरा करते हैं; महाशिवरात्रि अंतिम दिन है। उसके बाद फिर से लेना होता है।", "గమనిక: సాధారణంగా రథసప్తమి లోపు పూర్తి చేస్తారు. మహాశివరాత్రి ఆఖరి రోజు. అది దాటితే నోము మళ్ళీ పట్టాలి.")}</div>;
}

/* The nomu's own medallion: the two women of the vāyanam plate, the same one
   the nomu shelf carries. A nomu is kept by the women of the house, not sat
   under one deity's name, so no deity seal is shown here (user, 31 Dec 2026) */
function NomuSeal({ size = 56 }) {
  return (
    <div className="seal nomu-seal" style={{ width: size, height: size }}>
      <img className="seal-emblem seal-emblem--day" src="emblems/vayanam-inkday.png" alt="" draggable="false" />
      <img className="seal-emblem seal-emblem--night" src="emblems/vayanam-inknight.png" alt="" draggable="false" />
    </div>
  );
}

function NomuDetail({ nomuId, go, lang, onBack }) {
  const S = STUTI, L = STUTI_L, N = STUTI_NOMU;
  const n = N.get(nomuId);
  if (!n) return null;
  const font = nomFont(lang);
  const nLbl = (r, dv, t) => (lang === "telugu" ? t : lang === "deva" ? dv : r);
  /* every section is a tab, with short names (user, 31 Dec 2026) */
  /* vidhānam and kathā are one tab: the way of keeping it comes first and the
     story under it, each under its own strip (user, 31 Dec 2026) */
  const bothVK = !!(n.how && n.katha);
  const nTabs = [
    !bothVK && n.katha && ["katha", nLbl("Katha", "कथा", "కథ")],
    n.how && ["vidhi", nLbl("Vidhi", "विधि", "విధానం")],
    n.vayanam && ["vayanam", nLbl("Vāyanam", "वायन", "వాయనం")],
    n.udyapana && ["udyapana", nLbl("Udyāpana", "उद्यापन", "ఉద్యాపన")],
  ].filter(Boolean);
  const [nTab, setNTab] = React.useState(null);
  const nt = nTabs.some((x) => x[0] === nTab) ? nTab : (nTabs[0] ? nTabs[0][0] : null);

  return (
    <div className="view libhub scroll" style={{ flex: 1, "--deity-hue": 25 }}>
      <div className="lens-pad">
        <header className="vr-hero hero-flip par-head nomu-head">
          {/* back as a word, top-left, as on vrata pages (user, 31 Dec 2026) */}
          <button className="icon-btn hero-back-l hero-back-word" onClick={onBack}>{lang === "roman" ? "BACK" : STUTI_L.a("aBack")}</button>
          <div className="deity-hero-row">
            <NomuSeal size={100} />
            <div className="deity-hero-text">
              <h1 className="deity-hero-name display" style={{ fontFamily: font }}>{nomP(n.name, lang)}</h1>
              <div className="deity-hero-epithet">{nomP(n.when, lang)}</div>
            </div>
            <NomuCountdown id={n.id} lang={lang} />
          </div>
        </header>
        <NomuPS id={n.id} lang={lang} />
        {VidhiJump && <VidhiJump hymnId={n.vidhiText} deity={n.deity} go={go} lang={lang} />}
        {nTabs.length > 1 && (
          <div className="ek-tabbar vr-tabbar" role="tablist">
            {nTabs.map(([id, t]) => (
              <button key={id} type="button" role="tab" aria-selected={nt === id} className={"ek-tab display" + (nt === id ? " on" : "")} style={{ fontFamily: font }} onClick={() => setNTab(id)}>{t}</button>
            ))}
          </div>
        )}

        {n.katha && nt === "katha" && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("katha", lang)}</div>
            <div className="nomu-katha-card">
              <p className="vr-para">{nomP(n.katha, lang)}</p>
            </div>
          </div>
        )}

        {n.how && nt === "vidhi" && (
          <div className="vr-sect" id={"vidhi-" + n.id}>
            {bothVK
              ? <div className="daily-head"><div><div className="daily-title display" style={{ fontFamily: font }}>{L.t("vidhi", lang)}</div></div></div>
              : <div className="eyebrow">{L.t("vidhi", lang)}</div>}
            <p className="vr-para">{nomP(n.how, lang)}</p>
          </div>
        )}

        {bothVK && nt === "vidhi" && (
          <div className="vr-sect">
            <div className="daily-head"><div><div className="daily-title display" style={{ fontFamily: font }}>{L.t("katha", lang)}</div></div></div>
            <div className="nomu-katha-card">
              <p className="vr-para">{nomP(n.katha, lang)}</p>
            </div>
          </div>
        )}

        {n.vayanam && nt === "vayanam" && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("vayanam", lang)}</div>
            <NomuChecklist id={n.id + "-vayanam"} items={nomItems(nomP(n.vayanam, lang), "comma")} />
          </div>
        )}

        {n.udyapana && nt === "udyapana" && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("udyapana", lang)}</div>
            <NomuChecklist id={n.id + "-udyapana"} items={nomItems(nomP(n.udyapana, lang), "both")} />
          </div>
        )}

        {n.caution && <div className="vr-caveat">{nomP(n.caution, lang)}</div>}
        {n.prov && STUTI_PROV && <div className="vr-source vr-prov">{STUTI_PROV.line(n, lang)}</div>}
        <div className="vr-caveat">{L.t("nomuNote", lang)}</div>

        {/* no Chadavalsinavi section, as on vrata pages (user, 31 Dec 2026) */}

        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}

export { NomuLens, NomuDetail };
