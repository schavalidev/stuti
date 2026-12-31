import { Icon, rtuIcon, ayanaIcon, VaraGlyph, NakGlyph, YearGlyph, YogaGlyph, KaranaGlyph } from "./stuti-icons";
import React from "react";
import { useTapAway } from "./stuti-picker";
import { useLensArrange } from "./stuti-library";
import { STUTI_EPHEM } from "./stuti-ephemeris";
import { STUTI_L } from "./stuti-i18n";
import { STUTI_MUHURTA } from "./stuti-muhurta";
import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";
import { LocationControl, MoonPhase, SK_CONST, samvatsaraFor, useLoc } from "./stuti-panchanga";
import { PitruRegisterView } from "./stuti-pitru-register";
import { PitruDaysBody, piT } from "./stuti-pitru";
import { masaShown } from "./stuti-reckoning";
import { STUTI_SANDHYA } from "./stuti-sandhya-core";
import { SyGlyph } from "./stuti-sandhya";
import { STUTI_TARPANA } from "./stuti-tarpana";
import { STUTI_TITHIS } from "./stuti-tithis-core";
import { MyTithisCard, TithiSheet, ttT } from "./stuti-tithis";
import { STUTI_TRANSLIT } from "./stuti-translit";
import { VoiceButton } from "./stuti-voice";
import { STUTI_VRATA } from "./stuti-vrata-data";

/* the weekday line names its graha first (user, 30 Dec 2026) */
const GRAHA_N = { roman: ["Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn"], telugu: ["సూర్యుడు","చంద్రుడు","కుజుడు","బుధుడు","గురుడు","శుక్రుడు","శని"], deva: ["सूर्य","चंद्र","मंगल","बुध","गुरु","शुक्र","शनि"] };
/* ============================================================
   STUTI — Calendar (month view of the pañcāṅga)
   Browse any day of the month; tap a day for its tithi, timings
   and observances. Built on AKSHARA_PANCHANGA, location-aware.
   ============================================================ */
const { useState: useCS, useMemo: useCM, useRef: useCR, useEffect: useCE } = React;
/* The register is opened from the pitṛ tab, so coming back to the pañcāṅga tab
   would lose the question the reciter was asking. Held outside the component,
   which unmounts on that trip. */
let calLens = "panchanga";

/* the Indic columns name the vāra rather than abbreviating it to one akshara —
   a lone శ or श does not tell śukra from śani */
const CAL_WD = {
  roman:  ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  deva:   ["रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र", "शनि"],
  telugu: ["ఆది", "సోమ", "మంగళ", "బుధ", "గురు", "శుక్ర", "శని"],
};

/* a coloured glyph for each limb of the day, as on the home card (user, 30 Dec 2026) */
const CAL_ICON = { limbSamvatsara: "samvat", limbAyana: "sun", limbRtu: "flower", limbMasa: "moon", limbVara: "calendar", limbNakshatra: "spark", limbYoga: "lotus", limbKarana: "clock", sunrise: "sunrise", sunset: "sunset", moonrise: "moonrise", moonset: "moonset", rahu: "rahu", yama: "yama", gulika: "gulika", brahma: "brahma", abhijit: "abhijit", varjyam: "varjyam", "sy-pratah": "sunrise", "sy-madhyahnika": "abhijit", "sy-sayam": "sunset" };
function calIcon(k) { return CAL_ICON[k] || CAL_ICON[k.replace(/^kala-/, "")] || (/^sy-/.test(k) ? "diya" : /rahu|yama|gulika|dur|varjyam/.test(k) ? "warn" : /abhijit|amrit|brahma/.test(k) ? "spark" : "clock"); }

function calFont(s) {
  return s === "telugu" ? "var(--font-telugu)" : s === "roman" ? "var(--font-display)" : "var(--font-deva)";
}

