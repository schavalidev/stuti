import { STUTI_TEMPLE } from "./stuti-temple";
import { Flame, Icon, Seal, deityStyle } from "./stuti-icons";
import React from "react";
import { STUTI_COUNT } from "./stuti-count";
import { LegalNote } from "./stuti-legal-ui";
import { STUTI } from "./stuti-data";
import { FlyleafForm, KnownClauses, useFlyleaf } from "./stuti-flyleaf";
import { STUTI_L } from "./stuti-i18n";
import { useLoc } from "./stuti-panchanga";
import { STUTI_PREFS } from "./stuti-prefs";
import { TithiSheet, ttT, useTithis } from "./stuti-tithis";
import { STUTI_TITHIS } from "./stuti-tithis-core";
import { fmtNudgeTime } from "./stuti-remind";

/* ============================================================
   STUTI — first run
   Five quiet questions before the first recitation: the script, the
   deities kept, the place (the pañcāṅga needs it), the hour of the
   lamp, and — last, and skippable — who is reciting.

   Identity comes last on purpose. "What is your gotra?" asked before
   anyone has seen a stotra turns a welcome into an examination, and
   plenty of reciters genuinely do not know theirs. So it is asked
   after the app has shown its work: today's clauses, already set.
   ============================================================ */
const { useState: useStateO } = React;

const OB_SAMPLE = {
  deva:   "श्री गणेशाय नमः",
  telugu: "శ్రీ గణేశాయ నమః",
  roman:  "śrī gaṇeśāya namaḥ",
};
const OB_SCRIPTS = [
  { k: "deva",   name: "Hindi",   native: "हिन्दी" },
  { k: "telugu", name: "Telugu",  native: "తెలుగు" },
  { k: "roman",  name: "English", native: "English" },
];

function ObStep({ title, sub, children, lang }) {
  const L = STUTI_L;
  return (
    <div className="ob-step">
      <h2 className="ob-title display" style={{ fontFamily: L.font(lang) }}>{title}</h2>
      {sub && <p className="ob-sub">{sub}</p>}
      <div className="ob-body">{children}</div>
    </div>
  );
}

/* The place step — built for a full screen: where you are now, one tap to
   detect it, and the almanac's cities inline. (LocationControl is a compact
   chip for the pañcāṅga card; it has no business filling a step.) */
function ObPlace({ lang }) {
  const L = STUTI_L;
  const { locId, detected, geo, loc, LOCS, setLocId, detect } = useLoc();
  const rows = (detected ? [detected] : []).concat(LOCS);
  return (
    <div className="ob-place">
      <div className="ob-place-now">
        <span className="ob-place-mark"><Icon name="locate" size={20} /></span>
        <span className="ob-place-text">
          <span className="ob-place-city display">{loc ? loc.city : "—"}</span>
          <span className="ob-place-region">{loc ? loc.region : ""}</span>
        </span>
      </div>
      <button className="ob-detect" onClick={() => detect()} disabled={geo === "locating"}>
        <Icon name="locate" size={17} />
        {geo === "locating" ? L.tIn("locating", lang) : L.tIn("useMyPlace", lang)}
      </button>
      {(geo === "denied" || geo === "error") && <div className="ob-place-note">{L.tIn("locDenied", lang)}</div>}
      <div className="pd-cap">{L.tIn("orChooseCity", lang)}</div>
      <div className="ob-cities">
        {rows.map((c) => (
          <button key={c.id} className={"ob-city" + (locId === c.id ? " on" : "")} onClick={() => setLocId(c.id)}>
            <span className="ob-city-text">
              <span className="ob-city-name">{c.city}</span>
              <span className="ob-city-region">{c.region}</span>
            </span>
            {locId === c.id && <Icon name="check" size={17} />}
          </button>
        ))}
      </div>
    </div>
  );
}

