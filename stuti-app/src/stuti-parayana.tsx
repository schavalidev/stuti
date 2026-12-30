import React from "react";
import { STUTI } from "./stuti-data";
import { STUTI_L } from "./stuti-i18n";
import { useLensArrange } from "./stuti-library";
import { DeityLink, Icon, Seal, deityStyle } from "./stuti-icons";
import { STUTI_PARAYANA } from "./stuti-parayana-data";
import { STUTI_TRANSLIT } from "./stuti-translit";
import { ParayanaTexts, ParayanaVidhi, PAR_RUN, useParRun, parTotal } from "./stuti-parayana-texts";
import { VoiceButton } from "./stuti-voice";

/* ============================================================
   STUTI — the Pārāyaṇa lens

   Replaces the author lens. Attribution is a cataloguer's axis: it
   answers "what else did Śaṅkara write", which is a question about
   the library rather than about the reciting, and every entry
   already carries its author on the face of it. A pārāyaṇa is the
   question a reciter actually arrives with — I have a fortnight and
   a difficulty, what can I undertake and how is it cut into days.

   Layout is the vrata guide's, as the nomu guide is, so the three
   read as chapters of one book and the stylesheet gains nothing.
   ============================================================ */
const parP = (o, lang) => (!o ? "" : lang === "telugu" ? (o.tel || o.roman) : lang === "deva" ? (o.deva || o.roman || o.tel) : o.roman);
const parFont = (lang) => STUTI_L.font(lang);

function ParayanaRow({ p, lang, onOpen, no }) {
  const font = parFont(lang);
  return (
    <div className="gs-en">
      <button className="gs-main" onClick={() => onOpen(p.id)}>
        <span className="gs-no" style={{ fontFamily: font }}>{String(no)}</span>
        <span className="gs-ti"><span className="gs-d" style={{ fontFamily: font }}>{parP(p.name, lang)}</span></span>
        <span className="gs-dl" />
        <span className="gs-vc">{parP(p.span, lang)}</span>
      </button>
    </div>
  );
}

