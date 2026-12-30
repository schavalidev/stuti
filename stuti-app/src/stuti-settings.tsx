import { Icon } from "./stuti-icons";
import React from "react";
import { STUTI_BUILD } from "./stuti-build";
import { AccountRow } from "./stuti-account-row";
import { LegalRows } from "./stuti-legal-ui";
import { RelayRow } from "./stuti-relay-ui";
import { STUTI_DANA } from "./stuti-dana-core";
import { DanaSheet, useDana } from "./stuti-dana";
import { FeedbackSheet } from "./stuti-feedback";
import { FlyleafForm, useFlyleaf } from "./stuti-flyleaf";
import { STUTI_L } from "./stuti-i18n";
import { BuildStamp, ResetPanel } from "./stuti-library";
import { STUTI_NUDGE } from "./stuti-nudge";
import { LocationControl } from "./stuti-panchanga";
import { STUTI_PREFS } from "./stuti-prefs";
import { STUTI_PROOF } from "./stuti-proof";
import { STUTI_VRATA } from "./stuti-vrata-data";

/* ============================================================
   STUTI — Settings
   Everything the reciter told us once, in one place: the script
   they read, the hour of the lamp, the place the almanac is cast
   for, and how their tradition names the lunar months.

   The pañcāṅga section is live. Reckoning picks the scheme the
   longitudes are computed in at all; ayanāṁśa moves the sidereal
   zero point the nakṣatras are measured from — and is therefore
   inert under vākya, which carries its own; sampradāya decides
   which day a vrata is kept on when the schools differ. All three
   sit on real longitudes and real tithi timings, so all three
   change what the app says — which is why they are offered.
   ============================================================ */
const { useState: useStateS, useEffect: useEffectS, useMemo: useMemoS } = React;

function SetSection({ title, note, children }) {
  return (
    <section className="set-sect">
      <div className="eyebrow set-cap">{title}</div>
      {note && <p className="set-note">{note}</p>}
      <div className="set-body">{children}</div>
    </section>
  );
}

function SetRow({ label, sub, children, onClick, as }) {
  const Tag = onClick ? "button" : (as || "div");
  return (
    <Tag className="set-row" onClick={onClick}>
      <span className="set-row-body">
        <span className="set-row-label">{label}</span>
        {sub && <span className="set-row-sub">{sub}</span>}
      </span>
      <span className="set-row-ctl">{children}</span>
    </Tag>
  );
}

/* ---------------- The regrouped page ----------------
   Settings used to be seventeen sections of identical white cards, each with
   its own eyebrow, its own note and its own border — every hairline the same
   weight as every other, so nothing led the eye and the whole page read pale.
   It is now six chapters. A chapter is announced once, in the display face
   with a gold mark and a rule; everything under it lives in one sheet parted
   by inner hairlines, so the sheet's own edge is the only strong line. The
   pañcāṅga's five choices, which cost eleven full-width option cards, are
   value pills that open on demand — the answer is visible, the arguing for it
   sits underneath in small type. */
function SetChapter({ id, icon, title, children }) {
  /* the page is six screens long, so every chapter carries a way back to the
     list of chapters at the top rather than a long scroll up */
  const toTop = (e) => {
    const sc = e.currentTarget.closest(".scroll");
    if (sc) sc.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <section className="set-ch" id={"set-ch-" + id}>
      <div className="set-ch-head">
        <span className="set-ch-mark"><Icon name={icon} size={20} stroke={1.8} /></span>
        <h2 className="set-ch-title display">{title}</h2>
        <button className="set-ch-top" onClick={toTop} aria-label={STUTI_L.a("aSetTop")}>
          <Icon name="chev" size={18} />
        </button>
      </div>
      {children}
    </section>
  );
}

/* ---- the list of chapters ----
   Settings is long, and its six chapters sat one under another with nothing
   to say what was further down. The page now opens with the six as a list:
   each names what it holds, and a tap goes straight to it. */