/* the śrāddha tithis, asked at sign-up; Next passes it by */
const OB_PITR = {
  title: { roman: "Pitṛ tithis", deva: "पितृ तिथियाँ", telugu: "పితృ తిథులు" },
  sub: {
    roman: "Add the tithis of those you offer tarpaṇam to. The app will remind you every year. You can also add them later in the Calendar.",
    deva: "आप जिन पितरों का तर्पण करते हैं, उनकी तिथियाँ यहाँ जोड़ दीजिए। ऐप हर साल आपको याद दिला देगा। आप इन्हें बाद में कैलेंडर में भी जोड़ सकते हैं।",
    telugu: "మీరు తర్పణం ఇచ్చే పెద్దల తిథులు ఇక్కడ చేర్చండి; ప్రతి సంవత్సరం యాప్ మీకు గుర్తు చేస్తుంది. తరువాత కావాలంటే క్యాలెండర్‌లో కూడా చేర్చుకోవచ్చు.",
  },
};
/* a new one opens on today, so the date shown and the tithi shown agree */
function shraddhaSeed() {
  const d = new Date(), r = STUTI_TITHIS.fromDate(d, null);
  const from = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  return { kind: "shraddha", name: "", masa: r.masa, ti: r.ti, adhika: r.adhika, lead: 1, from: from };
}
function ObPitr({ lang }) {
  const T = useTithis();
  const [open, setOpen] = useStateO(null);
  const rows = T.list().filter((r) => r.kind === "shraddha");
  const font = STUTI_L.font(lang);
  return (
    <div className="ob-pitr">
      {rows.map((r) => (
        <button key={r.id} className="ob-city" onClick={() => setOpen(r)}>
          <span className="ob-city-text">
            <span className="ob-city-name" style={{ fontFamily: font }}>{(r.names && (lang === "telugu" ? r.names.tel : lang === "deva" ? r.names.deva : r.names.roman)) || r.name}</span>
          </span>
          <Icon name="check" size={17} />
        </button>
      ))}
      <button className="ob-detect" style={{ fontFamily: font }} onClick={() => setOpen(shraddhaSeed())}>
        {ttT("add", lang)}
      </button>
      {open && <TithiSheet lang={lang} rec={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

/* asked once at sign-up as well as on home: may the app notice a temple?
   The pradakṣiṇā counter is named here so it is known before it is needed
   (user, 30 Dec 2026) */
function ObTemple({ lang }) {
  const TP = STUTI_TEMPLE;
  const [, force] = React.useState(0);
  const q = lang === "telugu" ? ["గుడిలో ఉన్నప్పుడు మీ స్థానం తీసుకుని సూచనలు ఇవ్వమంటారా?", "అప్పుడు ఆ గుడి దేవత స్తోత్రాలు, ప్రదక్షిణలు లెక్కించే లెక్కిని హోమ్‌లో కనిపిస్తాయి. యాప్ తెరిచినప్పుడు మాత్రమే మీ స్థానం చూస్తుంది; అది ఫోన్ దాటి వెళ్ళదు.", "సరే", "వద్దు"]
    : lang === "deva" ? ["मंदिर में होने पर ऐप आपका स्थान लेकर सुझाव दे?", "तब उस मंदिर के देवता के स्तोत्र और प्रदक्षिणा गिनने वाला गणक होम पर दिखेंगे। ऐप खुलने पर ही स्थान देखा जाता है; वह फ़ोन से बाहर नहीं जाता।", "हाँ", "नहीं"]
    : ["Pick up your location at a temple and offer suggestions?", "Then home offers that temple's deity and a pradakṣiṇā counter that counts your rounds. The app looks at your location only when it opens; it never leaves your phone.", "Yes", "No"];
  const v = TP.asked() ? TP.mayNotice() : null;
  const set = (x) => { TP.setNotice(x); force((n) => n + 1); };
  return (
    <div className="ob-temple">
      <div className="ob-temple-q" style={{ fontFamily: STUTI_L.font(lang) }}>{q[0]}</div>
      <div className="rm-note" style={{ fontFamily: STUTI_L.font(lang) }}>{q[1]}</div>
      <div className="ob-temple-acts">
        <button className={"rm-time" + (v === true ? " on" : "")} onClick={() => set(true)}>{q[2]}</button>
        <button className={"rm-time" + (v === false ? " on" : "")} onClick={() => set(false)}>{q[3]}</button>
      </div>
    </div>
  );
}

function Onboarding({ lang, setLang, onDone }) {
  const S = STUTI, L = STUTI_L, P = STUTI_PREFS;
  const [i, setI] = useStateO(0);
  const [kept, setKept] = useStateO(() => P.get().kept.slice());
  const [remind, setRemind] = useStateO(() => Object.assign({}, P.get().remind));
  /* written straight through to the flyleaf — identity is idempotent, so there
     is nothing to stage and nothing to lose by backing out */
  const sk = useFlyleaf();
  const last = 5;

  const toggleKeep = (id) => setKept((k) => (k.indexOf(id) !== -1 ? k.filter((x) => x !== id) : k.concat([id])));
  const finish = () => {
    P.set({ kept: kept, remind: remind });
    P.finish();
    try { STUTI_COUNT.hit("onboarded", { script: lang }); } catch (e) {}
    onDone();
  };
  const next = () => (i === last ? finish() : setI(i + 1));

  return (
    <div className="ob-wrap">
      <div className="ob-sheet">
        <div className="ob-top">
          <div className="ob-brand"><Flame size={22} /><span className="ob-brand-name display">Nityānuṣṭhānam</span></div>
          {i > 0 && <button className="ob-skip" onClick={finish}>{L.tIn("obSkip", lang)}</button>}
        </div>

        <div className="ob-scroll scroll">
          {i === 0 && (
            <ObStep lang={lang} title={L.tIn("obReadIn", lang)} sub={L.tIn("obReadInSub", lang)}>
              <div className="ob-scripts">
                {OB_SCRIPTS.map((s) => (
                  <button key={s.k} className={"ob-script" + (lang === s.k ? " on" : "")} onClick={() => setLang(s.k)}>
                    <span className="ob-script-sample" style={{ fontFamily: L.font(s.k) }}>{OB_SAMPLE[s.k]}</span>
                    <span className="ob-script-name">{s.native}<small>{s.name}</small></span>
                    {lang === s.k && <span className="ob-script-tick"><Icon name="check" size={16} /></span>}
                  </button>
                ))}
              </div>
            </ObStep>
          )}

          {i === 1 && (
            <ObStep lang={lang} title={L.tIn("obKeep", lang)} sub={L.tIn("obKeepSub", lang)}>
              <div className="ob-deities">
                {S.deities.filter((d) => !d.hidden && !d.notIshta).map((d) => (
                  <button key={d.id} className={"ob-deity" + (kept.indexOf(d.id) !== -1 ? " on" : "")}
                    style={deityStyle(d)} onClick={() => toggleKeep(d.id)} aria-pressed={kept.indexOf(d.id) !== -1}>
                    <Seal d={d} size={76} />
                    <span className="ob-deity-name" style={{ fontFamily: L.font(lang) }}>{L.name(d, lang)}</span>
                    {kept.indexOf(d.id) !== -1 && <span className="ob-deity-tick"><Icon name="check" size={13} /></span>}
                  </button>
                ))}
              </div>
            </ObStep>
          )}

          {i === 2 && (
            <ObStep lang={lang} title={L.tIn("obPlace", lang)} sub={L.tIn("obPlaceSub", lang)}>
              <ObPlace lang={lang} />
              <ObTemple lang={lang} />
            </ObStep>
          )}

          {i === 3 && (
            <ObStep lang={lang} title={L.tIn("obWhen", lang)} sub={L.tIn("obWhenSub", lang)}>
              <div className="ob-times">
                {["05:30", "06:00", "06:30", "07:00", "18:30"].map((t) => (
                  <button key={t} className={"rm-time" + (remind.time === t && remind.on ? " on" : "")}
                    onClick={() => setRemind((r) => Object.assign({}, r, { time: t, on: true }))}>
                    {fmtNudgeTime(t, lang)}
                  </button>
                ))}
                <label className="rm-time rm-time-custom">
                  <Icon name="clock" size={15} />
                  <input type="time" value={remind.time} aria-label={L.tIn("atWhatHour", lang)}
                    onChange={(e) => setRemind((r) => Object.assign({}, r, { time: e.target.value || "06:00", on: true }))} />
                </label>
              </div>
              <button className={"rm-toggle rm-toggle-quiet" + (remind.tithi ? " on" : "")} role="switch" aria-checked={remind.tithi}
                onClick={() => setRemind((r) => Object.assign({}, r, { tithi: !r.tithi }))}>
                <span>{L.tIn("tithiNudges", lang)}</span>
                <span className="rm-switch"><i /></span>
              </button>
              <button className={"ob-none" + (remind.on ? "" : " on")} onClick={() => setRemind((r) => Object.assign({}, r, { on: false }))}>
                {L.tIn("obNoReminder", lang)}
              </button>
              <div className="rm-note">{L.tIn("notifNote", lang)}</div>
            </ObStep>
          )}
          {i === 4 && (
            <ObStep lang={lang} title={OB_PITR.title[lang] || OB_PITR.title.roman} sub={OB_PITR.sub[lang] || OB_PITR.sub.roman}>
              <ObPitr lang={lang} />
            </ObStep>
          )}
          {i === 5 && (
            <ObStep lang={lang} title={L.tIn("obSankalpa", lang)} sub={L.tIn("obSankalpaSub", lang)}>
              {/* ask first: the two fields are what this step is for. The
                  twelve clauses the app has already set stand underneath as
                  the answer to "where does this go". */}
              <FlyleafForm sk={sk} lang={lang} />
              <KnownClauses lang={lang} sk={sk} />
              <button className="ob-none ob-later" onClick={finish}>{L.tIn("obLater", lang)}</button>
            </ObStep>
          )}
        </div>

        {i === 0 && <p className="ob-spot">{L.tIn("obSpot", lang)}</p>}
        {i === 0 && <LegalNote lang={lang} />}
        <div className="ob-foot">
          <div className="ob-dots">
            {[0, 1, 2, 3, 4, 5].map((n) => <span key={n} className={"ob-dot" + (n === i ? " on" : "")} />)}
          </div>
          <div className="ob-actions">
            {i > 0 && <button className="ob-back" onClick={() => setI(i - 1)}>{L.tIn("obBack", lang)}</button>}
            <button className="ob-next" onClick={next}>
              {i === last ? L.tIn("obBegin", lang) : L.tIn("obNext", lang)}
              <Icon name="arrow" size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Onboarding };