function ParayanaLens({ go, lang, onOpen }) {
  const L = STUTI_L, P = STUTI_PARAYANA;
  const [whatOpen, setWhatOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const fold = (s) => (STUTI_TRANSLIT ? STUTI_TRANSLIT.fold(s) : String(s).toLowerCase());
  const qf = fold(q).trim();
  const hits = qf ? P.list.filter((p) => fold([p.name.roman, p.name.deva, p.name.tel, parP(p.source, lang) || "", parP(p.span, lang) || ""].join(" ")).indexOf(qf) !== -1) : null;
  return (
    <div className="lens-pad">
      <div className="nomu-lens-head">
        <div className="gs-wm gs-wm-nomu gs-wm-parva gs-wm-grantha">
          <img className="emblem-img emblem-img--day" src="emblems/grantha-inkday.png" alt="" draggable="false" />
          <img className="emblem-img emblem-img--night" src="emblems/grantha-inknight.png" alt="" draggable="false" />
        </div>
        <div className="vr-find vr-find-compact vr-find-side">
          <div className="search-field search-field-sm">
            <Icon name="search" size={17} />
            <input className="search-input" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={L.t("parayanaSearchPh", lang)} aria-label={L.t("parayanaSearchPh", lang)} style={{ fontFamily: parFont(lang) }} />
            <VoiceButton lang={lang} size={17} onInterim={setQ} onResult={setQ} />
            {q && <button className="icon-btn vr-find-x" onClick={() => setQ("")} aria-label={L.t("startOver", lang)}><Icon name="close" size={17} /></button>}
          </div>
          <button type="button" className={"vr-q-btn" + (whatOpen ? " is-open" : "")} onClick={() => setWhatOpen((v) => !v)} aria-expanded={whatOpen} aria-label={L.t("parayanaWhat", lang)}>?</button>
        </div>
      </div>
      {whatOpen && <div className="vr-brief vr-brief-tight">{L.t("parayanaWhat", lang)}</div>}
      <div className="gs-ix">
        <div className="gs-sec">{hits ? (hits.length ? L.t("vrataFound", lang).replace("{n}", hits.length) : L.t("parayanaNoMatch", lang)) : L.t("parayanaUndertake", lang)}</div>
      </div>
      <div className="par-books">
        {Array.from(new Set((hits || P.list).map((p) => p.deity))).map((id) => {
          const d = STUTI.deityById[id];
          return (
            <div key={id} className="par-book" style={deityStyle(d)}>
              <div className="par-leaf par-leaf-pic">
                <Seal d={d} size={104} />
                <span className="par-deity" style={{ fontFamily: parFont(lang) }}>{STUTI_L.name(d, lang)}</span>
              </div>
              <div className="par-stitch" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="par-leaf par-leaf-list">
                {(hits || P.list).filter((p) => p.deity === id).map((p) => (
                  <div key={p.id} className="par-row">
                    <button className="par-item" style={{ fontFamily: parFont(lang) }} onClick={() => onOpen(p.id)}>{parP(p.name, lang)}</button>
                    <ParDiya id={p.id} lang={lang} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="vr-caveat">{L.t("parayanaCaveat", lang)}</div>
      <div style={{ height: 32 }} />
    </div>
  );
}

/* the diya beside a pārāyaṇa: tap to take it up (lit), tap again to lay it down (user, 31 Dec 2026) */
const PD_L: Record<string, [string, string, string]> = {
  roman: ["Begin this pārāyaṇa", "Stop this pārāyaṇa?", "Day"],
  deva: ["यह पारायण आरम्भ करें", "यह पारायण रोकें?", "दिन"],
  tel: ["ఈ పారాయణ మొదలుపెట్టండి", "ఈ పారాయణ ఆపాలా?", "వ రోజు"],
};
const pdl = (lang: string) => PD_L[lang === "telugu" || lang === "tel" ? "tel" : lang === "roman" ? "roman" : "deva"];
/* where the whole text needs initiation (p.diksha), taking it up asks which: the four open adhyāyas or all thirteen (user, 31 Dec 2026) */
const OPEN_FOUR = [1, 4, 5, 11];
const PD_PICK: Record<string, [string, string]> = { roman: ["4 adhyāyas (1, 4, 5, 11)", "All 13 adhyāyas"], deva: ["4 अध्याय (1, 4, 5, 11)", "सभी 13 अध्याय"], tel: ["4 అధ్యాయాలు (1, 4, 5, 11)", "మొత్తం 13 అధ్యాయాలు"] };
function ParDiya({ id, lang }: { id: string; lang: string }) {
  const r = useParRun(id);
  const t = pdl(lang);
  const [ask, setAsk] = React.useState(false);
  const needs = !!(STUTI_PARAYANA.get(id) || {}).diksha;
  const pk = PD_PICK[lang === "telugu" ? "tel" : lang === "roman" ? "roman" : "deva"];
  return (
    <>
      <button type="button" className={"fav-btn par-diya" + (r ? " on" : "")} aria-pressed={!!r} aria-label={t[0]}
        onClick={(e) => { e.stopPropagation(); if (r) { if (window.confirm(t[1])) PAR_RUN.stop(id); } else if (needs) setAsk((v) => !v); else PAR_RUN.start(id); }}>
        {/* the same diya as every add in the app: outline, filled once taken up (user, 31 Dec 2026) */}
        <Icon name="diya" size={22} filled={!!r} />
      </button>
      {ask && !r && (
        <div className="par-pick">
          <button type="button" onClick={() => { PAR_RUN.start(id, OPEN_FOUR); setAsk(false); }}>{pk[0]}</button>
          <button type="button" onClick={() => { PAR_RUN.start(id); setAsk(false); }}>{pk[1]}</button>
        </div>
      )}
    </>
  );
}
/* the day and the chapters read, in a circle beside the title, once the pārāyaṇa is taken up */
function ParCounter({ id, lang }: { id: string; lang: string }) {
  const r = useParRun(id);
  if (!r) return null;
  /* chapters only where the text is in adhyāyas; then the four or the thirteen, as chosen */
  let all = parTotal(id, lang);
  const ch = all.filter((h) => /adhyaya-(\d+)/.test(h));
  if (STUTI_PARAYANA.get(id)?.diksha && ch.length) all = r.only ? ch.filter((h) => r.only!.includes(+(h.match(/adhyaya-(\d+)/)![1]))) : ch;
  const n = r.read.filter((h) => all.includes(h)).length;
  const t = pdl(lang), d = PAR_RUN.day(r);
  return (
    <div className="par-cd" aria-label={t[0]}>
      <span className="par-cd-day">{t[2] === "వ రోజు" ? d + "వ రోజు" : t[2] + " " + d}</span>
      <span className="par-cd-n">{n} / {all.length}</span>
    </div>
  );
}

/* Sādhana: the pārāyaṇas taken up, each with its day and chapters read (user, 31 Dec 2026) */
const PR_HEAD: Record<string, string> = { roman: "Daily pārāyaṇa", deva: "नित्य पारायण", tel: "నిత్య పారాయణం" };
const PR_EMPTY: Record<string, string> = { roman: "Light the diya beside a pārāyaṇa in the library to begin it.", deva: "संकलन में किसी पारायण के पास दीप जलाकर उसे आरम्भ करें।", tel: "సంకలనంలో పారాయణ పక్కన దీపం వెలిగించి మొదలుపెట్టండి." };
function ParayanaRuns({ go, lang }: { go: any; lang: string }) {
  const P = STUTI_PARAYANA;
  const [, bump] = React.useState(0);
  React.useEffect(() => PAR_RUN.subscribe(() => bump((x) => x + 1)), []);
  const runs = P.list.map((p) => ({ p, r: PAR_RUN.get(p.id) })).filter((x) => x.r);
  const k = lang === "telugu" ? "tel" : lang === "roman" ? "roman" : "deva";
  return (
    <section className="daily par-runs">
      <div className="daily-head"><div><div className="daily-title display" style={{ fontFamily: parFont(lang) }}>{PR_HEAD[k]}</div></div></div>
      {runs.length === 0 ? <p className="vows-empty">{PR_EMPTY[k]}</p> : (
        <div className="vows-list">
          {runs.map(({ p }) => (
            <button key={p.id} type="button" className="par-run" onClick={() => go("browse", { libSub: { kind: "parayana", key: p.id, returnTo: "daily" } })}>
              <span className="par-run-name" style={{ fontFamily: parFont(lang) }}>{parP(p.name, lang)}</span>
              <ParCounter id={p.id} lang={lang} />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

const PR_TABS = [["text", "parayanaText"], ["why", "significance"], ["days", "parayanaSchedule"], ["when", "parayanaWhen"], ["niyama", "parayanaNiyama"]].map(([id, key]) => ({ id, key }));

function ParayanaDetail({ parayanaId, go, lang, onBack }) {
  const S = STUTI, L = STUTI_L, P = STUTI_PARAYANA;
  const p = P.get(parayanaId);
  const arr = useLensArrange({ lenses: PR_TABS, storageKey: "stuti-parayana-tab-order", lang });
  const [sec, setSec] = React.useState(null);
  if (!p) return null;
  const d = S.deityById[p.deity];
  const font = parFont(lang);
  const has = { text: true, why: false /* ప్రాశస్త్యం removed (user, 30 Dec 2026) */, days: !!p.schedules, when: !!p.when, niyama: true };
  const tabs = arr.ordered.filter((t) => has[t.id]).sort((x, y) => (x.id === "text" ? -1 : y.id === "text" ? 1 : 0)); /* the text itself is always the first tab (user, 30 Dec 2026) */
  const cur = (tabs.find((t) => t.id === sec) || tabs[0]).id;

  return (
    <div className="view libhub scroll" style={deityStyle(d, { flex: 1 })}>
      <div className="lens-pad">
        {/* laid out as the deity page header: back at left, pill, medallion at right (user, 31 Dec 2026) */}
        <header className="vr-hero hero-flip par-head">
          {/* back as a word in the top-left corner, as on vrata pages (user, 31 Dec 2026) */}
          <button className="icon-btn hero-back-l hero-back-word" onClick={onBack}>{lang === "roman" ? "BACK" : STUTI_L.a("aBack")}</button>
          <div className="deity-hero-row">
            <Seal d={d} size={104} />
            <div className="deity-hero-text">
              <h1 className="deity-hero-name display" style={{ fontFamily: font }}>{parP(p.name, lang)}</h1>
              {/* source and count under the title (user, 31 Dec 2026) */}
              {/* source on the first line, counts on the second; each wraps only between whole phrases (user, 31 Dec 2026) */}
              {[parP(p.source, lang), parP(p.span, lang)].filter(Boolean).map((ln, j) => <div key={j} className="deity-hero-epithet par-one">{ln.split(" · ").map((x, i) => <React.Fragment key={i}>{i > 0 && " · "}<span className="par-bit">{x}</span></React.Fragment>)}</div>)}
            </div>
            <ParCounter id={p.id} lang={lang} />
          </div>
          {/* no tagline under a pārāyaṇa's title: it said nothing the page does not (user, 30 Dec 2026) */}
        </header>
        <ParayanaVidhi p={p} go={go} lang={lang} />

        <div className="lensbar pr-tabs">
          <div className="lensbar-track">
            <div className={"lensbar-inner" + (arr.arranging ? " arranging" : "")} role="tablist">
              {tabs.map((t) => (
                <button key={t.id} type="button" role="tab" aria-selected={cur === t.id} data-lens={t.id} {...arr.pill(t.id)}
                  className={"lens-pill" + (cur === t.id ? " on" : "") + (arr.dragId === t.id ? " dragging" : "")}
                  onClick={() => { if (!arr.arranging) setSec(t.id); }}><span style={{ fontFamily: font }}>{L.t(t.key, lang)}</span></button>
              ))}
            </div>
          </div>
          {arr.note}
        </div>

        <div className="pr-panel" role="tabpanel">
        {(cur === "text" || cur === "days" || cur === "niyama") && p.diksha && <div className="vr-caveat par-diksha">{parP(p.diksha, lang)}</div>}
        {cur === "text" && <ParayanaTexts p={p} go={go} lang={lang} />}
        {cur === "why" && p.gist && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("significance", lang)}</div>
            {p.gist.map((g, i) => <p key={i} className="vr-para">{parP(g, lang)}</p>)}
          </div>
        )}

        {cur === "days" && p.schedules && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("parayanaSchedule", lang)}</div>
            <div className="vr-naiv">
              {p.schedules.map((s, i) => (
                <div key={i} className="vr-naiv-row">
                  <span className="vr-naiv-item">{parP(s.span, lang)}</span>
                  <span className="vr-naiv-note">{parP(s.how, lang)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {cur === "when" && p.when && (
          <div className="vr-sect">
            <div className="eyebrow">{L.t("parayanaWhen", lang)}</div>
            <p className="vr-para">{parP(p.when, lang)}</p>
          </div>
        )}

        {cur === "niyama" && (
        <div className="vr-sect" id={"vidhi-" + p.id}>
          <div className="eyebrow">{L.t("parayanaNiyama", lang)}</div>
          <ol className="vr-vidhi">
            {P.niyama.map((n, i) => (
              <li key={i}>
                <span className="vr-vidhi-n">{i + 1}</span>
                <span className="vr-vidhi-body">
                  <span className="vr-vidhi-detail">{parP(n.phala && p.noPhala ? P.niyamaNoPhala : n, lang)}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        )}
        </div>



        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}

export { ParayanaLens, ParayanaDetail, ParayanaRuns };