const SET_CHAPTERS = [
  { id: "reciter",   icon: "pray",     title: "setChReciter",   sum: "setSumReciter" },
  { id: "reading",   icon: "text",     title: "setChReading",   sum: "setSumReading" },
  { id: "place",     icon: "locate",   title: "setChPlace",     sum: "setSumPlace" },
  { id: "panchanga", icon: "calendar", title: "panchangaLabel", sum: "setSumPanchanga" },
  { id: "device",    icon: "phone",    title: "setChDevice",    sum: "setSumDevice" },
  { id: "help",      icon: "spark",    title: "setChHelp",      sum: "setSumHelp" },
];
function SetContents({ uiLang }) {
  const L = STUTI_L;
  const jump = (id) => {
    const el = document.getElementById("set-ch-" + id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <nav className="set-toc set-panel" aria-label={L.t("settings", uiLang)}>
      {SET_CHAPTERS.map((c) => (
        <button key={c.id} className="set-toc-row" onClick={() => jump(c.id)}>
          <span className="set-ch-mark"><Icon name={c.icon} size={20} stroke={1.8} /></span>
          <span className="set-toc-body">
            <span className="set-toc-title">{L.t(c.title, uiLang)}</span>
            <span className="set-toc-sum">{L.t(c.sum, uiLang)}</span>
          </span>
          <Icon name="chev" size={18} />
        </button>
      ))}
    </nav>
  );
}

/* ---- the ritual profile ----
   Veda, śākhā and sūtra decide which day Upākarman is and which recipient
   list a prayoga uses; gotra and pravara are what a saṅkalpa actually says
   aloud. All five are optional and none of them gates a rite: where a field
   is empty the app declines to name a day rather than picking one. */
function RitualProfile({ uiLang }) {
  const PR = STUTI_PREFS;
  const [p, setP] = useStateS(() => (PR.get().ritual || {}));
  useEffectS(() => PR.subscribe((x) => setP(x.ritual || {})), []);
  const set = (k, v) => PR.set({ ritual: Object.assign({}, PR.get().ritual || {}, { [k]: v }) });
  const tx = (roman, deva, tel) => uiLang === "telugu" ? tel : uiLang === "deva" ? deva : roman;
  const FIELDS = [
    { k: "veda", label: tx("Veda", "वेद", "వేదం"),
      note: tx("Upākarman — and so the Kāṇḍarṣi tarpaṇam — falls on a different day for each Veda.", "उपाकर्म, और इसलिए काण्डर्षि तर्पण भी, हर वेद के लिए अलग दिन पड़ता है।", "ఉపాకర్మ, దానితో పాటు కాండర్షి తర్పణం, ఒక్కో వేదానికి ఒక్కో రోజు వస్తాయి."),
      ph: tx("Yajurveda", "यजुर्वेद", "యజుర్వేదం") },
    { k: "shakha", label: tx("Śākhā", "शाखा", "శాఖ"), ph: tx("Taittirīya", "तैत्तिरीय", "తైత్తిరీయ") },
    { k: "sutra", label: tx("Sūtra", "सूत्र", "సూత్రం"),
      note: tx("Recipient order, tīrtha, and añjali count come from the sūtra's own prayoga, not from a general list.", "किसका नाम किस क्रम में लेना है, कौन-सा तीर्थ और कितनी अञ्जलि, ये सब आपके सूत्र के प्रयोग से आते हैं, किसी आम सूची से नहीं।", "ఎవరిని ఏ క్రమంలో స్మరించాలో, తీర్థం ఎలా వదలాలో, ఎన్ని అంజలులో, ఇవన్నీ మీ సూత్రపు ప్రయోగాన్ని బట్టే వస్తాయి; సాధారణ జాబితా నుంచి కాదు."),
      ph: tx("Āpastamba", "आपस्तम्ब", "ఆపస్తంబ") },
    { k: "gotra", label: tx("Gotra", "गोत्र", "గోత్రం"), ph: tx("Bhāradvāja", "भारद्वाज", "భారద్వాజ") },
    { k: "pravara", label: tx("Pravara", "प्रवर", "ప్రవర"),
      note: tx("Said in the saṅkalpa; kept here so it need not be recalled each time.", "यह सङ्कल्प में बोला जाता है। इसे यहाँ रख दिया है ताकि हर बार याद न करना पड़े।", "ఇది సంకల్పంలో చెబుతారు; ప్రతిసారీ గుర్తు తెచ్చుకోవలసిన పని లేకుండా ఇక్కడ ఉంచాము."),
      ph: tx("Āṅgirasa · Bārhaspatya · Bhāradvāja", "आङ्गिरस · बार्हस्पत्य · भारद्वाज", "ఆంగిరస · బార్హస్పత్య · భారద్వాజ") },
  ];
  return (
    <React.Fragment>
      {FIELDS.map((f) => (
        <SetField key={f.k} label={f.label} note={f.note}>
          <input className="set-input" value={p[f.k] || ""} placeholder={f.ph} spellCheck="false"
            onChange={(e) => set(f.k, e.target.value)} />
        </SetField>
      ))}
    </React.Fragment>
  );
}

function SetPanel({ children }) { return <div className="set-panel">{children}</div>; }

/* a labelled control: the answer on the right, the reason below */
function SetField({ label, note, children }) {
  return (
    <div className="set-field">
      <div className="set-field-top">
        <span className="set-field-label">{label}</span>
        <span className="set-field-ctl">{children}</span>
      </div>
      {note && <p className="set-field-note">{note}</p>}
    </div>
  );
}

/* free-form contents — a form, a menu, a paragraph — inside the same sheet */
function SetBlock({ note, children }) {
  return (
    <div className="set-block">
      {children}
      {note && <p className="set-block-note">{note}</p>}
    </div>
  );
}

/* a stack of choices — used for anything with 2–4 named answers */
function SetChoice({ value, options, onChange, disabled, dropdown }) {
  const [open, setOpen] = useStateS(false);
  if (dropdown) {
    const cur = options.find((o) => o.k === value) || options[0];
    return (
      <div className={"set-dd" + (disabled ? " off" : "") + (open ? " open" : "")}>
        <button className="set-dd-face" disabled={disabled} aria-expanded={open}
          onClick={() => !disabled && setOpen((v) => !v)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}>
          <span className="set-opt-name">{cur.name}</span>
          {cur.sub && <span className="set-opt-sub">{cur.sub}</span>}
          <Icon name="chev" size={17} />
        </button>
        {open && (
          <div className="set-dd-list" role="listbox">
            {options.map((o) => (
              <button key={o.k} className={"set-dd-item" + (value === o.k ? " on" : "")}
                role="option" aria-selected={value === o.k}
                onClick={() => { onChange(o.k); setOpen(false); }}>
                <span className="set-opt-name">{o.name}</span>
                {o.sub && <span className="set-opt-sub">{o.sub}</span>}
                {value === o.k && <Icon name="check" size={17} />}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
  return (
    <div className={"set-choice" + (disabled ? " off" : "")}>
      {options.map((o) => (
        <button key={o.k} className={"set-opt" + (value === o.k ? " on" : "")}
          disabled={disabled} aria-pressed={value === o.k}
          onClick={() => !disabled && onChange(o.k)}>
          <span className="set-opt-name">{o.name}</span>
          {o.sub && <span className="set-opt-sub">{o.sub}</span>}
          {value === o.k && !disabled && <Icon name="check" size={17} />}
        </button>
      ))}
    </div>
  );
}

/* ---------------- Carry your shelf ----------------
   There is no account behind Stuti, so the shelf cannot follow a reciter to a
   new phone by itself. A file can: STUTI_BUILD.carry writes every key the app
   owns, and nothing else. Restoring offers two readings of the same file —
   replace, for a new device, and fill-gaps, for a device that has its own
   history you do not want to lose. */
function CarrySection({ lang: uiLang }) {
  const L = STUTI_L, B = STUTI_BUILD;
  const [pending, setPending] = useStateS(null);
  const [note, setNote] = useStateS(null);
  const fileRef = React.useRef(null);
  const holds = pending ? B.carryTally(pending) : null;
  const fill = (t) => L.t("carryHolds", uiLang)
    .replace("{days}", t.days).replace("{plans}", t.plans)
    .replace("{saved}", t.saved).replace("{japa}", t.japa);
  const onPick = (e) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      const snap = B.carryRead(String(rd.result || ""));
      if (!snap) { setPending(null); setNote("bad"); return; }
      setNote(null); setPending(snap);
    };
    rd.onerror = () => { setPending(null); setNote("bad"); };
    rd.readAsText(f);
  };
  const restore = (mode) => {
    B.carryRestore(pending, mode);
    setPending(null); setNote("done");
    setTimeout(() => { try { location.reload(); } catch (e) {} }, 800);
  };
  return (
    <React.Fragment>
      <SetRow label={L.t("carrySave", uiLang)} sub={L.t("carrySaveSub", uiLang)}
        onClick={() => { B.carryFile(); setPending(null); setNote("saved"); }}>
        <Icon name="share" size={18} />
      </SetRow>
      <SetRow label={L.t("carryLoad", uiLang)} sub={L.t("carryLoadSub", uiLang)}
        onClick={() => fileRef.current && fileRef.current.click()}>
        <Icon name="chev" size={18} />
      </SetRow>
      <input ref={fileRef} type="file" accept="application/json,.json" onChange={onPick} hidden />
      {pending && (
        <div className="set-carry">
          <div className="set-carry-holds">{fill(holds)}</div>
          {holds.at && <div className="set-carry-when">{new Date(holds.at).toLocaleString()}</div>}
          <div className="set-carry-acts">
            <button className="set-carry-go" onClick={() => restore("replace")}>{L.t("carryDo", uiLang)}</button>
            <button className="set-carry-alt" onClick={() => restore("merge")}>{L.t("carryMerge", uiLang)}</button>
            <button className="set-carry-x" onClick={() => setPending(null)}>{L.t("carryCancel", uiLang)}</button>
          </div>
        </div>
      )}
      {note && (
        <div className={"set-carry-note" + (note === "bad" ? " bad" : "")}>
          {L.t(note === "bad" ? "carryBad" : note === "done" ? "carryDone" : "carrySaved", uiLang)}
        </div>
      )}
    </React.Fragment>
  );
}

/* the flyleaf's own form, without the section shell it used to carry */
function FlyleafBlock({ lang: uiLang }) {
  const L = STUTI_L;
  const sk = useFlyleaf();
  return (
    <SetBlock note={L.t("flDeviceNote", uiLang)}>
      <div className="set-block-cap">{L.t("flTitle", uiLang)}</div>
      <div className="fl-set"><FlyleafForm sk={sk} lang={uiLang} /></div>
    </SetBlock>
  );
}

function SettingsView({ go, lang, setLang, uiLang, setUiLang, theme, toggleTheme, openRemind, backView }) {
  const L = STUTI_L, PR = STUTI_PREFS;
  const [prefs, setPrefs] = useStateS(() => PR.get());
  useEffectS(() => PR.subscribe(setPrefs), []);
  const masaSystem = prefs.masaSystem || "amanta";
  const DANA = STUTI_DANA;
  const given = useDana();
  const [danaOpen, setDanaOpen] = useStateS(false);
  const [fbOpen, setFbOpen] = useStateS(false);
  const rm = prefs.remind || {};

  const scripts = [
    { k: "deva", name: "हिन्दी", sub: "Hindi" },
    { k: "roman", name: "English", sub: "English" },
    { k: "telugu", name: "తెలుగు", sub: "Telugu" },
  ];
  const uiLangCustom = localStorage.getItem("stuti-ui-lang-custom") === "1";
  const uiLangOptions = [
    { k: "match", name: L.t("uiLangMatch", uiLang) },
    { k: "deva", name: "हिन्दी", sub: "Hindi" },
    { k: "roman", name: "English", sub: "English" },
    { k: "telugu", name: "తెలుగు", sub: "Telugu" },
  ];

  const masaOptions = [
    { k: "amanta", name: L.t("amanta", uiLang), sub: L.t("amantaSub", uiLang) },
    { k: "purnimanta", name: L.t("purnimanta", uiLang), sub: L.t("purnimantaSub", uiLang) },
  ];

  const ayanOptions = [
    { k: "lahiri", name: "Lahiri", sub: L.t("ayanLahiri", uiLang) },
    { k: "raman", name: "Raman", sub: L.t("ayanRaman", uiLang) },
    { k: "kp", name: "KP", sub: L.t("ayanKP", uiLang) },
  ];
  const sampradayaOptions = [
    { k: "smarta", name: L.t("smarta", uiLang), sub: L.t("smartaSub", uiLang) },
    { k: "vaishnava", name: L.t("vaishnava", uiLang), sub: L.t("vaishnavaSub", uiLang) },
  ];
  /* north or south for the few days the two halves keep apart — Hanumān
     Jayantī above all. The place answers unless the reciter overrides it. */
  const south = STUTI_VRATA && STUTI_VRATA.southern ? STUTI_VRATA.southern() : true;
  const tradOptions = [
    { k: "place", name: uiLang === "telugu" ? "ప్రదేశం ప్రకారం" : uiLang === "deva" ? "स्थान के अनुसार" : "By place", sub: (prefs.tradition || "place") === "place" ? (south ? (uiLang === "telugu" ? "ఇప్పుడు: దక్షిణ" : uiLang === "deva" ? "अभी: दक्षिण" : "Now: south") : (uiLang === "telugu" ? "ఇప్పుడు: ఉత్తర" : uiLang === "deva" ? "अभी: उत्तर" : "Now: north")) : undefined },
    { k: "south", name: uiLang === "telugu" ? "దక్షిణ" : uiLang === "deva" ? "दक्षिण" : "South", sub: uiLang === "telugu" ? "హనుమాన్ జయంతి వైశాఖ బహుళ దశమి" : uiLang === "deva" ? "हनुमान् जयन्ती वैशाख कृष्ण दशमी" : "Hanumān Jayantī on Vaiśākha Kṛṣṇa Daśamī" },
    { k: "north", name: uiLang === "telugu" ? "ఉత్తర" : uiLang === "deva" ? "उत्तर" : "North", sub: uiLang === "telugu" ? "హనుమాన్ జయంతి చైత్ర పౌర్ణమి" : uiLang === "deva" ? "हनुमान् जयन्ती चैत्र पूर्णिमा" : "Hanumān Jayantī on Caitra Pūrṇimā" },
  ];
  /* vākya is nirayana by construction, so the ayanāṁśa below has nothing to
     act on. The control stays visible and goes quiet — hiding it would leave
     the reciter hunting for a setting that was there yesterday. */
  const manaOptions = [
    { k: "candra", name: L.t("manaCandra", uiLang), sub: L.t("manaCandraSub", uiLang) },
    { k: "saura", name: L.t("manaSaura", uiLang), sub: L.t("manaSauraSub", uiLang) },
  ];
  const reckoning = prefs.reckoning || "drik";
  const reckoningOptions = [
    { k: "drik", name: L.t("drikName", uiLang), sub: L.t("drikSub", uiLang) },
    { k: "vakya", name: L.t("vakyaName", uiLang), sub: L.t("vakyaSub", uiLang) },
  ];
  /* the festival card can be checked before the day comes: pin one of the
     next parvas as "today" for the card and the petal drift alone — the
     pañcāṅga itself keeps the real date */
  const T3 = uiLang === "telugu" ? "tel" : uiLang === "roman" ? "roman" : "deva";
  const previewDay = localStorage.getItem("stuti-preview-day") || "off";
  const previewOptions = useMemoS(() => {
    const V = STUTI_VRATA; if (!V) return [];
    const off = { k: "off", name: uiLang === "telugu" ? "ఆపు" : uiLang === "deva" ? "बन्द" : "Off" };
    const seen = new Set();
    let list = [];
    try { list = V.upcoming(80).filter((u) => V.isParva(u.v) && !seen.has(u.v.id) && seen.add(u.v.id)).slice(0, 8); } catch (e) {}
    const fmt = (d) => d.toLocaleDateString(uiLang === "telugu" ? "te-IN" : uiLang === "deva" ? "hi-IN" : "en-IN", { day: "numeric", month: "short" });
    return [off].concat(list.map((u) => ({ k: V.dayKey(u.date), name: u.v.name[T3] || u.v.name.roman, sub: fmt(u.date) })));
  }, [uiLang]);
  const setPreview = (k) => {
    localStorage.removeItem("stuti-preview-day");
    if (k !== "off") localStorage.setItem("stuti-preview-day", k);
    PR.set({ previewBump: Date.now() });
  };

  return (
    <div className="view libhub scroll">
      <div className="topbar">
        <button className="icon-btn" onClick={() => go(backView || "home")} aria-label={STUTI_L.a("aBack")}><Icon name="back" /></button>
        <div className="topbar-title display">{L.t("settings", uiLang)}</div>
        <span style={{ width: 44 }} />
      </div>

      {danaOpen && <DanaSheet lang={lang} onClose={() => setDanaOpen(false)} />}
      {fbOpen && <FeedbackSheet lang={lang} onClose={() => setFbOpen(false)} />}

      <div className="lens-pad">
       <div className="set-page">

        <SetContents uiLang={uiLang} />

        <SetChapter id="reciter" icon="pray" title={L.t("setChReciter", uiLang)}>
          <SetPanel>
            <FlyleafBlock lang={uiLang} />
            {/* honest about the account: none exists yet, and the row says so
               rather than inviting a sign-in that verifies nothing */}
            <AccountRow lang={uiLang} Row={SetRow} go={go} />
            <SetRow label={L.t(given ? "danaRowLit" : "danaRowAsk", uiLang)}
              sub={given ? ((given.name || L.t("danaLampNoName", uiLang)) + " · " + L.t("danaPreviewShort", uiLang)) : L.t("danaRowSub", uiLang)}
              onClick={() => setDanaOpen(true)}>
              <Icon name="chev" size={18} />
            </SetRow>
          </SetPanel>
        </SetChapter>

        <SetChapter id="reading" icon="text" title={L.t("setChReading", uiLang)}>
          <SetPanel>
            <SetField label={L.t("readIn", uiLang)}>
              <SetChoice value={lang} options={scripts} onChange={setLang} dropdown />
            </SetField>
            <SetField label={L.t("uiLangLabel", uiLang)} note={L.t("uiLangNote", uiLang)}>
              <SetChoice value={uiLangCustom ? uiLang : "match"} options={uiLangOptions} onChange={setUiLang} dropdown />
            </SetField>
            <SetRow label={L.t("nightMode", uiLang)} sub={L.t("nightModeSub", uiLang)} onClick={toggleTheme}>
              <span className={"set-switch" + (theme === "night" ? " on" : "")}><i /></span>
            </SetRow>
          </SetPanel>
        </SetChapter>

        <SetChapter id="place" icon="locate" title={L.t("setChPlace", uiLang)}>
          <SetPanel>
            <SetBlock note={L.t("placeNote", uiLang)}>
              <div className="set-block-cap">{L.t("placeLabel", uiLang)}</div>
              <div className="set-loc"><LocationControl /></div>
            </SetBlock>
            <SetRow label={L.t("dailyReminder", uiLang)}
              sub={(rm.on ? rm.time : L.t("reminderOff", uiLang)) + " · " + L.t("remindOpenOnly", uiLang)}
              onClick={() => openRemind && openRemind()}>
              <Icon name="chev" size={18} />
            </SetRow>
            <NotifPermRow lang={uiLang} />
          </SetPanel>
        </SetChapter>

        <SetChapter id="panchanga" icon="calendar" title={L.t("panchangaLabel", uiLang)}>
          <SetPanel>
            <SetField label={L.t("setMasa", uiLang)} note={L.t("masaNote", uiLang)}>
              <SetChoice value={masaSystem} options={masaOptions} dropdown
                onChange={(k) => PR.set({ masaSystem: k })} />
            </SetField>
            <SetField label={L.t("setMana", uiLang)} note={L.t("manaNote", uiLang)}>
              <SetChoice value={prefs.mana || "candra"} options={manaOptions} dropdown
                onChange={(k) => PR.set({ mana: k })} />
            </SetField>
            <SetField label={L.t("setSampradaya", uiLang)} note={L.t("sampradayaNote", uiLang)}>
              <SetChoice value={prefs.sampradaya || "smarta"} options={sampradayaOptions} dropdown
                onChange={(k) => PR.set({ sampradaya: k })} />
            </SetField>
            <SetField label={uiLang === "telugu" ? "ఉత్తర / దక్షిణ సంప్రదాయం" : uiLang === "deva" ? "उत्तर / दक्षिण परम्परा" : "North or south"}
              note={uiLang === "telugu" ? "కొన్ని పండుగ రోజులు వింధ్య పర్వతాలకు ఉత్తరాన ఒకలా, దక్షిణాన ఒకలా వస్తాయి. మీరు ఉన్న ప్రదేశాన్ని బట్టి తీసుకుంటాము; మీ ఇంట్లో వేరే పద్ధతి పాటిస్తే మార్చుకోండి." : uiLang === "deva" ? "कुछ पर्व विन्ध्य के इस पार और उस पार अलग-अलग दिन पड़ते हैं। आपकी जगह से यह तय होता है। आपके परिवार की रीति अलग हो, तो इसे बदल लीजिए।" : "A few parva days fall differently either side of the Vindhyas. Your place decides — change it if your family keeps the other."}>
              <SetChoice value={prefs.tradition || "place"} options={tradOptions} dropdown
                onChange={(k) => PR.set({ tradition: k })} />
            </SetField>
            <SetField label={L.t("setReckoning", uiLang)} note={L.t("reckoningNote", uiLang)}>
              <SetChoice value={reckoning} options={reckoningOptions} dropdown
                onChange={(k) => PR.set({ reckoning: k })} />
            </SetField>
            <SetField label={L.t("setAyanamsa", uiLang)}
              note={L.t(reckoning === "vakya" ? "ayanamsaVakya" : "ayanamsaNote", uiLang)}>
              <SetChoice value={prefs.ayanamsa || "lahiri"} options={ayanOptions} dropdown
                disabled={reckoning === "vakya"}
                onChange={(k) => PR.set({ ayanamsa: k })} />
            </SetField>
            {previewOptions.length > 1 && (
              <SetField label={uiLang === "telugu" ? "పర్వ కార్డ్ మున్దుచూపు" : uiLang === "deva" ? "पर्व कार्ड पूर्वदर्शन" : "Preview a festival day"}
                note={uiLang === "telugu" ? "ముఖపుట పర్వ కార్డ్ను ఆ రోజు రాకమునెే చూడండి. పంచాంగం ఇవాళి తేదీనే చూపుతుంది." : uiLang === "deva" ? "घर पर पर्व का कार्ड उस दिन से पहले देख लीजिए। पञ्चाङ्ग आज की ही तिथि दिखाता रहेगा।" : "Shows the home festival card as it will look on that day. The pañcāṅga itself keeps today's date."}>
                <SetChoice value={previewDay} options={previewOptions} dropdown onChange={setPreview} />
              </SetField>
            )}
          </SetPanel>
          {/* the ritual profile, in a sheet of its own so it is found by name
              rather than met halfway down the calendar's choices. Every field
              optional — unset means the app assumes nothing and says so on the
              card, rather than guessing a śākhā's day or a gotra's name. */}
          <div className="set-sub-cap">{L.t("setSubLineage", uiLang)}</div>
          <SetPanel>
            <RitualProfile uiLang={uiLang} />
          </SetPanel>
        </SetChapter>

        <SetChapter id="device" icon="phone" title={L.t("setChDevice", uiLang)}>
          <SetPanel>
            <SetField label={L.t("dlAll", uiLang)} note={L.t("dlNote", uiLang)}>
              <span className="set-field-val">{L.t("dlZero", uiLang)}</span>
            </SetField>
            <SetBlock note={L.t("carryNote", uiLang)}>
              <div className="set-block-cap">{L.t("carryTitle", uiLang)}</div>
            </SetBlock>
            <CarrySection lang={uiLang} />
            <SetBlock note={L.t("privacyNote", uiLang)}>
              <div className="set-block-cap">{L.t("privacyLabel", uiLang)}</div>
              <ResetPanel lang={lang} />
            </SetBlock>
          </SetPanel>
        </SetChapter>

        <SetChapter id="help" icon="spark" title={L.t("setChHelp", uiLang)}>
          <SetPanel>
            <SetRow label={L.t("fbSettings", uiLang)} sub={L.t("fbLede", uiLang)} onClick={() => setFbOpen(true)}>
              <Icon name="chev" size={18} />
            </SetRow>
            <SetBlock>
              <div className="set-block-cap">{L.t("aboutLabel", uiLang)}</div>
              <p className="set-about">{L.t("aboutTexts", uiLang)}</p>
              <p className="set-about">{L.t("aboutProof", uiLang).replace("{p}", STUTI_PROOF.counts().proofed).replace("{a}", STUTI_PROOF.counts().awaiting)}</p>
              <p className="set-about set-support">{L.t("supportLine", uiLang).replace("{days}", STUTI_BUILD.REPLY_DAYS)} <a href={"mailto:" + STUTI_BUILD.SUPPORT}>{STUTI_BUILD.SUPPORT}</a></p>
              <LegalRows lang={uiLang} Row={SetRow} />
              <RelayRow lang={uiLang} Row={SetRow} />
              <BuildStamp lang={lang} noReset />
            </SetBlock>
          </SetPanel>
        </SetChapter>

        <div style={{ height: 40 }} />
       </div>
      </div>
    </div>
  );
}

/* the switch that says the reminder is "on" is only a promise — the OS
   permission is what actually rings it. Shown only once it matters: after
   the reciter has asked for a reminder, or if the OS has refused one. */
function NotifPermRow({ lang: uiLang }) {
  const L = STUTI_L, N = STUTI_NUDGE;
  const [perm, setPerm] = useStateS(() => (N ? N.permission() : "unsupported"));
  if (!N || perm === "unsupported" || perm === "granted") return null;
  const denied = perm === "denied";
  return (
    <SetRow label={L.t(denied ? "notifRowBlocked" : "notifRowAsk", uiLang)}
      sub={L.t(denied ? "notifRowBlockedSub" : "notifRowAskSub", uiLang)}
      onClick={denied ? undefined : (() => N.ask().then(setPerm))}>
      {!denied && <Icon name="chev" size={18} />}
    </SetRow>
  );
}

export { SettingsView, SetContents, SetSection, SetRow, SetChoice, SetChapter, SetPanel, SetField, SetBlock, CarrySection, NotifPermRow, FlyleafBlock };
