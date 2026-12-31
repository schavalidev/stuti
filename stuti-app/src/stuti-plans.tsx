import React from "react";
import { STUTI } from "./stuti-data";
import { STUTI_L } from "./stuti-i18n";
import { Icon, Seal } from "./stuti-icons";
import { PlanDay } from "./stuti-plan-sitting";
import { STUTI_PLANS, STUTI_THREAD } from "./stuti-sadhana";
import { STUTI_TRANSLIT } from "./stuti-translit";
import { VoiceButton } from "./stuti-voice";
import { corpusText, useCorpusText } from "./stuti-corpus";

/* ============================================================
   STUTI — learn-by-heart plans
   PlanEntryCard (Nitya tab) · PlansView (choose a text)
   · PlanView (a day's sitting — see stuti-plan-sitting.jsx: review
   what is learnt, then the new verse round and round)
   ============================================================ */
const { useState: useStateL, useEffect: useEffectL, useMemo: useMemoL } = React;

function planVerseText(v, lang) {
  if (lang === "telugu") return v.tdeva || (STUTI_TRANSLIT ? STUTI_TRANSLIT.convert(v.deva, "telugu") : v.deva);
  return lang === "deva" ? v.deva : v.iast;
}
function planEligible() {
  const S = STUTI;
  /* texts now live in the corpus and arrive only when opened (S121), so a corpus text
     is eligible before its verses are here; its plan length is known once fetched (S122) */
  return S.hymns.filter(h => !h.catalog && S.deityById[h.deity] && ((h.verses && h.verses.length >= 4) || (h.corpus && !(h.verses && h.verses.length))))
    .sort((a, b) => b.verses.length - a.verses.length);
}

/* a verse with each word veiled — tap a word to see it */
function MaskedVerse({ text, lang }) {
  const [shown, setShown] = useStateL({});
  const [all, setAll] = useStateL(false);
  const L = STUTI_L;
  useEffectL(() => { setShown({}); setAll(false); }, [text]);
  const lines = (text || "").split("\n");
  let k = 0;
  return (
    <div className="mask-verse" style={{ fontFamily: lang === "roman" ? "var(--font-ui)" : L.font(lang) }}>
      {lines.map((ln, li) => (
        <div key={li} className="mask-line">
          {ln.split(/\s+/).filter(Boolean).map((w) => {
            if (!/\p{L}/u.test(w)) return <span key={"p" + k++} className="mask-plain">{w}</span>;
            const id = k++;
            const on = all || shown[id];
            const head = Array.from(w)[0];
            return (
              <button key={id} className={"mask-word" + (on ? " on" : "")} onClick={() => setShown(s => ({ ...s, [id]: true }))}>
                {on ? w : <React.Fragment>{head}<span className="mask-dots">···</span></React.Fragment>}
              </button>
            );
          })}
        </div>
      ))}
      {!all && <button className="mask-all" onClick={() => setAll(true)}>{L.t("revealAll", lang)}</button>}
    </div>
  );
}

/* ---------------- Nitya-tab entry ---------------- */
function PlanEntryCard({ go, lang = "deva", inline = false }) {
  const S = STUTI, L = STUTI_L, P = STUTI_PLANS;
  const [, force] = useStateL(0);
  useEffectL(() => P.subscribe(() => force(x => x + 1)), []);
  const ids = P.active().filter(id => S.hymnById(id));
  const [, got] = useStateL(0);
  useEffectL(() => { ids.forEach((id) => { const h = S.hymnById(id); if (h && h.corpus && !(h.verses && h.verses.length)) corpusText(h).then((d) => { if (d) got((n) => n + 1); }); }); }, [ids.join(",")]);
  const [arm, setArm] = useStateL(null);
  useEffectL(() => { if (arm == null) return; const t = setTimeout(() => setArm(null), 3000); return () => clearTimeout(t); }, [arm]);
  if (ids.length === 0) {
    if (inline) return null;
    return (
      <button className="japa-entry plan-hint" onClick={() => go("plans")}>
        <span className="japa-entry-beads"><Icon name="book" size={20} /></span>
        <span className="japa-entry-body">
          <span className="japa-entry-name">{L.t("learnByHeart", lang)}</span>
          <span className="japa-entry-sub">{L.t("planHint", lang)}</span>
        </span>
        <Icon name="chev" size={18} />
      </button>
    );
  }
  return (
    <React.Fragment>
      {ids.map(id => {
        const hymn = S.hymnById(id), d = S.deityById[hymn.deity];
        const m = P.meta(hymn), day = P.currentDay(id, hymn), donePct = m.days ? Math.round((P.get(id).done.length / m.days) * 100) : 0;
        return (
          <div key={id} className="japa-entry plan-entry" style={{ "--deity-hue": d.hue }}>
            <button className="plan-entry-main" onClick={() => go("plan", { plan: id })}>
              <span className="japa-entry-beads plan-ring-mini" style={{ "--pct": donePct }}><Icon name="book" size={20} /></span>
              <span className="japa-entry-body">
                <span className="japa-entry-name" style={{ fontFamily: L.font(lang) }}>{L.hymnTitle(hymn, lang)}</span>
                <span className="japa-entry-sub">{m.days ? <>{L.t("day", lang)} {day} / {m.days} · </> : null}{L.t("learnByHeart", lang)}</span>
              </span>
            </button>
            <button className={"plan-x" + (arm === id ? " arm" : "")}
              aria-label={L.t("removePlan", lang)}
              onClick={() => { if (arm === id) { P.drop(id); setArm(null); } else setArm(id); }}>
              {arm === id ? L.t("removePlan", lang) : "×"}
            </button>
          </div>
        );
      })}
      {/* the only way into the chooser once a plan is running — without it
         the screen that picks a text was reachable from nowhere at all */}
      {!inline && <button className="plan-more" onClick={() => go("plans")}>
        <Icon name="book" size={16} /> {L.t("planAnother", lang)}
      </button>}
    </React.Fragment>
  );
}

