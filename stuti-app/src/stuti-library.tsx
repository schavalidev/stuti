import { DeityTile, FavButton, Icon, Seal, deityStyle } from "./stuti-icons";
import React from "react";
import { STUTI_BUILD } from "./stuti-build";
import { STUTI } from "./stuti-data";
import { STUTI_L } from "./stuti-i18n";
import { STUTI_LIB } from "./stuti-library-data";
import { MasaDetail, MasaLens } from "./stuti-masa";
import { NomuDetail, NomuLens } from "./stuti-nomu";
import { ParayanaDetail, ParayanaLens } from "./stuti-parayana";
import { CollectionDetail, collSub } from "./stuti-parayana-texts";
import { LearnButton } from "./stuti-plans";
import { STUTI_PREFS } from "./stuti-prefs";
import { FestivalLens, VrataDetail, VrataLens } from "./stuti-vrata";

/* ============================================================
   STUTI — Library hub (lens switcher)
   One pool of texts, re-sliced by lens. The deity lens is a grid
   (each has a seal + accent); type / occasion / author are lists
   (text labels, open-ended sets). "For you" is the hub's landing.
   ============================================================ */
const { useState: useStateLb, useEffect: useEffectLb } = React;

/* pick a field from a {roman,deva,tel} triplet for the reading script */
/* a title's trailing (śākhā, place) goes in small print beneath the name (user, 30 Dec 2026) */
const titleParts = (t) => { const m = /^(.*?)\s*\(([^()]*)\)\s*$/.exec(String(t || "")); return m ? [m[1], m[2]] : [t, null]; };
/* a Rāmāyaṇa sarga's small line names its kāṇḍa, so the six first sargas can be
   told apart (user, 30 Dec 2026) */
const SR_KANDA = {
  balakanda: ["Bālakāṇḍa", "बालकाण्ड", "బాలకాండ"],
  ayodhyakanda: ["Ayodhyākāṇḍa", "अयोध्याकाण्ड", "అయోధ్యాకాండ"],
  aranyakanda: ["Araṇyakāṇḍa", "अरण्यकाण्ड", "అరణ్యకాండ"],
  kishkindhakanda: ["Kiṣkindhākāṇḍa", "किष्किन्धाकाण्ड", "కిష్కింధాకాండ"],
  sundarakanda: ["Sundarakāṇḍa", "सुन्दरकाण्ड", "సుందరకాండ"],
  yuddhakanda: ["Yuddhakāṇḍa", "युद्धकाण्ड", "యుద్ధకాండ"],
  uttarakanda: ["Uttarakāṇḍa", "उत्तरकाण्ड", "ఉత్తరకాండ"],
};
function srRest(rest, h, lang) {
  /* Tulasīdāsa's Sundarakāṇḍa names its work, so it is not taken for Vālmīki's */
  if (/^rama\/sundarkand\//.test((h && (h.corpus || h.id)) || "")) {
    const w = lang === "telugu" ? "రామచరితమానస్" : lang === "deva" ? "रामचरितमानस" : "Rāmacaritamānasa";
    return rest && rest.indexOf(w) === -1 ? w + " · " + rest : (rest || w);
  }
  const m = /^rama\/valmiki_([a-z]+)\//.exec((h && (h.corpus || h.id)) || "");
  const k = m && SR_KANDA[m[1]];
  if (!k) return rest;
  /* Vālmīki's kāṇḍas name the poet, as the Mānasa rows name theirs (user, 30 Dec 2026) */
  const name = (lang === "telugu" ? "వాల్మీకి " + k[2] : lang === "deva" ? "वाल्मीकि " + k[1] : "Vālmīki " + k[0]);
  if (!rest) return name;
  if (rest.indexOf(name) !== -1 || /k[aā]ṇḍa|కాండ|काण्ड/i.test(rest)) return rest;
  return name + " · " + rest;
}

function srSplit(t) {
  const full = String(t || "");
  let best = full;
  for (const sep of [" — ", " – ", ": ", " · "]) {
    const i = best.lastIndexOf(sep);
    if (i <= 0) continue;
    const tail = best.slice(i + sep.length).trim();
    if (!tail || /^[a-z]/.test(tail) || /^[\d\s.–-]+$/.test(tail)) continue;
    best = tail;
  }
  const c = best.indexOf(",");
  const name = c > 0 ? best.slice(0, c) : best;
  if (name === full) return [full, ""];
  const at = full.lastIndexOf(best);
  const before = full.slice(0, at).replace(/\s*[—–:·]\s*$/, "");
  const gloss = c > 0 ? best.slice(c + 1).trim() : "";
  return [name, [before, gloss].filter(Boolean).join(" · ")];
}

function pick3(o, lang) {
  if (!o) return "";
  return lang === "telugu" ? (o.tel || o.roman) : lang === "deva" ? (o.deva || o.roman) : o.roman;
}

/* a hymn row used across every list lens — carries the deity seal so a
   cross-deity list still shows whose text it is */