function CalendarView({ go, lang = "deva" }) {
  const P = AKSHARA_PANCHANGA, L = STUTI_L, TR = STUTI_TRANSLIT, V = STUTI_VRATA, TP = STUTI_TARPANA;
  const { loc } = useLoc();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  /* The browsed month is session state and nothing more. It used to be kept in
     localStorage for six hours so returning to the tab landed where you left
     off, but a pañcāṅga is asked "what is today" far more often than "where
     was I", and coming back to a stale month reads as the app being wrong
     about the date. Leaving the tab unmounts this view, so the cursor and the
     selected day are simply today again on every entry. */
  const [cursor, setCursor] = useCS(() => ({ y: today.getFullYear(), m: today.getMonth() }));
  const [sel, setSel] = useCS(() => new Date(today));
  /* The month is the screen; the lens is what is being asked of it. Kept in
     state and not in the route, so a lens is a question about the month rather
     than a place to navigate to — the grid, the cursor and the selected day
     all survive the switch untouched. */
  const [lens, setLensRaw] = useCS(calLens);
  const setLens = (v) => { calLens = v; setLensRaw(v); };
  const [pickerOpen, setPickerOpen] = useCS(false);
  useTapAway(pickerOpen, () => setPickerOpen(false));
  const [pickYear, setPickYear] = useCS(() => today.getFullYear());
  const [yearOpen, setYearOpen] = useCS(false);
  const yearListRef = useCR(null);
  useCE(() => {
    if (!pickerOpen || !yearListRef.current) return;
    /* each column opens centred on the month and year on screen */
    yearListRef.current.querySelectorAll(".cal-wheel").forEach((w) => {
      const el = w.querySelector(".cal-wheel-opt.on");
      if (el) w.scrollTop = el.offsetTop - w.clientHeight / 2 + el.offsetHeight / 2;
    });
  }, [pickerOpen]);
  const dateLocale = lang === "telugu" ? "te-IN" : lang === "deva" ? "hi-IN" : undefined;
  const pick = (o) => lang === "telugu" ? { main: o.tel, sub: o.telIast || o.iast } : lang === "roman" ? { main: o.iast, sub: null } : { main: o.deva, sub: o.iast };
  const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

  const first = new Date(cursor.y, cursor.m, 1);
  const startDow = first.getDay();
  const nDays = new Date(cursor.y, cursor.m + 1, 0).getDate();
  const monthTitle = first.toLocaleDateString(dateLocale, { month: "long", year: "numeric" });
  const step = (n) => setCursor(c => { const d = new Date(c.y, c.m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });
  const jumpToday = () => { setCursor({ y: today.getFullYear(), m: today.getMonth() }); setSel(new Date(today)); };

  /* Named festivals & vratas — the almanac's tithi-derived observances (ekādaśī,
     pūrṇimā…) say what kind of day it is; this says what it's FOR. Each entry
     in STUTI_VRATA knows how to find its own date in a given year, so the
     month's occurrences are collected once and read off by day-key. */
  /* the house's own tithis are edited live; the month map re-reads on change */
  const [myTick, bumpMy] = React.useState(0);
  React.useEffect(() => STUTI_TITHIS ? STUTI_TITHIS.subscribe(() => bumpMy((n) => n + 1)) : undefined, []);
  const [tithiSheet, setTithiSheet] = React.useState(null);
  const [myTab, setMyTab] = React.useState("month");   /* the day tab removed (user, 30 Dec 2026) */   /* మా తిథులు: this day | my tithis, as tabs (user, 30 Dec 2026) */
  const [mineArm, setMineArm] = React.useState(null);   /* a row's ✕ asks once more before it removes */
  const monthFestMap = useCM(() => {
    const map = {};
    if (!V) return map;
    for (const v of V.all()) {
      if (v.optional) continue;
      let d;
      try { d = v.everyMonth ? v.find(cursor.y, cursor.m) : v.find(cursor.y); } catch (e) { d = null; }
      if (!d) continue;
      /* a many-day parva marks each of its days, from the day that opens it
         (Dīpāvalī's opens on Dhanatrayodaśī, before its own pūjā day) */
      const start = V.startOf ? V.startOf(v, d) : new Date(d.getFullYear(), d.getMonth(), d.getDate() - (v.lead || 0));
      const days = V.spanDays ? V.spanDays(v, start) : (v.days || 1);
      for (let i = 0; i < days; i++) {
        const day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        const key = V.dayKey(day);
        (map[key] = map[key] || []).push(days > 1 ? Object.assign(Object.create(v), { dayNo: i + 1, days, spanStart: start, spanMid: !!v.quiet && i > 0 && i < days - 1 }) : v);
      }
    }
    return map;
  }, [cursor.y, cursor.m, myTick]);
  const nameOf = (o) => lang === "telugu" ? o.tel : lang === "roman" ? o.roman : o.deva;

  /* Search, scoped to this page: parva dinams by name, and days by what the
     pañcāṅga calls them — tithi, pakṣa, māsa, vāra, or the civil date. A hit
     moves the calendar to that day; it never leaves the page. */
  const [calSearchOpen, setCalSearchOpen] = useCS(false);
  const [calQ, setCalQ] = useCS("");
  const calFold = (s) => (TR && TR.fold ? TR.fold(String(s || "")) : String(s || "").toLowerCase());
  const calQf = calFold(calQ).trim();
  const calLive = calSearchOpen && calQf.length >= 2;
  const dayScan = useCR({ key: null, rows: null });
  const parvaHits = useCM(() => {
    if (!calLive || !V) return [];
    return V.vratas.filter((v) => calFold([v.name.roman, v.name.deva, v.name.tel].join(" ")).indexOf(calQf) !== -1)
      .map((v) => { const d = V.nextDate(v); return d ? { v, date: d, away: V.daysAway(d) } : null; })
      .filter(Boolean).sort((a, b) => a.date - b.date);
  }, [calQf, calLive]);
  const dayHits = useCM(() => {
    if (!calLive) return [];
    const key = JSON.stringify(loc) + "|" + lang;
    if (dayScan.current.key !== key) {
      const rows = [];
      const enFmt = { weekday: "long", day: "numeric", month: "long" };
      for (let i = 0; i < 400; i++) {
        const date = new Date(today); date.setDate(today.getDate() + i);
        let p; try { p = P.forDay(date, loc); } catch (e) { continue; }
        const obs = p.observances.map((o) => [o.name, o.deva, o.tel].join(" ")).join(" ");
        const masa = p.masa ? [p.masa.iast, p.masa.deva, p.masa.tel].join(" ") : "";
        const hay = calFold([p.tithiName, p.tithiDeva, p.tithiTel, p.paksha, p.pakshaDeva, p.pakshaTel, obs, masa,
          date.toLocaleDateString("en-IN", enFmt), date.toLocaleDateString(dateLocale, enFmt), date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })].join(" "));
        rows.push({ date, p, hay, away: i });
      }
      dayScan.current = { key, rows };
    }
    return dayScan.current.rows.filter((r) => r.hay.indexOf(calQf) !== -1).slice(0, 40);
  }, [calQf, calLive, loc, lang]);
  const jumpTo = (d) => { setCursor({ y: d.getFullYear(), m: d.getMonth() }); setSel(new Date(d)); setCalQ(""); setCalSearchOpen(false); };
  const awayStr = (away) => away === 0 ? L.t("vrataToday", lang) : away === 1 ? L.t("vrataTomorrow", lang) : L.t("vrataInDays", lang).replace("{n}", away);

  const days = useCM(() => {
    const arr = [];
    for (let d = 1; d <= nDays; d++) {
      const date = new Date(cursor.y, cursor.m, d);
      const pa = P.forDay(date, loc);
      const fests = (V && monthFestMap[V.dayKey(date)]) || [];
      /* the house's own days and the tarpaṇa days are read here so the grid can
         mark them, which no lens could do while they lived in lists below */
      const mineF = fests.find((f) => f.personal); const mine = mineF ? ((mineF.rec && mineF.rec.kind) || "other") : false;
      let tarp = false;
      try { tarp = !!(TP && TP.occasionsOn(date, loc) || []).length; } catch (e) {}
      /* a quiet span (a dīkṣā, a month of lamps) is listed on each of its days
         but lights the dot only where it begins and ends; a dot on forty-one
         days in a row says nothing */
      arr.push({ d, date, phase: pa.phase, isFull: pa.tithiIndex === 14, isNew: pa.tithiIndex === 29, vrata: pa.observances.some(o => o.kind === "vrata"), fest: fests.some((f) => !f.spanMid), mine, tarp });
    }
    return arr;
  }, [cursor.y, cursor.m, loc, monthFestMap]);
  /* a span (Kārtika, a maṇḍala) is listed on its first day only, not on every day it runs (user, 30 Dec 2026) */
  const selFests = ((V && monthFestMap[V.dayKey(sel)]) || []).filter((f) => !f.spanMid && !(f.dayNo > 1));
  const selMine = selFests.filter((f) => f.personal);
  const selTarp = useCM(() => { try { return TP.occasionsOn(sel, loc) || []; } catch (e) { return []; } }, [sel, loc]);
  /* one implementation, in STUTI_TARPANA — the door below this card reads the
     same call, so the two cannot state different days */
  const nextTarp = useCM(() => { try { return TP.nextOccasion(sel, loc); } catch (err) { return null; } }, [sel, loc]);

  // selected-day detail
  const pa = P.forDay(sel, loc);
  const samv = samvatsaraFor(sel);
  const samvP = pick({ iast: samv[0], deva: samv[1], tel: TR.convert(samv[1], "telugu") });
  const tithiP = pick({ iast: pa.tithiName, deva: pa.tithiDeva, tel: pa.tithiTel, telIast: pa.tithiTelIast });
  const pakshaP = pick({ iast: pa.paksha, deva: pa.pakshaDeva, tel: pa.pakshaTel });
  const vara = SK_CONST.VARA_GRAHA[pa.varaIdx];
  /* a limb without its ending is half the answer — a printed pañcāṅga
     gives an hour for every one of the five */
  const till = (min) => {
    if (min == null) return "";
    /* a limb that runs past midnight ends tomorrow, and the clock alone
       would not say so */
    const mark = min >= 1440 ? " (" + L.t("tomorrowShort", lang) + ")" : "";
    return (lang === "roman"
      ? " " + L.t("untilTime", lang) + " " + P.fmtTime(min)
      : " " + P.fmtTime(min) + " " + L.t("untilTime", lang)) + mark;
  };
  /* and the hour it took hold, when that happened today. Most limbs begin
     before midnight and only the ending is worth printing; the ones that
     start during the day get both, as a printed pañcāṅga gives them. */
  const from = (min) => {
    if (min == null || min <= 0) return "";
    return lang === "roman"
      ? " " + L.t("fromTime", lang) + " " + P.fmtTime(min)
      : " " + P.fmtTime(min) + " " + L.t("fromTime", lang);
  };
  const span = (start, end) => from(start) + till(end);
  /* yoga and karaṇa arrive as IAST; the Devānāgarī source is what the other
     scripts derive from — the same path the home card takes */
  const YD = (SK_CONST && SK_CONST.YOGA_DEVA) || window.YOGA_DEVA || {};
  const KD = (SK_CONST && SK_CONST.KARANA_DEVA) || window.KARANA_DEVA || {};
  const localName = (iast, deva) =>
    lang === "telugu" ? TR.convert(deva || iast, "telugu")
    : lang === "deva" ? (deva || iast)
    : iast;

  /* Karaṇa is half a tithi, so it turns about twice a day — printing only
     the one current at sunrise leaves the calendar advertising a window that
     closed before breakfast, and disagreeing with the home card. Both of the
     day's karaṇas, as a printed pañcāṅga gives them. */
  const karanas = (() => {
    const E = STUTI_EPHEM;
    if (!E || pa.jdRef == null || pa.sunrise == null) return [];
    const midnightJd = pa.jdRef - pa.sunrise / 1440;
    const out = [];
    let jd = pa.jdRef;
    for (let i = 0; i < 3; i++) {
      const end = E.karanaEnd(jd);
      if (end == null) break;
      const nm = P.forDay(E.toDate(jd), loc, { instant: true }).karana;
      out.push({ name: localName(nm, KD[nm]), end: (end - midnightJd) * 1440 });
      if ((end - midnightJd) * 1440 >= 1440) break;
      jd = end + 1 / 2880;
    }
    return out;
  })();

  /* Eleven kālas drawn as bands on a timeline meant a tap to learn any one
     of them, and a careful tap for the thin ones. This detail is already a
     list read straight down, so they join it — ordered the way a printed
     pañcāṅga orders them: the two auspicious first, then the ones to stand
     down for. Rāhu kāla moves in with its siblings rather than sitting apart. */
  const MU = STUTI_MUHURTA;
  const wins = MU && pa.sunrise != null ? MU.windows(sel, loc, pa) : [];
  const nowMin = (() => {
    if (!sameDay(sel, today)) return null;
    const n = new Date(), tz = P.effTz(loc, sel);
    return (((n.getUTCHours() * 60 + n.getUTCMinutes() + tz * 60) % 1440) + 1440) % 1440;
  })();
  /* Brahma muhūrta begins before midnight-relative zero on a late sunrise,
     and varjyam can spill past 1440 — wrap rather than print a negative hour */
  const clk = (m) => P.fmtTime((((m % 1440) + 1440) % 1440));
  const winName = (w) => lang === "telugu" ? w.label.tel : lang === "roman" ? w.label.roman : w.label.deva;
  /* durmuhūrta comes twice most days and varjyam sometimes does; one row with
     two lines, not two rows wearing the same name */
  const winRows = ["brahma", "abhijit", "rahu", "yama", "gulika", "durmuhurta", "varjyam"]
    .map((k) => {
      const g = wins.filter((w) => w.id.replace(/\d+$/, "") === k);
      if (!g.length) return null;
      return { k: "kala-" + k, label: winName(g[0]), tone: g[0].kind,
               vals: g.map((w) => clk(w.start) + " – " + clk(w.end)),
               now: nowMin != null && g.some((w) => nowMin >= w.start && nowMin < w.end) };
    }).filter(Boolean);
  /* Abhijit is not kept on Wednesday. Dropping the row silently reads as a bug
     in the almanac; the row stays and says why it is empty. */
  if (MU && wins.length && !wins.some((w) => w.id === "abhijit")) {
    const at = winRows.findIndex((r) => r.k === "kala-rahu");
    winRows.splice(at === -1 ? winRows.length : at, 0, {
      k: "kala-abhijit", label: winName({ label: MU.LABEL.abhijit }), tone: "good",
      vals: ["— " + L.t("abhijitNone", lang)], muted: true });
  }
  /* Sandhyā belongs in the same list for the same reason: a practitioner
     planning a day wants the hour, not a screen to open. The uttama band is
     the answer; the grace period rides under it. */
  const SY = STUTI_SANDHYA;
  const syList = SY ? SY.kalas(sel, loc, pa) : [];
  const syRows = syList.length ? [{ k: "sy-sec", sec: "sandhya" }].concat(syList.map((k) => ({
    k: "sy-" + k.id, label: SY.name(k.label, lang), tone: "good",
    vals: [clk(k.best.start) + " – " + clk(k.best.end),
           L.t("sandhyaGrace", lang).replace("{t}", clk(k.end))],
    dim: 1,
    now: nowMin != null && nowMin >= k.start && nowMin < k.end,
  }))) : [];

  /* Two captions rather than one. Colour alone cannot carry "begin here" against
     "stand down" — the two inks sit in the same warm family, and one of them
     follows the deity hue — so the split is structural: the heading says it. */
  ["good", "avoid"].forEach((tone) => {
    const i = winRows.findIndex((r) => r.tone === tone);
    if (i !== -1) winRows.splice(i, 0, { k: "kala-sec-" + tone, sec: tone === "good" ? "kalaGood" : "kalaAvoid" });
  });

  /* The moon rises about fifty minutes later each day, so roughly once a month
     a date has no moonrise at all — the event slid across midnight. Browsing
     the calendar walks into that date every cycle, and a bare dash there reads
     as a hole in the almanac, so it is said outright with the next one given. */
  const moonRow = (k, min, next) => (min != null || next == null
    ? { k, v: min != null ? P.fmtTime(min) : "—" }
    : { k, dim: 1, vals: ["—", L.t("moonNoRise", lang)
        .replace("{t}", P.fmtTime(next) + " (" + L.t("tomorrowShort", lang) + ")")] });

  const rows = [
    /* The order follows the home card: the day's coordinates from the widest
       span inward — year, month, weekday, nakṣatra — and only then yoga and
       karaṇa, which are the technical half a saṅkalpa rarely names.
       the śaka year rides with the saṁvatsara name — the two together are
       what a saṅkalpa actually says, and the number is the checkable half */
    { k: "limbSamvatsara", v: samvP.main, sub: samv[2] ? L.t("shakaShort", lang) + " " + samv[2] : "", script: true },
    { k: "limbAyana", v: pick(pa.ayana).main, script: true },
    { k: "limbRtu", v: pick(pa.ritu).main, sub: lang === "roman" ? pa.ritu.en : "", script: true },
    /* an intercalary month, and the rarer swallowed one, are the two facts
       about a māsa that change what a household does with it */
    { k: "limbMasa", v: pick(masaShown(pa)).main
        + (pa.masaAdhika ? " (" + L.t("adhikaMark", lang) + ")" : "")
        + (pa.masaKshaya && pa.masaKshayaName ? " · " + pick(pa.masaKshayaName).main + " (" + L.t("kshayaMark", lang) + ")" : ""), script: true,
      /* a month-long span on this day (Dhanurmāsa) is named under the māsa, as on home (user, 30 Dec 2026) */
      sub: (() => { try { const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()); const t = day(sel); const sp = [];
        (V.all() || []).filter((v) => v.wholeSolarMonth || (v.days || 0) >= 25).forEach((v) => { for (const y of [t.getFullYear(), t.getFullYear() + 1]) { const d = v.find(y); if (!d) continue; const s0 = day(V.startOf(v, day(d))); const e0 = new Date(s0.getFullYear(), s0.getMonth(), s0.getDate() + V.spanDays(v, s0) - 1); if (t >= s0 && t <= e0) { sp.push(lang === "telugu" ? v.name.tel : lang === "deva" ? v.name.deva : v.name.roman); break; } } });
        return sp.length ? Array.from(new Set(sp)).join(" · ") : null; } catch (e) { return null; } })() },
    { k: "limbVara", v: pick({ iast: vara.iast, deva: vara.deva, tel: vara.tel }).main, sub: (() => { try { return (GRAHA_N[lang] || GRAHA_N.roman)[(sel).getDay()] + " · " + (sel).toLocaleDateString(lang === "telugu" ? "te-IN" : lang === "deva" ? "hi-IN" : "en-GB", { weekday: "long" }); } catch (e) { return ""; } })(), script: true },
    { k: "limbNakshatra", v: pick(pa.nak).main, sub: span(pa.nakStartMin, pa.nakEndMin).trim(), script: true },
    { k: "limbYoga", v: localName(pa.yoga, YD[pa.yoga]), sub: span(pa.yogaStartMin, pa.yogaEndMin).trim(), script: true },
    /* one line per karaṇa — the row grid right-aligns, and a single long
       string wraps ragged. Durmuhūrta already stacks its windows this way. */
    { k: "limbKarana", vals: karanas.length
        ? karanas.map((x) => <span className="kar-line">{x.name}<small className="pdrow-sub">{till(x.end).replace(/\s*\([^)]*\)\s*$/, "").trim()}</small></span>)
        : [localName(pa.karana, KD[pa.karana])], script: true },
    { k: "sunrise", v: P.fmtTime(pa.sunrise) },
    { k: "sunset", v: P.fmtTime(pa.sunset) },
    moonRow("moonrise", pa.moonrise, pa.moonriseNext),
    moonRow("moonset", pa.moonset, pa.moonsetNext),
  ].concat(winRows);
  /* the tithi's closing hour rides with the tithi itself, as on the home card */
  const untilW = L.t("untilTime", lang);
  /* The day's limbs run to two dozen rows, and under them sit the house's own
     tithis and the pitṛ calendar — so the sheet opened three screens deep on a
     day nobody had asked a question about. Collapsed it keeps the head and the
     first handful of limbs; the rest is one tap away, and the choice is
     remembered. */
  const [detailOpen, setDetailOpen] = useCS(() => { try { return localStorage.getItem("stuti-cal-detail") === "open"; } catch (e) { return false; } });
  useCE(() => { try { localStorage.setItem("stuti-cal-detail", detailOpen ? "open" : "shut"); } catch (e) {} }, [detailOpen]);
  const firstSec = rows.findIndex((r) => r.sec);
  const cut = firstSec > 0 ? Math.min(firstSec, 6) : 6;
  const shownRows = detailOpen ? rows : rows.slice(0, cut);

  const tEnd = P.fmtTime(pa.tithiEndMin) + (pa.tithiEndsTomorrow ? " (" + L.t("tomorrowShort", lang) + ")" : "");
  const endsStr = (from(pa.tithiStartMin).trim() + " ").replace(/^ $/, "")
    + (lang === "roman" ? untilW + " " + tEnd : tEnd + " " + untilW);
  const tithiLine = pa.soloTithi ? tithiP.main
    : lang === "roman" ? pakshaP.main + " " + tithiP.main
    : pakshaP.main + " · " + tithiP.main;
  const selDateStr = sel.toLocaleDateString(dateLocale, { weekday: "long", day: "numeric", month: "long" });

  const arr = useLensArrange({ lenses: [["panchanga", L.t("calendar", lang)], ["tithis", ttT("cap", lang)], ["pitru", piT ? piT("cap", lang) : "Pitṛ"], ["tarpana", piT ? piT("title", lang) : "Tarpaṇa"]].map(([id, label]) => ({ id, label })), storageKey: "stuti-calendar-lens-order", lang });
  return (
    <div className={"view cal-view scroll" + (lens === "pitru" || lens === "tarpana" ? " cal-nomonth" : lens === "tithis" ? " cal-mine" : "")}>{/* the pitṛ tabs are lists, so no month above them (user, 30 Dec 2026) */}
      <div className="topbar">
        <div className="topbar-title display">{L.t("calendar", lang)}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginLeft: "auto", marginRight: 26 }}>
          <button className={"icon-btn" + (calSearchOpen ? " on" : "")} onClick={() => { setCalSearchOpen((o) => !o); setCalQ(""); }} aria-label={STUTI_L.a("aSearch")} aria-expanded={calSearchOpen}><Icon name={calSearchOpen ? "close" : "search"} size={19} /></button>
          <LocationControl />
        </div>
      </div>
      {/* the tabs sit at the top of the page (user, 30 Dec 2026) */}
      <div className={"cal-lenses" + (arr.arranging ? " arranging" : "")} role="tablist">
        {arr.ordered.map(({ id, label }) => (
          <button key={id} role="tab" aria-selected={lens === id} data-lens={id} {...arr.pill(id)}
            className={"cal-lens" + (lens === id ? " on" : "") + (arr.dragId === id ? " dragging" : "")}
            style={{ fontFamily: calFont(lang) }} onClick={() => { if (!arr.arranging) setLens(id); }}>{label}</button>
        ))}
      </div>
      {arr.note}

      {calSearchOpen && (
        <div className="cal-search">
          <div className="search-field">
            <Icon name="search" size={18} />
            <input className="search-input" type="search" value={calQ} onChange={(e) => setCalQ(e.target.value)} autoFocus
              placeholder={L.t("calSearchPh", lang)} aria-label={L.t("calSearchPh", lang)} autoComplete="off" spellCheck="false" enterKeyHint="search" style={{ fontFamily: calFont(lang) }} />
            <VoiceButton lang={lang} onInterim={setCalQ} onResult={setCalQ} />
            {calQ && <button className="search-clear" onClick={() => setCalQ("")} aria-label={STUTI_L.a("aClearSearch")}>×</button>}
          </div>
        </div>
      )}

      {calSearchOpen && !calLive ? (
        <div className="cal-search-hint">{L.t("calSearchScope", lang)}</div>
      ) : calLive ? (
        <div style={{ padding: "0 18px" }}>
          {!parvaHits.length && !dayHits.length ? (
            <div className="form-empty">
              <div className="form-empty-mark"><Icon name="lotus" size={28} /></div>
              <div className="form-empty-text">{L.t("noCalResults", lang)}</div>
            </div>
          ) : (
            <React.Fragment>
              {parvaHits.length > 0 && (
                <div className="sr-sec">
                  <div className="eyebrow sr-cap">{L.t("srParva", lang)} <i>{parvaHits.length}</i></div>
                  <div className="cal-fest-card" style={{ margin: 0 }}>
                    {parvaHits.map(({ v, date, away }) => (
                      <button key={v.id} className="cal-fest-item" onClick={() => jumpTo(date)}>
                        <span className="cal-fest-dot" aria-hidden="true" />
                        <span className="cal-fest-body">
                          <span className="cal-fest-name" style={{ fontFamily: calFont(lang) }}>{nameOf(v.name)}</span>
                          <span className="cal-fest-rule">{date.toLocaleDateString(dateLocale, { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · {awayStr(away)}</span>
                        </span>
                        <Icon name="next" size={15} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {dayHits.length > 0 && (
                <div className="sr-sec">
                  <div className="eyebrow sr-cap">{L.t("srDays", lang)} <i>{dayHits.length}</i></div>
                  <div className="cal-fest-card" style={{ margin: 0 }}>
                    {dayHits.map(({ date, p, away }) => {
                      const tp = pick({ iast: p.tithiName, deva: p.tithiDeva, tel: p.tithiTel, telIast: p.tithiTelIast }), pp = pick({ iast: p.paksha, deva: p.pakshaDeva, tel: p.pakshaTel });
                      const obs = p.observances.map((o) => (lang === "deva" ? (o.deva || o.name) : lang === "telugu" ? (o.tel || o.name) : o.name)).join(" · ");
                      return (
                        <button key={date.toDateString()} className="cal-sr-day" onClick={() => jumpTo(date)}>
                          <MoonPhase phase={p.phase} size={26} />
                          <span className="cal-sr-body">
                            <span className="cal-sr-date">{date.toLocaleDateString(dateLocale, { weekday: "long", day: "numeric", month: "long" })}</span>
                            <span className="cal-sr-tithi" style={{ fontFamily: calFont(lang) }}>{pp.main} {tp.main}{obs ? " · " + obs : ""}</span>
                          </span>
                          <span className="cal-sr-away">{awayStr(away)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </React.Fragment>
          )}
        </div>
      ) : (
      <React.Fragment>
      <div className="cal-month">{/* the month, small and to one side under మా తిథులు */}
      <div className="cal-nav">
        <button className="icon-btn" onClick={() => step(-1)} aria-label={STUTI_L.a("aPrevMonth")}><Icon name="prev" size={20} /></button>
        <button className="cal-nav-title display" data-popover onClick={() => { setPickYear(cursor.y); setPickerOpen(o => !o); }} aria-expanded={pickerOpen}>
          {monthTitle} <Icon name="chev" size={16} />
        </button>
        <button className="icon-btn" onClick={() => step(1)} aria-label={STUTI_L.a("aNextMonth")}><Icon name="next" size={20} /></button>
      </div>

      {pickerOpen && (<React.Fragment>
        <div className="cal-picker-scrim" onClick={() => setPickerOpen(false)} />{/* a tap anywhere else closes it */}
        <div className="cal-picker" data-popover>
          <button className="icon-btn cal-picker-close" onClick={() => setPickerOpen(false)} aria-label={STUTI_L.a("aClose")}><Icon name="close" size={16} /></button>
          {/* month and year each scroll on their own (user, 30 Dec 2026) */}
          <div className="cal-wheels" ref={yearListRef}>
            <div className="cal-wheel" data-wheel="m" onScroll={(e) => { const w = e.currentTarget; clearTimeout(w._settle); w._settle = setTimeout(() => {
                /* the row that settles in the band is the choice */
                const mid = w.scrollTop + w.clientHeight / 2; let best = null, bd = 1e9;
                w.querySelectorAll(".cal-wheel-opt").forEach((o, k) => { const c = o.offsetTop + o.offsetHeight / 2, dd = Math.abs(c - mid); if (dd < bd) { bd = dd; best = k; } });
                if (best == null) return;
                setCursor((cu) => (cu.m === best ? cu : { y: cu.y, m: best })); }, 140); }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <button key={i} className={"cal-wheel-opt" + (i === cursor.m ? " on" : "")}
                  onClick={(e) => { const w = e.currentTarget.parentElement, el = e.currentTarget; w.scrollTo({ top: el.offsetTop - w.clientHeight / 2 + el.offsetHeight / 2, behavior: "smooth" }); setCursor({ y: cursor.y, m: i }); }}>
                  {new Date(2000, i, 1).toLocaleDateString(dateLocale, { month: "long" })}
                </button>
              ))}
            </div>
            <div className="cal-wheel" data-wheel="y" onScroll={(e) => { const w = e.currentTarget; clearTimeout(w._settle); w._settle = setTimeout(() => {
                /* the row that settles in the band is the choice */
                const mid = w.scrollTop + w.clientHeight / 2; let best = null, bd = 1e9;
                w.querySelectorAll(".cal-wheel-opt").forEach((o, k) => { const c = o.offsetTop + o.offsetHeight / 2, dd = Math.abs(c - mid); if (dd < bd) { bd = dd; best = k; } });
                if (best == null) return;
                setCursor((cu) => (cu.y === 1926 + best ? cu : { y: 1926 + best, m: cu.m })); }, 140); }}>
              {Array.from({ length: today.getFullYear() + 36 - 1926 }).map((_, i) => {
                const y = 1926 + i;
                return (
                  <button key={y} className={"cal-wheel-opt" + (y === cursor.y ? " on" : "")}
                    onClick={(e) => { const w = e.currentTarget.parentElement, el = e.currentTarget; w.scrollTo({ top: el.offsetTop - w.clientHeight / 2 + el.offsetHeight / 2, behavior: "smooth" }); setCursor({ y: y, m: cursor.m }); }}>
                    {new Date(y, 0, 1).toLocaleDateString(dateLocale, { year: "numeric" })}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </React.Fragment>)}

      <div className="cal-grid cal-wd-row">
        {CAL_WD[lang].map((w, i) => <div key={i} className="cal-wd" style={{ fontFamily: calFont(lang) }}>{w}</div>)}
      </div>
      <div className="cal-grid">
        {Array.from({ length: startDow }).map((_, i) => <div key={"b" + i} className="cal-cell cal-cell-empty" />)}
        {days.map(({ d, date, phase, isFull, isNew, vrata, fest, mine, tarp }) => (
          <button key={d} className={"cal-cell" + (sameDay(date, sel) ? " sel" : "") + (sameDay(date, today) ? " today" : "")}
            onClick={() => { setSel(new Date(date));
              /* on మా తిథులు a tap on a day opens that day's tithi, or the form to add one (user, 30 Dec 2026) */
              if (lens === "tithis") { const own = ((V && monthFestMap[V.dayKey(date)]) || []).find((x) => x.personal && x.rec); setTithiSheet(own ? { rec: own.rec } : { seedDate: new Date(date) }); } }}>
            <span className="cal-daynum">{d}</span>
            <span className="cal-marks">
              {(isFull || isNew) && <MoonPhase phase={phase} size={13} />}
              {lens === "panchanga" && fest && <span className="cal-dot cal-dot-fest" />}
              {lens === "panchanga" && !fest && vrata && <span className="cal-dot" />}
              {/* the house's own days stay faintly marked under the pañcāṅga,
                  so they are seen before anyone thinks to tap a tab */}
              {lens === "panchanga" && mine && <span className={"cal-dot cal-dot-mine is-faint is-" + mine} />}
              {lens === "tithis" && mine && <span className={"cal-dot cal-dot-mine is-" + mine} />}
              {(lens === "pitru" || lens === "tarpana") && tarp && <span className="cal-dot cal-dot-pitru" />}
            </span>
          </button>
        ))}
      </div>
      </div>
      {/* what the dot colours mean (user, 30 Dec 2026) */}
      {lens === "tithis" && <div className="cal-legend" style={{ fontFamily: calFont(lang) }}>
        {[["janma", "పుట్టిన రోజు", "जन्म तिथि", "Birthday"], ["shraddha", "ఆబ్దికం", "आब्दिक", "Ābdikam"], ["other", "తిథి", "तिथि", "Other tithi"]].map(([k, te, de, en]) =>
          <span key={k} className="cal-legend-i"><span className={"cal-dot cal-dot-mine is-" + k} />{lang === "telugu" ? te : lang === "deva" ? de : en}</span>)}
      </div>}


      {lens === "panchanga" && selFests.length > 0 && (
        <div className="cal-fest-card">
          {selFests.map(v => (
            <button key={v.id} className={"cal-fest-item" + (v.personal ? " is-mine" : "")} onClick={() => v.personal ? setTithiSheet({ rec: v.rec }) : go("browse", { libSub: { kind: "vrata", key: v.id, returnTo: "calendar" } })}>
              <span className="cal-fest-dot" aria-hidden="true" />
              <span className="cal-fest-body">
                <span className="cal-fest-name" style={{ fontFamily: calFont(lang) }}>{nameOf(v.name)}</span>
                {v.dayNo && (() => { const dl = V.dayLineOf ? V.dayLineOf(v, v.spanStart, v.dayNo) : (v.dayLines && v.dayLines[v.dayNo - 1]); return <span className="cal-fest-sub">{STUTI_L.t("vrataDayOf", lang).replace("{n}", v.dayNo).replace("{d}", v.days) + (dl ? " · " + nameOf(dl) : "")}</span>; })()}
              </span>
              <Icon name="next" size={15} />
            </button>
          ))}
        </div>
      )}

      {lens === "panchanga" && (
      <section className="cal-detail">
        <div className="cal-detail-head">
          <MoonPhase phase={pa.phase} size={44} />
          <div className="cal-detail-headbody">
            <div className="cal-detail-date">{selDateStr}</div>
            <div className="cal-detail-tithi" style={{ fontFamily: calFont(lang) }}>{tithiLine}</div>
            <div className="cal-detail-ends">{endsStr}</div>
          </div>
          <div className="cal-detail-acts">
            {!sameDay(sel, today) && (
              <button className="cal-today-btn" onClick={jumpToday}>
                <Icon name="prev" size={13} />{L.t("backToToday", lang)}
              </button>
            )}
          </div>
        </div>

        <div className="cal-detail-grid">
          {shownRows.map(r => r.sec ? (
            <div className="pdrow pdrow-sec" key={r.k}><span className="eyebrow">{L.t(r.sec, lang)}</span></div>
          ) : (
            <div className={"pdrow" + (r.tone ? " pdrow-" + r.tone : "") + (r.now ? " now" : "")} key={r.k} data-k={r.k}>
              <span className="pdrow-g">{r.k === "limbYoga" ? <YogaGlyph name={pa.yoga} /> : r.k === "limbKarana" ? <KaranaGlyph name={pa.karana} /> : r.k === "limbSamvatsara" ? <YearGlyph year={new Date(pa.date || Date.now()).getFullYear()} /> : r.k === "limbVara" ? <VaraGlyph idx={pa.varaIdx} /> : r.k === "limbNakshatra" ? <NakGlyph idx={pa.nakIdx} /> : r.k === "limbMasa" ? <YearGlyph month date={pa.date} lang={lang} /> : <Icon name={r.k === "limbAyana" ? ayanaIcon(pa.ayana.iast) : r.k === "limbRtu" ? rtuIcon(pa.ritu.iast) : calIcon(r.k)} size={19} />}</span>
              <span className="pdrow-k" style={r.label ? { fontFamily: calFont(lang) } : undefined}>
                {r.label || L.t(r.k, lang)}
                {r.now && <span className="pdrow-now">{L.t("nowTag", lang)}</span>}
              </span>
              <span className={"pdrow-v" + (r.muted ? " muted" : "")} style={r.script ? { fontFamily: calFont(lang) } : undefined}>
                {r.vals ? r.vals.map((v, i) => <div key={i} className={r.dim && i ? "sub" : undefined}>{v}</div>) : r.v}{r.sub && <small className="pdrow-sub">{r.sub}</small>}
              </span>
            </div>
          ))}
        </div>
        {rows.length > shownRows.length && (
          <button className="cal-detail-more" onClick={() => setDetailOpen(true)}>
            {L.t("calMoreLimbs", lang).replace("{n}", rows.length - shownRows.length)}
            <Icon name="chev" size={14} />
          </button>
        )}
        {detailOpen && (
          <button className="cal-detail-more is-open" onClick={() => setDetailOpen(false)}>
            {L.t("calFewerLimbs", lang)}
            <Icon name="chev" size={14} />
          </button>
        )}

        {/* sandhyāvandanam as on the home card: a coloured bar, the moving sun,
           the name, and the best window with its grace beneath */}
        {detailOpen && syList.length > 0 && <div className="cal-sy">
          <div className="pdrow pdrow-sec"><span className="eyebrow">{L.t("sandhya", lang)}</span></div>
          <div className="sy-rows">
            {syList.map((k) => (
              <div className={"sy-row sy-row-" + k.id + (nowMin != null && nowMin >= k.start && nowMin < k.end ? " now" : "")} key={k.id}>
                <SyGlyph id={k.id} />
                <span className="sy-row-k">{SY.name(k.label, lang)}</span>
                <span className="sy-row-v">{clk(k.best.start) + " – " + clk(k.best.end)}<small>{L.t("sandhyaGrace", lang).replace("{t}", clk(k.end))}</small></span>
              </div>
            ))}
          </div>
        </div>}
        {pa.observances.length > 0 ? (
          <div className="cal-obs">
            {pa.observances.map(o => (
              <div className="pd-obs" key={o.id}><b>{lang === "deva" ? (o.deva || o.name) : lang === "telugu" ? (o.tel || o.name) : o.name}</b> — {lang === "deva" ? (o.noteDeva || o.note) : lang === "telugu" ? (o.noteTel || o.note) : o.note}</div>
            ))}
          </div>
        ) : detailOpen ? (
          <div className="cal-detail-note">{L.t("ordinaryDay", lang)}</div>
        ) : null}
        {detailOpen && <div className="cal-detail-note">{L.t("panchangaNote", lang)}</div>}
      </section>
      )}

      {lens === "tithis" && (
        <React.Fragment>
          <div className="cal-mytabs-row">
          <div className="cal-mytabs fsel fsel-printed" role="tablist"><div className="fsel-track"><div className="fsel-inner">
            <button role="tab" aria-selected={myTab === "month"} className={"fsel-item" + (myTab === "month" ? " on" : "")} style={{ fontFamily: calFont(lang) }} onClick={() => setMyTab("month")}>{lang === "telugu" ? "ఈ నెల తిథులు" : lang === "deva" ? "इस मास की तिथियाँ" : "This month"}</button>
            <button role="tab" aria-selected={myTab === "mine"} className={"fsel-item" + (myTab === "mine" ? " on" : "")} style={{ fontFamily: calFont(lang) }} onClick={() => setMyTab("mine")}>{lang === "telugu" ? "ముఖ్య తిథులు" : lang === "deva" ? "मुख्य तिथियाँ" : "Important tithis"}</button>
          </div></div></div>
          {/* add a tithi: the same + on both tabs (user, 31 Dec 2026) */}
          <button className="tt-add-tile" onClick={() => setTithiSheet({})} aria-label={ttT("add", lang)}><Icon name="plus" size={20} /></button>
          </div>
          {myTab === "day" && <section className="cal-detail">
            <div className="cal-detail-head">
              <div className="cal-detail-headbody">
                <div className="cal-detail-date">{selDateStr}</div>
                <div className={"cal-detail-tithi" + (selMine.length ? "" : " is-none")} style={{ fontFamily: calFont(lang) }}>
                  {selMine.length ? selMine.map((f) => nameOf(f.name)).join(" · ") : ttT("noneToday", lang)}
                </div>
              </div>
              <div className="cal-detail-acts">
                {!sameDay(sel, today) && (
                  <button className="cal-today-btn" onClick={jumpToday}>
                    <Icon name="prev" size={13} />{L.t("backToToday", lang)}
                  </button>
                )}
                <button className="cal-today-btn tt-addhere-sm cal-add-here" onClick={() => setTithiSheet({ seedDate: sel })}>
                  <Icon name="plus" size={15} />{ttT("addHere", lang)}
                </button>
              </div>
            </div>
          </section>}
          {myTab === "month" && (
            <div className="cal-mine-side cal-mine-month">
          {(() => { const out = []; for (let d = 1; d <= new Date(cursor.y, cursor.m + 1, 0).getDate(); d++) { const dt = new Date(cursor.y, cursor.m, d); ((V && monthFestMap[V.dayKey(dt)]) || []).filter((f) => f.personal).forEach((f) => out.push({ d, dt, f })); } return out.length ? out.map(({ d, dt, f }) => (
            <div key={f.id + d} role="button" tabIndex={0} className={"cal-mine-item" + (sameDay(dt, sel) ? " on" : "")} onClick={() => { setSel(new Date(dt)); if (f.rec) setTithiSheet({ rec: f.rec }); }}>
              <span className={"cal-leaf" + (f.rec ? " is-" + f.rec.kind : "")} aria-hidden="true"><span className="cal-leaf-m" style={{ fontFamily: calFont(lang) }}>{dt.toLocaleDateString(lang === "telugu" ? "te-IN" : lang === "deva" ? "hi-IN" : "en-IN", { month: "long" })}</span><span className="cal-leaf-d">{d}</span></span>
              <span className="cal-mine-n" style={{ fontFamily: calFont(lang) }}>{nameOf(f.name)}</span>
              {/* ✕ to remove: the first tap asks, the second removes (user, 30 Dec 2026) */}
              {f.rec && <button className={"tt-row-del" + (mineArm === f.rec.id ? " arm" : "")} aria-label={STUTI_L.t("resetSure", lang)}
                onClick={(e) => { e.stopPropagation(); const id = f.rec.id; if (mineArm === id) { STUTI_TITHIS.remove(id); setMineArm(null); } else { setMineArm(id); setTimeout(() => setMineArm((x) => (x === id ? null : x)), 4000); } }}>
                {mineArm === f.rec.id ? STUTI_L.t("resetSure", lang) : <Icon name="close" size={15} />}
              </button>}
            </div>
          )) : <span className="cal-mine-none" style={{ fontFamily: calFont(lang) }}>{ttT("empty", lang)}</span>; })()}
        </div>
          )}
          {myTab === "mine" && <MyTithisCard lang={lang} onJump={(d) => { jumpTo(d); }} />}
        </React.Fragment>
      )}

      {lens === "pitru" && (
        <React.Fragment>
          {/* three lines and a door. The tithi and the pakṣa are one tab away;
              repeating them here would only push the register off the screen. */}
          <section className="cal-detail cal-pit">
            <div className="cal-detail-date">{selDateStr}</div>
            <div className="cal-pit-say" style={{ fontFamily: calFont(lang) }}>
              {selTarp.length ? selTarp.map((o) => nameOf(o.name)).join(" · ") : piT("noneToday", lang)}
            </div>
            {nextTarp && (
              <button className="cal-pit-nextrow" onClick={() => jumpTo(nextTarp.date)}>
                {/* a calendar leaf: the month over the day (user, 30 Dec 2026) */}
                <span className="cal-leaf" aria-hidden="true">
                  <span className="cal-leaf-m" style={{ fontFamily: calFont(lang) }}>{nextTarp.date.toLocaleDateString(dateLocale, { month: "long" })}</span>
                  <span className="cal-leaf-d">{nextTarp.date.getDate()}</span>
                </span>
                <span className="cal-pit-nextbody">
                  <span className="eyebrow">{piT("nextCap", lang)}</span>
                  <span className="cal-pit-nextname" style={{ fontFamily: calFont(lang) }}>{nameOf(nextTarp.name)}</span>
                  <span className="cal-pit-nextwhen">
                    {nextTarp.last
                      ? piT("spanIs", lang)
                          .replace("__", nextTarp.date.toLocaleDateString(dateLocale, { day: "numeric", month: "long" }))
                          .replace("@@", nextTarp.last.toLocaleDateString(dateLocale, { day: "numeric", month: "long" }))
                      : nextTarp.date.toLocaleDateString(dateLocale, { weekday: "long", day: "numeric", month: "long" })}
                    {" · " + awayStr(V.daysAway(nextTarp.date))}
                  </span>
                </span>
                <Icon name="next" size={16} />
              </button>
            )}
          </section>
          <div className="cal-pit-doors">
            {PitruRegisterView && <PitruRegisterView embed go={go} lang={lang} />}
          </div>
        </React.Fragment>
      )}

      {/* the tarpaṇa days, in the month they belong to — the page they used to
          sit behind said the same thing a tap further away */}
      {lens === "tarpana" && PitruDaysBody && (
        <React.Fragment>
          <p className="pit-lede pit-lede-sm cal-tarp-lede">{piT("lede", lang)}</p>
          <PitruDaysBody lang={lang} />
        </React.Fragment>
      )}
      {tithiSheet && <TithiSheet lang={lang} rec={tithiSheet.rec} seedDate={tithiSheet.seedDate} onClose={() => setTithiSheet(null)} />}
      </React.Fragment>
      )}
      {/* what the numbers are, and what they are not — said once, where the
         numbers are, rather than buried in Settings */}
      <div className="cal-accuracy">
        <p>{L.t("calAccuracy", lang)}</p>
        <p>{L.t("calAccuracyFollow", lang)}</p>
      </div>
      <div style={{ height: 32 }} />
    </div>
  );
}

export { CalendarView };