/* ---------------- Choose a text ---------------- */
function PlansView({ go, lang = "deva", embedded = false }) {
  const S = STUTI, L = STUTI_L, P = STUTI_PLANS;
  const [, force] = useStateL(0);
  useEffectL(() => P.subscribe(() => force(x => x + 1)), []);
  const list = planEligible();
  const [q, setQ] = useStateL("");
  const [sel, setSel] = useStateL(() => new Set());
  const fold = STUTI_TRANSLIT.fold;
  const shown = q.trim()
    /* every script at once, as the main search does: a reciter typing roman
       into a Telugu interface was matched against the Telugu title alone and
       found nothing (S159) */
    ? list.filter(h => { const d = S.deityById[h.deity]; return fold([h.title, h.deva, h.tel, d && d.name, d && d.deva, d && d.tel, d && d.epithet].filter(Boolean).join(" ")).includes(fold(q.trim())); })
    : list;
  const toggle = (id) => setSel(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const startSelected = () => { const ids = [...sel]; ids.forEach(id => P.start(id)); setSel(new Set()); if (ids.length === 1) go("plan", { plan: ids[0] }); };
  /* embedded in the Kaṇṭhastham lens: the search sits on the page itself, results show as you type (user, 31 Dec 2026) */
  return (
    <div className={embedded ? "plans-inline" : "view libhub scroll"}>
      {!embedded && <div className="topbar">
        <button className="icon-btn" onClick={() => go("daily")} aria-label={STUTI_L.a("aBack")}><Icon name="back" /></button>
        <div className="topbar-title display">{L.t("learnByHeart", lang)}</div>
        <span style={{ width: 40 }} />
      </div>}
      <div className={embedded ? "" : "lens-pad"}>
        <p className="plans-lede">{L.t("plansLede", lang)}</p>
        <div className="ssel">
          <div className="ssel-field">
            <Icon name="search" size={16} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={L.t("searchTexts", lang)} />
            <VoiceButton lang={lang} size={16} onInterim={setQ} onResult={setQ} />
            {q && <button type="button" className="ssel-x" aria-label={STUTI_L.a("aClose")} onClick={() => setQ("")}><Icon name="close" size={15} /></button>}
          </div>
        </div>
        <div className="hymn-list" style={{ marginTop: 14 }}>
          {(embedded && !q.trim() ? [] : shown.slice(0, 60)).map(h => {
            const d = S.deityById[h.deity], m = P.meta(h), p = P.get(h.id);
            const SealC = Seal;
            const picked = sel.has(h.id);
            return (
              <div key={h.id} className={"hymn-card plan-card" + (picked ? " picked" : "")} style={{ "--deity-hue": d.hue }}>
                <button type="button" className="plan-check" aria-pressed={picked}
                  aria-label={L.t("selectText", lang)} onClick={() => toggle(h.id)}>
                  {picked ? <Icon name="check" size={16} /> : null}
                </button>
                <button className="plan-card-main" onClick={() => { if (sel.size) toggle(h.id); else { P.start(h.id); go("plan", { plan: h.id }); } }}>
                  {SealC && <SealC d={d} size={40} />}
                  <span className="japa-entry-body">
                    <span className="japa-entry-name" style={{ fontFamily: L.font(lang) }}>{L.hymnTitle(h, lang)}</span>
                    <span className="japa-entry-sub">
                      {p ? (p.finished ? L.t("planDone", lang) : m.days ? L.t("day", lang) + " " + P.currentDay(h.id, h) + " / " + m.days : L.t("continueLabel", lang))
                         : m.days ? m.days + " " + L.t("threadDays", lang) + " · " + L.versesCount(m.verses, lang) : L.name(d, lang)}
                    </span>
                  </span>
                  {!sel.size && <span className={"plan-badge" + (p && !p.finished ? " on" : "")}>{p ? (p.finished ? "॥" : L.t("continueLabel", lang)) : L.t("startPlan", lang)}</span>}
                </button>
              </div>
            );
          })}
          {(!embedded || q.trim()) && shown.length === 0 && <div className="ssel-empty">{L.t("noTextsFound", lang)}</div>}
        </div>
      </div>
      {!embedded && <div style={{ height: 40 }} />}
      {sel.size > 0 && (
        <div className="plan-selbar">
          <span className="plan-selbar-count">{L.t("textsSelected", lang).replace("{n}", sel.size)}</span>
          <button className="plan-selbar-start" onClick={startSelected}>{L.t("startPlan", lang)}</button>
          <button className="plan-selbar-x" aria-label={STUTI_L.a("aClose")} onClick={() => setSel(new Set())}><Icon name="close" size={16} /></button>
        </div>
      )}
    </div>
  );
}

/* ---------------- A day's sitting ---------------- */
function PlanView({ hymnId, go, lang = "deva", backView = "daily" }) {
  const S = STUTI, L = STUTI_L, P = STUTI_PLANS;
  const hymn = S.hymnById(hymnId);
  const deity = hymn ? S.deityById[hymn.deity] : null;
  const [, force] = useStateL(0);
  useEffectL(() => P.subscribe(() => force(x => x + 1)), []);
  useCorpusText(hymn);   /* fetch a corpus text before the days can be cut (S122) */
  if (!hymn || !deity) return null;
  if (!(hymn.verses && hymn.verses.length)) return <div className="view scroll"><div className="lens-pad"><p className="vows-empty">{lang === "telugu" ? "పాఠం తెస్తున్నాం…" : lang === "deva" ? "पाठ आ रहा है…" : "Fetching the text…"}</p></div></div>;
  const plan = P.get(hymnId);
  if (!plan) { P.start(hymnId); return null; }
  const m = P.meta(hymn);
  const day = P.currentDay(hymnId, hymn);
  const doneToday = plan.last === STUTI_THREAD.dkey() && plan.done.length > 0;
  const shown = doneToday && !plan.finished ? plan.done[plan.done.length - 1] : day;
  return plan.finished
    ? <PlanFinished hymn={hymn} deity={deity} go={go} lang={lang} backView={backView} />
    : <PlanDay key={hymnId + ":" + shown} hymn={hymn} deity={deity} day={shown} meta={m} go={go} lang={lang} backView={backView} />;
}

function PlanFinished({ hymn, deity, go, lang, backView = "daily" }) {
  const L = STUTI_L;
  return (
    <div className="view japa scroll" style={{ "--deity-hue": deity.hue }}>
      <div className="topbar">
        <button className="icon-btn" onClick={() => go(backView)} aria-label={STUTI_L.a("aBack")}><Icon name="back" /></button>
        <div className="topbar-title display" style={{ fontFamily: L.font(lang) }}>{L.hymnTitle(hymn, lang)}</div>
        <span style={{ width: 40 }} />
      </div>
      <div className="plan-done-wrap">
        <div className="plan-done-mark">॥ श्री ॥</div>
        <div className="plan-done-head display">{L.t("planDone", lang)}</div>
        <p className="plans-lede" style={{ textAlign: "center" }}>{L.t("planDoneLine", lang)}</p>
        <button className="preface-btn" onClick={() => go("reader", { deity: deity.id, hymn: hymn.id, from: "plan", ret: backView })}><Icon name="book" size={17} /> {L.t("beginRecitation", lang)}</button>
      </div>
    </div>
  );
}

/* PlanDay — the sitting itself — lives in stuti-plan-sitting.jsx (loaded after this file) */

/* ---------------- Learn button — sits beside the flower everywhere ----------------
   `from` is where this button was tapped, and it rides along on the
   navigation so the sitting knows how to give the reciter back what they
   were looking at. Without it a book mark tapped in the reader dropped you
   into the day's verses and then ejected you to Nitya, losing the text. */
function LearnButton({ id, size = 22, go, from }) {
  const P = STUTI_PLANS, L = STUTI_L;
  const [, force] = useStateL(0);
  useEffectL(() => P.subscribe(() => force(x => x + 1)), []);
  const on = !!P.get(id);
  const label = L.t("learnByHeart", "roman");
  return (
    <button className={"learn-btn" + (on ? " on" : "")} aria-label={label} aria-pressed={on}
      onClick={(e) => { e.stopPropagation(); if (!on) P.start(id); if (go) go("plan", { plan: id, from }); }}>
      {/* a book is the story, and the library tab, and the कथा tab — three things
         this is not. Learning by heart is a commitment you take on and tick off,
         which is what this button already is: a toggle with aria-pressed. */}
      <Icon name="check" size={size - 4} />
    </button>
  );
}

export { PlanEntryCard, PlansView, PlanView, MaskedVerse, LearnButton };

export { planVerseText };