function HymnRow({ h, go, lang, showSeal = true, i = 0, from = "browse" }) {
  const S = STUTI, L = STUTI_L;
  const d = S.deityById[h.deity] || null;   // a shelf-less text (generic pūjā vidhānam) has no deity
  const font = L.font(lang);
  /* every list lens lives inside the library, and the library remembers its
     open detail — so back from the stotra returns to the list, not the root */
  const open = () => go("reader", { deity: h.deity, hymn: h.id, from });
  return (
    <div className={"hymn-card" + (h.catalog ? " hymn-card-soon" : "")}
      style={{ animationDelay: `${Math.min(i, 9) * 40}ms`, ...deityStyle(d) }}>
      <button className="hymn-card-main search-result" onClick={open}>
        {showSeal && d && (/^(rama\/(valmiki|sundarkand)|bhagavadgita)/.test(h.corpus || h.id || "") ? <div className="seal seal--colour seal-rama" style={{ width: 40, height: 40 }}><img src={/^bhagavadgita/.test(h.corpus || h.id || "") ? "emblems/krishna-sticker.png" : "emblems/rama-sticker.png"} alt="" draggable="false" /></div> : <Seal d={d} size={40} />)}
        <div className="search-result-body">
          <div className="hymn-card-lead" style={{ fontFamily: font, fontSize: 20, color: "var(--accent-ink)", lineHeight: 1.2, fontStyle: "normal" }}>{srSplit(titleParts(L.hymnTitle(h, lang))[0])[0]}</div>{srRest(srSplit(titleParts(L.hymnTitle(h, lang))[0])[1], h, lang) && <div className="hymn-card-sr-rest" style={{ fontFamily: font }}>{srRest(srSplit(titleParts(L.hymnTitle(h, lang))[0])[1], h, lang)}</div>}{titleParts(L.hymnTitle(h, lang))[1] && <div className="hymn-card-sk" style={{ fontFamily: font }}>{titleParts(L.hymnTitle(h, lang))[1]}</div>}
          <div className="hymn-card-meta">
            {d && <React.Fragment><span>{L.name(d, lang)}</span><span className="dot" /></React.Fragment>}
            <span>{STUTI_LIB.typeLabel(h.type, lang)}</span>
            {h.sakha && <React.Fragment><span className="dot" /><span>{L.sakha(h.sakha, lang)}</span></React.Fragment>}
            {h.lang && h.lang !== "sa" && <React.Fragment><span className="dot" /><span>{L.langName(h.lang, lang)}</span></React.Fragment>}
            {h.catalog && <React.Fragment><span className="dot" /><span style={{ fontStyle: "normal" }}>{L.t("textComingSoon", lang)}</span></React.Fragment>}
          </div>
        </div>
      </button>
      {!h.catalog && <LearnButton id={h.id} size={22} go={go} from="browse" />}
      {!h.catalog && <FavButton id={h.id} size={22} />}
    </div>
  );
}

/* ---------------- By deity (adaptive grid) ---------------- */
function DeityLens({ go, lang, tileMode = "seal", onOpenType }) {
  const S = STUTI, L = STUTI_L;
  /* every tile is the shared DeityTile; the old seal/full tweak no longer
     changes the shape */
  /* the deities the reciter said they keep stand first */
  const kept = STUTI_PREFS ? STUTI_PREFS.get().kept : [];
  const shelf = S.deities.filter((d) => !d.hidden);
  const deities = kept.length
    ? shelf.slice().sort((a, b) => (kept.indexOf(b.id) !== -1) - (kept.indexOf(a.id) !== -1))
    : shelf;
  /* pinch on the grid re-flows it, as a photo roll does: spread → fewer, larger
     tiles; pinch → more, smaller. Two to four across; the count sticks. */
  const [cols, setCols] = React.useState(() => { const v = +(localStorage.getItem("stuti.deityCols") || 3); return v >= 2 && v <= 4 ? v : 3; });
  const gridRef = React.useRef(null);
  const pinch = React.useRef(null);
  React.useEffect(() => { localStorage.setItem("stuti.deityCols", String(cols)); }, [cols]);
  React.useEffect(() => {
    const el = gridRef.current; if (!el) return;
    const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const start = e => { if (e.touches.length === 2) { pinch.current = { d0: dist(e.touches), cols, moved: false }; el.classList.add("is-pinching"); } };
    const move = e => {
      const p = pinch.current; if (!p || e.touches.length !== 2) return;
      e.preventDefault();
      const s = dist(e.touches) / p.d0;
      /* live stretch until the gesture commits to a new count */
      el.style.transform = `scale(${Math.max(0.9, Math.min(1.1, s))})`;
      const next = s > 1.25 ? Math.max(2, p.cols - 1) : s < 0.8 ? Math.min(4, p.cols + 1) : p.cols;
      if (next !== p.cols) { p.cols = next; p.d0 = dist(e.touches); el.style.transform = ""; setCols(next); }
    };
    const end = e => { if (pinch.current && e.touches.length < 2) { pinch.current = null; el.style.transform = ""; el.classList.remove("is-pinching"); } };
    /* trackpad pinch arrives as ctrl+wheel */
    let acc = 0;
    const wheel = e => { if (!e.ctrlKey) return; e.preventDefault(); acc += e.deltaY; if (Math.abs(acc) > 60) { setCols(c => Math.max(2, Math.min(4, c + (acc > 0 ? 1 : -1)))); acc = 0; } };
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: false });
    el.addEventListener("touchend", end); el.addEventListener("touchcancel", end);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => { el.removeEventListener("touchstart", start); el.removeEventListener("touchmove", move); el.removeEventListener("touchend", end); el.removeEventListener("touchcancel", end); el.removeEventListener("wheel", wheel); };
  }, [cols]);
  return (
    <div className="lens-pad">
      <div ref={gridRef} className={"tile-grid lib-deity-grid lib-deity-grid-" + cols} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {deities.map((d, i) => (
          <DeityTile key={d.id} d={d} lang={lang} i={i} kept={kept.indexOf(d.id) !== -1} onClick={() => go("deity", { deity: d.id, from: "browse" })} />
        ))}
        {/* the "other devas, soon" tile is gone: the rivers, the nine grahas and
            the Itara shelf now stand on the grid as shelves of their own. */}
      </div>

      <div className="coll-list">
        <div className="eyebrow coll-eyebrow">{L.t("moreLabel", lang)}</div>
        <button className="coll-card" onClick={() => onOpenType && onOpenType("Sūkta")}>
          <span className="coll-ico"><Icon name="list" size={24} filled={true} /></span>
          <div className="coll-body">
            <div className="coll-title display" style={{ fontFamily: L.font(lang) }}>{L.t("suktams", lang)}</div>
            <div className="coll-sub">{L.t("suktamsSub", lang)}</div>
          </div>
          <span className="lens-row-chev"><Icon name="chev" size={18} /></span>
        </button>
        {/* the three long corpora. The rows stand now because a reciter looks
            for them here; each says plainly that the text is not in yet. */}
        {["puranas", "ramayanam"].map((k) => (
          <button key={k} className="coll-card" onClick={() => onOpenType && onOpenType("coll:" + k)}>
            <span className="coll-ico"><Icon name="book" size={24} filled={true} /></span>
            <div className="coll-body">
              <div className="coll-title display" style={{ fontFamily: L.font(lang) }}>{L.t(k, lang)}</div>
              <div className="coll-sub">{collSub(k, lang)}</div>
            </div>
            <span className="lens-row-chev"><Icon name="chev" size={18} /></span>
          </button>
        ))}
        {["mahabharatam"].map((k) => (
          <div key={k} className="coll-card coll-card-soon" aria-disabled="true">
            <span className="coll-ico"><Icon name="book" size={24} filled={true} /></span>
            <div className="coll-body">
              <div className="coll-title display" style={{ fontFamily: L.font(lang) }}>{L.t(k, lang)}</div>
              <div className="coll-sub">{L.t(k + "Sub", lang)}</div>
            </div>
            <span className="coll-soon">{L.t("comingSoon", lang)}</span>
          </div>
        ))}
      </div>
      <div style={{ height: 32 }} />
    </div>
  );
}

/* ---------------- Reset ----------------
   Destructive, so it asks twice and says exactly what it is about to
   forget. Two scopes: the record of practice, or a clean first run. */
function ResetPanel({ lang }) {
  const L = STUTI_L, B = STUTI_BUILD;
  const [open, setOpen] = React.useState(false);
  const [armed, setArmed] = React.useState(null);   // "practice" | "all"
  if (!B || !B.reset) return null;
  const t = open ? B.tally() : null;
  const go = (scope) => {
    if (armed !== scope) { setArmed(scope); setTimeout(() => setArmed((a) => (a === scope ? null : a)), 4000); return; }
    B.reset(scope);
    location.reload();
  };
  if (!open) {
    return <button className="reset-open" onClick={() => setOpen(true)}>{L.t("resetOpen", lang)}</button>;
  }
  const bits = [
    [t.days, L.t("resetDays", lang)],
    [t.japa, L.t("resetJapa", lang)],
    [t.plans, L.t("resetPlans", lang)],
    [t.vows, L.t("resetVows", lang)],
    [t.saved, L.t("resetSaved", lang)],
  ].filter((x) => x[0] > 0);
  return (
    <div className="reset-panel">
      <div className="reset-heading">{L.t("resetHeading", lang)}</div>
      {bits.length > 0 && (
        <div className="reset-holds">
          <span>{L.t("resetHolds", lang)}</span>
          {bits.map(([n, label]) => <b key={label}>{n} <i>{label}</i></b>)}
        </div>
      )}
      <button className={"reset-btn" + (armed === "practice" ? " armed" : "")} onClick={() => go("practice")}>
        <span className="reset-btn-name">{armed === "practice" ? L.t("resetSure", lang) : L.t("resetPractice", lang)}</span>
        <span className="reset-btn-note">{L.t("resetPracticeNote", lang)}</span>
      </button>
      <button className={"reset-btn reset-btn-all" + (armed === "all" ? " armed" : "")} onClick={() => go("all")}>
        <span className="reset-btn-name">{armed === "all" ? L.t("resetSure", lang) : L.t("resetAll", lang)}</span>
        <span className="reset-btn-note">{L.t("resetAllNote", lang)}</span>
      </button>
      <button className="reset-cancel" onClick={() => { setArmed(null); setOpen(false); }}>{L.t("resetCancel", lang)}</button>
    </div>
  );
}

/* ---------------- Build stamp ----------------
   Quiet at the foot of the library. A tester taps it and the version,
   state and device go to the clipboard, ready to paste into a report. */
function BuildStamp({ lang, noReset }) {
  const L = STUTI_L, B = STUTI_BUILD;
  const [copied, setCopied] = React.useState(false);
  if (!B) return null;
  const tap = () => { B.copy().then((ok) => { if (ok) { setCopied(true); setTimeout(() => setCopied(false), 2600); } }); };
  return (
    <div className="build-foot">
      <button className="build-chip" onClick={tap} aria-label={STUTI_L.a("aCopyBuild")}>
        <span className="build-ver">{B.label()}</span>
        <span className="build-dot" />
        <span className="build-texts">{L.t("buildTexts", lang).replace("{n}", B.texts())}</span>
      </button>
      <div className={"build-note" + (copied ? " on" : "")}>{L.t(copied ? "buildCopied" : "buildTap", lang)}</div>
      {!noReset && <ResetPanel lang={lang} />}
    </div>
  );
}

/* ---------------- By type (list → detail) ---------------- */
function TypeLens({ go, lang, onOpen }) {
  const L = STUTI_L, LIB = STUTI_LIB;
  const types = LIB.typeList();
  return (
    <div className="lens-pad">
      <div className="lens-list">
        {types.map((t, i) => (
          <button key={t.type} className="lens-row" style={{ animationDelay: `${i * 35}ms` }} onClick={() => onOpen(t.type)}>
            <div className="lens-row-body">
              <div className="lens-row-name display" style={{ fontFamily: L.font(lang) }}>{lang === "roman" ? t.type : pick3({ roman: t.type, deva: t.deva, tel: t.tel }, lang)}</div>
              <div className="lens-row-sub">{lang === "roman" ? t.note : t.type}</div>
            </div>
            <span className="lens-row-count">{t.count}</span>
            <span className="lens-row-chev"><Icon name="chev" size={18} /></span>
          </button>
        ))}
      </div>
      <div style={{ height: 32 }} />
    </div>
  );
}

/* By author: the named composers, each opening onto their texts (user, 30 Dec 2026) */
function AuthorLens({ lang, onOpen }) {
  const L = STUTI_L, LIB = STUTI_LIB;
  const list = LIB.authorList();
  return (
    <div className="lens-pad">
      <div className="lens-list">
        {list.map((a, i) => (
          <button key={a.id} className="lens-row" style={{ animationDelay: `${i * 35}ms` }} onClick={() => onOpen(a.id)}>
            <div className="lens-row-body">
              <div className="lens-row-name display" style={{ fontFamily: L.font(lang) }}>{pick3({ roman: a.roman, deva: a.deva, tel: a.tel }, lang)}</div>
            </div>
            <span className="lens-row-count">{a.count}</span>
            <span className="lens-row-chev"><Icon name="chev" size={18} /></span>
          </button>
        ))}
      </div>
      <div style={{ height: 32 }} />
    </div>
  );
}

function AuthorDetail({ authorId, go, lang, onBack }) {
  const L = STUTI_L, LIB = STUTI_LIB;
  const a = LIB.authorById(authorId);
  const hymns = LIB.hymnsByAuthor(authorId);
  return (
    <div className="view libhub scroll">
      <div className="topbar">
        <button className="icon-btn" onClick={onBack} aria-label={STUTI_L.a("aBack")}><Icon name="back" /></button>
        <div className="topbar-title display" style={{ fontFamily: L.font(lang) }}>{a ? pick3({ roman: a.roman, deva: a.deva, tel: a.tel }, lang) : ""}</div>
        <div style={{ width: 50 }} />
      </div>
      <div className="lens-pad">
        <div className="lens-detail-head"><span className="eyebrow">{L.works(hymns)} {L.t("hymns", lang)}</span></div>
        <div className="hymn-list hymn-list-plain">
          {hymns.map((h, i) => <HymnRow key={h.id} h={h} go={go} lang={lang} i={i} />)}
        </div>
        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}

function TypeDetail({ typeKey, go, lang, onBack }) {
  const L = STUTI_L, LIB = STUTI_LIB;
  /* order by the declared `sort` (decoupled from the id number), then keep
     texts with their own verses before catalogue-only ones */
  const known = ["Puruṣa", "Śrī Sūkt", "Nārāyaṇa", "Durgā", "Bhū ", "Nīḷā", "Manyu", "Devī", "Rātri", "Sūrya", "Nakṣatra", "Agni", "Pitṛ", "Nadī"];
  const rank = (h) => { const i = typeKey === "Sūkta" ? known.findIndex((k) => h.title.indexOf(k) !== -1) : -1; return i < 0 ? known.length : i; };
  /* a placeholder gives way to a written text of the same sūkta, and one title is listed once */
  const all = LIB.hymnsOfType(typeKey);
  const shown = typeKey !== "Sūkta" ? all : all.filter((h, i) =>
    !(h.catalog && rank(h) < known.length && all.some((o) => !o.catalog && rank(o) === rank(h))) &&
    all.findIndex((o) => o.deity === h.deity && o.tel === h.tel) === i);
  /* the accented Veda copies stand; their plain twins on the Devī shelf are not listed again (user, 30 Dec 2026) */
  const SK_DUP = { "devi/durga/19": 1, "devi/durga/39": 1, "devi/durga/42": 1 };
  const hymns = shown.filter((h) => typeKey !== "Sūkta" || !SK_DUP[h.corpus]).slice().sort((a, b) =>
    (rank(a) - rank(b)) || ((a.sort == null ? 1e9 : a.sort) - (b.sort == null ? 1e9 : b.sort)) || ((a.catalog ? 1 : 0) - (b.catalog ? 1 : 0)));
  const label = LIB.TYPE_LABELS[typeKey];
  /* tabs by śākhā, where the texts carry one (user, 30 Dec 2026) */
  const SK_ORDER = ["rigveda", "taittiriya", "kanva", "madhyandina"];
  /* Vedic sūktas the corpus files without a śākhā go to their own (user, 30 Dec 2026);
     only the Paurāṇika and Tāntrika sūktas stay under సాధారణ */
  const SK_FIX = { "pitr/04": "rigveda", "pitr/03": "madhyandina", "devi/lakshmi/06": "rigveda",
    "devi/durga/19": "taittiriya", "devi/durga/39": "rigveda", "devi/durga/42": "rigveda" };
  /* every Ṛgveda sūkta names its place and śākhā alike (user, 30 Dec 2026) */
  const SK_TITLE = {
    "devi/lakshmi/06": { roman: "Śrī Sūktam (Ṛgveda Khila, Śākala)", deva: "श्री सूक्तम् (ऋग्वेद खिल, शाकल)", tel: "శ్రీ సూక్తం (ఋగ్వేద ఖిలం, శాకలం)" },
    "veda/rigveda/01": { roman: "Agni Sūktam (Ṛgveda 1.1, Śākala)", deva: "अग्नि सूक्तम् (ऋग्वेद 1.1, शाकल)", tel: "అగ్ని సూక్తం (ఋగ్వేదం 1.1, శాకలం)" },
    "pitr/04": { roman: "Pitṛ Sūktam (Ṛgveda 10.15, Śākala)", deva: "पितृ सूक्तम् (ऋग्वेद 10.15, शाकल)", tel: "పితృ సూక్తం (ఋగ్వేదం 10.15, శాకలం)"  },
    "veda/madhyandina/01": { roman: "Puruṣa Sūktam (Mādhyandina)", deva: "पुरुष सूक्तम् (माध्यन्दिन)", tel: "పురుష సూక్తం (మాధ్యందినం)" },
    "veda/madhyandina/02": { roman: "Puruṣa Sūktam — Uttara-bhāga (Mādhyandina)", deva: "पुरुष सूक्तम् — उत्तरभाग (माध्यन्दिन)", tel: "పురుష సూక్తం — ఉత్తరభాగం (మాధ్యందినం)" },
    "pitr/03": { roman: "Pitṛ Sūktam (Śukla Yajurveda, Mādhyandina)", deva: "पितृ सूक्तम् (शुक्ल यजुर्वेद, माध्यन्दिन)", tel: "పితృ సూక్తం (శుక్ల యజుర్వేదం, మాధ్యందినం)" } };
  /* the name on one line, its śākhā and place in small print beneath (user, 30 Dec 2026) */
  const skSplit = (t) => { const m = typeKey === "Sūkta" && /^(.*?)\s*\(([^()]*)\)\s*$/.exec(t || ""); return m ? [m[1], m[2]] : [t, null]; };
  const skTitle = (h) => { const t = typeKey === "Sūkta" && ((/Pitṛ/.test(h.title || "") && /Ṛgved/.test(h.title || "") && SK_TITLE["pitr/04"]) || SK_TITLE[h.corpus]); return t ? (lang === "telugu" ? t.tel : lang === "deva" ? t.deva : t.roman) : L.hymnTitle(h, lang); };
  const skOf = (h) => (/Pitṛ/.test(h.title || "") && /Ṛgved/.test(h.title || "") ? "rigveda" : null) || SK_FIX[h.corpus] || h.sakha || SK_FIX[h.id] || null;
  const sakhas = SK_ORDER.filter((k) => hymns.some((h) => skOf(h) === k));
  const hasOther = hymns.some((h) => !skOf(h) || SK_ORDER.indexOf(skOf(h)) < 0);
  const tabs = sakhas.length ? (hasOther ? ["_other"] : []).concat(sakhas) : [];
  const [skTab, setSkTab] = React.useState(null);
  const cur = tabs.length > 1 ? (tabs.indexOf(skTab) >= 0 ? skTab : tabs[0]) : null;
  const inTab = (h) => !cur || (cur === "_other" ? (!skOf(h) || SK_ORDER.indexOf(skOf(h)) < 0) : skOf(h) === cur);
  const otherLabel = lang === "telugu" ? "సాధారణ" : lang === "deva" ? "सामान्य" : "General";
  return (
    <div className="view libhub scroll">
      <div className="topbar">
        <button className="icon-btn" onClick={onBack} aria-label={STUTI_L.a("aBack")}><Icon name="back" /></button>
        <div className="topbar-title display" style={{ fontFamily: L.font(lang) }}>{lang === "roman" ? typeKey : pick3({ roman: typeKey, deva: label && label.deva, tel: label && label.tel }, lang)}</div>
        <div style={{ width: 50 }} />
      </div>
      <div className="lens-pad">
        <div className="lens-detail-head">
          <span className="eyebrow">{L.works(hymns)} {L.t("hymns", lang)}</span>
          {label && label.note && <span className="lens-detail-note">· {label.note}</span>}
        </div>
        {cur && (
          <div className="fsel fsel-printed lib-sk-tabs" role="tablist"><div className="fsel-track"><div className="fsel-inner">
            {tabs.map((t) => (
              <button key={t} role="tab" aria-selected={cur === t} className={"fsel-item" + (cur === t ? " on" : "")}
                style={{ fontFamily: L.font(lang) }} onClick={() => setSkTab(t)}>{t === "_other" ? otherLabel : L.sakha(t, lang)}</button>
            ))}
          </div></div></div>
        )}
        {/* who may recite what (user, 30 Dec 2026) */}
        {typeKey === "Sūkta" && <p className="lib-sk-note" style={{ fontFamily: L.font(lang) }}>{lang === "telugu"
          ? "వేద సూక్తాలను వేదాధ్యయన అధికారం ఉన్నవారు మాత్రమే పఠించాలి. అధికారం లేకుండా పఠిస్తే వ్యతిరేక ఫలితాలు రావచ్చు. సాధారణ సూక్తాలు పురాణాలలోనివి. వాటిని ఎవరైనా పఠించవచ్చు."
          : lang === "deva"
          ? "वैदिक सूक्तों का पाठ वही करें जिन्हें वेदाध्ययन का अधिकार है। बिना अधिकार के पाठ करने से विपरीत फल हो सकता है। सामान्य सूक्त पुराणों से हैं, उनका पाठ कोई भी कर सकता है।"
          : "Vedic sūktas should be recited only by those with the adhikāra for Vedic study; recited without it, they may bring adverse effects. The General sūktas come from the Purāṇas, and anyone may recite them."}</p>}
        {/* the deity page's plain numbered list (user, 30 Dec 2026) */}
        <div className="gs-ix lib-type-ix">
          {hymns.filter(inTab).map((h, i) => (
            <div key={h.id} className="gs-en-wrap">
              <div className={"gs-en" + (h.catalog ? " soon" : "")}>
                <button className="gs-main" onClick={() => go("reader", { deity: h.deity, hymn: h.id, from: "browse" })}>
                  <span className="gs-no" style={{ fontFamily: L.font(lang) }}>{i + 1}</span>
                  <span className="gs-ti"><span className="gs-d" style={{ fontFamily: L.font(lang) }}>{skSplit(skTitle(h))[0]}</span>{skSplit(skTitle(h))[1] && <span className="gs-sk" style={{ fontFamily: L.font(lang) }}>{skSplit(skTitle(h))[1]}</span>}</span>
                  <span className="gs-dl" />
                  {h.catalog && <span className="gs-vc">{L.t("soon", lang)}</span>}
                </button>
                {!h.catalog && (
                  <span className="gs-marks">
                    <LearnButton id={h.id} size={20} go={go} from="browse" />
                    <FavButton id={h.id} size={20} />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}

/* The occasion lens is gone: its content lives in STUTI_VRATA and renders
   through VrataLens / VrataDetail (stuti-vrata.jsx). */

/* ---------------- The hub ---------------- */
const LENSES = [
  { id: "deity",    key: "lensDeity",    icon: "grid" },
  { id: "vrata",    key: "lensVrata",    icon: "md-kalash" },
  { id: "festival", key: "lensFestival", icon: "diya" },
  { id: "nomu",     key: "lensNomu",     icon: "vayanam" },
  { id: "parayana", key: "parayana",     icon: "book" },
  /* māsa, type and author last (user, 30 Dec 2026) */
  { id: "masa",     key: "lensMasa",     icon: "moon" },
  { id: "type",     key: "lensType",     icon: "list" },
  { id: "author",   key: "lensAuthor",   icon: "pen" },
];

/* `lens` and `sub` are owned by App, not by this component. The hub is
   unmounted every time the reciter leaves the library — to a sitting, to a
   stotra, to another tab — so state held locally here does not survive the
   trip back, and a back arrow that should have returned someone to the
   Aṣṭakam list dropped them at the lens root instead. Lifted, the library
   remembers where it was open; only a Library tab press clears it. */
/* ---- the lens swipe, shared by every lens bar ----
   The library and Nitya are the same instrument: one pool of screens re-sliced
   by a row of pills too wide for a phone. A side-swipe steps the row, and the
   row scrolls to follow, so both screens answer the thumb the same way.
   Everything the gesture had to learn the hard way lives here once:
   - Listeners sit on window in the capture phase. Bound to the screen element
     the swipe failed twice over — a drag released outside it never delivered
     its end event, and any child that swallowed the event ate the swipe
     silently. Membership is tested from the event's target instead.
   - A trackpad side-swipe is not a pointer gesture at all; it arrives as wheel
     deltas, so the wheel is read too.
   - One gesture may step once, and what separates gestures is a quiet gap
     measured in the events' own timestamps, not in wall-clock time at the
     moment they are handled: on an expensive lens the flick's remaining
     momentum queues behind the React commit and is handled hundreds of
     milliseconds late, which any now-based gap test reads as a fresh swipe and
     steps again. An event's timeStamp is set when the gesture produced it, so
     the queue cannot forge a pause that never happened.
   - Strips that own the horizontal axis themselves — the lens bar, a chip rail
     wider than its frame — opt out, so their own scrolling still works. */
function useLensSwipe({ viewRef, trackRef, lenses, lens, onChange, disabled }) {
  const dragRef = React.useRef(null);
  const wheelRef = React.useRef({ ax: 0, lastWheel: 0, stepped: false });
  React.useEffect(() => {
    if (disabled) return;
    const inside = (el) => {
      const v = viewRef.current;
      return !!v && el instanceof Node && v.contains(el);
    };
    const ownsAxis = (el) => {
      for (let n = el; n && n !== document.body; n = n.parentElement) {
        if (n.classList && n.classList.contains("lensbar")) return true;
        const ov = getComputedStyle(n).overflowX;
        if ((ov === "auto" || ov === "scroll") && n.scrollWidth > n.clientWidth + 4) return true;
      }
      return false;
    };
    const step = (dir) => {
      const i = lenses.findIndex((l) => l.id === lens);
      if (i === -1) return;
      const next = dir < 0 ? lenses[i + 1] : lenses[i - 1];
      if (next) onChange(next.id);
    };
    const begin = (x, y, target) => {
      dragRef.current = (inside(target) && !ownsAxis(target)) ? { x, y } : null;
    };
    const finish = (x, y) => {
      const st = dragRef.current; dragRef.current = null;
      if (!st) return;
      const dx = x - st.x, dy = y - st.y;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      step(dx);
    };
    const ts = (e) => { if (e.touches.length === 1) { const t = e.touches[0]; begin(t.clientX, t.clientY, e.target); } };
    const te = (e) => { const t = e.changedTouches[0]; if (t) finish(t.clientX, t.clientY); };
    const pd = (e) => { if (e.pointerType === "mouse" && e.button === 0) begin(e.clientX, e.clientY, e.target); };
    const pu = (e) => { if (e.pointerType === "mouse") finish(e.clientX, e.clientY); };
    const cancel = () => { dragRef.current = null; };
    const w = wheelRef.current;
    const wheel = (e) => {
      if (!inside(e.target) || ownsAxis(e.target)) return;
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.2) return;
      const now = e.timeStamp || performance.now();
      const fresh = now - w.lastWheel > 150;
      w.lastWheel = now;
      if (fresh) { w.ax = 0; w.stepped = false; }
      if (w.stepped) { w.ax = 0; return; }
      w.ax += e.deltaX;
      if (Math.abs(w.ax) < 45) return;
      const dir = w.ax; w.ax = 0; w.stepped = true;
      step(-dir);
    };
    const o = { capture: true, passive: true };
    const on = [["wheel", wheel], ["touchstart", ts], ["touchend", te], ["touchcancel", cancel], ["pointerdown", pd], ["pointerup", pu]];
    on.forEach(([n, h]) => window.addEventListener(n, h, o));
    return () => on.forEach(([n, h]) => window.removeEventListener(n, h, o));
  }, [lens, lenses, disabled, onChange, viewRef]);
  /* The bar follows. A gesture changes the lens without touching the row, so
     the active pill could sit off-screen behind it and the reciter would meet a
     new screen with no visible sign of which lens produced it. Centred, and
     clamped at both ends so the first and last pills sit flush rather than
     half-scrolled into empty space. */
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const pill = track.querySelector(".lens-pill.on");
    if (!pill) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 0) return;
    const target = Math.max(0, Math.min(max, pill.offsetLeft - (track.clientWidth - pill.offsetWidth) / 2));
    if (Math.abs(target - track.scrollLeft) < 2) return;
    track.scrollTo({ left: target, behavior: "smooth" });
  }, [lens, trackRef]);
}

/* ---- arranging a lens bar ----
   Our order is a guess; the reciter's is a fact. Long-press any pill to
   arrange, drag it where it belongs, and the bar keeps that order. Both bars —
   the library's seven and Nitya's six — are the same instrument, so the gesture
   and its wording live here once and both call it.

   The stored order is a list of ids reconciled against the real lens list on
   every read, never a frozen snapshot: a lens added later appears at its
   canonical place, one withdrawn drops out without leaving a hole. */
function useLensArrange({ lenses, storageKey, lang = "deva" }) {
  const L = STUTI_L;
  const ids = lenses.map((l) => l.id);
  const read = () => {
    let saved = [];
    try { const a = JSON.parse(localStorage.getItem(storageKey) || "[]"); if (Array.isArray(a)) saved = a; } catch (e) {}
    const kept = saved.filter((id, i) => ids.indexOf(id) >= 0 && saved.indexOf(id) === i);
    ids.forEach((id, i) => { if (kept.indexOf(id) < 0) kept.splice(Math.min(i, kept.length), 0, id); });
    return kept;
  };
  const [order, setOrder] = React.useState(read);
  const [arranging, setArranging] = React.useState(false);
  const [dragId, setDragId] = React.useState(null);
  const [resetHold, setResetHold] = React.useState(false);
  const pressRef = React.useRef(null), resetRef = React.useRef(null), dragging = React.useRef(false);
  /* a held finger must move the tab, not scroll the row; this has to be
     listening before the touch begins, so it lives as long as the bar */
  React.useEffect(() => {
    const hold = (e) => { if (dragging.current && e.cancelable) e.preventDefault(); };
    window.addEventListener("touchmove", hold, { passive: false });
    return () => window.removeEventListener("touchmove", hold);
  }, []);

  const commit = (next) => {
    setOrder(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch (e) {}
  };
  const clearPress = () => { if (pressRef.current) { clearTimeout(pressRef.current.t); pressRef.current = null; } };
  const exit = () => { setDragId(null); setArranging(false); };
  React.useEffect(() => clearPress, []);
  React.useEffect(() => {
    if (!arranging) return;
    const esc = (e) => { if (e.key === "Escape") exit(); };
    /* a press anywhere off the bar also leaves the mode: the pills swallow taps
       while arranging, so the way out must not depend on hitting one control */
    const out = (e) => { if (!e.target.closest || !e.target.closest(".lensbar, .cal-lenses, .md-index, .lens-arrange-note")) exit(); };
    window.addEventListener("keydown", esc);
    window.addEventListener("pointerdown", out, true);
    return () => { window.removeEventListener("keydown", esc); window.removeEventListener("pointerdown", out, true); };
  }, [arranging]);

  /* The drag is read on the window, not on the pill.
     Bound to the pill it failed on the library bar in two ordinary ways: a pill
     carrying an <img> (the kalāśa, the pārāyaṇa glyph) starts the browser's own
     image drag on mousedown, which fires pointercancel and kills ours; and the
     moment the row re-orders under the finger, the element the pointer began on
     is no longer beneath it. Window listeners with the native drag suppressed
     answer both. */
  const orderRef = React.useRef(order); orderRef.current = order;
  React.useEffect(() => {
    if (!dragId) return;
    const move = (e) => {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const over = el && el.closest && el.closest("[data-lens]:is(.lens-pill, .cal-lens, .md-row)");
      const overId = over && over.getAttribute("data-lens");
      if (!overId || overId === dragId) return;
      const next = orderRef.current.slice();
      const from_ = next.indexOf(dragId), to_ = next.indexOf(overId);
      if (from_ < 0 || to_ < 0) return;
      next.splice(from_, 1); next.splice(to_, 0, dragId);
      commit(next);
    };
    const up = () => { dragging.current = false; setDragId(null); };
    const nodrag = (e) => e.preventDefault();
    window.addEventListener("pointermove", move, true);
    window.addEventListener("pointerup", up, true);
    window.addEventListener("pointercancel", up, true);
    window.addEventListener("dragstart", nodrag, true);
    dragging.current = true;
    return () => {
      window.removeEventListener("pointermove", move, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
      window.removeEventListener("dragstart", nodrag, true);
    };
  }, [dragId]);

  const pill = (id) => ({
    "aria-grabbed": arranging ? dragId === id : undefined,
    draggable: false,
    onDragStart: (e) => e.preventDefault(),
    onPointerDown: (e) => {
      if (arranging) {
        e.preventDefault();
        setDragId(id);
        return;
      }
      if (e.pointerType === "mouse" && e.button !== 0) return;
      clearPress();
      const x = e.clientX, y = e.clientY;
      pressRef.current = { x, y, t: setTimeout(() => {
        pressRef.current = null; setArranging(true); setDragId(id); dragging.current = true;
        try { navigator.vibrate && navigator.vibrate(12); } catch (err) {}
      }, 480) };
    },
    onPointerMove: (e) => {
      if (arranging) return;
      const p = pressRef.current;
      if (p && (Math.abs(e.clientX - p.x) > 8 || Math.abs(e.clientY - p.y) > 8)) clearPress();
    },
    onPointerUp: () => { clearPress(); },
    onPointerCancel: () => { clearPress(); },
    onContextMenu: (e) => { if (arranging) e.preventDefault(); },
  });

  /* Reset undoes an arrangement built by hand, so it asks for the same
     deliberate gesture that built it: hold, don't tap. And it appears only once
     there is something to undo. */
  const endHold = () => { if (resetRef.current) { clearTimeout(resetRef.current); resetRef.current = null; } setResetHold(false); };
  const beginHold = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    endHold(); setResetHold(true);
    resetRef.current = setTimeout(() => {
      resetRef.current = null; setResetHold(false);
      try { localStorage.removeItem(storageKey); } catch (err) {}
      setOrder(ids.slice());
      try { navigator.vibrate && navigator.vibrate(12); } catch (err) {}
    }, 700);
  };
  React.useEffect(() => endHold, []);

  /* Done sits below the bar, not at the end of the pill row: the row scrolls,
     and an exit that scrolls off the right edge is no exit at all on a phone. */
  const note = !arranging ? null : (
    <div className="lens-arrange-note">
      <span className="lens-arrange-hint">{L.t("lensArrHint", lang)}</span>
      {order.join(",") !== ids.join(",") && (
        <button className={"lens-arrange-reset" + (resetHold ? " holding" : "")}
          onPointerDown={beginHold} onPointerUp={endHold} onPointerLeave={endHold} onPointerCancel={endHold}
          aria-label={L.t("lensArrResetHold", lang)}>{L.t(resetHold ? "lensArrResetHold" : "lensArrReset", lang)}</button>
      )}
      <button className="lens-arrange-done" data-arrange="done" onClick={exit}>{L.t("lensArrDone", lang)}</button>
    </div>
  );

  const byId = {}; lenses.forEach((l) => { byId[l.id] = l; });
  return { order, ordered: order.map((id) => byId[id]).filter(Boolean), arranging, dragId, pill, note, exit };
}

function LibraryHub({ go, lang = "deva", tileMode = "seal", lens = "deity", setLens, sub = null, setSub, ret = null }) {
  const L = STUTI_L;
  /* Hooks sit above the detail-view return on purpose: hooks declared after it
     change in number the moment a detail opens or closes, which React counts
     as a different component. */
  const viewRef = React.useRef(null);
  const trackRef = React.useRef(null);
  const effLens = (lens === "nomu" && lang === "deva") ? "vrata" : lens;
  const arr = useLensArrange({ lenses: LENSES, storageKey: "stuti-library-lens-order-2", lang });
  const swipeLenses = arr.ordered.filter((l) => l.id !== "nomu" || lang !== "deva");
  const pickLens = React.useCallback((id) => { setLens(id); setSub(null); }, [setLens, setSub]);
  useLensSwipe({ viewRef, trackRef, lenses: swipeLenses, lens: effLens, onChange: pickLens, disabled: !!sub || arr.arranging });

  // a detail view takes over the whole screen (its own back returns to the lens)
  if (sub) {
    const back = () => sub.returnTo ? (typeof sub.returnTo === "object" ? go(sub.returnTo.view, Object.assign({ reset: true }, sub.returnTo.params)) : go(sub.returnTo, { reset: true })) : setSub(null);
    if (sub.kind === "type") return <TypeDetail typeKey={sub.key} go={go} lang={lang} onBack={back} />;
    if (sub.kind === "parayana") return <ParayanaDetail parayanaId={sub.key} go={go} lang={lang} onBack={back} />;
    if (sub.kind === "coll") return <CollectionDetail collKey={sub.key} go={go} lang={lang} onBack={sub.key.indexOf("/") !== -1 ? () => setSub({ kind: "coll", key: sub.key.split("/")[0] }) : back} onOpen={(k) => setSub({ kind: "coll", key: k })} />;
    if (sub.kind === "vrata") return <VrataDetail vrataId={sub.key} go={go} lang={lang} onBack={back} />;
    if (sub.kind === "nomu") return <NomuDetail nomuId={sub.key} go={go} lang={lang} onBack={back} />;
    if (sub.kind === "author") return <AuthorDetail authorId={sub.key} go={go} lang={lang} onBack={back} />;
    if (sub.kind === "masa") return <MasaDetail masaId={sub.key} go={go} lang={lang} onBack={back} onOpen={(kind, key) => setSub({ kind, key })} />;
  }

  lens = effLens;
  const visibleLenses = swipeLenses;
  let body;
  if (lens === "type") body = <TypeLens go={go} lang={lang} onOpen={(k) => setSub({ kind: "type", key: k })} />;
  else if (lens === "vrata") body = <VrataLens go={go} lang={lang} onOpen={(k) => setSub({ kind: "vrata", key: k })} />;
  else if (lens === "festival") body = <FestivalLens go={go} lang={lang} onOpen={(k) => setSub({ kind: "vrata", key: k })} />;
  else if (lens === "nomu") body = <NomuLens go={go} lang={lang} onOpen={(k) => setSub({ kind: "nomu", key: k })} />;
  else if (lens === "parayana") body = <ParayanaLens go={go} lang={lang} onOpen={(k) => setSub({ kind: "parayana", key: k })} />;
  else if (lens === "author") body = <AuthorLens lang={lang} onOpen={(k) => setSub({ kind: "author", key: k })} />;
  else if (lens === "masa") body = <MasaLens go={go} lang={lang} onOpen={(k) => setSub({ kind: "masa", key: k })} />;
  /* deity is the default and the fallback — an unrecognised lens must still
     render a library rather than an empty screen */
  else body = <DeityLens go={go} lang={lang} tileMode={tileMode} onOpenType={(k) => k === "coll:puranas" ? setLens("parayana") : setSub(String(k).indexOf("coll:") === 0 ? { kind: "coll", key: String(k).slice(5) } : { kind: "type", key: k })} />;

  return (
    <div className="view libhub scroll" ref={viewRef}>
      <div className="topbar lens-topbar">
        {ret && <button className="icon-btn" onClick={() => go(ret)} aria-label={L.a("aBack")}><Icon name="back" /></button>}
        <div className="topbar-title display">{L.t("library", lang)}</div>
        <button className="icon-btn" style={{ marginRight: 44 }} onClick={() => go("search", { from: "browse" })} aria-label={L.t("search", lang)}><Icon name="search" /></button>
      </div>

      {/* lens switcher — same pool, pick how it's grouped */}
      <div className="lensbar">
        <div className="lensbar-track" ref={trackRef}>
          <div className={"lensbar-inner" + (arr.arranging ? " arranging" : "")} role="tablist" aria-label={L.t("browseBy", lang)}>
            {visibleLenses.map((l) => (
              <button key={l.id} role="tab" aria-selected={lens === l.id}
                className={"lens-pill" + (lens === l.id ? " on" : "") + (arr.dragId === l.id ? " dragging" : "")} data-lens={l.id}
                {...arr.pill(l.id)}
                onClick={() => { if (!arr.arranging) { setLens(l.id); setSub(null); } }}>
                {l.icon === "kalasha" ? <img src="assets/kalasha-sm.png" alt="" width="20" height="20" loading="eager" decoding="sync" fetchpriority="high" style={{ objectFit: "contain" }} /> : l.id === "parayana" ? <img src="assets/parayana-glyph.png" alt="" width="20" height="20" style={{ objectFit: "contain" }} /> : <Icon name={l.icon} size={17} filled={l.icon === "diya"} />}
                <span>{L.t(l.key, lang)}</span>
              </button>
            ))}
          </div>
        </div>
        {arr.note}
      </div>

      {body}
    </div>
  );
}

export { useLensSwipe, useLensArrange, LibraryHub, HymnRow, pick3, BuildStamp, ResetPanel };
