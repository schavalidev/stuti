import { STUTI_BACKLOG_EXTRA } from "./stuti-backlog-data";
import { STUTI_CYCLE_EXTRA } from "./stuti-cycle-data";
import { STUTI_DEITY_JANMA_EXTRA } from "./stuti-deity-janma-core";
import { STUTI_DIKSHA_EXTRA } from "./stuti-diksha-data";
import { STUTI_EPHEM } from "./stuti-ephemeris";
import { STUTI_GRAHA_JANMA_EXTRA } from "./stuti-graha-janma-core";
import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";
import { STUTI_PARVA_EXTRA } from "./stuti-parva-data";
import { STUTI_PREFS } from "./stuti-prefs";
import { STUTI_PROV } from "./stuti-provenance";
import { sampradaya as sampradaya__global } from "./stuti-reckoning";
import { STUTI_SANKRANTI } from "./stuti-sankranti-data";
import { STUTI_LOC } from "./stuti-store";
import { STUTI_TARPANA_EXTRA } from "./stuti-tarpana";
import { STUTI_TITHIS } from "./stuti-tithis-core";
import { STUTI_TRANSLIT } from "./stuti-translit";

/* ============================================================
   STUTI — Vratas & viśeṣa pūjās
   A vrata is not a date in a list: it is something you prepare for,
   perform, and conclude. So each one carries its rule (when it falls),
   its samagri (what to gather — the part that is only useful *before*),
   its vidhi (what to do, in order), its naivedya, its texts, and the
   cautions. Dates are derived from the pañcāṅga engine.

   Regional practice varies widely. Every guide names the tradition it
   follows; families differ, and their own elders outrank this app.
   ============================================================ */
export const STUTI_VRATA = (function () {
  const P = () => AKSHARA_PANCHANGA;

  /* tithiIndex is 0-based across the whole lunar month:
     0–14 = śukla pratipadā…pūrṇimā, 15–29 = kṛṣṇa pratipadā…amāvāsyā */
  const T = { pratipada: 0, tritiya: 2, caturthi: 3, panchami: 4, ekadashi: 10, purnima: 14,
              kCaturthi: 18, kEkadashi: 25, kTrayodashi: 27, amavasya: 29 };

  const D = (y, m, d) => new Date(y, m, d);

  /* ---------- Lunar months, named rather than counted ----------
     Counting lunations from Ugadi breaks in an intercalary year — 2026
     carries an Adhika Jyeshtha, so counting puts every later month a full
     month early. The traditional rule is not counting at all: an amanta
     month takes its name from the rasi the sun occupies at its new moon
     (sun in Mina -> Caitra, Mesa -> Vaisakha, and so on). A lunation in
     which the sun changes no rasi is adhika and carries the next month's
     name; vratas are kept in the nija (second) month, so that is the one
     returned. The rasi comes from the engine, which reads it off the
     ephemeris — one solar longitude for the whole app, so no two modules
     can disagree about which side of a sankranti a new moon fell on. */
  const MASA = { caitra: 0, vaisakha: 1, jyeshtha: 2, ashadha: 3, shravana: 4, bhadrapada: 5,
                 ashvina: 6, kartika: 7, margashirsha: 8, pausha: 9, magha: 10, phalguna: 11 };

  const REF = () => P().locations.find((l) => l.id === "ujjain") || P().locations[0];

  const sunRashi = (d) => P().sunRashi(d);   // the engine owns the astronomy

  /* The next day that opens a bright fortnight, on or after `from`.
     Looked for as a wrap rather than a match: a tithi that begins and ends
     between two sunrises is elided, so pratipada itself can be missing from
     the day list entirely — as Margasirsa 2026 is. Watching for the index to
     fall instead of to equal zero survives that. */
  function nextMonthStart(from) {
    const d = new Date(from), loc = REF();
    let prev = P().forDay(d, loc).tithiIndex;
    if (prev === 0) return new Date(d);
    for (let i = 0; i < 40; i++) {
      d.setDate(d.getDate() + 1);
      const cur = P().forDay(d, loc).tithiIndex;
      if (cur < prev && prev >= 15) return new Date(d);
      prev = cur;
    }
    return null;
  }

  /* Every lunation of the samvatsara opening in year y. The name and the
     adhika flag are read straight off the engine, which computes both from
     the exact new moons either side — two modules deciding "is this month
     intercalary?" by different arithmetic is how they come to disagree. */
  const yearCache = {};
  function months(y) {
    if (yearCache[y]) return yearCache[y];
    const out = [], loc = REF();
    let s = nextMonthStart(new Date(y, 1, 10));   // start well before Caitra
    for (let i = 0; i < 15 && s; i++) {
      const pa = P().forDay(s, loc);
      out.push({ start: new Date(s), name: pa.masaIdx, adhika: !!pa.masaAdhika });
      const probe = new Date(s); probe.setDate(probe.getDate() + 20);
      s = nextMonthStart(probe);
    }
    yearCache[y] = out;
    return out;
  }

  /* first day of a named lunar month — the nija one, if the year has two */
  function monthStart(y, n) {
    const ms = months(y).filter((m) => m.name === n && !m.adhika);
    if (!ms.length) return null;
    /* Caitra through Phalguna run from spring; pick the one on or after Caitra */
    const caitra = months(y).find((m) => m.name === MASA.caitra && !m.adhika);
    const pick = caitra ? ms.find((m) => m.start >= caitra.start) || ms[0] : ms[0];
    return new Date(pick.start);
  }

  /* last day of that same month: the day before the next lunation opens.
     A lunar month is 29 or 30 days; 2026 to 2035 has 58 of 29 and 65 of 30
     at Ujjain, so the length is read from the sky, never assumed. */
  function monthEnd(y, n) {
    const s = monthStart(y, n);
    if (!s) return null;
    const nx = nextMonthStart(new Date(s.getFullYear(), s.getMonth(), s.getDate() + 20));
    return nx ? new Date(nx.getFullYear(), nx.getMonth(), nx.getDate() - 1) : null;
  }

  /* The day carrying a given tithi inside a named lunar month. An elided
     tithi has no sunrise of its own, so the first day at or past it is
     taken — which is where the observance moves to in practice. */
  /* The day a tithi is kept on, read from the tithi's own span.
     The old search took the first day whose SUNRISE tithi had reached
     the one wanted. When a tithi begins after one sunrise and ends before
     the next (kṣaya), no sunrise holds it, and that search landed on the
     following day — Ugādi 2026 on Caitra Dvitīyā (20 Mar) instead of the
     day the pratipadā ran (19 Mar). Across 2026–2028 the S110 audit found
     89 days wrong, nearly all one day late, from this and from reading
     every rite at sunrise. Now the tithi's start and end are found first,
     and the day is chosen by the rite's own kāla (see pickDay). */
  function lunar(y, n, ti, rule, tie) {
    const sp = tithiSpan(y, n, ti);
    if (!sp) return null;
    return pickDay(sp, rule, tie);
  }

  /* The day a NAKṢATRA governs, inside month n between tithis tiFrom and
     tiTo — Sarasvatī Āvāhana is set by Mūla, not by a tithi, which is why
     reading it as Śukla Saptamī put 2026 on 17 Oct against 16 Oct. Each
     day's kāla window is sampled at five instants; the day on which the
     nakṣatra holds most of it is taken. */
  function nakshatraDay(y, n, nak, rule, tiFrom, tiTo) {
    const s = monthStart(y, n);
    if (!s) return null;
    const Pa = P(), loc = REF();
    let best = null, bestN = 0;
    for (let i = Math.max(0, tiFrom - 2); i <= tiTo + 2; i++) {
      const d = addDays(s, i), pa = Pa.forDay(d, loc);
      if (pa.tithiIndex < tiFrom - 1 || pa.tithiIndex > tiTo + 1) continue;
      const w = kalaWindowOf(rule, pa, Pa.forDay(addDays(d, 1), loc));
      if (!w) continue;
      const tz = Pa.effTz(loc, d);
      let hit = 0;
      for (let k = 0; k <= 4; k++) {
        const jd = jdAtLocal(d, w[0] + (w[1] - w[0]) * k / 4, tz);
        const at = Pa.forDay(new Date((jd - 2440587.5) * 86400000), loc, { instant: true });
        if (at.nakIdx === nak) hit++;
      }
      if (hit > bestN) { best = d; bestN = hit; }
    }
    return best;
  }

  /* the start and end (JD) of tithi `ti` inside the amānta month n of year y.
     Walks one whole tithi at a time from the month's first sunrise, so a
     lost (kṣaya) tithi is found as surely as any other. */
  function tithiSpan(y, n, ti) {
    const s = monthStart(y, n), E = STUTI_EPHEM;
    if (!s || !E) return null;
    let jd = P().forDay(s, REF()).jdRef;
    if (jd == null) return null;
    for (let k = 0; k < 40; k++) {
      const idx = Math.floor(E.elong(jd) / 12);
      /* the walk runs forward through this month only; an index of 27–29
         at the start is the previous month's tail, not this month's end */
      const diff = ti - (k === 0 && idx >= 27 ? idx - 30 : idx);
      if (diff === 0) return { ti, start: E.tithiStart(jd), end: E.tithiEnd(jd) };
      jd = diff > 0 ? E.tithiEnd(jd) + 0.02 : E.tithiStart(jd) - 0.02;
    }
    return null;
  }

  /* the civil day (Ujjain) on which a JD falls */
  const civilDay = (jd, tz) => {
    const u = new Date((jd - 2440587.5 + tz / 24) * 86400000);
    return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate());
  };

  /* The kāla windows, as parts of the day and the night that follows it.
     The day from sunrise to sunset is divided in five (prātaḥ, saṅgava,
     madhyāhna, aparāhṇa, sāyāhna); pūrvāhṇa is the forenoon, sunrise to
     midday, as in the twofold division. The first third was tried and put
     Akṣaya Tṛtīyā 2026 on 20 Apr against Drik Panchang's 19 Apr. Pradoṣa is the first three of the fifteen muhūrtas
     of the night, niśītha the eighth. Moonrise and aruṇodaya (four ghaṭikās,
     96 minutes, before sunrise) are moments, not spans.
     Returns [from, to] in minutes from the day's midnight, or null. */
  function kalaWindowOf(rule, pa, nx) {
    const sr = pa.sunrise, ss = pa.sunset;
    if (sr == null || ss == null) return null;
    const L = ss - sr, N = (nx && nx.sunrise != null ? nx.sunrise + 1440 : sr + 1440) - ss;
    switch (rule) {
      case "purvahna": return [sr, sr + L / 2];
      case "madhyahna": return [sr + 2 * L / 5, sr + 3 * L / 5];
      case "aparahna": return [sr + 3 * L / 5, sr + 4 * L / 5];
      case "sayahna": return [sr + 4 * L / 5, ss];
      case "pradosha": return [ss, ss + N / 5];
      case "nishitha": return [ss + 7 * N / 15, ss + 8 * N / 15];
      case "arunodaya": return [sr - 96, sr - 96];
      case "moonrise": {
        const m = pa.moonrise != null ? pa.moonrise : pa.moonriseNext;
        return m == null ? null : [m, m];
      }
      default: return [sr, sr];
    }
  }

  /* Which day keeps the tithi, by the rite's kāla.
     - Sunrise (udaya): the day whose sunrise the tithi holds. If it holds
       two (vṛddhi), the first; if it holds none (kṣaya), the day it begins.
     - Any other kāla: the day on which the tithi covers the kāla. If it
       covers it on two days, the day it covers more of; if it covers it
       wholly on both, the first — unless the rite's `tie` is "second",
       which takes the later of any two days that touch it.
       If it covers the kāla on neither day, the sunrise rule decides.
     The smārta ekādaśī is the sunrise rule as it stands; the vaiṣṇava one
     keeps its own aruṇodaya test (viddhaShift). */
  function pickDay(sp, rule, tie) {
    const Pa = P(), loc = REF();
    if (rule === "viddha") {
      const d = pickDay(sp, "sunrise");
      return sampradaya() === "vaishnava" ? viddhaShift(d, sp.ti) : d;
    }
    if (rule === "janmashtami") return pickDay(sp, sampradaya() === "vaishnava" ? "sunrise" : "nishitha");
    const tz = Pa.effTz(loc, civilDay(sp.start, 5.5));
    const d0 = civilDay(sp.start, tz);
    const days = [-1, 0, 1, 2].map((o) => {
      const d = addDays(d0, o);
      return { d, pa: Pa.forDay(d, loc), nx: Pa.forDay(addDays(d, 1), loc) };
    });
    const J = (d, m) => jdAtLocal(d, m, tz);
    const inT = (jd) => jd >= sp.start && jd < sp.end;
    const x2rise = (x) => (x.nx.sunrise != null ? J(addDays(x.d, 1), x.nx.sunrise) : Infinity);
    const byRise = () => {
      const held = days.filter((x) => x.pa.sunrise != null && inT(J(x.d, x.pa.sunrise)));
      if (held.length) {
        /* the smārta ekādaśī: the fast is broken in dvādaśī the next
           morning. When the ekādaśī holds a sunrise but the dvādaśī after
           it ends before the following sunrise (trisparśā), no pāraṇa in
           dvādaśī is possible from that day, and the fast is kept the day
           before. Utpannā 2028 and Pauṣa Putradā 2027 are such days. */
        const d = held[0];
        if ((sp.ti === 10 || sp.ti === 25) && sampradaya() !== "vaishnava") {
          const E = STUTI_EPHEM, dvEnd = E && E.tithiEnd(sp.end + 0.01);
          if (dvEnd && x2rise(d) > dvEnd) return addDays(d.d, -1);
        }
        return d.d;
      }
      const before = days.filter((x) => x.pa.sunrise != null && J(x.d, x.pa.sunrise) <= sp.start);
      return before.length ? before[before.length - 1].d : d0;
    };
    if (!rule || rule === "sunrise") return byRise();
    const cover = days.map((x) => {
      const w = kalaWindowOf(rule, x.pa, x.nx);
      if (!w) return 0;
      const a = J(x.d, w[0]), b = J(x.d, w[1]);
      if (b <= a) return inT(a) ? 1 : 0;
      const lo = Math.max(a, sp.start), hi = Math.min(b, sp.end);
      return hi > lo ? (hi - lo) / (b - a) : 0;
    });
    const hits = days.map((x, i) => ({ d: x.d, c: cover[i] })).filter((h) => h.c > 0);
    if (!hits.length) return byRise();
    if (hits.length === 1) return hits[0].d;
    /* a rite whose own rule names the later day when the tithi touches the
       kāla on both (Kalki Jayantī: Drik 18 Aug 2026, though more of the
       sāyāhna falls on the 17th) says so with tie: "second" */
    if (tie === "second") return hits[hits.length - 1].d;
    const full = hits.filter((h) => h.c >= 0.999);
    if (full.length > 1) return full[0].d;
    return hits.reduce((a, b) => (b.c > a.c ? b : a)).d;
  }

  /* ---------- which day a vrata is kept on ----------
     A tithi is not a day; it is a span of nineteen to twenty-six hours
     that straddles sunrises. Most vratas take the day at whose SUNRISE
     the tithi is current, but not all — Gaṇeśa Caturthī wants it at
     madhyāhna, Śivarātri at niśītha, Dīpāvalī at pradoṣa. Getting this
     wrong is worth exactly one day, which is the error it produces. */
  const jdAtLocal = (date, minutes, tz) =>
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000 + 2440587.5 + minutes / 1440 - tz / 24;

  /* ---------- where the traditions part ----------
     Vaiṣṇavas will not keep an ekādaśī that daśamī still touches at
     aruṇodaya — the fast moves to dvādaśī. Smārtas take the ekādaśī
     prevailing at sunrise as it stands. Janmāṣṭamī divides the same way:
     Smārtas by aṣṭamī at niśītha, Vaiṣṇavas by aṣṭamī at sunrise. This is
     a genuine disagreement between schools, not an error in either. */
  const sampradaya = () => (typeof sampradaya__global === "function" ? sampradaya__global() : "smarta");
  /* whether the reciter keeps the southern (Deccan) dates: a Settings pick
     when made, else the chosen place — south of the Vindhyas, ~21.5°N */
  function southern() {
    try {
      const pref = STUTI_PREFS && STUTI_PREFS.get().tradition;
      if (pref === "south") return true;
      if (pref === "north") return false;
      const LOC = STUTI_LOC, LOCS = P().locations;
      const id = LOC && LOC.getLocId();
      const loc = (id === "detected" && LOC.getDetected()) || LOCS.find((l) => l.id === id) || LOCS[0];
      return loc.lat < 21.5;
    } catch (e) { return true; }
  }

  function viddhaShift(base, ti) {
    if (sampradaya() !== "vaishnava") return base;
    const Pa = P(), loc = REF(), E = STUTI_EPHEM;
    const pa = Pa.forDay(base, loc);
    if (!E || pa.sunrise == null || pa.jdRef == null) return base;
    const arunodaya = pa.jdRef - 96 / 1440;          // 96 minutes before sunrise
    const before = Math.floor(E.elong(arunodaya) / 12);
    if (before === ti) return base;                   // ekādaśī already running
    return new Date(base.getFullYear(), base.getMonth(), base.getDate() + 1);
  }

  function governed(base, ti, rule) {
    if (rule === "viddha") return viddhaShift(base, ti);
    if (rule === "janmashtami") {
      const nis = governed(base, ti, "nishitha");
      return sampradaya() === "vaishnava" ? governed(base, ti, "sunrise") : nis;
    }
    if (!rule || rule === "sunrise") return base;
    const E = STUTI_EPHEM, Pa = P(), loc = REF();
    if (!E) return base;
    /* The span wanted is tithi `ti`'s own, which is NOT necessarily the one
       holding the base day's sunrise — a pradoṣa trayodaśī often begins after
       it. Deriving the span from the base day's sunrise made the test compare
       against the wrong tithi entirely, and returned a day early. */
    const anchor = Pa.forDay(base, loc).jdRef;
    if (anchor == null) return base;
    let start = null, end = null;
    for (const probe of [anchor, anchor + 0.5, anchor + 1, anchor - 0.5]) {
      if (Math.floor(E.elong(probe) / 12) !== ti) continue;
      start = E.tithiStart(probe); end = E.tithiEnd(probe);
      break;
    }
    if (start == null || end == null) return base;
    const tz = Pa.effTz(loc, base);
    for (const off of [-1, 0, 1, 2]) {
      const day = new Date(base.getFullYear(), base.getMonth(), base.getDate() + off);
      const pa = Pa.forDay(day, loc);
      if (pa.sunrise == null || pa.sunset == null) continue;
      let mins;
      if (rule === "madhyahna") mins = (pa.sunrise + pa.sunset) / 2;
      else if (rule === "aparahna") mins = pa.sunrise + (pa.sunset - pa.sunrise) * 0.7;   // the fourth fifth of daylight — śrāddha's hour
      else if (rule === "pradosha") mins = pa.sunset;
      else if (rule === "nishitha") mins = 1440;          // the night that follows
      else mins = pa.sunrise;
      const jd = jdAtLocal(day, mins, tz);
      if (jd >= start && jd <= end) return day;
    }
    return base;
  }

  const dayKey = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

  /* the Friday strictly before a given date — when Śrāvaṇa Pūrṇimā itself
     falls on a Friday, the vrata is kept the Friday preceding it */
  const fridayBefore = (d) => { const x = new Date(d); do { x.setDate(x.getDate() - 1); } while (x.getDay() !== 5); return x; };

  const vratas = [
    /* ---------------------------------------------------------- */
    {
      id: "ganesha-chaturthi", deity: "ganesha", vidhiText: "vinayaka-vrata-vidhi",
      name: { roman: "Gaṇeśa Caturthī", deva: "गणेश चतुर्थी", tel: "గణేశ చతుర్థి" },
      rule: { roman: "Bhādrapada · Śukla Caturthī", deva: "भाद्रपद शुक्ल चतुर्थी", tel: "భాద్రపద శుక్ల చతుర్థి" },
      find: (y) => lunar(y, MASA.bhadrapada, T.caturthi, "madhyahna"), kala: "madhyahna",
      duration: { roman: "One day, or one to eleven days of installation", tel: "ఒక రోజు, లేదా ఒకటి నుండి పదకొండు రోజుల ప్రతిష్ఠ" },
      tagline: { roman: "The birth of Gaṇeśa — clay, not stone; welcomed as a guest and sent home to the water.",
                 tel: "గణేశుని పుట్టినరోజు. రాతి విగ్రహం కాదు, మట్టి విగ్రహం. అతిథిలా ఇంటికి పిలిచి, తిరిగి నీటిలోకి సాగనంపుతాం." },
      who: { roman: "Kept by the whole household; the eldest usually takes the saṅkalpa.",
             tel: "ఇంటిల్లిపాదీ కలిసి చేస్తారు. సంకల్పం సాధారణంగా ఇంట్లో పెద్దవారు తీసుకుంటారు." },
      significance: [
        { roman: "Gaṇeśa is invoked first in every rite, so his own festival opens the ritual year in Bhādrapada.", tel: "ఏ పని మొదలుపెట్టినా ముందు గణేశుణ్ణే పూజిస్తాం. అందుకే భాద్రపదంలో ఆయన పండుగతోనే పండుగల ఏడాది మొదలవుతుంది." },
        { roman: "The mūrti is of unbaked clay by design — it is made, worshipped, and dissolved, the whole festival a lesson in holding lightly.", tel: "విగ్రహాన్ని కాల్చని మట్టితోనే చేయాలి. చేసి, పూజించి, నీటిలో కరిగిస్తాం. దేన్నీ గట్టిగా పట్టుకోకూడదని ఈ పండుగ నేర్పుతుంది." },
        { roman: "The moon is not to be looked at on this night — the mithyā-doṣa of Syamantaka; if seen, the Syamantaka story is read as remedy.", tel: "ఈ రాత్రి చంద్రుణ్ణి చూడకూడదు, చూస్తే నీలాపనిందలు వస్తాయి. పొరపాటున చూస్తే స్యమంతక కథ చదువుకోవాలి." },
      ],
      timeline: [
        { t: { roman: "Before the day", tel: "ముందు రోజు" }, d: { roman: "Bring home a clay mūrti, patrī (the twenty-one leaves), and the makings of the maṇḍapa.", tel: "మట్టి మూర్తి, పత్రి (ఇరవై ఒక్క పత్రాలు), మండప సామగ్రి ఇంటికి తెచ్చుకోవాలి." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Bathe, decorate the maṇḍapa, and install the mūrti facing east. Caturthī forenoon is the preferred hour.", tel: "స్నానం చేసి, మండపం అలంకరించి, విగ్రహాన్ని తూర్పు ముఖంగా పెట్టాలి. చతుర్థి నాడు మధ్యాహ్నంలోపు చేయడం మంచిది." } },
        { t: { roman: "Pūjā", tel: "పూజ" }, d: { roman: "Prāṇa-pratiṣṭhā, ṣoḍaśopacāra, patrī-pūjā with the twenty-one leaves, then the twenty-one modakas.", tel: "ప్రాణప్రతిష్ఠ, షోడశోపచార పూజ చేసి, ఇరవై ఒక్క పత్రాలతో పత్రిపూజ చేయాలి. తరువాత ఇరవై ఒక్క మోదకాలు నివేదించాలి." } },
        { t: { roman: "Visarjana", tel: "విసర్జన" }, d: { roman: "On day one, three, five, seven or eleven — take leave with ārati and immerse in clean water.", tel: "ఒకటి, మూడు, ఐదు, ఏడు లేదా పదకొండో రోజున హారతి ఇచ్చి, శుభ్రమైన నీటిలో నిమజ్జనం చేయాలి." } },
      ],
      samagri: [
        { roman: "Clay Gaṇeśa mūrti (unbaked, undyed)", tel: "మట్టి గణేశ మూర్తి (కాల్చనిది, రంగులేనిది)" },
        { roman: "Patrī — the twenty-one leaves (garika, mācipatri, bilva, tulasi, jājikāya…)", tel: "పత్రి — ఇరవై ఒక్క పత్రాలు (గరిక, మాచీపత్రి, బిల్వం, తులసి, జాజికాయ…)" },
        { roman: "Garika (dūrvā) grass — twenty-one blades, tied in threes", tel: "గరిక (దూర్వ) — ఇరవై ఒక్క రెమ్మలు, మూడేసి చొప్పున కట్టి" },
        { roman: "Modaka or undrāḷḷu — twenty-one", tel: "మోదకాలు లేదా ఉండ్రాళ్ళు — ఇరవై ఒక్కటి" },
        { roman: "Banana stalks and mango leaves for the maṇḍapa", tel: "మండపానికి అరటి బోదెలు, మామిడి ఆకులు" },
        { roman: "Turmeric, kumkum, akṣata, sandal paste", tel: "పసుపు, కుంకుమ, అక్షతలు, గంధం" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
        { roman: "Coconut, betel leaves and nuts, fruit, jaggery", tel: "కొబ్బరికాయ, తమలపాకులు, వక్కలు, పండ్లు, బెల్లం" },
        { roman: "Dhūpa, dīpa, ghee, camphor, cotton wicks", tel: "ధూపం, దీపం, నెయ్యి, కర్పూరం, వత్తులు" },
        { roman: "Kalaśa, new cloth, a small bell", tel: "కలశం, కొత్త వస్త్రం, చిన్న గంట" },
      ],
      patri: [
        { roman: "Sumukhāya — mācīpatram, davanam", tel: "సుముఖాయ — మాచీపత్రం, దవనం" },
        { roman: "Gaṇādhipāya — bṛhatīpatram, vākuḍu", tel: "గణాధిపాయ — బృహతీపత్రం, వాకుడు" },
        { roman: "Umāputrāya — bilvapatram, māredu", tel: "ఉమాపుత్రాయ — బిల్వపత్రం, మారేడు" },
        { roman: "Gajānanāya — dūrvāyugmam, garika", tel: "గజాననాయ — దూర్వాయుగ్మం, గరిక" },
        { roman: "Harasūnave — dattūrapatram, ummetta", tel: "హరసూనవే — దత్తూరపత్రం, ఉమ్మెత్త" },
        { roman: "Lambodarāya — badarīpatram, regu", tel: "లంబోదరాయ — బదరీపత్రం, రేగు" },
        { roman: "Guhāgrajāya — apāmārgapatram, uttareṇi", tel: "గుహాగ్రజాయ — అపామార్గపత్రం, ఉత్తరేణి" },
        { roman: "Gajakarṇāya — tulasīpatram", tel: "గజకర్ణాయ — తులసీపత్రం" },
        { roman: "Ekadantāya — cūtapatram, māmiḍi", tel: "ఏకదంతాయ — చూతపత్రం, మామిడి" },
        { roman: "Vikaṭāya — karavīrapatram, ganneru", tel: "వికటాయ — కరవీరపత్రం, గన్నేరు" },
        { roman: "Bhinnadantāya — viṣṇukrāntapatram", tel: "భిన్నదంతాయ — విష్ణుక్రాంతపత్రం" },
        { roman: "Vaṭave — dāḍimīpatram, dānimma", tel: "వటవే — దాడిమీపత్రం, దానిమ్మ" },
        { roman: "Sarveśvarāya — devadārupatram", tel: "సర్వేశ్వరాయ — దేవదారుపత్రం" },
        { roman: "Phālacandrāya — maruvakapatram, maruvam", tel: "ఫాలచంద్రాయ — మరువకపత్రం, మరువం" },
        { roman: "Herambāya — sindhuvārapatram, vāvili", tel: "హేరంబాయ — సింధువారపత్రం, వావిలి" },
        { roman: "Śūrpakarṇāya — jājīpatram, jāji", tel: "శూర్పకర్ణాయ — జాజీపత్రం, జాజి" },
        { roman: "Surāgrajāya — gaṇḍakīpatram, devakāñcanam", tel: "సురాగ్రజాయ — గండకీపత్రం, దేవకాంచనం" },
        { roman: "Ibhavaktrāya — śamīpatram, jammi", tel: "ఇభవక్త్రాయ — శమీపత్రం, జమ్మి" },
        { roman: "Vināyakāya — aśvatthapatram, rāvi", tel: "వినాయకాయ — అశ్వత్థపత్రం, రావి" },
        { roman: "Surasevitāya — arjunapatram, maddi", tel: "సురసేవితాయ — అర్జునపత్రం, మద్ది" },
        { roman: "Kapilāya — arkapatram, jillēḍu", tel: "కపిలాయ — అర్కపత్రం, జిల్లేడు" },
      ],
      pushpa: [
        { roman: "Pañcāsya Gaṇapati — punnāga", tel: "పంచాస్య గణపతి — పున్నాగ" },
        { roman: "Mahā Gaṇapati — mandāra", tel: "మహా గణపతి — మందార" },
        { roman: "Dhīra Gaṇapati — dāḍimī", tel: "ధీర గణపతి — దాడిమీ" },
        { roman: "Viṣvaksena Gaṇapati — vakula", tel: "విష్వక్సేన గణపతి — వకుళ" },
        { roman: "Āmoda Gaṇapati — amṛṇāla, tāmara", tel: "ఆమోద గణపతి — అమృణాళ, తామర" },
        { roman: "Pramatha Gaṇapati — pāṭalī", tel: "ప్రమథ గణపతి — పాటలీ" },
        { roman: "Rudra Gaṇapati — droṇa", tel: "రుద్ర గణపతి — ద్రోణ" },
        { roman: "Vidyā Gaṇapati — dhattūra", tel: "విద్యా గణపతి — ధత్తూర" },
        { roman: "Vighna Gaṇapati — campaka", tel: "విఘ్న గణపతి — చంపక" },
        { roman: "Durita Gaṇapati — rasāla", tel: "దురిత గణపతి — రసాల" },
        { roman: "Kāmitārthaprada Gaṇapati — ketakī", tel: "కామితార్థప్రద గణపతి — కేతకీ" },
        { roman: "Sammoha Gaṇapati — mādhavī", tel: "సమ్మోహ గణపతి — మాధవీ" },
        { roman: "Viṣṇu Gaṇapati — śamyāka", tel: "విష్ణు గణపతి — శమ్యాక" },
        { roman: "Īśa Gaṇapati — arka", tel: "ఈశ గణపతి — అర్క" },
        { roman: "Gajāsya Gaṇapati — kalhāra", tel: "గజాస్య గణపతి — కల్హార" },
        { roman: "Sarvasiddhi Gaṇapati — sevantikā", tel: "సర్వసిద్ధి గణపతి — సేవంతికా" },
        { roman: "Vīra Gaṇapati — bilva", tel: "వీర గణపతి — బిల్వ" },
        { roman: "Kandarpa Gaṇapati — karavīra", tel: "కందర్ప గణపతి — కరవీర" },
        { roman: "Ucchiṣṭha Gaṇapati — kunda", tel: "ఉచ్ఛిష్ఠ గణపతి — కుంద" },
        { roman: "Brahma Gaṇapati — pārijāta", tel: "బ్రహ్మ గణపతి — పారిజాత" },
        { roman: "Jñāna Gaṇapati — jātī", tel: "జ్ఞాన గణపతి — జాతీ" },
      ],
      durva: [
        { roman: "Gaṇādhipāya", tel: "గణాధిపాయ" },
        { roman: "Pāśāṅkuśadharāya", tel: "పాశాంకుశధరాయ" },
        { roman: "Ākhuvāhanāya", tel: "ఆఖువాహనాయ" },
        { roman: "Vināyakāya", tel: "వినాయకాయ" },
        { roman: "Īśaputrāya", tel: "ఈశపుత్రాయ" },
        { roman: "Sarvasiddhipradāya", tel: "సర్వసిద్ధిప్రదాయ" },
        { roman: "Ekadantāya", tel: "ఏకదంతాయ" },
        { roman: "Ibhavaktrāya", tel: "ఇభవక్త్రాయ" },
        { roman: "Mūṣakavāhanāya", tel: "మూషకవాహనాయ" },
        { roman: "Kumāragurave", tel: "కుమారగురవే" },
        { roman: "Kapilavarṇāya", tel: "కపిలవర్ణాయ" },
        { roman: "Brahmacāriṇe", tel: "బ్రహ్మచారిణే" },
        { roman: "Modakahastāya", tel: "మోదకహస్తాయ" },
        { roman: "Suraśreṣṭhāya", tel: "సురశ్రేష్ఠాయ" },
        { roman: "Gajanāsikāya", tel: "గజనాసికాయ" },
        { roman: "Kapitthaphalapriyāya", tel: "కపిత్థఫలప్రియాయ" },
        { roman: "Gajamukhāya", tel: "గజముఖాయ" },
        { roman: "Suprasannāya", tel: "సుప్రసన్నాయ" },
        { roman: "Surāgrajāya", tel: "సురాగ్రజాయ" },
        { roman: "Umāputrāya", tel: "ఉమాపుత్రాయ" },
        { roman: "Skandapriyāya", tel: "స్కందప్రియాయ" },
      ],
      patriNote: { roman: "Each leaf, each flower and each pair of dūrvā is offered under a name of its own. Tulasī stands among the leaves: it is offered to Gaṇeśa on this day alone, and on no other.", tel: "ప్రతి పత్రం, ప్రతి పుష్పం, ప్రతి దూర్వాయుగ్మం ఒకొక్క నామంతో సమర్పిస్తారు. పత్రాలలో తులసి కూడా ఉంది. గణేశునికి ఈ ఒక్క రోజున మాత్రమే తులసి సమర్పిస్తారు, మరే రోజునా సమర్పించరు." },
      vidhi: [
        { step: { roman: "Saṅkalpa", tel: "సంకల్పం" }, detail: { roman: "Seated facing east, state the year, māsa, pakṣa, tithi, your gotra and nāma, and the vow being kept.", tel: "తూర్పు ముఖంగా కూర్చుని సంవత్సరం, మాసం, పక్షం, తిథి, గోత్రనామాలు, చేయబోయే వ్రతం చెప్పుకోవాలి." } },
        { step: { roman: "Kalaśa & Prāṇa-pratiṣṭhā", tel: "కలశం, ప్రాణప్రతిష్ఠ" }, detail: { roman: "Establish the kalaśa, then invoke the living presence into the clay with the prāṇa-pratiṣṭhā mantra.", tel: "కలశ స్థాపన చేసి, ప్రాణప్రతిష్ఠ మంత్రంతో మట్టిలో చైతన్యాన్ని ఆవాహన చేయాలి." } },
        { step: { roman: "Ṣoḍaśopacāra", tel: "షోడశోపచారం" }, detail: { roman: "The sixteen services — āvāhana through to namaskāra — offering water, cloth, sandal, akṣata, flowers.", tel: "ఆవాహన మొదలు నమస్కారం వరకు పదహారు ఉపచారాలు చేయాలి. నీరు, వస్త్రం, గంధం, అక్షతలు, పుష్పాలు సమర్పించాలి." } },
        { step: { roman: "Patrī pūjā", tel: "పత్రీ పూజ" }, detail: { roman: "Offer the twenty-one leaves one by one with the twenty-one names; garika above all, which Gaṇeśa favours.", tel: "ఇరవై ఒక్క నామాలతో ఇరవై ఒక్క పత్రాలు ఒక్కొక్కటిగా సమర్పించాలి. అన్నిటికన్నా గరిక గణేశునికి ప్రియం." } },
        { step: { roman: "Naivedya", tel: "నైవేద్యం" }, detail: { roman: "Twenty-one modakas, offered with the right hand covered by the left.", tel: "ఇరవై ఒక్క మోదకాలు, కుడిచేతిని ఎడమచేతితో ఆనించి సమర్పించాలి." } },
        { step: { roman: "Kathā & Ārati", tel: "కథ, హారతి" }, detail: { roman: "Read the Syamantaka story, then the ārati; distribute prasāda to everyone present.", tel: "స్యమంతక కథ చదివి, హారతి ఇచ్చి, అందరికీ ప్రసాదం పంచాలి." } },
        { step: { roman: "Udvāsana", tel: "ఉద్వాసన" }, detail: { roman: "On the closing day, ask leave formally before immersing — the guest is seen off, not discarded.", tel: "చివరి రోజు నిమజ్జనానికి ముందు ఉద్వాసన చెప్పాలి. ఇది అతిథిని సాగనంపడం, వదిలేయడం కాదు." } },
      ],
      naivedya: [
        { item: { roman: "Panakam & vaḍapappu", tel: "పానకం, వడపప్పు" }, note: { roman: "Jaggery water and soaked moong — offered in every household before the rest.", tel: "బెల్లం నీరు, నానబెట్టిన పెసరపప్పు ప్రతి ఇంటిలో అన్నిటికన్నా ముందు సమర్పిస్తారు." } },
        { item: { roman: "Modaka / undrāḷḷu", tel: "మోదకం / ఉండ్రాళ్ళు" }, note: { roman: "Twenty-one, steamed, with a jaggery-coconut filling.", tel: "ఇరవై ఒక్కటి ఆవిరిపై ఉడికించాలి. లోపల బెల్లం, కొబ్బరి పూరణం పెట్టాలి." } },
        { item: { roman: "Fruit and jaggery", tel: "పండ్లు, బెల్లం" }, note: { roman: "Banana above all; no strong-smelling fruit.", tel: "ముఖ్యంగా అరటిపండు సమర్పిస్తారు. ఘాటైన వాసన గల పండ్లు పెట్టకూడదు." } },
      ],
      stotras: [{ deity: "ganesha", m: "vakratu" }, { deity: "ganesha", m: "atharva" }, { deity: "ganesha", m: "pancaratn" }, { deity: "ganesha", m: "sahasranama" }],
      dos: [
        { roman: "Use unbaked clay and immerse in clean water — a plaster mūrti poisons the tank it goes into.", tel: "కాల్చని మట్టి విగ్రహాన్నే వాడాలి, శుభ్రమైన నీటిలోనే నిమజ్జనం చేయాలి. ప్లాస్టర్ విగ్రహం నీటిని విషంగా మారుస్తుంది." },
        { roman: "Keep the lamp lit for as long as the mūrti is installed.", tel: "మూర్తి ఉన్నంతకాలం దీపం వెలుగుతూ ఉండాలి." },
        { roman: "Feed whoever comes — the festival is measured by the guests fed, not the mūrti's height.", tel: "వచ్చినవారికి భోజనం పెట్టాలి. పండుగ గొప్పతనం విగ్రహం ఎత్తులో లేదు, అతిథులను ఆదరించడంలో ఉంది." },
      ],
      donts: [
        { roman: "Do not look at the moon on Caturthī night; if you do, read the Syamantaka kathā.", tel: "చతుర్థి రాత్రి చంద్రుణ్ణి చూడకూడదు. చూస్తే స్యమంతక కథ చదవాలి." },
        { roman: "Do not offer tulasī to Gaṇeśa — it is withheld from him alone.", tel: "గణేశునికి తులసి పెట్టకూడదు. ఈ నిషేధం ఆయనకు మాత్రమే." },
        { roman: "Do not leave the mūrti installed past the day you vowed.", tel: "సంకల్పించిన రోజుల కన్నా ఎక్కువ రోజులు విగ్రహాన్ని ఉంచకూడదు." },
      ],
      source: { roman: "Following common Telugu and Marathi household practice; the patrī list and modaka count vary by family.", tel: "సాధారణ తెలుగు, మరాఠీ గృహాచారం ప్రకారం ఇక్కడ చెప్పాము. పత్రి జాబితా, మోదకాల సంఖ్య కుటుంబాన్ని బట్టి మారుతాయి." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "varalakshmi", deity: "devi", kind: "vratam",
      name: { roman: "Varalakṣmī Vratam", deva: "वरलक्ष्मी व्रतम्", tel: "వరలక్ష్మీ వ్రతం" },
      rule: { roman: "Śrāvaṇa · the Friday before Pūrṇimā", deva: "श्रावण, पूर्णिमा से पूर्व शुक्रवार", tel: "శ్రావణ పౌర్ణమికి ముందు శుక్రవారం" },
      find: (y) => { const p = lunar(y, MASA.shravana, T.purnima); return p ? fridayBefore(p) : null; },
      duration: { roman: "Forenoon, before noon", tel: "ఉదయం పూట, మధ్యాహ్నానికి ముందు" },
      tagline: { roman: "Lakṣmī who grants boons — kept by married women for the well-being of the household.",
                 tel: "కోరిన వరాలిచ్చే లక్ష్మి. ఇంటి క్షేమం కోసం ముత్తైదువులు చేసే వ్రతం." },
      who: { roman: "Kept by sumaṅgalis; widely observed across Andhra, Telangana, Karnataka and Tamil Nadu.",
             tel: "ముత్తైదువులు చేస్తారు. ఆంధ్ర, తెలంగాణ, కర్ణాటక, తమిళనాడులలో ఎక్కువగా చేస్తారు." },
      significance: [
        { roman: "Śiva taught this vrata to Pārvatī as the surest household observance for prosperity and a long marriage.", tel: "ఇంటి క్షేమం కోసం, కలకాలం సుమంగళిగా ఉండటం కోసం శివుడు పార్వతికి చెప్పిన వ్రతం ఇది." },
        { roman: "Worshipping Varalakṣmī is held to equal worship of all eight Lakṣmīs at once — Dhana, Dhānya, Dhairya and the rest.", tel: "వరలక్ష్మిని పూజిస్తే ధనలక్ష్మి, ధాన్యలక్ష్మి, ధైర్యలక్ష్మి మొదలైన అష్టలక్ష్ములను ఒకేసారి పూజించినట్టే." },
        { roman: "The kalaśa is dressed as the goddess herself — face, jewels, sari — so the household worships a guest, not a symbol.", tel: "కలశాన్నే అమ్మవారిగా అలంకరిస్తారు. ముఖం పెట్టి, నగలు వేసి, చీర కడతారు. ఆమెను గుర్తుగా కాదు, ఇంటికి వచ్చిన అతిథిగా పూజిస్తారు." },
      ],
      timeline: [
        { t: { roman: "The day before", tel: "ముందు రోజు" }, d: { roman: "Clean the house, gather the samagri, soak the nine grains, prepare the toraṃ threads.", tel: "ఇల్లు శుభ్రం చేసి, సామగ్రి సిద్ధం చేసుకోవాలి. నవధాన్యాలు నానబెట్టి, తోరాలు తయారు చేసుకోవాలి." } },
        { t: { roman: "Before sunrise", tel: "సూర్యోదయానికి ముందు" }, d: { roman: "Bathe, wear a new or clean sari, draw the muggu and set the pīṭha facing east.", tel: "స్నానం చేసి, కొత్త చీర గానీ ఉతికిన చీర గానీ కట్టుకోవాలి. ముగ్గు వేసి, తూర్పు ముఖంగా పీఠం పెట్టాలి." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Establish and dress the kalaśa, then the pūjā and the kathā — completed before noon.", tel: "కలశం పెట్టి, అలంకరించి, పూజ చేసి, కథ చదవాలి. ఇదంతా మధ్యాహ్నంలోపు పూర్తి కావాలి." } },
        { t: { roman: "Afterwards", tel: "తరువాత" }, d: { roman: "Tie the toraṃ, give tāmbūlam to the sumaṅgalis invited, and eat only after they have.", tel: "తోరం కట్టుకుని, పిలిచిన ముత్తైదువులకు తాంబూలం ఇవ్వాలి. ఆ తరువాతే భోజనం చేయాలి." } },
      ],
      samagri: [
        { roman: "Kalaśa (silver, brass or copper) with rice, a coin and a whole betel nut", tel: "కలశం (వెండి, ఇత్తడి లేదా రాగి) — బియ్యం, నాణెం, పోకచెక్క" },
        { roman: "A Lakṣmī face (mukhavaṭa) or framed picture for the kalaśa", tel: "కలశానికి లక్ష్మీ ముఖవట లేదా పటం" },
        { roman: "New sari and blouse piece, bangles, jewellery to dress the kalaśa", tel: "కలశ అలంకరణకు కొత్త చీర, రవికె గుడ్డ, గాజులు, నగలు" },
        { roman: "Toraṃ — nine-strand thread with nine knots, one per woman", tel: "తోరం — తొమ్మిది పోగుల దారం, తొమ్మిది ముడులు, ఒక్కొక్కరికి ఒకటి" },
        { roman: "Mango leaves, coconut, banana stalks, lotus or any fragrant flowers", tel: "మామిడాకులు, కొబ్బరికాయ, అరటి బోదెలు, తామర లేదా సువాసన పూలు" },
        { roman: "Turmeric, kumkum, akṣata, sandal, camphor, ghee lamps", tel: "పసుపు, కుంకుమ, అక్షతలు, గంధం, కర్పూరం, నేతి దీపాలు" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
        { roman: "Nine grains (navadhānya), rice, jaggery", tel: "నవధాన్యాలు, బియ్యం, బెల్లం" },
        { roman: "Tāmbūlam trays for the invited sumaṅgalis", tel: "పిలిచిన ముత్తైదువులకు తాంబూలం పళ్ళెములు" },
      ],
      vidhi: [
        { step: { roman: "Saṅkalpa", tel: "సంకల్పం" }, detail: { roman: "Take the vow naming the household and its well-being, seated before the pīṭha.", tel: "పీఠం ముందు కూర్చుని ఇంటిని, దాని క్షేమాన్ని పేర్కొంటూ సంకల్పం చెప్పాలి." } },
        { step: { roman: "Gaṇeśa pūjā", tel: "గణేశ పూజ" }, detail: { roman: "Worship Gaṇeśa first with turmeric, so the rite runs without obstruction.", tel: "విఘ్నం రాకుండా ముందుగా పసుపు గణపతిని పూజించాలి." } },
        { step: { roman: "Kalaśa sthāpana", tel: "కలశ స్థాపన" }, detail: { roman: "Fill the kalaśa, set mango leaves and coconut, fix the face, and dress it as the goddess.", tel: "కలశం నింపి, మామిడాకులు, కొబ్బరికాయ ఉంచి, ముఖవట అమర్చి అమ్మవారిలా అలంకరించాలి." } },
        { step: { roman: "Āvāhana & ṣoḍaśopacāra", tel: "ఆవాహన, షోడశోపచారం" }, detail: { roman: "Invoke Varalakṣmī and offer the sixteen services, with the aṣṭottara throughout.", tel: "వరలక్ష్మిని ఆవాహన చేసి, అష్టోత్తరంతో పదహారు ఉపచారాలు సమర్పించాలి." } },
        { step: { roman: "Toraṃ pūjā & binding", tel: "తోరపూజ, ధారణ" }, detail: { roman: "Worship the toraṃ at the kalaśa, then tie it on the right wrist of each woman keeping the vrata.", tel: "తోరాన్ని కలశం వద్ద పూజించి, వ్రతం చేసే ప్రతి స్త్రీ కుడి మణికట్టుకు కట్టాలి." } },
        { step: { roman: "Kathā", tel: "కథ" }, detail: { roman: "Read the story of Cārumatī of Kuṇḍinapura, to whom the goddess appeared in a dream.", tel: "కుండినపుర చారుమతి కథ చదవాలి. ఆమెకు అమ్మవారు స్వప్నంలో దర్శనమిచ్చారు." } },
        { step: { roman: "Ārati & tāmbūlam", tel: "హారతి, తాంబూలం" }, detail: { roman: "Conclude with ārati, then give tāmbūlam and kumkum to the sumaṅgalis before eating.", tel: "హారతితో ముగించి, భోజనానికి ముందు ముత్తైదువులకు తాంబూలం, కుంకుమ ఇవ్వాలి." } },
      ],
      naivedya: [
        { item: { roman: "Panakam & vaḍapappu", tel: "పానకం, వడపప్పు" }, note: { roman: "Jaggery water and soaked moong — offered in every household before the rest.", tel: "బెల్లం నీరు, నానబెట్టిన పెసరపప్పు ప్రతి ఇంటిలో అన్నిటికన్నా ముందు సమర్పిస్తారు." } },
        { item: { roman: "Pāyasam", tel: "పాయసం" }, note: { roman: "Rice or semiyā, in milk with jaggery.", tel: "బియ్యం లేదా సేమియాను పాలలో బెల్లం వేసి వండాలి." } },
        { item: { roman: "Pulihora and garelu", tel: "పులిహోర, గారెలు" }, note: { roman: "The standard pair for a Lakṣmī pūjā.", tel: "లక్ష్మీ పూజలో ఈ రెండూ కలిపే సమర్పిస్తారు." } },
        { item: { roman: "Nine kinds of fruit", tel: "తొమ్మిది రకాల పండ్లు" }, note: { roman: "With jaggery and soaked moong.", tel: "బెల్లం, నానబెట్టిన పెసరపప్పు కలిపి చేయాలి." } },
      ],
      stotras: [{ deity: "devi", m: "kanakadhara" }, { deity: "devi", m: "sri suktam" }, { deity: "devi", m: "mahalaksmi" }, { deity: "devi", m: "laksmi astottara" }],
      dos: [
        { roman: "Complete the pūjā before noon; the forenoon is the vrata's hour.", tel: "మధ్యాహ్నంలోపే పూజ పూర్తి చేయాలి. ఉదయం పూటే వ్రతానికి సరైన సమయం." },
        { roman: "Keep the toraṃ on until the next Varalakṣmī, or at least the Śrāvaṇa month out.", tel: "తోరాన్ని మళ్ళీ వరలక్ష్మి వ్రతం వచ్చేవరకు, కనీసం శ్రావణమాసం అయిపోయేవరకు ఉంచుకోవాలి." },
        { roman: "Invite at least two sumaṅgalis and send them off with tāmbūlam.", tel: "కనీసం ఇద్దరు ముత్తైదువులను పిలిచి, తాంబూలం ఇచ్చి పంపాలి." },
      ],
      donts: [
        { roman: "Do not eat before the pūjā and the tāmbūlam are done.", tel: "పూజ, తాంబూలం అయ్యేవరకు భోజనం చేయకూడదు." },
        { roman: "Do not use a cracked or chipped kalaśa.", tel: "పగిలిన కలశం గానీ, బీటలు వారిన కలశం గానీ వాడకూడదు." },
        { roman: "Do not dismantle the kalaśa the same day — keep it at least till the next morning.", tel: "కలశాన్ని అదే రోజు తీసేయకూడదు. కనీసం మర్నాడు ఉదయం వరకు ఉంచాలి." },
      ],
      source: { roman: "Follows Telugu smārta household practice; Tamil and Kannada families differ in the toraṃ and the kathā read.", tel: "తెలుగు స్మార్త గృహాచారం ప్రకారం ఇక్కడ చెప్పాము. తమిళ, కన్నడ కుటుంబాలలో తోరం, కథ భిన్నంగా ఉంటాయి." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "satyanarayana", deity: "vishnu", kind: "vratam", optional: true,
      name: { roman: "Satyanārāyaṇa Vratam", deva: "सत्यनारायण व्रतम्", tel: "సత్యనారాయణ వ్రతం" },
      rule: { roman: "Any Pūrṇimā — Kārtika and Vaiśākha most favoured", deva: "किसी भी पूर्णिमा को", tel: "ఏ పౌర్ణమి నాడైనా — కార్తిక, వైశాఖ శ్రేష్ఠం" },
      /* Any pūrṇimā, so the question is simply "when is the next one" — which
         the ephemeris answers directly, without scanning a solar month. */
      find: (y, m) => P().nextTithiFrom((typeof m === "number") ? new Date(y, m, 1) : new Date(), T.purnima, REF()),
      everyMonth: true,
      duration: { roman: "Half a day · forenoon to evening", tel: "సగం రోజు · పూర్వాహ్ణం నుండి సాయంత్రం" },
      tagline: { roman: "The vow to Viṣṇu as truth itself — kept on a wish fulfilled, a new home, a marriage.",
                 tel: "సత్యస్వరూపుడైన విష్ణువుకు చేసే వ్రతం. కోరిక తీరినప్పుడు, గృహప్రవేశానికి, పెళ్ళికి చేస్తారు." },
      who: { roman: "Any householder, with the family present. No fast is required.", tel: "కుటుంబంతో కలిసి ఏ గృహస్థు అయినా చేయవచ్చు. ఉపవాసం అవసరం లేదు." },
      significance: [
        { roman: "The most widely kept household vrata, precisely because it asks so little — no fast, no rare samagri, only truth and the kathā.", tel: "ఇళ్ళలో అన్నిటికన్నా ఎక్కువగా చేసే వ్రతం ఇది. ఉపవాసం లేదు, దొరకని సామగ్రి లేదు. సత్యం, కథ ఉంటే చాలు." },
        { roman: "Its kathā, from the Skanda Purāṇa, runs in five chapters, each showing the fruit of keeping — or forgetting — a vow once made.", tel: "కథ స్కాంద పురాణంలోది, ఐదు అధ్యాయాలు. వ్రతాన్ని నిలుపుకుంటే ఏమవుతుందో, మరచిపోతే ఏమవుతుందో చెబుతుంది." },
        { roman: "The sapāda measure — one and a quarter of everything — is its signature: a little more than enough, never exact.", tel: "ప్రతిదీ సపాదంగా, అంటే ఒకటింబావు కొలతలో సమర్పిస్తారు. సరిగ్గా సరిపడా కాదు, కొంచెం ఎక్కువే ఇవ్వడం దీని గుర్తు." },
      ],
      timeline: [
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Bathe, clean the pūjā place, take the saṅkalpa. Many keep a light fast until the pūjā.", tel: "స్నానం చేసి, పూజ చేసే చోటు శుభ్రం చేసి, సంకల్పం చెప్పుకోవాలి. చాలామంది పూజ అయ్యేవరకు తేలికగా ఉపవాసం ఉంటారు." } },
        { t: { roman: "Evening pūjā", tel: "సాయంత్ర పూజ" }, d: { roman: "At dusk, invoke Satyanārāyaṇa on the kalaśa along with Gaṇeśa and the navagrahas.", tel: "సాయంత్రం కలశం మీద గణేశుణ్ణి, నవగ్రహాలను, సత్యనారాయణుణ్ణి ఆవాహన చేయాలి." } },
        { t: { roman: "Kathā", tel: "కథ" }, d: { roman: "Read all five chapters aloud to the gathered family — no one should leave in between.", tel: "కుటుంబమంతా వినేలా ఐదు అధ్యాయాలూ చదవాలి. మధ్యలో ఎవరూ లేచి వెళ్ళకూడదు." } },
        { t: { roman: "Conclusion", tel: "ముగింపు" }, d: { roman: "Offer the sapāda-bhakṣya, do the ārati, distribute prasāda — none should leave without it.", tel: "సపాద ప్రసాదం నివేదించి, హారతి ఇచ్చి, ప్రసాదం పంచాలి. ప్రసాదం తీసుకోకుండా ఎవరూ వెళ్ళకూడదు." } },
      ],
      samagri: [
        { roman: "Image of Satyanārāyaṇa and a kalaśa", tel: "సత్యనారాయణ పటం, కలశం" },
        { roman: "Banana stalks and leaves to frame the maṇḍapa", tel: "మండపానికి అరటి బోదెలు, ఆకులు" },
        { roman: "Sapāda (1¼) measure of rava, sugar, ghee, banana and milk", tel: "సపాద (ఒకటింబావు) కొలత — రవ్వ, పంచదార, నెయ్యి, అరటిపండ్లు, పాలు" },
        { roman: "Tulasī leaves — essential, and never omitted for Viṣṇu", tel: "తులసి దళాలు — విష్ణువుకు తప్పనిసరి" },
        { roman: "Pañcāmṛta: milk, curd, ghee, honey, sugar", tel: "పంచామృతం: పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
        { roman: "Betel leaves and nuts, coconut, fruit, flowers", tel: "తమలపాకులు, వక్కలు, కొబ్బరికాయ, పండ్లు, పూలు" },
        { roman: "Dhūpa, dīpa, camphor; the Kathā in five chapters", tel: "ధూపం, దీపం, కర్పూరం; ఐదు అధ్యాయాల కథ" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
      ],
      vidhi: [
        { step: { roman: "Saṅkalpa", tel: "సంకల్పం" }, detail: { roman: "State the day, the deity, and the wish or the thanksgiving for which the vrata is kept.", tel: "రోజు, దేవత, ఏ కోరిక లేదా కృతజ్ఞత కోసం వ్రతమో చెప్పుకోవాలి." } },
        { step: { roman: "Gaṇeśa & Navagraha", tel: "గణేశ, నవగ్రహ పూజ" }, detail: { roman: "Worship Gaṇeśa first, then the nine grahas, for an unobstructed rite.", tel: "ముందు గణేశుని, తరువాత నవగ్రహాలను పూజించాలి." } },
        { step: { roman: "Āvāhana & ṣoḍaśopacāra", tel: "ఆవాహన, షోడశోపచారం" }, detail: { roman: "Invoke Satyanārāyaṇa on the kalaśa; offer the sixteen services, tulasī with each.", tel: "కలశంపై సత్యనారాయణుణ్ణి ఆవాహన చేయాలి. ప్రతి ఉపచారంలోనూ తులసి ఉంచి పదహారు సేవలు సమర్పించాలి." } },
        { step: { roman: "Kathā śravaṇa", tel: "కథా శ్రవణం" }, detail: { roman: "Read the five chapters aloud; all present should listen from beginning to end.", tel: "ఐదు అధ్యాయాలు చదవాలి. అందరూ మొదటి నుండి చివరి వరకు వినాలి." } },
        { step: { roman: "Sapāda naivedya", tel: "సపాద నైవేద్యం" }, detail: { roman: "Offer the one-and-a-quarter measure of the rava-jaggery prasāda.", tel: "రవ్వ-బెల్లం ప్రసాదాన్ని సపాద కొలతలో సమర్పించాలి." } },
        { step: { roman: "Ārati & prasāda", tel: "హారతి, ప్రసాదం" }, detail: { roman: "Conclude with ārati; distribute prasāda to everyone, including those passing by.", tel: "హారతితో ముగించి, వచ్చినవారందరికీ ప్రసాదం పంచాలి." } },
      ],
      naivedya: [
        { item: { roman: "Panakam & vaḍapappu", tel: "పానకం, వడపప్పు" }, note: { roman: "Jaggery water and soaked moong — offered in every household before the rest.", tel: "బెల్లం నీరు, నానబెట్టిన పెసరపప్పు ప్రతి ఇంటిలో అన్నిటికన్నా ముందు సమర్పిస్తారు." } },
        { item: { roman: "Sapāda-bhakṣya", tel: "సపాద భక్ష్యం" }, note: { roman: "Rava, sugar, ghee, banana and milk, each in the one-and-a-quarter measure.", tel: "రవ్వ, పంచదార, నెయ్యి, అరటిపండు, పాలు ప్రతిదీ సపాద కొలతలో తీసుకోవాలి." } },
        { item: { roman: "Pañcāmṛta", tel: "పంచామృతం" }, note: { roman: "With tulasī set on top before offering.", tel: "సమర్పించే ముందు పైన తులసి ఉంచాలి." } },
        { item: { roman: "Fruit and betel", tel: "పండ్లు, తాంబూలం" }, note: { roman: "Banana especially — it is in the sapāda list.", tel: "ముఖ్యంగా అరటిపండు సమర్పిస్తారు. సపాద జాబితాలో అది ఉంది." } },
      ],
      stotras: [{ deity: "vishnu", m: "sahasranama" }, { deity: "vishnu", m: "madhurastakam" }, { deity: "vishnu", m: "astottara" }],
      dos: [
        { roman: "Speak only truth on the day of the vow — the deity is truth, and the vrata is named for it.", tel: "వ్రతం రోజు నిజమే మాట్లాడాలి. దేవుడే సత్యం, వ్రతానికి ఆ పేరు అందుకే." },
        { roman: "Read all five chapters; stopping short is the very fault the kathā warns of.", tel: "ఐదు అధ్యాయాలూ చదవాలి. మధ్యలో ఆపడమే కథ హెచ్చరించే దోషం." },
        { roman: "Give prasāda to everyone present, and to anyone who arrives after.", tel: "వచ్చినవారందరికీ, ఆలస్యంగా వచ్చినవారికీ ప్రసాదం ఇవ్వాలి." },
      ],
      donts: [
        { roman: "Do not omit tulasī — no offering to Viṣṇu is complete without it.", tel: "తులసి లేకుండా చేయకూడదు. తులసి లేని నైవేద్యం విష్ణువుకు పూర్తి కాదు." },
        { roman: "Do not refuse or discard the prasāda; the kathā turns on exactly that.", tel: "ప్రసాదాన్ని వద్దనకూడదు, పారేయకూడదు. కథ అంతా దాని గురించే." },
        { roman: "Do not promise the vrata and then postpone it indefinitely.", tel: "వ్రతం చేస్తానని మొక్కుకుని, ఎప్పటికీ వాయిదా వేయకూడదు." },
      ],
      source: { roman: "Skanda Purāṇa, Revā Khaṇḍa; the sapāda measure and the evening hour follow common household practice.", tel: "కథ స్కాంద పురాణంలోని రేవా ఖండంలోది. సపాద కొలత, సాయంత్ర సమయం సాధారణ గృహాచారం." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "navaratri", deity: "devi",
      parayana: { name: { roman: "Devī Māhātmyam · Saptaśatī", deva: "देवी माहात्म्यम् · सप्तशती", tel: "దేవీ మాహాత్మ్యం · సప్తశతి" }, sub: { roman: "Seven hundred verses, divided over the nine nights", deva: "सात सौ श्लोक, नौ रातों में विभाजित", tel: "ఏడు వందల శ్లోకాలు, తొమ్మిది రాత్రులకు విభజించి" } },
      name: { roman: "Śarad Navarātri", deva: "शरद नवरात्रि", tel: "శరత్ నవరాత్రి" },
      rule: { roman: "Āśvayuja · Śukla Pratipadā to Navamī", deva: "आश्विन शुक्ल प्रतिपदा से नवमी", tel: "ఆశ్వయుజ శుక్ల పాడ్యమి నుండి నవమి" },
      find: (y) => lunar(y, MASA.ashvina, T.pratipada), days: 10,
      /* to Vijayadaśamī, however many days the tithis take; each day's
         alaṅkāra follows its own sunrise tithi */
      until: (s) => onOrAfter("vijayadashami", s), lineByTithi: 0,
      /* the day's own line, for the home card while the nine nights run.
         Alaṅkāra orders differ by family; these are the Telugu smārta ones. */
      dayLines: [
        { roman: "Bāla Tripurasundarī · Śailaputrī", deva: "बाल त्रिपुरसुन्दरी · शैलपुत्री", tel: "బాలా త్రిపురసుందరి · శైలపుత్రి", mark: { roman: "Ghaṭasthāpana", deva: "घटस्थापना", tel: "ఘటస్థాపన" } },
        { roman: "Gaurī · Brahmacāriṇī", deva: "गौरी · ब्रह्मचारिणी", tel: "గౌరి · బ్రహ్మచారిణి" },
        { roman: "Gāyatrī · Candraghaṇṭā", deva: "गायत्री · चन्द्रघण्टा", tel: "గాయత్రి · చంద్రఘంట" },
        { roman: "Annapūrṇā · Kūṣmāṇḍā", deva: "अन्नपूर्णा · कूष्माण्डा", tel: "అన్నపూర్ణ · కూష్మాండ" },
        { roman: "Lalitā Tripurasundarī · Skandamātā", deva: "ललिता त्रिपुरसुन्दरी · स्कन्दमाता", tel: "లలితా త్రిపురసుందరి · స్కందమాత", mark: { roman: "Lalitā Pañcamī", deva: "ललिता पञ्चमी", tel: "లలితా పంచమి" } },
        { roman: "Sarasvatī · Kātyāyanī", deva: "सरस्वती · कात्यायनी", tel: "సరస్వతి · కాత్యాయని", mark: { roman: "Mūla nakṣatra · Sarasvatī pūjā", deva: "मूल नक्षत्र · सरस्वती पूजा", tel: "మూల నక్షత్రం · సరస్వతీ పూజ" } },
        { roman: "Mahālakṣmī · Kālarātri", deva: "महालक्ष्मी · कालरात्रि", tel: "మహాలక్ష్మి · కాలరాత్రి" },
        { roman: "Durgā · Mahāgaurī", deva: "दुर्गा · महागौरी", tel: "దుర్గ · మహాగౌరి", mark: { roman: "Durgāṣṭamī", deva: "दुर्गाष्टमी", tel: "దుర్గాష్టమి" } },
        { roman: "Mahiṣāsuramardinī · Siddhidātrī", deva: "महिषासुरमर्दिनी · सिद्धिदात्री", tel: "మహిషాసురమర్దిని · సిద్ధిదాత్రి", mark: { roman: "Mahānavamī · Āyudha pūjā", deva: "महानवमी · आयुध पूजा", tel: "మహానవమి · ఆయుధ పూజ" } },
        { roman: "Rājarājeśwarī · Vijayadaśamī", deva: "राजराजेश्वरी · विजयदशमी", tel: "రాజరాజేశ్వరి · విజయదశమి", mark: { roman: "Śamī pūjā at dusk", deva: "सायं शमी पूजा", tel: "సాయంత్రం శమీ పూజ" } },
      ],
      duration: { roman: "Nine nights, ten days with Vijayadaśamī", tel: "తొమ్మిది రాత్రులు, విజయదశమితో పది రోజులు" },
      tagline: { roman: "Nine nights to the Mother — Durgā, Lakṣmī and Sarasvatī, three nights each.",
                 tel: "అమ్మవారికి తొమ్మిది రాత్రులు చేస్తారు. మూడేసి రాత్రులు దుర్గకు, లక్ష్మికి, సరస్వతికి ఇస్తారు." },
      who: { roman: "The household together; the golu/bommala koluvu is arranged by the women.", tel: "కుటుంబమంతా చేస్తారు. బొమ్మల కొలువు ఆడవాళ్ళు పెడతారు." },
      significance: [
        { roman: "The nine nights divide in three: Durgā to destroy what obstructs, Lakṣmī to establish what sustains, Sarasvatī to reveal what liberates.", tel: "తొమ్మిది రాత్రులు మూడు భాగాలు. అడ్డంకులు తొలగించే దుర్గ, పోషించే లక్ష్మి, జ్ఞానమిచ్చే సరస్వతి." },
        { roman: "Each day the goddess is dressed and named differently — the alaṅkāra calendar differs by temple and by family.", tel: "రోజుకో అలంకారం, రోజుకో పేరుతో అమ్మవారిని పూజిస్తారు. ఇది ఆలయాన్ని బట్టి, కుటుంబాన్ని బట్టి మారుతుంది." },
        { roman: "Āyudha Pūjā on Mahānavamī honours tools and books; Vijayadaśamī is the day to begin anything.", tel: "మహానవమి నాడు పనిముట్లకు, పుస్తకాలకు ఆయుధ పూజ చేస్తారు. విజయదశమి ఏ పని మొదలుపెట్టడానికైనా మంచి రోజు." },
      ],
      timeline: [
        { t: { roman: "Before Pratipadā", tel: "పాడ్యమికి ముందు" }, d: { roman: "Clean the house, set up the golu steps, sow the navadhānya in a clay tray.", tel: "ఇల్లు శుభ్రం చేసి, కొలువు మెట్లు పెట్టి, మట్టి పళ్ళెంలో నవధాన్యాలు చల్లాలి." } },
        { t: { roman: "Day 1", tel: "మొదటి రోజు" }, d: { roman: "Ghaṭasthāpana at the auspicious hour; light the akhaṇḍa dīpa to burn all nine nights.", tel: "మంచి ముహూర్తంలో ఘటస్థాపన చేయాలి. తొమ్మిది రాత్రులూ ఆరని అఖండ దీపం పెట్టాలి." } },
        { t: { roman: "Days 1–9", tel: "1–9 రోజులు" }, d: { roman: "A different alaṅkāra and naivedya each day; kumārī pūjā and sumaṅgali invitations through the week.", tel: "రోజుకో అలంకారం, రోజుకో నైవేద్యం. కుమారీ పూజ చేసి, ముత్తైదువులను పిలవాలి." } },
        { t: { roman: "Day 9–10", tel: "9–10 రోజులు" }, d: { roman: "Āyudha Pūjā on Navamī, then Vijayadaśamī — Sarasvatī pūjā, the akṣarābhyāsa, and śamī pūjā at dusk.", tel: "నవమి నాడు ఆయుధ పూజ. విజయదశమి నాడు సరస్వతీ పూజ, అక్షరాభ్యాసం, సాయంత్రం శమీ పూజ." } },
      ],
      samagri: [
        { roman: "Kalaśa, mango leaves, coconut, new cloth for ghaṭasthāpana", tel: "ఘటస్థాపనకు కలశం, మామిడాకులు, కొబ్బరికాయ, కొత్త వస్త్రం" },
        { roman: "Clay tray and navadhānya to sow on day one", tel: "మొదటి రోజు చల్లడానికి మట్టి పళ్ళెం, నవధాన్యాలు" },
        { roman: "Akhaṇḍa dīpa vessel, ghee or sesame oil for nine nights", tel: "అఖండ దీప పాత్ర, తొమ్మిది రాత్రులకు నెయ్యి లేదా నువ్వుల నూనె" },
        { roman: "Nine sarees or cloth pieces for the daily alaṅkāra", tel: "రోజువారీ అలంకారానికి తొమ్మిది చీరలు లేదా వస్త్రాలు" },
        { roman: "Golu steps and the bommalu, if the household keeps them", tel: "కొలువు మెట్లు, బొమ్మలు — ఆచారం ఉన్న ఇళ్ళలో" },
        { roman: "Kumkum, turmeric, bangles and tāmbūlam for the sumaṅgalis", tel: "ముత్తైదువులకు కుంకుమ, పసుపు, గాజులు, తాంబూలం" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
        { roman: "Flowers daily — different for each alaṅkāra", tel: "ప్రతిరోజు పూలు — అలంకారాన్ని బట్టి వేరు" },
      ],
      vidhi: [
        { step: { roman: "Ghaṭasthāpana", tel: "ఘటస్థాపన" }, detail: { roman: "On Pratipadā morning, establish the kalaśa over the sown grain and light the akhaṇḍa dīpa.", tel: "పాడ్యమి ఉదయం, చల్లిన ధాన్యంపై కలశం స్థాపించి అఖండ దీపం వెలిగించాలి." } },
        { step: { roman: "Daily alaṅkāra", tel: "నిత్య అలంకారం" }, detail: { roman: "Dress the goddess in the day's form, offer that day's naivedya, and recite her name.", tel: "ఆ రోజు రూపంలో అమ్మవారిని అలంకరించి, ఆ నైవేద్యం సమర్పించి, నామం పఠించాలి." } },
        { step: { roman: "Pāṭha", tel: "పారాయణం" }, detail: { roman: "Devī Māhātmyam or Lalitā Sahasranāma daily; many read one chapter of the Saptaśatī a night.", tel: "ప్రతిరోజూ దేవీ మాహాత్మ్యం లేదా లలితా సహస్రనామం చదవాలి. కొందరు రోజుకు ఒక సప్తశతి అధ్యాయం చదువుతారు." } },
        { step: { roman: "Kumārī pūjā", tel: "కుమారీ పూజ" }, detail: { roman: "Worship young girls as the goddess — commonly on Aṣṭamī, in some families each day.", tel: "బాలికలను అమ్మవారిగా పూజించాలి. సాధారణంగా అష్టమి నాడు చేస్తారు, కొన్ని ఇళ్ళలో ప్రతిరోజూ చేస్తారు." } },
        { step: { roman: "Āyudha pūjā", tel: "ఆయుధ పూజ" }, detail: { roman: "On Navamī, lay out tools, instruments and books; clean them, garland them, let them rest.", tel: "నవమి నాడు పనిముట్లు, వాద్యాలు, పుస్తకాలు శుభ్రం చేసి, పూలదండలు వేసి, విశ్రాంతినివ్వాలి." } },
        { step: { roman: "Sarasvatī pūjā", tel: "సరస్వతీ పూజ" }, detail: { roman: "Books and instruments are laid before the goddess on Mūla nakṣatra and worshipped; they are taken up again on Vijayadaśamī with the akṣarābhyāsa.", tel: "మూల నక్షత్రం నాడు పుస్తకాలను, వాద్యాలను అమ్మవారి ముందు ఉంచి పూజిస్తారు. విజయదశమి నాడు అక్షరాభ్యాసంతో వాటిని తిరిగి చేతబడతారు." } },
        { step: { roman: "Vijayadaśamī", tel: "విజయదశమి" }, detail: { roman: "Sarasvatī pūjā and akṣarābhyāsa in the morning; śamī pūjā and the crossing at dusk.", tel: "ఉదయం సరస్వతీ పూజ, అక్షరాభ్యాసం చేయాలి. సాయంత్రం శమీ పూజ, సీమోల్లంఘనం చేయాలి." } },
      ],
      naivedya: [
        { item: { roman: "Panakam & vaḍapappu", tel: "పానకం, వడపప్పు" }, note: { roman: "Jaggery water and soaked moong — offered in every household before the rest.", tel: "బెల్లం నీరు, నానబెట్టిన పెసరపప్పు ప్రతి ఇంటిలో అన్నిటికన్నా ముందు సమర్పిస్తారు." } },
        { item: { roman: "A different offering each day", tel: "ప్రతిరోజు వేరే నైవేద్యం" }, note: { roman: "Commonly pulihora, dadhyodanam, payasam, kesari, vada, chalimidi in turn.", tel: "సాధారణంగా పులిహోర, దద్ధ్యోదనం, పాయసం, కేసరి, గారె, చలిమిడి వరుసగా సమర్పిస్తారు." } },
        { item: { roman: "Kadalī and jaggery", tel: "అరటిపండు, బెల్లం" }, note: { roman: "Offered every day without fail.", tel: "ప్రతిరోజూ తప్పకుండా సమర్పించాలి." } },
        { item: { roman: "Sundal or guggillu", tel: "సుండల్ / గుగ్గిళ్ళు" }, note: { roman: "Soaked pulses, given to the sumaṅgalis with tāmbūlam.", tel: "నానబెట్టిన పప్పు ధాన్యాలు ముత్తైదువులకు తాంబూలంతో కలిపి ఇవ్వాలి." } },
      ],
      stotras: [{ deity: "devi", m: "mahisasuramardini" }, { deity: "devi", m: "lalita sahasra" }, { deity: "devi", m: "argala" }, { deity: "devi", m: "sarasvati" }],
      dos: [
        { roman: "Keep the akhaṇḍa dīpa burning unbroken for all nine nights — arrange the oil beforehand.", tel: "తొమ్మిది రాత్రులూ అఖండ దీపం ఆరిపోకుండా చూడాలి. నూనె ముందే సిద్ధం చేసుకోవాలి." },
        { roman: "Water the sown navadhānya each morning; its sprouting is read as the vrata's fruit.", tel: "చల్లిన నవధాన్యాలకు రోజూ పొద్దున నీళ్ళు పోయాలి. మొలకలను వ్రత ఫలంగా చూస్తారు." },
        { roman: "Invite girls and sumaṅgalis and send none away empty-handed.", tel: "బాలికలను, ముత్తైదువులను పిలవాలి. ఎవరినీ ఖాళీ చేతులతో పంపకూడదు." },
      ],
      donts: [
        { roman: "Do not let the akhaṇḍa dīpa go out; if it does, relight it with an apology, not a fuss.", tel: "అఖండ దీపం ఆరిపోకూడదు. ఆరిపోతే క్షమించమని వేడుకుని మళ్ళీ వెలిగించాలి." },
        { roman: "Do not begin the golu after Pratipadā, nor dismantle it before Daśamī.", tel: "పాడ్యమి దాటాక కొలువు పెట్టకూడదు. దశమి రాకముందు తీసేయకూడదు." },
        { roman: "Do not cut hair or nails, and avoid meat, through the nine days.", tel: "తొమ్మిది రోజులూ జుట్టు, గోళ్ళు కత్తిరించకూడదు. మాంసాహారం తినకూడదు." },
      ],
      source: { roman: "The samagri and the keeping here are this house's practice. The alaṅkāra order differs sharply between families — keep your own.", tel: "ఇక్కడి సామగ్రి, ఆచారం ఈ ఇంటి సంప్రదాయం. అలంకార క్రమం కుటుంబాన్ని బట్టి చాలా భిన్నంగా ఉంటుంది. మీ ఆచారమే పాటించండి." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "mangala-gauri", deity: "devi", kind: "vratam",
      name: { roman: "Maṅgaḷa Gaurī Vratam", deva: "मङ्गल गौरी व्रतम्", tel: "మంగళ గౌరీ వ్రతం" },
      rule: { roman: "Every Tuesday of Śrāvaṇa", deva: "श्रावण के प्रत्येक मङ्गलवार", tel: "శ్రావణ మాసంలోని ప్రతి మంగళవారం" },
      /* recurs weekly inside the month, so the next Tuesday still standing
         in Śrāvaṇa is the answer — not next year's first one */
      weekly: 2,
      window: (y) => { const s = monthStart(y, MASA.shravana); return s ? [s, monthEnd(y, MASA.shravana) || new Date(s.getFullYear(), s.getMonth(), s.getDate() + 29)] : null; },
      find: (y) => { const d = monthStart(y, MASA.shravana); if (!d) return null; while (d.getDay() !== 2) d.setDate(d.getDate() + 1); return d; },
      duration: { roman: "Forenoon, on each Tuesday of the month", tel: "మాసంలోని ప్రతి మంగళవారం పూర్వాహ్ణం" },
      tagline: { roman: "Gaurī on Tuesdays — kept by newly married women for the long life of the husband.",
                 tel: "మంగళవారాల గౌరి. కొత్త పెళ్ళికూతుళ్ళు భర్త ఆయుష్షు కోసం చేసే వ్రతం." },
      who: { roman: "Newly married women, in the first five years of marriage, usually at the mother's house for the first.", tel: "పెళ్ళయిన మొదటి ఐదేళ్ళు కొత్త పెళ్ళికూతుళ్ళు చేస్తారు. మొదటి ఏడాది సాధారణంగా పుట్టింట్లో చేస్తారు." },
      significance: [
        { roman: "Kept on the Tuesdays of Śrāvaṇa for the husband's long life and the household's harmony, for five years from marriage.", tel: "పెళ్ళయినప్పటి నుండి ఐదేళ్ళు, శ్రావణ మంగళవారాల్లో చేస్తారు. భర్త ఆయుష్షు కోసం, ఇంట్లో సఖ్యత కోసం." },
        { roman: "Gaurī is worshipped in her unmarried form — the one who won Śiva by austerity, not by fortune.", tel: "గౌరిని కన్యగా పూజిస్తారు. ఆమె శివుణ్ణి అదృష్టంతో కాదు, తపస్సుతో పొందింది." },
        { roman: "In the fifth year the vrata is concluded with udyāpana and passed to another new bride.", tel: "ఐదో ఏడాది వ్రతాన్ని ముగించే చివరి పూజ, ఉద్యాపన చేస్తారు. తరువాత మరో కొత్త పెళ్ళికూతురికి అందిస్తారు." },
      ],
      timeline: [
        { t: { roman: "Monday evening", tel: "సోమవారం సాయంత్రం" }, d: { roman: "Gather flowers and the sixteen items; prepare the turmeric Gaurī.", tel: "పూలు, పదహారేసి వస్తువులు సిద్ధం చేసుకోవాలి. పసుపుతో గౌరిని చేయాలి." } },
        { t: { roman: "Tuesday, before sunrise", tel: "మంగళవారం సూర్యోదయానికి ముందు" }, d: { roman: "Bathe, wear the green bangles and a new sari, draw the muggu.", tel: "స్నానం చేసి, ఆకుపచ్చ గాజులు వేసుకుని, కొత్త చీర కట్టుకుని, ముగ్గు వేయాలి." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Install Gaurī, offer the ṣoḍaśa upacāra and the sixteen of each item; read the kathā.", tel: "గౌరిని ప్రతిష్ఠించి షోడశోపచార పూజ చేయాలి. ప్రతిదీ పదహారు చొప్పున సమర్పించాలి. తరువాత కథ చదవాలి." } },
        { t: { roman: "Afterwards", tel: "తరువాత" }, d: { roman: "Give tāmbūlam and bangles to the sumaṅgalis, then break the fast.", tel: "ముత్తైదువులకు తాంబూలం, గాజులు ఇచ్చి, తరువాత ఉపవాసం విరమించాలి." } },
      ],
      samagri: [
        { roman: "Turmeric Gaurī, or a small silver/clay image", tel: "పసుపు గౌరి, లేదా చిన్న వెండి/మట్టి ప్రతిమ" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
        { roman: "Sixteen each of: betel leaves, nuts, fruit, wicks, bangles, blouse pieces", tel: "పదహారేసి: తమలపాకులు, వక్కలు, పండ్లు, వత్తులు, గాజులు, రవికె గుడ్డలు" },
        { roman: "Green bangles and a green sari, if kept traditionally", tel: "ఆకుపచ్చ గాజులు, ఆకుపచ్చ చీర — సంప్రదాయంగా" },
        { roman: "Rice-flour lamp — the vrata's mark. The number of wicks follows your family's practice, not one rule; see the dīpa step.", tel: "బియ్యప్పిండి దీపం — ఇదే వ్రత చిహ్నం. వత్తుల సంఖ్య మీ కుటుంబ ఆచారం ప్రకారం ఉంటుంది. ఒకే నియమం లేదు. దీప విధి చూడండి." },
        { roman: "Turmeric, kumkum, akṣata, flowers, sandal", tel: "పసుపు, కుంకుమ, అక్షతలు, పూలు, గంధం" },
        { roman: "Tāmbūlam trays for the invited sumaṅgalis", tel: "పిలిచిన ముత్తైదువులకు తాంబూలం పళ్ళెములు" },
      ],
      vidhi: [
        { step: { roman: "Saṅkalpa", tel: "సంకల్పం" }, detail: { roman: "Take the vow naming the husband and the five-year term.", tel: "భర్త పేరు, ఐదేళ్ళ కాలం చెబుతూ సంకల్పం చెప్పుకోవాలి." } },
        { step: { roman: "Gaṇeśa & Gaurī sthāpana", tel: "గణేశ, గౌరీ స్థాపన" }, detail: { roman: "Worship the turmeric Gaṇapati, then install Gaurī on rice on a wooden pīṭha.", tel: "పసుపు గణపతిని పూజించి, చెక్క పీఠంపై బియ్యంపై గౌరిని ప్రతిష్ఠించాలి." } },
        { step: { roman: "Ṣoḍaśopacāra", tel: "షోడశోపచారం" }, detail: { roman: "The sixteen services, and sixteen of each offering — the number governs this vrata.", tel: "పదహారు ఉపచారాలు చేయాలి, ప్రతి సమర్పణా పదహారు చొప్పున ఉండాలి. ఈ వ్రతానికి ఆ సంఖ్యే ప్రమాణం." } },
        { step: { roman: "Dīpa", tel: "దీపం" }, detail: { roman: "Light the rice-flour lamp before the goddess. The wick count is a family matter and differs by sampradāya: some rise through the five years — five the first year, ten the second, and so on to twenty-five in the last; others light five every year, and others sixteen throughout. Ask your purohita, or keep the count your mother and grandmother kept.", tel: "అమ్మవారి ముందు బియ్యప్పిండి దీపం వెలిగించాలి. వత్తుల సంఖ్య సంప్రదాయాన్ని అనుసరించి మారుతుంది. కొందరు ఐదేళ్ళలో పెంచుతారు. మొదటి ఏడు ఐదు, రెండో ఏడు పది, అలా చివరి ఏడు ఇరవై ఐదు వత్తులు పెడతారు. కొందరు ప్రతి ఏడూ ఐదే పెడతారు. కొందరు అన్ని ఏళ్ళూ పదహారు పెడతారు. మీ పురోహితుని అడగండి, లేదా అమ్మ, అమ్మమ్మ ఏ సంఖ్య పాటించారో అదే పాటించండి." } },
        { step: { roman: "Kathā", tel: "కథ" }, detail: { roman: "Read the Maṅgaḷa Gaurī kathā of the merchant's son restored to life.", tel: "ప్రాణం తిరిగి పొందిన వర్తక పుత్రుని మంగళ గౌరీ కథ చదవాలి." } },
        { step: { roman: "Tāmbūlam", tel: "తాంబూలం" }, detail: { roman: "Give sixteen tāmbūlams to sumaṅgalis; the vrata is not complete without them.", tel: "ముత్తైదువులకు పదహారు తాంబూలాలు ఇవ్వాలి. అవి లేకుండా వ్రతం పూర్తి కాదు." } },
      ],
      naivedya: [
        { item: { roman: "Panakam & vaḍapappu", tel: "పానకం, వడపప్పు" }, note: { roman: "Jaggery water and soaked moong — offered in every household before the rest.", tel: "బెల్లం నీరు, నానబెట్టిన పెసరపప్పు ప్రతి ఇంటిలో అన్నిటికన్నా ముందు సమర్పిస్తారు." } },
        { item: { roman: "Pūrṇam / chalimidi", tel: "పూర్ణం / చలిమిడి" }, note: { roman: "Jaggery and rice flour, sixteen pieces.", tel: "బెల్లం, బియ్యపు పిండితో పదహారు ముక్కలు చేయాలి." } },
        { item: { roman: "Pulihora", tel: "పులిహోర" }, note: { roman: "Offered in a leaf, never a metal plate, in many families.", tel: "చాలా ఇళ్ళలో ఆకులో సమర్పిస్తారు, లోహపు పళ్ళెంలో కాదు." } },
        { item: { roman: "Sixteen fruit", tel: "పదహారు పండ్లు" }, note: { roman: "Distributed with the tāmbūlam afterwards.", tel: "తరువాత తాంబూలంతో కలిపి పంచాలి." } },
      ],
      stotras: [{ deity: "devi", m: "gauri" }, { deity: "devi", m: "lalita sahasra" }, { deity: "devi", m: "annapurna" }],
      dos: [
        { roman: "Keep the sixteen count exactly in the offerings — leaves, fruit, tāmbūlam. The lamp's wicks are the one number that follows the family rather than the rule.", tel: "తమలపాకులు, పండ్లు, తాంబూలం పదహారు చొప్పునే సమర్పించాలి. దీపం వత్తుల లెక్క మాత్రం నియమం కాదు, అది కుటుంబ ఆచారం." },
        { roman: "Keep it on every Tuesday of Śrāvaṇa, not just one.", tel: "శ్రావణంలో ప్రతి మంగళవారం చేయాలి. ఒక్క రోజు చేస్తే సరిపోదు." },
        { roman: "Conclude with udyāpana in the fifth year.", tel: "ఐదో ఏడాది ఉద్యాపన పూజతో వ్రతాన్ని ముగించాలి." },
      ],
      donts: [
        { roman: "Do not keep it after the five years without the udyāpana done first.", tel: "ఉద్యాపన చేయకుండా ఐదేళ్ళ తరువాత కూడా కొనసాగించకూడదు." },
        { roman: "Do not use a metal image where the family's custom is turmeric.", tel: "పసుపు గౌరిని పూజించే ఆచారం ఉన్న ఇంట్లో లోహ విగ్రహం వాడకూడదు." },
        { roman: "Do not eat before the tāmbūlam has been given.", tel: "తాంబూలం ఇచ్చేవరకు భోజనం చేయకూడదు." },
      ],
      source: { roman: "Telugu and Marathi practice; the rice-flour lamp and the sixteen offerings are the common core, while the wick count and the udyāpana year differ from family to family — where they differ, the household's own line decides.", tel: "ఇది తెలుగు, మరాఠీ ఆచారం. బియ్యప్పిండి దీపం, పదహారు సమర్పణలు ఉమ్మడి మూలం. వత్తుల సంఖ్య, ఉద్యాపన సంవత్సరం కుటుంబానికి కుటుంబానికి మారుతాయి. అక్కడ ఇంటి ఆచారమే ప్రమాణం." },
    },

    /* ---------------------------------------------------------- */
      /* Second printed witness for the day and the offering: Vratarāja of Viśvanātha,
         Khemraj ed., printed pp. 250-251, the Nāgapañcamī vrata quoted from the Prabhāsa
         Khaṇḍa through Hemādri. It sets the vrata in Bhādrapada śukla pañcamī but closes
         by enjoining the worship of the nāga kings especially on Śrāvaṇa śukla 5, with
         milk or a milk food as the offering, and names the twelve great nāgas worshipped
         month by month from Śrāvaṇa, where Ananta is the chief. The rite in the units is
         the household one at stotras/puja/smarta/49_naga_panchami_puja_vidhi.txt. */
    {
      id: "naga-panchami", deity: "subrahmanya", kind: "vratam",
      name: { roman: "Nāga Pañcamī", deva: "नाग पञ्चमी", tel: "నాగ పంచమి" },
      rule: { roman: "Śrāvaṇa · Śukla Pañcamī", deva: "श्रावण शुक्ल पञ्चमी", tel: "శ్రావణ శుక్ల పంచమి" },
      find: (y) => lunar(y, MASA.shravana, T.panchami),
      duration: { roman: "Forenoon", tel: "పూర్వాహ్ణం" },
      tagline: { roman: "Five-hooded nāgas drawn in turmeric and sandal, worshipped where they are drawn.", tel: "పసుపు కలిపిన గంధంతో అయిదు పడగల నాగులను గీస్తారు. గీసిన చోటనే పూజ చేస్తారు." },
      who: { roman: "The household; kept for protection from serpents and the family's health.", tel: "ఇంటిల్లిపాదీ చేస్తారు. పాముల భయం పోవాలని, ఇంట్లో అందరూ ఆరోగ్యంగా ఉండాలని చేస్తారు." },
      significance: [
        { roman: "Thirteen serpent kings are worshipped, together with their wives — Ananta, Vāsuki, Śeṣa, Padma, Kambala, Kārkoṭaka, Bhujaṅga, Aśvatara, Dhṛtarāṣṭra, Śaṅkhapāla, Kālīya, Takṣaka and Piṅgala. In Śrāvaṇa, Ananta is the chief among them.", tel: "పదమూడు నాగరాజులను, వారి పత్నులతో కలిపి పూజిస్తారు. అనంత, వాసుకి, శేష, పద్మ, కంబళ, కర్కోటక, భుజంగ, అశ్వతర, ధృతరాష్ట్ర, శంఖపాల, కాళియ, తక్షక, పింగళ అని వారి పేర్లు. శ్రావణంలో వారిలో అనంతుడే ప్రధానం." },
        { roman: "The nāgas are worshipped where they are drawn. Nothing is installed, and nothing is carried away when the worship is over.", tel: "గీసిన చోటనే నాగులను పూజిస్తారు. ప్రతిష్ఠ ఉండదు, పూజ ముగిసిన తరువాత ఎక్కడికీ తరలించరు." },
        { roman: "Milk, or something made of milk, is this day's offering above all others.", tel: "ఈ రోజు అన్నిటికన్నా ముఖ్యమైన నివేదన పాలు, లేదా పాలతో చేసినవి." },
        { roman: "The prayer at the close asks pardon for any fault in the worship, and asks that the household may never have fear from the poison of serpents.", tel: "చివరి ప్రార్థనలో పూజలో జరిగిన పొరపాట్లను క్షమించమని అడుగుతారు. ఇంట్లో ఎవరికీ ఎప్పుడూ పాము విషం భయం రాకూడదని వేడుకుంటారు." },
      ],
      timeline: [
        { t: { roman: "The day before", tel: "ముందు రోజు" }, d: { roman: "Clean the wall where the nāgas will be drawn, and gather the samagri. Those who keep it as a vrata take a single meal on the caturthī.", tel: "నాగులను గీసే గోడను శుభ్రం చేసి, సామగ్రి సిద్ధం చేయాలి. వ్రతంగా చేసేవారు చతుర్థి నాడు ఒంటిపూట భోజనం చేస్తారు." } },
        { t: { roman: "Morning", tel: "ఉదయం" }, d: { roman: "Bathe, then draw the five-hooded nāgas on the wall with sandal paste mixed with turmeric.", tel: "స్నానం చేసి, పసుపు కలిపిన చందనంతో గోడపై అయిదు పడగల నాగులను గీయాలి." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Do the pūrvāṅga and the Gaṇapati pūjā first, then the services to the nāgas and to their wives.", tel: "ముందు పూర్వాంగం, గణపతి పూజ చేయాలి. తరువాత నాగులకు, వారి భార్యలకు ఉపచారాలు చేయాలి." } },
        { t: { roman: "At the close", tel: "ముగింపులో" }, d: { roman: "Recite the nāga names, offer the milk and the godhuma nūka, say the prayer, and give the vāyana.", tel: "నాగ నామాలు చెప్పి, పాలు, గోధుమనూక నివేదించి, ప్రార్థన చేసి, పూజలో పెట్టినవి వాయనంగా ఇతరులకు ఇవ్వాలి." } },
      ],
      samagri: [
        { roman: "Turmeric mixed with sandal paste, to draw the nāgas", tel: "నాగులను గీయడానికి పసుపు కలిపిన చందనం" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
        { roman: "Dūrvā grass, flowers, akṣatas", tel: "దూర్వాలు, పువ్వులు, అక్షతలు" },
        { roman: "Godhuma nūka (cracked wheat) for the naivedyam", tel: "నైవేద్యానికి గోధుమనూక" },
        { roman: "Milk, or something made of milk", tel: "పాలు, లేదా పాలతో చేసినవి" },
      ],
      vidhi: [
        { step: { roman: "Draw the nāgas", tel: "నాగులను గీయడం" }, detail: { roman: "On a wall, draw images of five-hooded nāgas with sandal paste mixed with turmeric.", tel: "పసుపు కలిపిన చందనంతో గోడపై అయిదు పడగలు కలిగిన నాగ చిత్రములు లిఖించాలి." } },
        { step: { roman: "Worship", tel: "పూజ" }, detail: { roman: "Offer dūrvā grass, flowers and akṣatas to the drawn nāgas.", tel: "గీసిన నాగులను దూర్వాలు, పువ్వులు, అక్షతలతో పూజించాలి." } },
        { step: { roman: "The nāga names", tel: "నాగ నామాలు" }, detail: { roman: "Recite: anantaṁ vāsukiṁ śeṣaṁ padmanābhaṁ ca kambalam, tathā karkoṭakaṁ nāma nāgam aśvaṁ tathāṣṭamam, dhṛtarāṣṭraṁ śaṅkhapālaṁ kāḷiyaṁ takṣakaṁ tathā.", tel: "'అనంతం వాసుకిం శేషం పద్మనాభం చ కంబళం, తథా కర్కోటకం నామ నాగమశ్వం తథాష్టమం, ధృతరాష్ట్రం శంఖపాలం కాళియం తక్షకం తథా' అని ప్రార్థించాలి." } },
        { step: { roman: "Naivedya", tel: "నైవేద్యం" }, detail: { roman: "Offer godhuma nūka as prasādam.", tel: "గోధుమనూక ప్రసాదాన్ని నైవేద్యంగా పెట్టాలి." } },
      ],
      naivedya: [
        { item: { roman: "Panakam & vaḍapappu", tel: "పానకం, వడపప్పు" }, note: { roman: "Jaggery water and soaked moong — offered in every household before the rest.", tel: "బెల్లం నీరు, నానబెట్టిన పెసరపప్పు ప్రతి ఇంటిలో అన్నిటికన్నా ముందు సమర్పిస్తారు." } },
        { item: { roman: "Milk", tel: "పాలు" }, note: { roman: "Milk, or something made of milk — this day's offering above all others.", tel: "పాలు, లేదా పాలతో చేసినవి సమర్పించాలి. ఈ రోజు అన్నిటికన్నా ముఖ్యమైన నివేదన అదే." } },
        { item: { roman: "Godhuma nūka", tel: "గోధుమనూక" }, note: { roman: "Cracked wheat, offered after the nāga names are recited.", tel: "నాగ నామాలు ప్రార్థించిన తరువాత దీన్ని సమర్పించాలి." } },
      ],
      dos: [
        { roman: "Do the pūrvāṅga and the Gaṇapati pūjā first; this rite has no opening of its own.", tel: "ముందు పూర్వాంగం, గణపతి పూజ చేయాలి. ఈ పూజకు దానికంటూ వేరే ప్రారంభం లేదు." },
        { roman: "Give turmeric and kuṅkuma to the serpents' wives; they are worshipped along with the nāgas.", tel: "నాగుల భార్యలకు పసుపు, కుంకుమ ఇవ్వాలి. వారిని నాగులతో పాటే పూజిస్తారు." },
        { roman: "Offer milk, or something made of milk, along with the godhuma nūka.", tel: "గోధుమనూకతో పాటు పాలు, లేదా పాలతో చేసినవి నివేదించాలి." },
        { roman: "Draw the nāgas with five hoods, and worship them where they stand.", tel: "నాగులను అయిదు పడగలతో గీయాలి, గీసిన చోటనే పూజించాలి." },
      ],
      donts: [
        { roman: "Do not begin the services before the pūrvāṅga and the Gaṇapati pūjā are done.", tel: "పూర్వాంగం, గణపతి పూజ అయ్యేవరకు ఉపచారాలు మొదలుపెట్టకూడదు." },
        { roman: "Do not offer the naivedyam before the nāga names have been recited.", tel: "నాగుల పేర్లు చెప్పకుండా నైవేద్యం పెట్టకూడదు." },
      ],
      source: { roman: "Follows a widely kept Telugu household vidhi; the nāga image and its names vary slightly by family line.", tel: "ఇది తెలుగు గృహాలలో విస్తృతంగా పాటించే విధి. నాగ చిత్రం, నామాలు కుటుంబాన్ని బట్టి కొద్దిగా మారవచ్చు." },
    },

    /* ---------------------------------------------------------- */
      /* Printed witness: Vratarāja of Viśvanātha, Khemraj ed., printed pp. 308-313 — the
         rite from the Skānda Purāṇa and the forty-verse story from the Bhaviṣya Purāṇa.
         Written out in full at stotras/puja/vrata/13_shitala_saptami_vrata_kalpam.txt.
         The book keeps the day in the DARK fortnight of Śrāvaṇa (and records Hemādri's
         Bhādrapada kṛṣṇa saptamī as a second opinion); find() here gives the bright
         fortnight, which is the Telugu household reckoning. The two are not reconciled
         and find() has not been moved — that is the maintainer's ruling to make. */
    {
      id: "shitala-saptami", deity: "devi", kind: "vratam",
      name: { roman: "Śītalā Saptamī", deva: "शीतला सप्तमी", tel: "శీతలా సప్తమి" },
      rule: { roman: "Śrāvaṇa · Śukla Saptamī", deva: "श्रावण शुक्ल सप्तमी", tel: "శ్రావణ శుక్ల సప్తమి" },
      find: (y) => lunar(y, MASA.shravana, 6),
      duration: { roman: "Forenoon", tel: "పూర్వాహ్ణం" },
      tagline: { roman: "Śītalā Devī, coolness itself — her aṣṭakam read, and what stays cool offered.", tel: "శీతలాదేవి అంటేనే చల్లదనం. శీతలాష్టకం చదివి, చల్లని పదార్థాలు నివేదిస్తారు." },
      who: { roman: "Kept for health; said to cool the body's three tāpas (afflictions).", tel: "ఆరోగ్యం కోసం చేస్తారు. మూడు రకాల తాపాలనూ అమ్మవారు చల్లారుస్తుందని నమ్మకం." },
      significance: [
        { roman: "Śītalā is worshipped against fever and against the diseases that break out on the skin. Her name means the cool one.", tel: "జ్వరం, చర్మంపై కలిగే వ్యాధుల నివారణకు శీతలాదేవిని పూజిస్తారు. ఆమె పేరుకే అర్థం చల్లనిది." },
        { roman: "The fruit stated for the vrata is that the woman who keeps it shall never be widowed and never be parted from her husband; after that, children, grandchildren, wealth and grain.", tel: "ఈ వ్రతం చేసిన స్త్రీకి వైధవ్యం రాదని, భర్తతో ఎడబాటు కలుగదని, ఆ తరువాత సంతానం, మనుమలు, ధనధాన్యాలు కలుగుతాయని ఈ వ్రత ఫలం చెబుతుంది." },
        { roman: "Nothing in this rite is heated and nothing is new. The food offered is curd and rice with five kinds of cooked grain and ghee.", tel: "ఈ పూజలో ఏదీ వేడి చేయరు, ఏదీ కొత్తది కాదు. నివేదన పెరుగన్నం, అయిదు రకాల పక్వాన్నాలు, నెయ్యి." },
        { roman: "Seven girls, called the seven gaurīs, are worshipped and fed.", tel: "సప్త గౌరులు అని పిలిచే ఏడుగురు కన్యలను పూజించి భోజనం పెడతారు." },
      ],
      timeline: [
        { t: { roman: "The day before", tel: "ముందు రోజు" }, d: { roman: "Gather what is to be offered. The vow is made with whatever has actually been gathered, not with a fixed list.", tel: "సమర్పించేవి సిద్ధం చేసుకోవాలి. దొరికినవాటితోనే సంకల్పం చెప్పుకోవచ్చు. ఇవే ఉండాలనే జాబితా లేదు." } },
        { t: { roman: "Morning", tel: "ఉదయం" }, d: { roman: "Bathe, mark the seat with an eight-petalled lotus, and set an unbroken pot upon it.", tel: "స్నానం చేసి, పీఠం మీద ఎనిమిది రేకుల పద్మం వేసి, దానిపై బీటలు లేని కలశం పెట్టాలి." } },
        { t: { roman: "Midday", tel: "మధ్యాహ్నం" }, d: { roman: "The tithi taken is the one running at midday. Meditate on the goddess, then offer the services, the prayer and the special arghya.", tel: "మధ్యాహ్నం ఉన్న తిథినే తీసుకోవాలి. అమ్మవారిని ధ్యానించి, ఉపచారాలు, ప్రార్థన, విశేష అర్ఘ్యం సమర్పించాలి." } },
        { t: { roman: "Afterwards", tel: "తరువాత" }, d: { roman: "Worship the seven girls and feed them, then give the vāyana to a brāhmaṇa.", tel: "ఏడుగురు కన్యలను పూజించి భోజనం పెట్టి, తరువాత బ్రాహ్మణునికి వాయనం ఇవ్వాలి." } },
      ],
      samagri: [
        { roman: "An unbroken pot — nothing cracked or chipped", tel: "బీట లేని కలశం — పగిలినది, చిట్లినది కాదు" },
        { roman: "A seat marked with an eight-petalled lotus", tel: "అష్టదల పద్మం వేసిన పీఠం" },
        { roman: "A golden image of Śītalā, set above the pot", tel: "కలశంపై ఉంచే సువర్ణ శీతలా ప్రతిమ" },
        { roman: "Curd and rice, five kinds of cooked grain, and ghee", tel: "పెరుగన్నం, అయిదు రకాల పక్వాన్నాలు, నెయ్యి" },
        { roman: "Sandal, flowers, incense, a lamp and akṣata", tel: "గంధం, పువ్వులు, ధూపం, దీపం, అక్షతలు" },
        { roman: "Fruit, betel and a fee, for the vāyana", tel: "వాయనానికి పండ్లు, తాంబూలం, దక్షిణ" },
        { roman: "Tāmbūlam for the seven girls who are fed", tel: "భోజనం పెట్టే ఏడుగురు కన్యలకు తాంబూలం" },
      ],
      vidhi: [
        { step: { roman: "Saṅkalpa", tel: "సంకల్పం" }, detail: { roman: "State the month, the fortnight, the day, the place and your own gotra and name, then take the vow — for freedom from widowhood, for unbroken union with the husband, for children and grandchildren, and for wealth and grain.", tel: "మాసం, పక్షం, తిథి, స్థలం, తన గోత్రం, పేరు చెప్పి సంకల్పం చేయాలి. అవైధవ్యం, భర్తతో అవిచ్ఛిన్న సంయోగం, సంతానం, ధనధాన్యాల కోసం ఈ సంకల్పం చెప్పుకోవాలి." } },
        { step: { roman: "Kalaśa sthāpana", tel: "కలశ స్థాపన" }, detail: { roman: "Set an unbroken pot on a seat marked with an eight-petalled lotus, and a golden Śītalā above it.", tel: "అష్టదల పద్మం వేసిన పీఠంపై బీట లేని కలశం, దానిపై సువర్ణ శీతలా ప్రతిమ ఉంచాలి." } },
        { step: { roman: "Dhyāna", tel: "ధ్యానం" }, detail: { roman: "Meditate with the verse beginning \"I bow to the goddess Śītalā\" — riding an ass, wearing no clothes, holding a broom and a water pot, with a winnowing fan upon her head.", tel: "'వందేఽహం శీతలాం దేవీం' అనే శ్లోకంతో ధ్యానించాలి. అమ్మవారు గాడిదపై ఆసీనురాలై ఉంటుంది, దిగంబరగా ఉంటుంది, చేతుల్లో చీపురు, కలశం ధరిస్తుంది, శిరసుపై చేట కలిగి ఉంటుంది." } },
        { step: { roman: "The services", tel: "ఉపచారాలు" }, detail: { roman: "Offer the twenty-two services, from the invitation to the bowing, each with the one name-mantra, salutation to Śītalā. The food alone is offered with its own verse.", tel: "ఆవాహనం నుండి నమస్కారం వరకు ఇరవైరెండు ఉపచారాలను, ప్రతి ఒక్కటి 'ఓం శీతలాయై నమః' అనే నామ మంత్రంతోనే సమర్పించాలి. నైవేద్యం ఒక్కటి మాత్రం దాని సొంత శ్లోకంతో." } },
        { step: { roman: "Prayer & special arghya", tel: "ప్రార్థన, విశేష అర్ఘ్యం" }, detail: { roman: "Pray with the verse beginning \"Śītalā, burn away my sin\", then give the special arghya with the verse beginning \"Śītalā, cool of form\".", tel: "'శీతలే తు దహ' అనే శ్లోకంతో ప్రార్థించి, 'శీతలే శీతలరూపే' అనే శ్లోకంతో విశేష అర్ఘ్యం ఇవ్వాలి." } },
        { step: { roman: "Seven gaurīs & vāyana", tel: "సప్త గౌరులు, వాయనం" }, detail: { roman: "Worship the seven girls and feed them, taking care over it; then give the vāyana — curd, rice, fruit and a fee — to a brāhmaṇa.", tel: "ఏడుగురు కన్యలను పూజించి శ్రద్ధగా భోజనం పెట్టాలి. తరువాత పెరుగన్నం, పండ్లు, దక్షిణతో కూడిన వాయనాన్ని బ్రాహ్మణునికి ఇవ్వాలి." } },
      ],
      naivedya: [
        { item: { roman: "Panakam & vaḍapappu", tel: "పానకం, వడపప్పు" }, note: { roman: "Jaggery water and soaked moong — offered in every household before the rest.", tel: "బెల్లం నీరు, నానబెట్టిన పెసరపప్పు ప్రతి ఇంటిలో అన్నిటికన్నా ముందు సమర్పిస్తారు." } },
        { item: { roman: "Dosakāya (yellow cucumber)", tel: "దోసకాయ" }, note: { roman: "The cooling fruit of her naivedya.", tel: "ఇది చల్లబరిచే కాయ. అమ్మవారి నైవేద్యంలో దీన్ని పెడతారు." } },
        { item: { roman: "Dadhyodanam (curd rice)", tel: "దధ్యోదనం" }, note: { roman: "Offered cool, never heated.", tel: "చల్లగానే సమర్పించాలి, వేడి చేయరాదు." } },
      ],
      stotras: [{ deity: "devi", m: "shitala" }],
      dos: [
        { roman: "Keep the worship at midday; the tithi taken is the one running then.", tel: "మధ్యాహ్నం పూజ చేయాలి. మధ్యాహ్నం ఏ తిథి ఉంటే అదే తీసుకోవాలి." },
        { roman: "Read the Śītalāṣṭakam; its first verse is this rite's meditation.", tel: "శీతలాష్టకం చదవాలి. దానిలో మొదటి శ్లోకమే ఈ పూజకు ధ్యాన శ్లోకం." },
        { roman: "Worship the seven girls and feed them before you eat.", tel: "భోజనానికి ముందు ఏడుగురు కన్యలను పూజించి వారికి భోజనం పెట్టాలి." },
      ],
      donts: [
        { roman: "Do not heat what is offered, and do not offer anything new.", tel: "నివేదించేవాటిని వేడి చేయకూడదు, కొత్తవి సమర్పించకూడదు." },
        { roman: "Do not use a cracked or chipped pot.", tel: "పగిలిన కలశం గానీ, బీటలు వారిన కలశం గానీ వాడకూడదు." },
        { roman: "Do not wait for a fixed list of materials; the vow is made with whatever has been gathered.", tel: "ఇవే కావాలనే జాబితా కోసం ఆగకూడదు. దొరికినవాటితోనే సంకల్పం చెప్పుకోవచ్చు." },
      ],
      source: { roman: "A Smārta household rite for the Śrāvaṇa saptamī. North Indian practice keeps the day in the dark fortnight and many Telugu households in the bright; your own almanac decides. Read the Śītalāṣṭakam before the naivedya is offered.", tel: "ఇది శ్రావణ సప్తమి నాటి స్మార్త గృహాచారం. ఉత్తర భారత ఆచారంలో కృష్ణ పక్షంలో, చాలా తెలుగు ఇళ్లలో శుక్ల పక్షంలో ఆచరిస్తారు. మీ పంచాంగమే నిర్ణయం చెబుతుంది. నైవేద్యం పెట్టే ముందు శీతలాష్టకము చదువుకోవాలి." },
    },

    /* ---------------------------------------------------------- */
      /* Printed witness: Vratarāja of Viśvanātha, Khemraj ed., printed pp. 884-887 — the
         Sūrya vrata to be kept on a Sunday, from the Bhaviṣya Purāṇa, 53 verses, with the
         book's own Hindi bhāṣā ṭīkā beside it. It is a year-long vrata with a name of the
         sun for each month; for Śrāvaṇa (vv. 25-26) the name is Gabhasti, the naivedya is
         saktu-pūrikā, the arghya is given with a cucumber, and three handfuls of saktu are
         the prāśana. The twelve names and Saṁjñā are at vv. 39-41. */
    {
      id: "shravana-ravivaram", deity: "surya", kind: "vratam",
      name: { roman: "Śrāvaṇa Ravivāram", deva: "श्रावण रविवारम्", tel: "శ్రావణ ఆదివారం" },
      rule: { roman: "Every Sunday of Śrāvaṇa", deva: "श्रावण के प्रत्येक रविवार", tel: "శ్రావణ మాసంలోని ప్రతి ఆదివారం" },
      weekly: 0,
      window: (y) => { const s = monthStart(y, MASA.shravana); return s ? [s, monthEnd(y, MASA.shravana) || new Date(s.getFullYear(), s.getMonth(), s.getDate() + 29)] : null; },
      find: (y) => { const d = monthStart(y, MASA.shravana); if (!d) return null; while (d.getDay() !== 0) d.setDate(d.getDate() + 1); return d; },
      duration: { roman: "Dawn to the forenoon arghya", tel: "ప్రాతఃకాలం నుండి పూర్వాహ్ణ అర్ఘ్యం వరకు" },
      tagline: { roman: "Sūrya drawn in red sandal on a betel leaf, and given arghya twelve times.", tel: "తమలపాకు మీద ఎర్రచందనంతో సూర్యుణ్ణి గీస్తారు. పన్నెండు అర్ఘ్యాలు ఇస్తారు." },
      who: { roman: "The household; kept for health and the sun's grace.", tel: "ఇంటిల్లిపాదీ చేస్తారు. ఆరోగ్యం కోసం, సూర్యుడి అనుగ్రహం కోసం చేస్తారు." },
      significance: [
        { roman: "This Sunday worship belongs to a Sūrya vrata kept on the Sundays of a whole year, with a different name of the sun worshipped in each month. In Śrāvaṇa the name is Gabhasti.", tel: "ఈ ఆదివారం పూజ, ఏడాది పొడుగునా ఆదివారాల్లో చేసే సూర్య వ్రతంలో భాగం. నెలకో పేరుతో సూర్యుణ్ణి పూజిస్తారు. శ్రావణంలో ఆ పేరు గభస్తి." },
        { roman: "Twelve names are worshipped on the twelve petals of the lotus drawn for him — Mitra, Viṣṇu, Varuṇa, Sūrya, Bhānu, Tapana, Indra, Ravi, Gabhasti, Hiraṇyaretas and Dinakṛt among them — with Sahasrakiraṇa and Saṁjñā in the centre.", tel: "సూర్యుని కోసం గీసిన పద్మం పన్నెండు రేకులపై పన్నెండు నామాలను పూజిస్తారు. మిత్ర, విష్ణు, వరుణ, సూర్య, భాను, తపన, ఇంద్ర, రవి, గభస్తి, హిరణ్యరేతస్, దినకృత్ వారిలో ఉన్నారు. పద్మం మధ్యలో సంజ్ఞాసహిత సహస్రకిరణుణ్ణి పూజిస్తారు." },
        { roman: "The limbs are worshipped by name, from the feet upward, each with one of Sūrya's names.", tel: "పాదాల నుండి పైకి, సూర్యుని ఒక్కొక్క నామంతో అంగాలను పూజిస్తారు." },
        { roman: "The fruit stated is relief from disease, skin disease first among them, and the gaining of what one asks for, whatever one's station.", tel: "ఈ వ్రతం వ్యాధులను నివారిస్తుంది, అందులో చర్మ వ్యాధి మొదటిది. ఎవరి స్థితిలో వారు కోరినది పొందుతారని ఈ వ్రత ఫలం చెబుతుంది." },
      ],
      timeline: [
        { t: { roman: "Before dawn", tel: "సూర్యోదయానికి ముందు" }, d: { roman: "Rise and bathe in clean water, and offer water to the gods and to the forefathers.", tel: "లేచి నిర్మల జలంలో స్నానం చేసి, దేవతలకు, పితృదేవతలకు తర్పణం ఇవ్వాలి." } },
        { t: { roman: "At sunrise", tel: "సూర్యోదయాన" }, d: { roman: "Smear a clean place, draw the lotus with red sandal, and set Sūrya there.", tel: "శుభ్రమైన చోటును అలికి, ఎర్రచందనంతో పద్మం గీసి, అందులో సూర్యుని స్థాపించాలి." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Offer the sixteen services, worship the limbs by name, and give the arghya.", tel: "పదహారు ఉపచారాలు సమర్పించి, అంగ పూజ చేసి, అర్ఘ్యం ఇవ్వాలి." } },
        { t: { roman: "Afterwards", tel: "తరువాత" }, d: { roman: "Feed a brāhmaṇa with a fee, then eat the day's prāśana — three handfuls of saktu in Śrāvaṇa.", tel: "దక్షిణతో బ్రాహ్మణునికి భోజనం పెట్టి, ఆ రోజు ప్రాశనం తీసుకోవాలి. శ్రావణంలో ప్రాశనంగా మూడు పిడికిళ్ల సక్తువులు తీసుకుంటారు." } },
      ],
      samagri: [
        { roman: "A betel leaf and red sandal paste, to draw the sun's image", tel: "సూర్య బింబం గీయడానికి తమలపాకు, ఎర్రచందనం" },
        { roman: "Red flowers", tel: "ఎర్రని పువ్వులు" },
        { roman: "A ripe coconut and paṭikabellam (rock candy) for the naivedyam", tel: "నైవేద్యానికి ముదిరిన కొబ్బరికాయ, పటికబెల్లం" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
      ],
      vidhi: [
        { step: { roman: "Dawn bath", tel: "ప్రాతఃస్నానం" }, detail: { roman: "Rise early and bathe in cold water.", tel: "ప్రాతఃకాలంలో లేచి చన్నీటి స్నానం చేయాలి." } },
        { step: { roman: "Draw the Sun", tel: "సూర్య బింబం" }, detail: { roman: "On a betel leaf, draw Sūrya's image in red sandal paste.", tel: "తమలపాకుపై ఎర్రచందనంతో సూర్య బింబాన్ని లిఖించాలి." } },
        { step: { roman: "Ṣoḍaśopacāra", tel: "షోడశోపచారం" }, detail: { roman: "Worship Sūrya with the sixteen upacāras, together with Saṃjñā Devī.", tel: "సంజ్ఞాసహితంగా సూర్యుని షోడశోపచారములతో ఆరాధించాలి." } },
        { step: { roman: "Arghya", tel: "అర్ఘ్యం" }, detail: { roman: "Offer arghya twelve times with water mixed with red sandal and red flowers.", tel: "ఎర్రచందనము, ఎర్రని పువ్వులు కలిపిన నీటితో పన్నెండు మార్లు అర్ఘ్యమివ్వాలి." } },
        { step: { roman: "Naivedya", tel: "నైవేద్యం" }, detail: { roman: "Offer a ripe coconut and paṭikabellam.", tel: "ముదిరిన కొబ్బరికాయలు, పటికబెల్లం నివేదించాలి." } },
      ],
      stotras: [{ deity: "surya", m: "aditya hrdayam" }, { deity: "surya", m: "suryastakam" }, { deity: "surya", m: "surya suktam" }],
      naivedya: [
        { item: { roman: "Saktu pūrikā", tel: "సక్తు పూరికలు" }, note: { roman: "Barley-meal cakes — the offering named for Śrāvaṇa.", tel: "సక్తు పిండితో పూరికలు చేయాలి. శ్రావణానికి చెప్పిన నివేదన ఇదే." } },
        { item: { roman: "Ripe coconut and paṭikabellam", tel: "ముదిరిన కొబ్బరికాయ, పటికబెల్లం" }, note: { roman: "What Telugu households offer on this day.", tel: "ఈ రోజు తెలుగు ఇళ్లలో వీటిని సమర్పిస్తారు." } },
        { item: { roman: "Pāyasam with ghee", tel: "నేతితో పాయసం" }, note: { roman: "The offering of this vrata in any month.", tel: "ఏ నెలలోనైనా ఈ వ్రతానికి ఇదే నివేదన అని చెబుతారు." } },
      ],
      dos: [
        { roman: "Keep the day's worship in red — red sandal, red flowers, red cloth.", tel: "ఈ రోజు పూజలో అంతా ఎరుపే వాడాలి. ఎర్రచందనం, ఎర్రని పువ్వులు, ఎర్రని బట్ట వాడాలి." },
        { roman: "Give the arghya with water mixed with red sandal; in Śrāvaṇa the arghya is given with a cucumber.", tel: "ఎర్రచందనం కలిపిన నీళ్ళతో అర్ఘ్యం ఇవ్వాలి. శ్రావణంలో దోసకాయతో అర్ఘ్యం ఇస్తారు." },
        { roman: "Feed a brāhmaṇa, with a fee, before you eat.", tel: "భోజనానికి ముందు దక్షిణతో బ్రాహ్మణునికి భోజనం పెట్టాలి." },
      ],
      donts: [
        { roman: "Do not offer the day's food before the arghya has been given.", tel: "అర్ఘ్యం ఇవ్వకుండా నైవేద్యం పెట్టకూడదు." },
        { roman: "Do not break the course once begun; this vrata runs the Sundays of a whole year.", tel: "మొదలుపెట్టిన వ్రతాన్ని మధ్యలో ఆపకూడదు. ఇది ఏడాది పొడుగునా ఆదివారాలు సాగుతుంది." },
      ],
      source: { roman: "A widely kept Śrāvaṇa household practice for Sūrya, drawn from the year-long Sunday vrata in which each month has its own name of the sun — Gabhasti in Śrāvaṇa. The names spoken at each arghya follow your family's own list.", tel: "ఇది శ్రావణంలో సూర్యునికి విస్తృతంగా పాటించే గృహాచారం. ప్రతి నెలకు సూర్యుని ఒక నామం ఉండే సంవత్సర ఆదివార వ్రతం నుండి దీన్ని తీసుకున్నాము. శ్రావణంలో ఆ నామం గభస్తి. అర్ఘ్యంలో పలికే నామాలు మీ కుటుంబ ఆచారాన్ని అనుసరించాలి." },
    },

    /* ---------------------------------------------------------- */
      /* Printed witness: Vratarāja of Viśvanātha, Khemraj ed. — the Somavāra pūjāvidhi and
         its Skanda Purāṇa vrata from printed p. 896, and the Ekabhukta Somavāra vrata of
         the Bhaviṣya Purāṇa from printed p. 908, which is the single-meal form kept here.
         Both name Śrāvaṇa first among the months in which the vrata is taken up, on the
         month's first Monday. The aṅga-pūjā names in the step below are that book's, and
         are corrected to it: it reads bhavāya bhavanāśāya mahādevāya dhīmate / ugrāya
         cogranāśāya śarvāya śaśimauline / rudrāya nīlakaṇṭhāya śivāya bhavahāriṇe. */
    {
      id: "shravana-somavaram", deity: "shiva", kind: "vratam",
      name: { roman: "Śrāvaṇa Somavāram", deva: "श्रावण सोमवारम्", tel: "శ్రావణ సోమవారం" },
      rule: { roman: "Every Monday of Śrāvaṇa", deva: "श्रावण के प्रत्येक सोमवार", tel: "శ్రావణ మాసంలోని ప్రతి సోమవారం" },
      weekly: 1,
      window: (y) => { const s = monthStart(y, MASA.shravana); return s ? [s, monthEnd(y, MASA.shravana) || new Date(s.getFullYear(), s.getMonth(), s.getDate() + 29)] : null; },
      find: (y) => { const d = monthStart(y, MASA.shravana); if (!d) return null; while (d.getDay() !== 1) d.setDate(d.getDate() + 1); return d; },
      duration: { roman: "A single evening meal — the nakta vrata", tel: "సాయంత్రం ఒంటిపూట భోజనం — నక్తవ్రతం" },
      tagline: { roman: "Every Somavāra vratam of the year, gathered into Śrāvaṇa's own.", tel: "ఏడాదంతా సోమవార వ్రతాలు చేసిన ఫలం శ్రావణంలోనే దొరుకుతుంది." },
      who: { roman: "Kept by Śiva's devotees; said to carry the merit of every month's Somavāra vratam at once.", tel: "శివభక్తులు చేస్తారు. అన్ని నెలల సోమవార వ్రతాల ఫలం దీనితో వస్తుందని చెబుతారు." },
      significance: [
        { roman: "Even one who could not keep every Monday vrata across the twelve months may keep only Śrāvaṇa's for Śiva's pleasure, and it is said to carry the merit of all of them.", tel: "పన్నెండు నెలలలో వచ్చే సోమవార వ్రతములన్నీ చేయలేకపోయినా, ఈ మాసంలో వచ్చే సోమవార వ్రతాలను శివప్రీతిగా ఆచరించడంవలన అన్ని నెలలలో చేసిన ఫలితం పొందవచ్చు." },
      ],
      timeline: [
        { t: { roman: "Before the pūjā", tel: "పూజకు ముందు" }, d: { roman: "Bathe well and put on clean white clothes. The vow is taken for the well-being of the household, for long life, health and prosperity, and for the pleasure of Umā and Maheśvara.", tel: "చక్కగా స్నానం చేసి శుభ్రమైన తెల్లని వస్త్రాలు ధరించాలి. ఇంటివారి క్షేమం, స్థైర్యం, ఆయురారోగ్యాలు, ఐశ్వర్య వృద్ధి కోసం, ఉమామహేశ్వరుల ప్రీతి కోసం సంకల్పం చెప్పుకోవాలి." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Meditate on Śiva with the verse beginning \"rajatagirinibham\", then offer the sixteen services with the mantra oṁ namaḥ śivāya.", tel: "'ధ్యాయేన్నిత్యం మహేశం రజతగిరినిభం' అనే శ్లోకంతో ధ్యానించి, 'ఓం నమః శివాయ' మంత్రంతో పదహారు ఉపచారాలు సమర్పించాలి." } },
        { t: { roman: "Through the day", tel: "పగలంతా" }, d: { roman: "Keep the vrata through the day. Recite Śiva's stotras, and read or hear his stories.", tel: "పగలంతా వ్రత నియమం పాటించాలి. శివ స్తోత్రాలు చదివి, ఆయన కథలను చదవాలి లేదా వినాలి." } },
        { t: { roman: "Evening", tel: "సాయంత్రం" }, d: { roman: "Take the single meal, after the worship is done.", tel: "పూజ పూర్తయిన తరువాత ఒంటిపూట భోజనం చేయాలి." } },
      ],
      samagri: [
        { roman: "White flowers — mālatī, white lotus, campaka, kunda, mandāra, punnāga and śatapatra", tel: "తెల్లని పువ్వులు — మాలతి, తెల్లతామర, సంపెంగ, మల్లె, మందార, పున్నాగ, శతపత్రం" },
        { roman: "A white cloth for the seat, and white clothes to wear", tel: "పీఠానికి తెల్లని వస్త్రం, ధరించడానికి తెల్లని బట్టలు" },
        { roman: "Sandal for the smearing, and sandalwood incense", tel: "గంధం, చందనపు ధూపం" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
        { roman: "Akṣata, a ghee lamp and camphor", tel: "అక్షతలు, నేతి దీపం, కర్పూరం" },
      ],
      vidhi: [
        { step: { roman: "Nakta vrata", tel: "నక్తవ్రతం" }, detail: { roman: "Keep a single meal, taken in the evening.", tel: "నక్తవ్రతం ఆచరించి సాయంత్రం ఒంటిపూట భోజనం చేయాలి." } },
        { step: { roman: "Ṣoḍaśopacāra", tel: "షోడశోపచారం" }, detail: { roman: "Worship Śiva with the sixteen upacāras.", tel: "శివుని షోడశోపచారములతో పూజించాలి." } },
        { step: { roman: "Stotra & kathā", tel: "స్తోత్రం, కథ" }, detail: { roman: "Recite Śiva's stotras, then read or listen to his stories.", tel: "స్తోత్రాలు చదివి శివుని కథలను చదవాలి లేదా వినాలి." } },
        { step: { roman: "The names", tel: "నామాలు" }, detail: { roman: "Chant: Bhavāya Bhavanāśāya Mahādevāya dhīmate, Ugrāya ca Ugranāśāya Śarvāya Śaśimauline, Rudrāya Nīlakaṇṭhāya Śivāya Bhavahāriṇe — and worship the limbs with them, from the feet upward.", tel: "'భవాయ భవనాశాయ మహాదేవాయ ధీమతే, ఉగ్రాయ చోగ్రనాశాయ శర్వాయ శశిమౌళినే, రుద్రాయ నీలకంఠాయ శివాయ భవహారిణే' అనే నామాలను జపిస్తూ, పాదాల నుండి పైకి అంగ పూజ చేయాలి." } },
      ],
      stotras: [{ deity: "shiva", m: "mahamrtyu" }, { deity: "shiva", m: "rudram" }],
      naivedya: [
        { item: { roman: "Milk and pañcāmṛta", tel: "పాలు, పంచామృతం" }, note: { roman: "The pañcāmṛta bath is among the services; the milk is offered first.", tel: "పంచామృత స్నానం ఉపచారాలలో ఒకటి. పాలు ముందుగా సమర్పిస్తారు." } },
        { item: { roman: "Pāyasam", tel: "పాయసం" }, note: { roman: "Rice in milk — the usual offering of a Śiva pūjā in Telugu households.", tel: "పాలలో బియ్యం వండి సమర్పిస్తారు. తెలుగు ఇళ్లలో శివ పూజకు ఇది సాధారణ నివేదన." } },
        { item: { roman: "Whatever grains the household wishes", tel: "ఇంటివారు కోరిన ధాన్యాలు" }, note: { roman: "The food is left to the worshipper: whatever is desired is prepared.", tel: "ఏ నివేదన పెట్టాలన్నది పూజ చేసేవారి ఇష్టం. వారు కోరినవే సిద్ధం చేయాలి." } },
      ],
      dos: [
        { roman: "Take the vow on the first Monday of Śrāvaṇa; Śrāvaṇa is the first of the months in which it is taken up.", tel: "శ్రావణంలో మొదటి సోమవారం నాడు సంకల్పం చెప్పుకోవాలి. మొదలుపెట్టదగిన నెలల్లో శ్రావణమే మొదటిది." },
        { roman: "Keep it whoever you are — a brahmacārin, a householder, a girl, a married woman and a widow may all keep it.", tel: "ఎవరైనా చేయవచ్చు. బ్రహ్మచారి, గృహస్థు, కన్య, భర్త ఉన్న స్త్రీ, భర్త లేని స్త్రీ, అందరూ చేయవచ్చు." },
        { roman: "Put on white, and offer white flowers.", tel: "తెల్లని బట్టలు ధరించి, తెల్లని పువ్వులు సమర్పించాలి." },
        { roman: "Finish the course in the month in which it was begun.", tel: "మొదలుపెట్టిన నెలలోనే క్రమాన్ని ముగించాలి." },
      ],
      donts: [
        { roman: "Do not break the course once begun; a broken vrata loses all its fruit.", tel: "మొదలుపెట్టిన వ్రతాన్ని మధ్యలో ఆపకూడదు. మధ్యలో ఆపితే ఫలమంతా పోతుంది." },
        { roman: "Do not keep it in anger or ill will; it is kept free of anger, pride, hatred and backbiting.", tel: "వ్రతాన్ని కోపం, అహంకారం, ద్వేషం, చాడీలు లేకుండా చేయాలి." },
      ],
      source: { roman: "A common Śrāvaṇa household practice for Śiva; some keep the nakta vrata strictly, others simply take grain only in the evening — follow your family's line.", tel: "ఇది శివునికి శ్రావణంలో పాటించే సాధారణ గృహాచారం. కొందరు నక్తవ్రతం కచ్చితంగా పాటిస్తారు, కొందరు సాయంత్రం వరకు మాత్రమే ధాన్యం తీసుకుంటారు. మీ కుటుంబ ఆచారాన్నే పాటించండి." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "rohini-chandra-shiva", deity: "shiva", kind: "vratam",
      name: {"roman": "Rohiṇī Candra Śayana Vratam · Śiva ārādhana", "deva": "रोहिणी चन्द्र शयन व्रतम् · शिव आराधना", "tel": "రోహిణీ చంద్ర శయన వ్రతం · శివారాధన పద్ధతి"},
      rule: {"roman": "A Monday that falls on a Pūrṇimā", "tel": "సోమవారం పూర్ణిమ కలిసి వచ్చిన రోజు", "deva": "सोमवार पूर्णिमा"},
      find: (y, m) => {
        /* a Monday that is a Pūrṇimā: walk the full moons from the month's
           first day until one falls on a Monday */
        let d = (typeof m === "number") ? new Date(y, m, 1) : new Date();
        for (let i = 0; i < 14; i++) {
          const p = P().nextTithiFrom(d, T.purnima, REF());
          if (!p) return null;
          if (p.getDay() === 1) return p;
          d = new Date(p.getFullYear(), p.getMonth(), p.getDate() + 1);
        }
        return null;
      },
      everyMonth: true,
      duration: {"roman": "One day · one meal", "tel": "ఒక రోజు · ఒక్క పూట భోజనం"},
      tagline: {"roman": "Milk abhiṣeka to Śiva and jaggery pāyasam offered in the moonlight, for a bright face all one's life.", "tel": "శివుడికి పాలాభిషేకం, వెన్నెలలో బెల్లం పాయసం నైవేద్యం. జీవితాంతం ముఖంలో కళ కోసం."},
      who: {"roman": "Anyone, man or woman.", "tel": "స్త్రీలు, పురుషులు ఎవరైనా చేయవచ్చు."},
      significance: [{"roman": "Some lose the brightness of the face early. By the grace of Rohiṇī and the Moon, the face keeps its brightness and the body its vigour.", "tel": "కొందరికి ముఖం త్వరగా కళ తప్పుతుంది. రోహిణీ చంద్రుల అనుగ్రహం ఉంటే ముఖంలో కళ, ఒంట్లో చురుకుదనం ఉంటాయి."}, {"roman": "It gives beauty, health and long life. The forefathers hold it very dear. The one who keeps it reaches the world of the Moon and at last attains liberation. A woman who keeps it gains the same fruit.", "tel": "రూపం, ఆరోగ్యం, ఆయుష్షు ఇస్తుంది. పితృదేవతలకు ఇది ఎంతో ప్రియమైనది. చంద్రలోకం పొంది, చివరికి ముక్తి పొందుతారు. స్త్రీలు చేసినా ఇదే ఫలం."}],
      vidhi: [{"step": {"roman": "Bath", "tel": "స్నానం"}, "detail": {"roman": "Bathe on the day.", "tel": "ఆ రోజు స్నానం చేయాలి."}}, {"step": {"roman": "Abhiṣeka", "tel": "అభిషేకం"}, "detail": {"roman": "Bathe Śiva with milk. Take that milk as tīrtha.", "tel": "శివుడికి పాలతో అభిషేకం చేయాలి. ఆ పాలను తీర్థంగా తీసుకోవాలి."}}, {"step": {"roman": "Pūjā", "tel": "పూజ"}, "detail": {"roman": "Worship Śiva with white flowers.", "tel": "తెల్లని పువ్వులతో శివుడిని పూజించాలి."}}, {"step": {"roman": "One meal", "tel": "ఒక్క పూట భోజనం"}, "detail": {"roman": "Eat only one meal on that day.", "tel": "ఆ రోజు ఒక్క పూట మాత్రమే భోజనం చేయాలి."}}, {"step": {"roman": "Pāyasam", "tel": "పాయసం"}, "detail": {"roman": "Towards evening, cook rice in milk, cow's milk if possible. Sweeten it with jaggery only, never sugar.", "tel": "సాయంత్రానికి బియ్యాన్ని పాలలోనే ఉడికించి పాయసం చేయాలి. ఆవు పాలు అయితే మరీ మంచిది. బెల్లం మాత్రమే వేయాలి. పంచదార వేయకూడదు."}}, {"step": {"roman": "Naivedya in moonlight", "tel": "వెన్నెలలో నైవేద్యం"}, "detail": {"roman": "At dusk, as the moon rises, offer the pāyasam to Śiva in the moonlight.", "tel": "సాయం సంధ్య వేళ, చంద్రుడు ఉదయిస్తున్నప్పుడు, వెన్నెలలో శివుడికి ఆ పాయసం నైవేద్యం పెట్టాలి."}}, {"step": {"roman": "Prasāda", "tel": "ప్రసాదం"}, "detail": {"roman": "Eat the pāyasam yourself, and touch a little to the head. Recite the ślokas below while eating; one who cannot read them may listen.", "tel": "ఆ పాయసాన్ని తాము తినాలి. తలకూ కొంచెం పెట్టుకోవాలి. తినేటప్పుడు కింది శ్లోకాలు చదవాలి. చదవలేనివారు విన్నా చాలు."}}, {"step": {"roman": "Candra pūjā", "tel": "చంద్ర పూజ"}, "detail": {"roman": "Then worship the Moon.", "tel": "తర్వాత చంద్రుడిని పూజించాలి."}}, {"step": {"roman": "Dāna", "tel": "దానం"}, "detail": {"roman": "Give silver as a gift, as much as you are able.", "tel": "తమ శక్తి కొద్దీ వెండిని దానం చేయాలి."}}],
      slokasHead: {"roman": "The Moon's names, from the feet to the head", "tel": "సోముడి నామాలతో అంగ పూజ — పాదాల నుండి శిరస్సు వరకు"},
      slokas: [{"deva": "सोमाय शान्ताय नमोऽस्तु पादाव् अनन्तधाम्नेति च जानुजङ्घे ।\nऊरुद्वयं चापि जलोदराय सम्पूजयेन्मेढ्रमनन्तबाहवे ॥ १ ॥", "tel": "సోమాయ శాంతాయ నమోఽస్తు పాదావ్ అనంతధామ్నేతి చ జానుజంఘే ।\nఊరుద్వయం చాపి జలోదరాయ సంపూజయేన్మేఢ్రమనంతబాహవే ॥ 1 ॥"}, {"deva": "नमो नमः कामसुखप्रदाय कटिः शशाङ्कस्य सदार्चनीया ।\nतथोदरं चाप्यमृतोदराय नाभिः शशाङ्काय नमोऽभिपूज्या ॥ २ ॥", "tel": "నమో నమః కామసుఖప్రదాయ కటిః శశాంకస్య సదార్చనీయా ।\nతథోదరం చాప్యమృతోదరాయ నాభిః శశాంకాయ నమోఽభిపూజ్యా ॥ 2 ॥"}, {"deva": "नमोऽस्तु चन्द्राय मुखं च पूज्यं दन्ता द्विजानामधिपाय पूज्याः ।\nहास्यं नमश्चन्द्रमसेऽभिपूज्यम् ओष्ठौ कुमुद्वन्तवनप्रियाय ॥ ३ ॥", "tel": "నమోఽస్తు చంద్రాయ ముఖం చ పూజ్యం దంతా ద్విజానామధిపాయ పూజ్యాః ।\nహాస్యం నమశ్చంద్రమసేఽభిపూజ్యమ్ ఓష్ఠౌ కుముద్వంతవనప్రియాయ ॥ 3 ॥"}, {"deva": "नासा च नाथाय वनौषधीनाम् आनन्दभूताय पुनर्भ्रुवौ च ।\nनेत्रद्वयं पद्मनिभं तथेन्दोर् इन्दीवरश्यामकराय शौरेः ॥ ४ ॥", "tel": "నాసా చ నాథాయ వనౌషధీనామ్ ఆనందభూతాయ పునర్భ్రువౌ చ ।\nనేత్రద్వయం పద్మనిభం తథేందోర్ ఇందీవరశ్యామకరాయ శౌరేః ॥ 4 ॥"}, {"deva": "नमः समस्ताध्वरवन्दिताय कर्णद्वयं दैत्यनिषूदनाय ।\nललाटमिन्दोरुदधिप्रियाय केशाः सुषुम्नाधिपतेः प्रपूज्याः ॥ ५ ॥", "tel": "నమః సమస్తాధ్వరవందితాయ కర్ణద్వయం దైత్యనిషూదనాయ ।\nలలాటమిందోరుదధిప్రియాయ కేశాః సుషుమ్నాధిపతేః ప్రపూజ్యాః ॥ 5 ॥"}, {"deva": "शिरः शशाङ्काय नमो मुरारेर् विश्वेश्वरायेति नमः किरीटिने ।\nपद्मप्रिये रोहिणि नाम लक्ष्मीः सौभाग्यसौख्यामृतचारुकाये ॥ ६ ॥", "tel": "శిరః శశాంకాయ నమో మురారేర్ విశ్వేశ్వరాయేతి నమః కిరీటినే ।\nపద్మప్రియే రోహిణి నామ లక్ష్మీః సౌభాగ్యసౌఖ్యామృతచారుకాయే ॥ 6 ॥"}],
      slokasMeaning: {"roman": "Each limb is worshipped with one name of the Moon. The last line worships Goddess Rohiṇī.", "tel": "ఒక్కో అవయవాన్ని చంద్రుడి ఒక్కో పేరుతో పూజించడం. చివరి పాదం రోహిణీ దేవిని పూజిస్తుంది."},
      source: {"roman": "Matsya Purāṇa, chapter 57.", "tel": "మత్స్య పురాణం, 57వ అధ్యాయం."},
    },
    /* ---------------------------------------------------------- */
    {
      id: "rohini-chandra-vishnu", deity: "vishnu", kind: "vratam",
      name: {"roman": "Rohiṇī Candra Śayana Vratam · Viṣṇu ārādhana", "deva": "रोहिणी चन्द्र शयन व्रतम् · विष्णु आराधना", "tel": "రోహిణీ చంద్ర శయన వ్రతం · విష్ణు ఆరాధన పద్ధతి"},
      rule: {"roman": "A Monday that falls on a Pūrṇimā", "tel": "సోమవారం పూర్ణిమ కలిసి వచ్చిన రోజు", "deva": "सोमवार पूर्णिमा"},
      find: (y, m) => {
        /* a Monday that is a Pūrṇimā: walk the full moons from the month's
           first day until one falls on a Monday */
        let d = (typeof m === "number") ? new Date(y, m, 1) : new Date();
        for (let i = 0; i < 14; i++) {
          const p = P().nextTithiFrom(d, T.purnima, REF());
          if (!p) return null;
          if (p.getDay() === 1) return p;
          d = new Date(p.getFullYear(), p.getMonth(), p.getDate() + 1);
        }
        return null;
      },
      everyMonth: true,
      duration: {"roman": "One year · each Monday Pūrṇimā", "tel": "ఒక సంవత్సరం · ప్రతి సోమవారం పూర్ణిమ"},
      tagline: {"roman": "Viṣṇu worshipped with the Moon's names, kept for a year.", "tel": "చంద్రుడి నామాలతో విష్ణు పూజ. ఏడాది పాటు చేసే వ్రతం."},
      who: {"roman": "Anyone, man or woman.", "tel": "స్త్రీలు, పురుషులు ఎవరైనా చేయవచ్చు."},
      significance: [{"roman": "Some lose the brightness of the face early. By the grace of Rohiṇī and the Moon, the face keeps its brightness and the body its vigour.", "tel": "కొందరికి ముఖం త్వరగా కళ తప్పుతుంది. రోహిణీ చంద్రుల అనుగ్రహం ఉంటే ముఖంలో కళ, ఒంట్లో చురుకుదనం ఉంటాయి."}, {"roman": "It gives beauty, health and long life. The forefathers hold it very dear. The one who keeps it reaches the world of the Moon and at last attains liberation. A woman who keeps it gains the same fruit.", "tel": "రూపం, ఆరోగ్యం, ఆయుష్షు ఇస్తుంది. పితృదేవతలకు ఇది ఎంతో ప్రియమైనది. చంద్రలోకం పొంది, చివరికి ముక్తి పొందుతారు. స్త్రీలు చేసినా ఇదే ఫలం."}],
      vidhi: [{"step": {"roman": "Bath", "tel": "స్నానం"}, "detail": {"roman": "Bathe with pañcagavya and mustard seed.", "tel": "పంచగవ్యంతో, ఆవాలతో స్నానం చేయాలి."}}, {"step": {"roman": "Japa", "tel": "జపం"}, "detail": {"roman": "Recite the Vedic mantra “āpyāyasva” 108 times. One who does not recite Veda mantras says with devotion: somāya varadāyātha viṣṇave ca namo namaḥ.", "tel": "“ఆప్యాయస్వ” అనే వేద మంత్రాన్ని 108 సార్లు జపించాలి. వేద మంత్రం చెప్పలేనివారు భక్తితో “సోమాయ వరదాయాథ విష్ణవే చ నమో నమః” అని జపించాలి."}}, {"step": {"roman": "Pūjā", "tel": "పూజ"}, "detail": {"roman": "At home, worship Viṣṇu with fruit and flowers, reciting the Moon's names in the ślokas below, from the feet to the head.", "tel": "ఇంటికి వచ్చి, పండ్లు, పువ్వులతో విష్ణువును పూజించాలి. కింది శ్లోకాలలోని చంద్రుడి నామాలతో పాదాల నుండి శిరస్సు వరకు పూజించాలి."}}, {"step": {"roman": "Rohiṇī pūjā", "tel": "రోహిణీ పూజ"}, "detail": {"roman": "Worship Goddess Rohiṇī with fragrant flowers, incense and naivedya.", "tel": "రోహిణీ దేవిని సువాసన గల పువ్వులతో, ధూపం, నైవేద్యంతో పూజించాలి."}}, {"step": {"roman": "Night", "tel": "రాత్రి"}, "detail": {"roman": "Sleep on the ground that night.", "tel": "ఆ రాత్రి నేల మీద పడుకోవాలి."}}, {"step": {"roman": "Morning gift", "tel": "ఉదయం దానం"}, "detail": {"roman": "Rise, bathe, and saying “namaḥ pāpavināśanāya”, give a brahmin a pot of water with gold in it.", "tel": "తెల్లవారి లేచి స్నానం చేయాలి. “నమః పాపవినాశనాయ” అంటూ బంగారం ఉంచిన నీటి కలశాన్ని ఒక బ్రాహ్మణుడికి దానం చేయాలి."}}, {"step": {"roman": "Pāraṇa", "tel": "పారణ"}, "detail": {"roman": "Take a little cow's urine. Then eat twenty-eight mouthfuls of rice without meat or salt, with milk and ghee. Listen to the itihāsa for a short while.", "tel": "కొంచెం గోమూత్రం తీసుకోవాలి. మాంసం, ఉప్పు లేని అన్నాన్ని పాలు, నెయ్యితో 28 ముద్దలు తినాలి. తర్వాత కొంతసేపు ఇతిహాసం వినాలి."}}, {"step": {"roman": "For a year", "tel": "ఏడాది పాటు"}, "detail": {"roman": "Keep it in this way for a year. From Śrāvaṇa onwards, worship each month with that month's flowers.", "tel": "ఇలా ఏడాది పాటు చేయాలి. శ్రావణం నుండి మొదలు పెట్టి, ప్రతి నెలా ఆ నెల పువ్వులతో పూజించాలి."}}, {"step": {"roman": "Completion", "tel": "వ్రత సమాప్తి"}, "detail": {"roman": "At the end, have a golden image of Rohiṇī and the Moon made and give it in the forenoon, with a bed, a white cow and a conch. Honour a brahmin couple with ornaments, as the Moon with his wife.", "tel": "వ్రతం పూర్తయినప్పుడు బంగారంతో రోహిణీ చంద్రుల ప్రతిమ చేయించి, ఉదయం దానం చేయాలి. మంచం, తెల్లని ఆవు, శంఖం కూడా ఇవ్వాలి. ఒక బ్రాహ్మణ దంపతులను ఆభరణాలతో సత్కరించాలి. వారిని భార్యతో కూడిన చంద్రుడిగా భావించాలి."}}],
      slokasHead: {"roman": "The Moon's names, from the feet to the head", "tel": "సోముడి నామాలతో అంగ పూజ — పాదాల నుండి శిరస్సు వరకు"},
      slokas: [{"deva": "सोमाय शान्ताय नमोऽस्तु पादाव् अनन्तधाम्नेति च जानुजङ्घे ।\nऊरुद्वयं चापि जलोदराय सम्पूजयेन्मेढ्रमनन्तबाहवे ॥ १ ॥", "tel": "సోమాయ శాంతాయ నమోఽస్తు పాదావ్ అనంతధామ్నేతి చ జానుజంఘే ।\nఊరుద్వయం చాపి జలోదరాయ సంపూజయేన్మేఢ్రమనంతబాహవే ॥ 1 ॥"}, {"deva": "नमो नमः कामसुखप्रदाय कटिः शशाङ्कस्य सदार्चनीया ।\nतथोदरं चाप्यमृतोदराय नाभिः शशाङ्काय नमोऽभिपूज्या ॥ २ ॥", "tel": "నమో నమః కామసుఖప్రదాయ కటిః శశాంకస్య సదార్చనీయా ।\nతథోదరం చాప్యమృతోదరాయ నాభిః శశాంకాయ నమోఽభిపూజ్యా ॥ 2 ॥"}, {"deva": "नमोऽस्तु चन्द्राय मुखं च पूज्यं दन्ता द्विजानामधिपाय पूज्याः ।\nहास्यं नमश्चन्द्रमसेऽभिपूज्यम् ओष्ठौ कुमुद्वन्तवनप्रियाय ॥ ३ ॥", "tel": "నమోఽస్తు చంద్రాయ ముఖం చ పూజ్యం దంతా ద్విజానామధిపాయ పూజ్యాః ।\nహాస్యం నమశ్చంద్రమసేఽభిపూజ్యమ్ ఓష్ఠౌ కుముద్వంతవనప్రియాయ ॥ 3 ॥"}, {"deva": "नासा च नाथाय वनौषधीनाम् आनन्दभूताय पुनर्भ्रुवौ च ।\nनेत्रद्वयं पद्मनिभं तथेन्दोर् इन्दीवरश्यामकराय शौरेः ॥ ४ ॥", "tel": "నాసా చ నాథాయ వనౌషధీనామ్ ఆనందభూతాయ పునర్భ్రువౌ చ ।\nనేత్రద్వయం పద్మనిభం తథేందోర్ ఇందీవరశ్యామకరాయ శౌరేః ॥ 4 ॥"}, {"deva": "नमः समस्ताध्वरवन्दिताय कर्णद्वयं दैत्यनिषूदनाय ।\nललाटमिन्दोरुदधिप्रियाय केशाः सुषुम्नाधिपतेः प्रपूज्याः ॥ ५ ॥", "tel": "నమః సమస్తాధ్వరవందితాయ కర్ణద్వయం దైత్యనిషూదనాయ ।\nలలాటమిందోరుదధిప్రియాయ కేశాః సుషుమ్నాధిపతేః ప్రపూజ్యాః ॥ 5 ॥"}, {"deva": "शिरः शशाङ्काय नमो मुरारेर् विश्वेश्वरायेति नमः किरीटिने ।\nपद्मप्रिये रोहिणि नाम लक्ष्मीः सौभाग्यसौख्यामृतचारुकाये ॥ ६ ॥", "tel": "శిరః శశాంకాయ నమో మురారేర్ విశ్వేశ్వరాయేతి నమః కిరీటినే ।\nపద్మప్రియే రోహిణి నామ లక్ష్మీః సౌభాగ్యసౌఖ్యామృతచారుకాయే ॥ 6 ॥"}],
      slokasMeaning: {"roman": "Each limb is worshipped with one name of the Moon. The last line worships Goddess Rohiṇī.", "tel": "ఒక్కో అవయవాన్ని చంద్రుడి ఒక్కో పేరుతో పూజించడం. చివరి పాదం రోహిణీ దేవిని పూజిస్తుంది."},
      prayerHead: {"roman": "Prayer at the gift", "tel": "దానం చేసేటప్పుడు చదివే ప్రార్థన"},
      prayer: [{"deva": "यथा न रोहिणी कृष्ण शय्यां संत्यज्य गच्छति ।\nसोमरूपस्य ते तद्वन् ममाभेदोऽस्तु भूतिभिः ॥ १ ॥", "tel": "యథా న రోహిణీ కృష్ణ శయ్యాం సంత్యజ్య గచ్ఛతి ।\nసోమరూపస్య తే తద్వన్ మమాభేదోఽస్తు భూతిభిః ॥ 1 ॥"}, {"deva": "यथा त्वमेव सर्वेषां परमानन्दमुक्तिदः ।\nभुक्तिर्मुक्तिस्तथा भक्तिस् त्वयि चन्द्रास्तु मे सदा ॥ २ ॥", "tel": "యథా త్వమేవ సర్వేషాం పరమానందముక్తిదః ।\nభుక్తిర్ముక్తిస్తథా భక్తిస్ త్వయి చంద్రాస్తు మే సదా ॥ 2 ॥"}],
      prayerMeaning: {"roman": "As Rohiṇī never leaves your bed, O Kṛṣṇa, so may your grace in the form of the Moon never leave me. O Moon, you alone give joy and liberation to all; may I always have happiness, liberation and devotion to you.", "tel": "కృష్ణా, రోహిణి నీ శయ్యను ఎప్పుడూ విడిచిపోనట్లే, సోమరూపుడవైన నీ అనుగ్రహం నన్ను ఎప్పుడూ విడవకూడదు. చంద్రా, నీవే అందరికీ ఆనందాన్నీ ముక్తినీ ఇచ్చేవాడివి. నాకు సుఖం, ముక్తి, నీ మీద భక్తి ఎప్పుడూ ఉండాలి."},
      source: {"roman": "Matsya Purāṇa, chapter 57.", "tel": "మత్స్య పురాణం, 57వ అధ్యాయం."},
    },
    /* ---------------------------------------------------------- */
    /* Āditya Śayana Vratam — Matsya Purāṇa 55, the chapter that follows the
       Nakṣatrapuruṣa vrata of ch. 54. Collated on two independent witnesses that
       agree verbatim through the nyāsa: the GRETIL TEI of the Ānandāśrama text
       (cached at stotras/bin/cache/sa_matsyapurANa1-176.xml) and sa.wikisource's
       मत्स्यपुराणम्/अध्यायः ५५. Two places in the nyāsa are settled by position in the
       verse rather than by an explicit nakṣatra word: the tongue at Ārdrā and the
       nose at Punarvasu both stand under `namaḥ savitre` in v. 13, which names
       Punarvasu but not Ārdrā. No third witness was read. */
    {
      id: "aditya-shayana", deity: "surya", kind: "vratam",
      name: {"roman": "Āditya Śayana Vratam", "tel": "ఆదిత్య శయన వ్రతం", "deva": "आदित्यशयन व्रतम्"},
      rule: {"roman": "Begun on a Sunday carrying Hasta; then each nakṣatra as it comes", "tel": "హస్త నక్షత్రం ఉన్న ఆదివారం మొదలు పెట్టాలి. ఆ రోజు సప్తమి కూడా అయితే ఇంకా మంచిది. తర్వాత ఒక్కో నక్షత్రం వచ్చినప్పుడు ఒక్కో పూజ.", "deva": "हस्त सप्तमी रविवार"},
      find: (y) => {
        /* the day the vrata is begun. The chapter's own day is a Sunday that is
           Saptamī with Hasta, which is rare — across 2025-2032 the engine finds
           one only in 2029 (7 Jan). So the year's first Sunday carrying Hasta is
           returned where the full coincidence does not come, which is the day the
           tradition keeps as Ādityahasta. Scanned day by day rather than derived
           from a tithi, because the rule is a coincidence of vāra, tithi and
           nakṣatra and no one of the three leads. */
        const Pa = P(), loc = REF();
        let first = null;
        for (let d = new Date(y, 0, 1); d.getFullYear() === y; d = new Date(y, d.getMonth(), d.getDate() + 1)) {
          if (d.getDay() !== 0) continue;
          const pa = Pa.forDay(d, loc);
          if (pa.nakIdx !== 12) continue;
          if (pa.tithiIndex === 6 || pa.tithiIndex === 21) return d;   // the full rule
          if (!first) first = d;                                       // Hasta on a Sunday
        }
        return first;
      },
      duration: {"roman": "A year · one worship on each of the twenty-seven nakṣatras", "tel": "ఏడాది · 27 నక్షత్రాలకూ ఒక్కో పూజ"},
      tagline: {"roman": "The Sun invoked limb by limb as each nakṣatra comes round, and a bed given at the end.", "tel": "ఒక్కో నక్షత్రం వచ్చినప్పుడు ఒక్కో అంగంలో సూర్యుడిని ఆవాహన చేయడం. చివర శయ్యా దానం."},
      who: {"roman": "Anyone, man or woman. It is the vrata named for one who cannot keep a fast.", "tel": "స్త్రీలు, పురుషులు ఎవరైనా చేయవచ్చు. ఉపవాసం చేయలేనివారి కోసం చెప్పిన వ్రతం ఇది."},
      significance: [{"roman": "Nārada asks what vrata gives the fruit of a fast to one who cannot fast, whether from illness or from want of practice. The answer is this one: a meal at night is allowed in it, and its fruit does not wear away.", "tel": "ఉపవాసం చేయలేనివారికి — అనారోగ్యం వల్ల కానీ, అలవాటు లేక కానీ — ఉపవాస ఫలం ఇచ్చే వ్రతం ఏది అని నారదుడు అడుగుతాడు. దానికి చెప్పిన వ్రతం ఇది. ఇందులో రాత్రి భోజనం చేయవచ్చు. దీని ఫలం తరిగిపోదు."}, {"roman": "On each nakṣatra day one name of the Sun is said and the hand is placed on the limb that belongs to it. Over the twenty-seven nakṣatras the Sun is invoked into the whole body.", "tel": "ఒక్కో నక్షత్రం రోజున సూర్యుడి ఒక్కో నామం చదివి, ఆ నామానికి చెప్పిన అంగం మీద చెయ్యి పెట్టాలి. 27 నక్షత్రాలు పూర్తయ్యేసరికి శరీరమంతటా సూర్యుడిని ఆవాహన చేసినట్టు అవుతుంది."}, {"roman": "The fruit stated is health for as long as one lives, and a peaceful end — not a long illness and not a death on a sick bed.", "tel": "ఈ వ్రత ఫలం — బతికినంతకాలం ఆరోగ్యం, చివర ప్రశాంతమైన ముగింపు. మంచం పట్టి, ఆసుపత్రి పాలై ఉండడం ఉండదు."}],
      vidhi: [{"step": {"roman": "Bath", "tel": "స్నానం"}, "detail": {"roman": "Bathe on the day the nakṣatra falls, as the pañcāṅga gives it.", "tel": "పంచాంగంలో ఆ నక్షత్రం ఉన్న రోజు స్నానం చేయాలి."}}, {"step": {"roman": "Where the worship is offered", "tel": "పూజ ఎక్కడ"}, "detail": {"roman": "Worship Umā and Maheśvara with the names of the Sun. The worship may be offered on a Śivaliṅga at home. Between Umā's lord and the Sun no difference is seen.", "tel": "సూర్య నామాలతో ఉమామహేశ్వరులను పూజించాలి. ఇంట్లో శివలింగం మీద కూడా పూజ చేయవచ్చు. ఉమాపతికీ సూర్యుడికీ భేదం లేదని ఈ వ్రతం చెబుతుంది."}}, {"step": {"roman": "Hasta", "tel": "హస్త"}, "detail": {"roman": "Say “sūryāya namaḥ” and place the hand on the feet.", "tel": "“సూర్యాయ నమః” అని చదివి పాదాలు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Citrā", "tel": "చిత్త"}, "detail": {"roman": "Say “arkāya namaḥ” and place the hand on the ankles.", "tel": "“అర్కాయ నమః” అని చదివి మడమలు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Svātī", "tel": "స్వాతి"}, "detail": {"roman": "Say “puruṣottamāya namaḥ” and place the hand on the shanks.", "tel": "“పురుషోత్తమాయ నమః” అని చదివి పిక్కలు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Viśākhā", "tel": "విశాఖ"}, "detail": {"roman": "Say “dhātre namaḥ” and place the hand on the knees.", "tel": "“ధాత్రే నమః” అని చదివి మోకాళ్ళు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Anurādhā", "tel": "అనూరాధ"}, "detail": {"roman": "Say “sahasrabhānave namaḥ” and place the hand on the thighs.", "tel": "“సహస్రభానవే నమః” అని చదివి తొడలు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Jyeṣṭhā", "tel": "జ్యేష్ఠ"}, "detail": {"roman": "Say “anaṅgāya namaḥ” and place the hand on the guhya.", "tel": "“అనంగాయ నమః” అని చదివి గుహ్యం మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Mūla", "tel": "మూల"}, "detail": {"roman": "Say “indrāya namaḥ, somāya namaḥ” and place the hand on the waist.", "tel": "“ఇంద్రాయ నమః, సోమాయ నమః” అని చదివి నడుము మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Pūrvāṣāḍhā and Uttarāṣāḍhā", "tel": "పూర్వాషాఢ, ఉత్తరాషాఢ"}, "detail": {"roman": "Say “tvaṣṭre namaḥ, saptataraṃgamāya namaḥ” and place the hand on the navel.", "tel": "“త్వష్ట్రే నమః, సప్తతరంగమాయ నమః” అని చదివి నాభి మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Śravaṇa", "tel": "శ్రవణం"}, "detail": {"roman": "Say “tīkṣṇāṃśave namaḥ” and place the hand on the sides of the belly.", "tel": "“తీక్ష్ణాంశవే నమః” అని చదివి పొట్ట పక్కలు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Dhaniṣṭhā", "tel": "ధనిష్ఠ"}, "detail": {"roman": "Say “vikartanāya namaḥ” and place the hand on the back.", "tel": "“వికర్తనాయ నమః” అని చదివి పృష్ఠభాగం మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Śatabhiṣā", "tel": "శతభిషం"}, "detail": {"roman": "Say “dhvāntavināśanāya namaḥ” and place the hand on the eyes.", "tel": "“ధ్వాంతవినాశనాయ నమః” అని చదివి కళ్ళు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Pūrvābhādra and Uttarābhādra", "tel": "పూర్వాభాద్ర, ఉత్తరాభాద్ర"}, "detail": {"roman": "Say “caṇḍakarāya namaḥ” and place the hand on the arms.", "tel": "“చండకరాయ నమః” అని చదివి బాహువులు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Revatī", "tel": "రేవతి"}, "detail": {"roman": "Say “sāmnāmadhīśāya namaḥ” and place the hand on both hands.", "tel": "“సామ్నామధీశాయ నమః” అని చదివి రెండు చేతులు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Aśvinī", "tel": "అశ్విని"}, "detail": {"roman": "Say “saptāśvadhuraṃdharāya namaḥ” and place the hand on the nails.", "tel": "“సప్తాశ్వధురంధరాయ నమః” అని చదివి గోళ్ళు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Bharaṇī", "tel": "భరణి"}, "detail": {"roman": "Say “kaṭhoradhāmne namaḥ” and place the hand on the throat.", "tel": "“కఠోరధామ్నే నమః” అని చదివి కంఠం మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Kṛttikā", "tel": "కృత్తిక"}, "detail": {"roman": "Say “divākarāya namaḥ” and place the hand on the neck.", "tel": "“దివాకరాయ నమః” అని చదివి మెడ మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Rohiṇī", "tel": "రోహిణి"}, "detail": {"roman": "Say “ambujeśāya namaḥ” and place the hand on the lower lip.", "tel": "“అంబుజేశాయ నమః” అని చదివి కింది పెదవి మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Mṛgaśira", "tel": "మృగశిర"}, "detail": {"roman": "Say “haraye namaḥ” and place the hand on the teeth.", "tel": "“హరయే నమః” అని చదివి పళ్ళు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Ārdrā", "tel": "ఆరుద్ర"}, "detail": {"roman": "Say “savitre namaḥ” and place the hand on the tongue.", "tel": "“సవిత్రే నమః” అని చదివి నాలుక మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Punarvasu", "tel": "పునర్వసు"}, "detail": {"roman": "Say “savitre namaḥ” and place the hand on the nose.", "tel": "“సవిత్రే నమః” అని చదివి ముక్కు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Puṣya", "tel": "పుష్యమి"}, "detail": {"roman": "Say “vedaśarīradhāriṇe namaḥ” and place the hand on the forehead and the hair at the brow.", "tel": "“వేదశరీరధారిణే నమః” అని చదివి నుదురు, ముంగురులు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Āśleṣā", "tel": "ఆశ్లేష"}, "detail": {"roman": "Say “vibudhapriyāya namaḥ” and place the hand on the crown of the head.", "tel": "“విబుధప్రియాయ నమః” అని చదివి శిరస్సు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Maghā", "tel": "మఖ"}, "detail": {"roman": "Say “gogaṇeśāya namaḥ” and place the hand on the ears.", "tel": "“గోగణేశాయ నమః” అని చదివి చెవులు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Pūrva Phalgunī", "tel": "పుబ్బ"}, "detail": {"roman": "Say “gobrāhmaṇavandanāya namaḥ” and place the hand on the eyes.", "tel": "“గోబ్రాహ్మణవందనాయ నమః” అని చదివి కళ్ళు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Uttara Phalgunī", "tel": "ఉత్తర"}, "detail": {"roman": "Say “viśveśvarāya namaḥ” and place the hand on the brows.", "tel": "“విశ్వేశ్వరాయ నమః” అని చదివి కనుబొమ్మలు మీద చెయ్యి పెట్టాలి."}}, {"step": {"roman": "Śiva's weapons", "tel": "ఆయుధ పూజ"}, "detail": {"roman": "Worship the weapons too — the noose, the goad, the trident, the lotus, the skull, the serpent, the moon and the bow — and worship Śiva as Viśveśvara.", "tel": "పాశం, అంకుశం, శూలం, పద్మం, కపాలం, సర్పం, చంద్రుడు, ధనుస్సు — ఆయుధాలను కూడా పూజించాలి. విశ్వేశ్వరుడిగా శివుడిని పూజించాలి."}}, {"step": {"roman": "The day's food", "tel": "ఆ రోజు ఆహారం"}, "detail": {"roman": "Eat once, at night. The food is cooked without oil, and is without meat, without salt, and not what is left from another meal. Cook with ghee.", "tel": "రాత్రి ఒక్క పూట మాత్రమే తినాలి. నూనె లేకుండా వండాలి. మాంసం, ఉప్పు ఉండకూడదు. ఇంకొక పూట మిగిలిన ఆహారం తినకూడదు. నేతితో వండాలి."}}, {"step": {"roman": "Pāraṇa gift", "tel": "పారణ దానం"}, "detail": {"roman": "On Punarvasu, set a measure of fine rice and ghee in a vessel of udumbara wood and give it to a brāhmaṇa with gold. On the seventh pāraṇa give two cloths as well, and on the fourteenth and at the year's end give more, and feed brāhmaṇas with jaggery, milk and ghee.", "tel": "పునర్వసు నాడు మేలు బియ్యం, నెయ్యి మేడి చెక్క పాత్రలో ఉంచి, బంగారంతో కలిపి బ్రాహ్మణుడికి ఇవ్వాలి. ఏడవ పారణకు రెండు వస్త్రాలు కూడా ఇవ్వాలి. పద్నాలుగవ పారణకు, సంవత్సరం పూర్తయినప్పుడు ఇంకా ఎక్కువ ఇవ్వాలి. బెల్లం, పాలు, నెయ్యితో బ్రాహ్మణులకు భోజనం పెట్టాలి."}}, {"step": {"roman": "Śayyā dāna", "tel": "శయ్యా దానం"}, "detail": {"roman": "At the end, have a pure gold lotus made, eight aṅgulas wide, with eight petals and a pericarp, the petals set with ruby. Make ready a bed with no knot out of place, with pillow, bedding, mat and fan, and with vessels, sandals, an umbrella, a whisk, a seat, a mirror, ornaments, fruit, cloth and sandal paste. Set the lotus on the bed. Give it in the forenoon with the prayer below, together with a gentle brown milch cow with her calf, her horns gilt and her hooves shod in silver, and a bronze milking pail. Do not step across her. Then go round the gift, bow, and have all of it taken to the brāhmaṇa's house.", "tel": "వ్రతం చివర స్వచ్ఛమైన బంగారంతో ఎనిమిది అంగుళాల పద్మం చేయించాలి. దానికి ఎనిమిది రేకులు, కర్ణిక ఉండాలి. రేకులకు కెంపులు పొదగాలి. ముడి సరిగా ఉన్న మంచం సిద్ధం చేయాలి. తలగడ, పరుపు, చాప, విసనకర్ర ఉంచాలి. పాత్రలు, చెప్పులు, గొడుగు, చామరం, ఆసనం, అద్దం, ఆభరణాలు, పండ్లు, వస్త్రాలు, గంధం కూడా ఉంచాలి. మంచం మీద ఆ పద్మాన్ని ఉంచాలి. ఉదయం, కింది ప్రార్థనతో దానం ఇవ్వాలి. దూడతో ఉన్న కపిల ఆవును, దాని కొమ్ములకు బంగారం, డెక్కలకు వెండి తొడిగి, కంచు పాలపాత్రతో కలిపి ఇవ్వాలి. ఆ ఆవును దాటి వెళ్ళకూడదు. తర్వాత ప్రదక్షిణం చేసి, నమస్కరించి, ఆ దానమంతా బ్రాహ్మణుడి ఇంటికి చేర్చాలి."}}],
      slokasHead: {"roman": "The Sun's names, nakṣatra by nakṣatra", "tel": "నక్షత్రాల వారీగా సూర్య నామాలు"},
      slokas: [{"deva": "हस्ते च सूर्याय नमोऽस्तु पादाव् अर्काय चित्रासु च गुल्फदेशम् ।\nस्वातीषु जङ्घे पुरुषोत्तमाय धात्रे विशाखासु च जानुदेशम् ॥ ७ ॥", "tel": "హస్తే చ సూర్యాయ నమోఽస్తు పాదావ్ అర్కాయ చిత్రాసు చ గుల్ఫదేశమ్ ।\nస్వాతీషు జంఘే పురుషోత్తమాయ ధాత్రే విశాఖాసు చ జానుదేశమ్ ॥ 7 ॥"}, {"deva": "तथानुराधासु नमोऽभिपूज्यम् ऊरुद्वयं चैव सहस्रभानोः ।\nज्येष्ठास्वनङ्गाय नमोऽस्तु गुह्यम् इन्द्राय सोमाय कटी च मूले ॥ ८ ॥", "tel": "తథానురాధాసు నమోఽభిపూజ్యమ్ ఊరుద్వయం చైవ సహస్రభానోః ।\nజ్యేష్ఠాస్వనంగాయ నమోఽస్తు గుహ్యమ్ ఇంద్రాయ సోమాయ కటీ చ మూలే ॥ 8 ॥"}, {"deva": "पूर्वोत्तराषाढयुगे च नाभिं त्वष्ट्रे नमः सप्ततरंगमाय ।\nतीक्ष्णांशवे च श्रवणे च कुक्षौ पृष्ठं धनिष्ठासु विकर्तनाय ॥ ९ ॥", "tel": "పూర్వోత్తరాషాఢయుగే చ నాభిం త్వష్ట్రే నమః సప్తతరంగమాయ ।\nతీక్ష్ణాంశవే చ శ్రవణే చ కుక్షౌ పృష్ఠం ధనిష్ఠాసు వికర్తనాయ ॥ 9 ॥"}, {"deva": "चक्षुःस्थलं ध्वान्तविनाशनाय जलाधिपर्क्षे परिपूजनीयम् ।\nपूर्वोत्तराभाद्रपदाद्वये च बाहू नमश्चण्डकराय पूज्यौ ॥ १० ॥", "tel": "చక్షుఃస్థలం ధ్వాంతవినాశనాయ జలాధిపర్క్షే పరిపూజనీయమ్ ।\nపూర్వోత్తరాభాద్రపదాద్వయే చ బాహూ నమశ్చండకరాయ పూజ్యౌ ॥ 10 ॥"}, {"deva": "साम्नामधीशाय करद्वयं च संपूजनीयं द्विज रेवतीषु ।\nनखानि पूज्यानि तथाश्विनीषु नमोऽस्तु सप्ताश्वधुरंधराय ॥ ११ ॥", "tel": "సామ్నామధీశాయ కరద్వయం చ సంపూజనీయం ద్విజ రేవతీషు ।\nనఖాని పూజ్యాని తథాశ్వినీషు నమోఽస్తు సప్తాశ్వధురంధరాయ ॥ 11 ॥"}, {"deva": "कठोरधाम्ने भरणीषु कण्ठं दिवाकरायेत्यभिपूजनीया ।\nग्रीवाग्निऋक्षेऽधरम् अम्बुजेशे सम्पूजयेन्नारद रोहिणीषु ॥ १२ ॥", "tel": "కఠోరధామ్నే భరణీషు కంఠం దివాకరాయేత్యభిపూజనీయా ।\nగ్రీవాగ్నిఋక్షేఽధరమ్ అంబుజేశే సంపూజయేన్నారద రోహిణీషు ॥ 12 ॥"}, {"deva": "मृगोत्तमाङ्गे दशना मुरारेः संपूजनीया हरये नमस्ते ।\nनमः सवित्रे रसनां शंकरे च नासाभिपूज्या च पुनर्वसौ च ॥ १३ ॥", "tel": "మృగోత్తమాంగే దశనా మురారేః సంపూజనీయా హరయే నమస్తే ।\nనమః సవిత్రే రసనాం శంకరే చ నాసాభిపూజ్యా చ పునర్వసౌ చ ॥ 13 ॥"}, {"deva": "ललाटम् अम्भोरुहवल्लभाय पुष्येऽलका वेदशरीरधारिणे ।\nसार्पेऽथ मौलिं विबुधप्रियाय मघासु कर्णाविति गोगणेशे ॥ १४ ॥", "tel": "లలాటమ్ అంభోరుహవల్లభాయ పుష్యేఽలకా వేదశరీరధారిణే ।\nసార్పేఽథ మౌలిం విబుధప్రియాయ మఘాసు కర్ణావితి గోగణేశే ॥ 14 ॥"}, {"deva": "पूर्वासु गोब्राह्मणवन्दनाय नेत्राणि संपूज्यतमानि शम्भोः ।\nअथोत्तराफल्गुनिभे भ्रुवौ च विश्वेश्वरायेति च पूजनीये ॥ १५ ॥", "tel": "పూర్వాసు గోబ్రాహ్మణవందనాయ నేత్రాణి సంపూజ్యతమాని శంభోః ।\nఅథోత్తరాఫల్గునిభే భ్రువౌ చ విశ్వేశ్వరాయేతి చ పూజనీయే ॥ 15 ॥"}, {"deva": "नमोऽस्तु पाशाङ्कुशशूलपद्मकपालसर्पेन्दुधनुर्धराय ।\nगजासुरानङ्गपुरान्धकादिविनाशमूलाय नमः शिवाय ॥ १६ ॥", "tel": "నమోఽస్తు పాశాంకుశశూలపద్మకపాలసర్పేందుధనుర్ధరాయ ।\nగజాసురానంగపురాంధకాదివినాశమూలాయ నమః శివాయ ॥ 16 ॥"}],
      slokasMeaning: {"roman": "Each nakṣatra carries one name of the Sun and one limb. The last verse worships Śiva with his weapons.", "tel": "ఒక్కో నక్షత్రానికి సూర్యుడి ఒక్కో నామం, ఒక్కో అంగం. చివరి శ్లోకం ఆయుధాలతో కూడిన శివుడిని పూజిస్తుంది."},
      prayerHead: {"roman": "Prayer at the gift of the bed", "tel": "శయ్యా దానం చేసేటప్పుడు చదివే ప్రార్థన"},
      prayer: [{"deva": "यथैवादित्यशयनम् अशून्यं तव सर्वदा ।\nकान्त्या धृत्या श्रिया रत्या तथा मे सन्तु सिद्धयः ॥ २६ ॥", "tel": "యథైవాదిత్యశయనమ్ అశూన్యం తవ సర్వదా ।\nకాంత్యా ధృత్యా శ్రియా రత్యా తథా మే సంతు సిద్ధయః ॥ 26 ॥"}, {"deva": "यथा न देवाः श्रेयांसं त्वदन्यम् अनघं विदुः ।\nतथा माम् उद्धराशेषदुःखसंसारसागरात् ॥ २७ ॥", "tel": "యథా న దేవాః శ్రేయాంసం త్వదన్యమ్ అనఘం విదుః ।\nతథా మామ్ ఉద్ధరాశేషదుఃఖసంసారసాగరాత్ ॥ 27 ॥"}],
      prayerMeaning: {"roman": "As your Āditya-śayana is never empty, so may beauty, steadiness, fortune and joy never leave me. As the gods know none better than you, so lift me out of this shoreless sea of sorrow.", "tel": "నీ ఆదిత్య శయనం ఎప్పుడూ శూన్యంగా ఉండదు. అలాగే కాంతి, ధృతి, సంపద, సంతోషం నన్ను విడవకూడదు. నీ కంటే మిన్నగా దేవతలు ఎవరినీ ఎరుగరు. ఈ దుఃఖ సముద్రం నుండి నన్ను ఉద్ధరించు."},
      stotras: [{"deity": "surya", "m": "aditya hrdayam"}, {"deity": "surya", "m": "suryastakam"}, {"deity": "surya", "m": "surya suktam"}],
      source: {"roman": "Matsya Purāṇa, chapter 55.", "tel": "మత్స్య పురాణం, 55వ అధ్యాయం."},
    },
    /* ---------------------------------------------------------- */
    {
      id: "vata-savitri", deity: "devi", kind: "vratam",
      name: { roman: "Vaṭa Sāvitrī Vratam", deva: "वट सावित्री व्रतम्", tel: "వట సావిత్రీ వ్రతం" },
      rule:  { roman: "Vaiśākha · Amāvāsyā", deva: "वैशाख अमावस्या", tel: "వైశాఖ అమావాస్య" },
      ruleP: { roman: "Jyeṣṭha · Amāvāsyā",  deva: "ज्येष्ठ अमावस्या", tel: "జ్యేష్ఠ అమావాస్య" },
      find: (y) => lunar(y, MASA.vaisakha, T.amavasya),
      duration: { roman: "One day · fast from dawn", tel: "ఒక రోజు · తెల్లవారుజాము నుండి ఉపవాసం" },
      tagline: { roman: "Sāvitrī, who followed Yama and argued her husband back from death — kept beneath the banyan.",
                 tel: "యముని వెంట వెళ్ళి భర్తను తిరిగి తెచ్చుకుంది సావిత్రి. మర్రిచెట్టు కింద చేసే వ్రతం." },
      who: { roman: "Married women, for the husband's long life. Kept as Karadaiyan Nombu in Tamil families, at a different reckoning.", tel: "పెళ్ళయిన స్త్రీలు భర్త ఆయుష్షు కోసం చేస్తారు. తమిళ కుటుంబాలు దీన్ని కారడైయాన్ నోంబుగా వేరే లెక్కతో చేస్తారు." },
      significance: [
        { roman: "Sāvitrī followed Yama for three days as he carried Satyavān's life away, and out-argued him for it — the vrata remembers the argument, not the grief.", tel: "సత్యవంతుని ప్రాణాలు తీసుకువెళ్తున్న యముని వెంట సావిత్రి మూడు రోజులు నడిచింది, వాదించి గెలిచింది. ఈ వ్రతం దుఃఖాన్ని కాదు, ఆ వాదాన్ని గుర్తు చేసుకుంటుంది." },
        { roman: "The banyan is central because Satyavān's life returned to him beneath one; its aerial roots stand for continuity.", tel: "మర్రిచెట్టు కిందే సత్యవంతునికి ప్రాణం తిరిగి వచ్చింది. దాని ఊడలు ఎప్పటికీ నిలిచి ఉండటానికి గుర్తు." },
        { roman: "The thread wound around the trunk — seven or a hundred and eight turns — binds the vow to the tree's long life.", tel: "చెట్టు మొదలు చుట్టూ ఏడు లేదా నూట ఎనిమిది చుట్లు దారం చుడతారు. ఆ దారం వ్రతాన్ని చెట్టు దీర్ఘాయువుతో ముడివేస్తుంది." },
      ],
      timeline: [
        { t: { roman: "The day before", tel: "ముందు రోజు" }, d: { roman: "Take a light single meal; gather the thread, fruit and the fan.", tel: "ఒక్కపూట తేలికగా తినాలి. దారం, పండ్లు, విసనకర్ర సిద్ధం చేసుకోవాలి." } },
        { t: { roman: "Dawn", tel: "తెల్లవారుజాము" }, d: { roman: "Bathe, wear sumaṅgali marks, and begin the fast — many keep it without water.", tel: "స్నానం చేసి, సుమంగళి గుర్తులు ధరించి, ఉపవాసం మొదలుపెట్టాలి. చాలామంది నీళ్ళు కూడా తాగకుండా ఉపవాసం ఉంటారు." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Go to a banyan; water its root, offer, circumambulate and wind the thread.", tel: "మర్రిచెట్టు దగ్గరకు వెళ్ళి, మొదట్లో నీళ్ళు పోసి, సమర్పించి, ప్రదక్షిణ చేస్తూ దారం చుట్టాలి." } },
        { t: { roman: "Evening", tel: "సాయంత్రం" }, d: { roman: "Read the Sāvitrī–Satyavān story, give tāmbūlam, then break the fast.", tel: "సావిత్రీ-సత్యవంతుల కథ చదివి, తాంబూలం ఇచ్చి, ఉపవాసం విరమించాలి." } },
      ],
      samagri: [
        { roman: "Raw cotton thread or yellow thread to wind the banyan", tel: "మర్రిచెట్టుకు చుట్టడానికి పత్తి దారం లేదా పసుపు దారం" },
        { roman: "A hand fan (viśanakarra) — Sāvitrī fanned Satyavān", tel: "విసనకర్ర — సావిత్రి సత్యవంతునికి విసిరింది" },
        { roman: "Water pot, to water the tree's root", tel: "చెట్టు వేరుకు నీరు పోయడానికి కలశం" },
        { roman: "Banyan leaf, mango, jackfruit, banana — seasonal fruit", tel: "మర్రి ఆకు, మామిడి, పనస, అరటి — కాలానుగుణ పండ్లు" },
        { roman: "Turmeric, kumkum, akṣata, flowers, sindūra", tel: "పసుపు, కుంకుమ, అక్షతలు, పూలు, సిందూరం" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
        { roman: "Soaked chana and jaggery for the offering", tel: "సమర్పణకు నానబెట్టిన శనగలు, బెల్లం" },
      ],
      vidhi: [
        { step: { roman: "Saṅkalpa & fast", tel: "సంకల్పం, ఉపవాసం" }, detail: { roman: "At dawn, vow the fast for the husband's long life.", tel: "తెల్లవారుజామున భర్త దీర్ఘాయువు కోసం ఉపవాస సంకల్పం చెప్పుకోవాలి." } },
        { step: { roman: "At the banyan", tel: "మర్రిచెట్టు వద్ద" }, detail: { roman: "Water the root, apply turmeric and kumkum to the trunk, and offer flowers.", tel: "వేరుకు నీరు పోసి, మొద్దుకు పసుపు కుంకుమ పెట్టి, పూలు సమర్పించాలి." } },
        { step: { roman: "Sūtra veṣṭana", tel: "సూత్ర వేష్టనం" }, detail: { roman: "Circumambulate the tree winding the thread — seven, or a hundred and eight, turns.", tel: "దారం చుడుతూ చెట్టుకు ప్రదక్షిణ చేయాలి. ఏడు చుట్లు, లేదా నూట ఎనిమిది చుట్లు చుట్టాలి." } },
        { step: { roman: "Vījana", tel: "వీజనం" }, detail: { roman: "Fan the tree with the hand fan, as Sāvitrī fanned her husband.", tel: "సావిత్రి భర్తకు విసిరినట్లు చెట్టుకు విసనకర్రతో విసరాలి." } },
        { step: { roman: "Kathā", tel: "కథ" }, detail: { roman: "Read the Sāvitrī–Satyavān episode from the Mahābhārata's Vana Parva.", tel: "మహాభారత వన పర్వంలోని సావిత్రీ-సత్యవంతుల ఘట్టం చదవాలి." } },
        { step: { roman: "Dāna & pāraṇa", tel: "దానం, పారణ" }, detail: { roman: "Give fruit and tāmbūlam to sumaṅgalis, then break the fast.", tel: "ముత్తైదువులకు పండ్లు, తాంబూలం ఇచ్చి, ఉపవాసం విరమించాలి." } },
      ],
      naivedya: [
        { item: { roman: "Panakam & vaḍapappu", tel: "పానకం, వడపప్పు" }, note: { roman: "Jaggery water and soaked moong — offered in every household before the rest.", tel: "బెల్లం నీరు, నానబెట్టిన పెసరపప్పు ప్రతి ఇంటిలో అన్నిటికన్నా ముందు సమర్పిస్తారు." } },
        { item: { roman: "Soaked chana with jaggery", tel: "నానబెట్టిన శనగలు, బెల్లం" }, note: { roman: "The standard offering at the tree.", tel: "చెట్టు వద్ద దీన్నే సాధారణంగా సమర్పిస్తారు." } },
        { item: { roman: "Seasonal fruit", tel: "కాలానుగుణ పండ్లు" }, note: { roman: "Mango and jackfruit especially — it is Jyeṣṭha.", tel: "జ్యేష్ఠ మాసం కాబట్టి ముఖ్యంగా మామిడి, పనస సమర్పిస్తారు." } },
        { item: { roman: "Rice with jaggery", tel: "బెల్లం అన్నం" }, note: { roman: "Offered at home before the fast is broken.", tel: "ఉపవాసం విరమించే ముందు ఇంట్లో దీన్ని సమర్పిస్తారు." } },
      ],
      stotras: [{ deity: "devi", m: "lalita sahasra" }, { deity: "devi", m: "gauri" }, { deity: "shiva", m: "mrtyunjaya" }],
      dos: [
        { roman: "Choose a living, unpruned banyan; water its root before anything else.", tel: "బతికి ఉన్న, నరకని మర్రిచెట్టునే ఎంచుకోవాలి. అన్నిటికన్నా ముందు మొదట్లో నీళ్ళు పోయాలి." },
        { roman: "Keep the thread's turns to the number you vowed — seven or a hundred and eight.", tel: "సంకల్పించినన్ని చుట్లే చుట్టాలి. ఏడు గానీ, నూట ఎనిమిది గానీ." },
        { roman: "Break the fast only after the tāmbūlam is given.", tel: "తాంబూలం ఇచ్చిన తరువాతే ఉపవాసం విరమించాలి." },
      ],
      donts: [
        { roman: "Do not break a branch or a leaf from the tree you are worshipping.", tel: "పూజించే చెట్టు కొమ్మను గానీ, ఆకును గానీ తుంచకూడదు." },
        { roman: "Do not leave plastic thread on the trunk — use cotton, which rots away.", tel: "చెట్టుకు ప్లాస్టిక్ దారం వదిలేయకూడదు. మట్టిలో కలిసిపోయే నూలు దారం వాడాలి." },
        { roman: "Do not keep the fast if unwell; the vrata bends, the body does not.", tel: "ఒంట్లో బాగోకపోతే ఉపవాసం చేయవద్దు. వ్రత నియమం సడలించవచ్చు, శరీరాన్ని కష్టపెట్టకూడదు." },
      ],
      source: { roman: "Mahābhārata, Vana Parva. Kept on Amāvāsyā in the Deccan and on Pūrṇimā in the north — both are traditional.", tel: "కథ మహాభారతం వన పర్వంలోది. దక్కన్‌లో అమావాస్య నాడు, ఉత్తరాదిలో పౌర్ణమి నాడు చేస్తారు. రెండూ సంప్రదాయమే." },
    },

    /* ------------------------------------------------------------------
       Carried over with their rule, their reason and their texts. The
       guide view renders only the sections a vrata actually has, so these
       stand as short entries until samagri and vidhi are written for them.
       ------------------------------------------------------------------ */
    {
      id: "shivaratri", deity: "shiva", brief: true, kind: "vratam",
      name: { roman: "Mahā Śivarātri", deva: "महा शिवरात्रि", tel: "మహా శివరాత్రి" },
      rule:  { roman: "Māgha · Kṛṣṇa Caturdaśī",    deva: "माघ कृष्ण चतुर्दशी",     tel: "మాఘ కృష్ణ చతుర్దశి" },
      ruleP: { roman: "Phālguna · Kṛṣṇa Caturdaśī", deva: "फाल्गुन कृष्ण चतुर्दशी", tel: "ఫాల్గుణ కృష్ణ చతుర్దశి" },
      find: (y) => lunar(y, MASA.magha, 28, "nishitha"), kala: "nishitha",
      duration: { roman: "Night-long · four praharas", tel: "రాత్రంతా · నాలుగు ప్రహరాలు" },
      who: { roman: "Kept by all; the vigil is the vrata.", tel: "అందరూ చేస్తారు. జాగరణే ఈ వ్రతం." },
      tagline: { roman: "The great night of Śiva — vigil, fasting, and the rudrābhiṣeka.", tel: "ఇది శివుని మహారాత్రి. జాగరణ చేస్తారు, ఉపవాసం ఉంటారు, రుద్రాభిషేకం చేస్తారు." },
      stotras: [{ deity: "shiva", m: "tandava" }, { deity: "shiva", m: "lingastakam" }, { deity: "shiva", m: "bilvastakam" }, { deity: "shiva", m: "rudram" }, { deity: "shiva", m: "mahamrtyu" }],
    },
    {
      id: "ekadashi", deity: "vishnu", brief: true, everyMonth: true, kind: "vratam",
      name: { roman: "Ekādaśī Vratam", deva: "एकादशी व्रतम्", tel: "ఏకాదశి వ్రతం" },
      rule: { roman: "The eleventh tithi of each fortnight", deva: "प्रत्येक पक्ष की एकादशी", tel: "ప్రతి పక్షపు ఏకాదశి" },
      /* Two ekādaśīs a month, a fortnight apart; whichever comes first is the
         answer, and the Vaiṣṇava viddha rule may then move it on a day. */
      find: (y, m) => {
        const from = (typeof m === "number") ? new Date(y, m, 1) : new Date();
        const a = P().nextTithiFrom(from, T.ekadashi, REF());
        const b = P().nextTithiFrom(from, T.kEkadashi, REF());
        if (!a && !b) return null;
        if (!a) return governed(b, T.kEkadashi, "viddha");
        if (!b) return governed(a, T.ekadashi, "viddha");
        return a <= b ? governed(a, T.ekadashi, "viddha") : governed(b, T.kEkadashi, "viddha");
      },
      duration: { roman: "Sunrise to the next sunrise", tel: "సూర్యోదయం నుండి మరుసటి సూర్యోదయం వరకు" },
      who: { roman: "Vaiṣṇavas above all, but kept widely; not by children or the unwell.", tel: "ముఖ్యంగా వైష్ణవులు చేస్తారు, కానీ అందరూ పాటిస్తారు. పిల్లలు, ఒంట్లో బాగోనివారు చేయనక్కర్లేదు." },
      tagline: { roman: "The fortnightly fast to Viṣṇu — no grain, and the night kept awake.", tel: "విష్ణువు కోసం పక్షానికోసారి ఉపవాసం ఉంటారు. ధాన్యం తినరు, రాత్రి జాగరణ చేస్తారు." },
      stotras: [{ deity: "vishnu", m: "sahasranama" }, { deity: "vishnu", m: "bhaja govindam" }],
    },
    {
      id: "pradosha", deity: "shiva", brief: true, everyMonth: true, kind: "vratam",
      name: { roman: "Pradoṣa Vratam", deva: "प्रदोष व्रतम्", tel: "ప్రదోష వ్రతం" },
      rule: { roman: "Trayodaśī, at twilight, each fortnight", deva: "प्रत्येक पक्ष की त्रयोदशी सन्ध्या", tel: "ప్రతి పక్షపు త్రయోదశి సంధ్య" },
      /* Trayodaśī of either fortnight — and kept at its TWILIGHT, not its
         sunrise, so the day is the one whose sunset the tithi covers. Taking
         the sunrise day put it a day early whenever trayodaśī began during
         the morning. */
      find: (y, m) => {
        const from = (typeof m === "number") ? new Date(y, m, 1) : new Date();
        const a = P().nextTithiFrom(from, 12, REF());
        const b = P().nextTithiFrom(from, T.kTrayodashi, REF());
        if (!a && !b) return null;
        if (!a) return governed(b, T.kTrayodashi, "pradosha");
        if (!b) return governed(a, 12, "pradosha");
        return a <= b ? governed(a, 12, "pradosha") : governed(b, T.kTrayodashi, "pradosha");
      },
      duration: { roman: "The pradoṣa hour — roughly 1½ hours around sunset", tel: "ప్రదోష కాలం — సూర్యాస్తమయం చుట్టూ సుమారు గంటన్నర" },
      who: { roman: "Kept by Śaivas; Śani Pradoṣa (Saturday) is held most potent.", tel: "శివభక్తులు చేస్తారు. శనివారం వచ్చే శని ప్రదోషం చాలా శ్రేష్ఠం." },
      tagline: { roman: "Śiva in the twilight of the thirteenth tithi — an evening abhiṣeka.", tel: "త్రయోదశి నాడు సంధ్యవేళ శివుడికి అభిషేకం చేస్తారు." },
      stotras: [{ deity: "shiva", m: "lingastakam" }, { deity: "shiva", m: "pancaksara" }],
    },
    {
      id: "dipavali", deity: "devi",
      name: { roman: "Dīpāvalī · Lakṣmī Pūjā", deva: "दीपावली · लक्ष्मी पूजा", tel: "దీపావళి · లక్ష్మీ పూజ" },
      rule:  { roman: "Āśvayuja · Amāvāsyā",  deva: "आश्विन अमावस्या",  tel: "ఆశ్వయుజ అమావాస్య" },
      ruleP: { roman: "Kārtika · Amāvāsyā", deva: "कार्तिक अमावस्या", tel: "కార్తిక అమావాస్య" },
      /* five days, Dhanatrayodaśī to Bhrātṛ Dvitīyā; the vrata's own date
         (find) stays the Lakṣmī Pūjā amāvāsyā, so `lead` says how many days
         the span opens before it. The kāla applies to the pūjā day alone. */
      find: (y) => lunar(y, MASA.ashvina, T.amavasya, "pradosha"), kala: "pradosha", days: 5, lead: 2, kalaDay: 3,
      /* from the Dhanatrayodaśī to the Yama Dvitīyā the app keeps; five
         days most years, six when a tithi is doubled (2026: 6–11 Nov) */
      from: (a) => onOrBefore("dhana-trayodashi", a), until: (s) => onOrAfter("yama-dvitiya", s),
      dayLines: [
        { on: "dhana-trayodashi", roman: "Dhanatrayodaśī · Dhanteras", deva: "धनत्रयोदशी · धनतेरस", tel: "ధనత్రయోదశి · ధంతేరస్" },
        { on: "yama-tarpanam", roman: "Naraka Caturdaśī · the oil bath at dawn", deva: "नरक चतुर्दशी · प्रभात अभ्यङ्ग स्नान", tel: "నరక చతుర్దశి · తెల్లవారుజామున అభ్యంగ స్నానం" },
        { on: "dipavali", roman: "Lakṣmī Pūjā · the lamps", deva: "लक्ष्मी पूजा · दीपदान", tel: "లక్ష్మీ పూజ · దీపాలు" },
        { on: "bali-padyami", roman: "Bali Pāḍyami · Govardhana pūjā", deva: "बलि प्रतिपदा · गोवर्धन पूजा", tel: "బలి పాడ్యమి · గోవర్ధన పూజ" },
        { on: "yama-dvitiya", roman: "Bhrātṛ Dvitīyā · Bhāgi Bhāgi", deva: "भ्रातृ द्वितीया · भाई दूज", tel: "భగినీ హస్త భోజనం · యమ ద్వితీయ" },
      ],
      duration: { roman: "Five days · Dhanatrayodaśī to Bhrātṛ Dvitīyā; the Lakṣmī Pūjā at pradoṣa on the amāvāsyā", tel: "ఐదు రోజులు · ధనత్రయోదశి నుండి యమ ద్వితీయ వరకు; అమావాస్య ప్రదోష వేళ లక్ష్మీ పూజ" },
      who: { roman: "The whole household; the lamps are lit by everyone.", tel: "ఇంటిల్లిపాదీ చేస్తారు. దీపాలు అందరూ వెలిగిస్తారు." },
      tagline: { roman: "The festival of lights — Lakṣmī enters the swept and lamp-lit home.", tel: "దీపాల పండుగ. శుభ్రంగా, దీపాలతో వెలిగే ఇంట్లోకి లక్ష్మి వస్తుంది." },
      significance: [
        { roman: "Amāvāsyā is the darkest night of the year's darkest month; the lamps are set against it on purpose — light is asked for where it is least.", tel: "ఏడాదిలో చీకటి నెలలో అమావాస్య అన్నిటికన్నా చీకటి రాత్రి. ఆ చీకటికి ఎదురుగానే దీపాలు పెడతారు." },
        { roman: "In the south the day belongs first to Kṛṣṇa's victory over Naraka — the dawn oil bath on Caturdaśī is the older heart of the festival; the Lakṣmī Pūjā at dusk is what the trading towns added.", tel: "దక్షిణాదిలో ఇది ముందుగా నరకాసురునిపై కృష్ణుడి విజయం. చతుర్దశి తెల్లవారుజామున అభ్యంగ స్నానమే పండుగకు అసలు ప్రాణం. సాయంత్రం లక్ష్మీ పూజ వ్యాపార పట్టణాల నుండి వచ్చి చేరింది." },
        { roman: "The five days answer five different debts: to health (Dhanvantari), to Kṛṣṇa, to Lakṣmī, to the earth and cattle (Govardhana), and to one's own sister.", tel: "ఐదు రోజులు, ఐదు రుణాలు తీర్చుకోవడం. ఆరోగ్యం (ధన్వంతరి), కృష్ణుడు, లక్ష్మి, భూమి, పశువులు (గోవర్ధనం), సొంత సోదరి." },
      ],
      timeline: [
        { t: { roman: "Dhanatrayodaśī", tel: "ధనత్రయోదశి" }, d: { roman: "Clean the house through; buy a new vessel or a little gold; light the first lamp for Yama at the doorstep, facing south.", tel: "ఇల్లంతా శుభ్రం చేయాలి. కొత్త పాత్ర గానీ, కొంచెం బంగారం గానీ కొంటారు. గుమ్మంలో దక్షిణం వైపు తిరిగి యమదీపం పెట్టాలి." } },
        { t: { roman: "Naraka Caturdaśī", tel: "నరక చతుర్దశి" }, d: { roman: "Before sunrise, the abhyaṅga snāna with sesame oil; new clothes; a few crackers at dawn in the south.", tel: "సూర్యోదయానికి ముందు నువ్వుల నూనెతో అభ్యంగ స్నానం చేయాలి. కొత్త బట్టలు కట్టుకోవాలి. తెల్లవారుజామున కొద్దిగా టపాసులు కాలుస్తారు." } },
        { t: { roman: "Amāvāsyā · pradoṣa", tel: "అమావాస్య · ప్రదోషం" }, d: { roman: "Lakṣmī Pūjā as the sun sets; every lamp in the house lit, the doors left open, the ledgers begun anew.", tel: "సూర్యాస్తమయం వేళ లక్ష్మీ పూజ చేయాలి. ఇంట్లో దీపాలన్నీ వెలిగించి, తలుపులు తెరిచి ఉంచాలి. కొత్త లెక్కలు మొదలుపెడతారు." } },
        { t: { roman: "Bali Pāḍyami", tel: "బలి పాడ్యమి" }, d: { roman: "Govardhana pūjā with a mound of cooked rice; cattle garlanded; Bali welcomed back for his one day.", tel: "అన్నకూటంతో గోవర్ధన పూజ చేస్తారు. పశువులకు పూలదండలు వేస్తారు. బలి చక్రవర్తికి ఒక్క రోజు స్వాగతం పలుకుతారు." } },
        { t: { roman: "Bhrātṛ Dvitīyā", tel: "భగినీ హస్త భోజనం" }, d: { roman: "Brothers eat at their sisters' homes; the sister marks his forehead and asks Yama for his long life.", tel: "సోదరులు సోదరి ఇంట్లో భోజనం చేస్తారు. సోదరి బొట్టు పెట్టి, వారి ఆయుష్షు కోసం యముణ్ణి వేడుకుంటుంది." } },
      ],
      samagri: [
        { roman: "Clay lamps in quantity, sesame oil or ghee, cotton wicks", tel: "ప్రమిదెలు ఎక్కువగా, నువ్వుల నూనె లేదా నెయ్యి, వత్తులు" },
        { roman: "A Lakṣmī image or coin, a new red cloth, a kalaśa", tel: "లక్ష్మీ ప్రతిమ లేదా నాణెం, కొత్త ఎరుపు వస్త్రం, కలశం" },
        { roman: "Lotus or marigold, kaṅkuṃa and turmeric, rice grains for the paḍma", tel: "తామర లేదా బంతి, కుంకుమ, పసుపు, పద్మానికి బియ్యం" },
        { roman: "Pañcāmṛta — milk, curd, ghee, honey, sugar", tel: "పంచామృతం — పాలు, పెరుగు, నెయ్యి, తేనె, పంచదార" },
        { roman: "Sesame oil and śīkākāi for the Caturdaśī bath", tel: "చతుర్దశి స్నానానికి నువ్వుల నూనె, శీకాయ" },
        { roman: "Sweets for the neighbours; a new account book if the house keeps one", tel: "ఇరుగుపొరుగుకి మిఠాయిలు; కొత్త లెక్కల పుస్తకం" },
      ],
      vidhi: [
        { step: { roman: "Sweep and light", tel: "శుభ్రం, దీపం" }, detail: { roman: "The house is cleaned to the corners before the first lamp; Lakṣmī is said to pass a house that is dark or unswept.", tel: "మొదటి దీపం వెలిగించే ముందే ఇల్లు మూలల వరకూ శుభ్రం చేయాలి. చీకటిగా, అశుభ్రంగా ఉన్న ఇంటిని లక్ష్మి దాటిపోతుందని చెబుతారు." } },
        { step: { roman: "Abhyaṅga snāna", tel: "అభ్యంగ స్నానం" }, detail: { roman: "On Caturdaśī, oil the body before dawn and bathe while the stars are still out — the Gaṅgā is held to be in the water that hour.", tel: "చతుర్దశి నాడు తెల్లవారక ముందే నూనె రాసుకుని, నక్షత్రాలు ఉండగానే స్నానం చేయాలి. ఆ ఘడియలో నీటిలో గంగ ఉంటుందని చెబుతారు." } },
        { step: { roman: "Lakṣmī Pūjā", tel: "లక్ష్మీ పూజ" }, detail: { roman: "At pradoṣa on the amāvāsyā: kalaśa sthāpana, ṣoḍaśopacāra with the aṣṭottara, then the Śrī Sūkta or Kanakadhārā, and the lamps carried to every doorway.", tel: "అమావాస్య ప్రదోష వేళ కలశం స్థాపించాలి. అష్టోత్తరంతో షోడశోపచారం చేయాలి. శ్రీ సూక్తం లేదా కనకధార చదవాలి. ప్రతి గుమ్మానికీ దీపాలు పెట్టాలి." } },
        { step: { roman: "Keep the lamps", tel: "దీపాలు నిలపండి" }, detail: { roman: "One lamp burns through the night; the rest are relit each evening to Kārtika Pūrṇimā in houses that keep the month.", tel: "ఒక దీపం రాత్రంతా వెలగాలి. మాసం పాటించే ఇళ్ళలో మిగతా దీపాలను కార్తిక పౌర్ణమి వరకూ ప్రతి సాయంత్రం మళ్ళీ వెలిగిస్తారు." } },
      ],
      naivedya: [
        { item: { roman: "Panakam & vaḍapappu", tel: "పానకం, వడపప్పు" }, note: { roman: "Jaggery water and soaked moong — offered in every household before the rest.", tel: "బెల్లం నీరు, నానబెట్టిన పెసరపప్పు ప్రతి ఇంటిలో అన్నిటికన్నా ముందు సమర్పిస్తారు." } },
        { item: { roman: "Ariselu and boorelu", tel: "అరిసెలు, బూరెలు" }, note: { roman: "The Telugu Dīpāvalī sweets; rice-flour and jaggery.", tel: "ఇవి తెలుగు దీపావళి పిండివంటలు. బియ్యప్పిండి, బెల్లంతో చేస్తారు." } },
        { item: { roman: "Kheer or pāyasam, dry fruit, puffed rice", tel: "పాయసం, ఎండు ఫలాలు, మరమరాలు" }, note: { roman: "Offered to Lakṣmī with the coins laid before her.", tel: "ఎదురుగా నాణేలు పెట్టి లక్ష్మికి సమర్పిస్తారు." } },
      ],
      stotras: [{ deity: "devi", m: "kanakadhara" }, { deity: "devi", m: "sri suktam" }, { deity: "devi", m: "mahalaksmi" }, { deity: "devi", m: "laksmi astottara" }],
      dos: [
        { roman: "Light the first lamp at the doorstep before the ones inside — the threshold is where she is met.", tel: "లోపలి దీపాల కన్నా ముందు గుమ్మంలో మొదటి దీపం పెట్టాలి. అమ్మవారిని గడప దగ్గరే ఎదురుకోవాలి." },
        { roman: "Give before you receive: sweets and clothes out of the house on the morning of the pūjā.", tel: "తీసుకునే ముందు ఇవ్వాలి. పూజ రోజు పొద్దున్నే మిఠాయిలు, బట్టలు ఇతరులకు పంచాలి." },
      ],
      donts: [
        { roman: "Do not let the house go dark on the amāvāsyā night, even after the pūjā.", tel: "అమావాస్య రాత్రి పూజ అయ్యాక కూడా ఇంట్లో చీకటి పడనీయకూడదు." },
        { roman: "Do not lend or borrow money on the pūjā day; the ledgers open, they do not close.", tel: "పూజ రోజు అప్పు ఇవ్వకూడదు, తీసుకోకూడదు. ఆ రోజు లెక్కలు తెరుస్తారు, మూయరు." },
      ],
      source: { roman: "Telugu smārta practice, with the north's Dhanteras and Bhāī Dūj named where the days coincide. Bengal keeps Kālī Pūjā this night instead.", tel: "ఇది తెలుగు స్మార్త ఆచారం. ఉత్తరాది ధంతేరస్, భాయి దూజ్ ఒకే రోజులు కాబట్టి వాటిని పేర్కొన్నాము. బెంగాల్‌లో ఈ రాత్రి కాళీ పూజ చేస్తారు." },
    },
    {
      id: "rama-navami", deity: "vishnu", brief: true,
      name: { roman: "Śrī Rāma Navamī", deva: "श्री राम नवमी", tel: "శ్రీ రామ నవమి" },
      rule: { roman: "Caitra · Śukla Navamī", deva: "चैत्र शुक्ल नवमी", tel: "చైత్ర శుక్ల నవమి" },
      find: (y) => lunar(y, MASA.caitra, 8, "madhyahna"), kala: "madhyahna",
      duration: { roman: "Noon — the hour of the birth", tel: "మధ్యాహ్నం — జన్మ ఘడియ" },
      who: { roman: "The household, often with a kalyāṇam in the evening.", tel: "కుటుంబమంతా చేస్తారు. సాయంత్రం సీతారామ కల్యాణం జరుపుతారు." },
      tagline: { roman: "The birth of Rāma at noon — the Rāma Rakṣā and the thousand names.", tel: "మధ్యాహ్నం రాముడు పుట్టాడు. రామరక్ష, సహస్రనామం చదువుతారు." },
      stotras: [{ deity: "vishnu", m: "rama raksa" }, { deity: "vishnu", m: "nama ramayanam" }, { deity: "vishnu", m: "rama pancaratna" }],
    },
    {
      id: "janmashtami", deity: "vishnu", brief: true, kind: "vratam", kala: "nishitha",
      name: { roman: "Kṛṣṇa Janmāṣṭamī", deva: "कृष्ण जन्माष्टमी", tel: "కృష్ణ జన్మాష్టమి" },
      rule:  { roman: "Śrāvaṇa · Kṛṣṇa Aṣṭamī",    deva: "श्रावण कृष्ण अष्टमी",    tel: "శ్రావణ కృష్ణ అష్టమి" },
      ruleP: { roman: "Bhādrapada · Kṛṣṇa Aṣṭamī", deva: "भाद्रपद कृष्ण अष्टमी", tel: "భాద్రపద కృష్ణ అష్టమి" },
      find: (y) => lunar(y, MASA.shravana, 22, "janmashtami"),
      duration: { roman: "Until midnight — the hour of the birth", tel: "అర్ధరాత్రి వరకు — జన్మ ఘడియ" },
      who: { roman: "The household; children draw the little footprints to the cradle.", tel: "కుటుంబమంతా చేస్తారు. ఊయల వరకు పిల్లల చిన్ని పాదాల గుర్తులు వేస్తారు." },
      tagline: { roman: "The midnight birth of Kṛṣṇa — vigil, fasting, and song.", tel: "అర్ధరాత్రి కృష్ణుడు పుట్టాడు. జాగరణ చేస్తారు, ఉపవాసం ఉంటారు, సంకీర్తన చేస్తారు." },
      stotras: [{ deity: "vishnu", m: "madhura" }, { deity: "vishnu", m: "krsnastakam" }, { deity: "vishnu", m: "karnamrta" }],
    },
    {
      id: "hanuman-jayanti", deity: "hanuman", brief: true,
      name: { roman: "Hanumān Jayantī", deva: "हनुमान् जयन्ती", tel: "హనుమాన్ జయంతి" },
      rule: { roman: "Caitra Pūrṇimā in the north; Vaiśākha Kṛṣṇa Daśamī in the Deccan", deva: "उत्तर में चैत्र पूर्णिमा; दक्षिण में वैशाख कृष्ण दशमी", tel: "ఉత్తరాదిలో చైత్ర పౌర్ణమి; దక్కన్‌లో వైశాఖ కృష్ణ దశమి" },
      /* two traditions, and the reciter's place decides: the Deccan and the
         south keep Vaiśākha Kṛṣṇa Daśamī, the north Caitra Pūrṇimā. The
         boundary is drawn at the Vindhyas, roughly 21°N. */
      find: (y) => (southern() ? lunar(y, MASA.vaisakha, 24) : lunar(y, MASA.caitra, T.purnima)),
      ruleBy: (s) => s ? { roman: "Vaiśākha · Kṛṣṇa Daśamī", deva: "वैशाख कृष्ण दशमी", tel: "వైశాఖ కృష్ణ దశమి" } : { roman: "Caitra · Pūrṇimā", deva: "चैत्र पूर्णिमा", tel: "చైత్ర పౌర్ణమి" },
      duration: { roman: "One day", tel: "ఒక రోజు" },
      who: { roman: "Kept by all; especially those under Śani's period.", tel: "అందరూ చేస్తారు. ముఖ్యంగా శని దశ నడుస్తున్నవారు." },
      tagline: { roman: "The birth of Hanumān — the Cālīsā and Saṅkaṭamocana are read.", tel: "ఈ రోజు హనుమంతుడు పుట్టాడు. హనుమాన్ చాలీసా, సంకటమోచనం పారాయణం చేస్తారు." },
      stotras: [{ deity: "hanuman", m: "calisa" }, { deity: "hanuman", m: "sankatamocana" }, { deity: "hanuman", m: "bajaranga" }],
    },
    {
      id: "guru-purnima", deity: "guru", brief: true,
      name: { roman: "Āṣāḍha Pūrṇimā · Guru Pūrṇimā", deva: "आषाढ पूर्णिमा · गुरु पूर्णिमा", tel: "ఆషాఢ పౌర్ణమి · గురు పౌర్ణమి" },
      rule: { roman: "Āṣāḍha · Pūrṇimā", deva: "आषाढ पूर्णिमा", tel: "ఆషాఢ పౌర్ణమి" },
      find: (y) => lunar(y, MASA.ashadha, T.purnima),
      duration: { roman: "Forenoon", tel: "పూర్వాహ్ణం" },
      who: { roman: "Disciples, students, and anyone who has been taught.", tel: "శిష్యులు, విద్యార్థులు, నేర్చుకున్న ప్రతి ఒక్కరూ చేస్తారు." },
      tagline: { roman: "Honour the teacher — the day of Vyāsa, source of the śāstras.", tel: "గురువులకు నమస్కరించే రోజు. ఇది వ్యాస పూర్ణిమ. శాస్త్రాలన్నిటికీ మూలం వ్యాసుడే." },
      stotras: [{ deity: "guru", m: "guru stotram" }, { deity: "guru", m: "guru gita" }, { deity: "guru", m: "paduka stotram" }],
    },
    {
      id: "ratha-saptami", deity: "surya", brief: true,
      name: { roman: "Ratha Saptamī", deva: "रथ सप्तमी", tel: "రథ సప్తమి" },
      rule: { roman: "Māgha · Śukla Saptamī", deva: "माघ शुक्ल सप्तमी", tel: "మాఘ శుక్ల సప్తమి" },
      find: (y) => lunar(y, MASA.magha, 6),
      duration: { roman: "Dawn — the bath before sunrise", tel: "ప్రాతఃకాలం — సూర్యోదయానికి ముందు స్నానం" },
      who: { roman: "All; the arka leaves are placed on the head at the bath.", tel: "అందరూ చేస్తారు. స్నానం చేసేటప్పుడు జిల్లేడు ఆకులు తలపై పెట్టుకుంటారు." },
      tagline: { roman: "The Sun turns his chariot north — bathe at dawn and salute Sūrya.", tel: "సూర్యుని రథం ఉత్తరం వైపు తిరుగుతుంది. పొద్దున్నే స్నానం చేసి, సూర్య నమస్కారం చేస్తారు." },
      stotras: [{ deity: "surya", m: "aditya hrdayam" }, { deity: "surya", m: "suryastakam" }, { deity: "surya", m: "surya suktam" }],
    },
    {
      id: "ugadi", deity: "vishnu", brief: true,
      name: { roman: "Ugādi", deva: "उगादि", tel: "ఉగాది" },
      rule: { roman: "Caitra · Śukla Pratipadā", deva: "चैत्र शुक्ल प्रतिपदा", tel: "చైత్ర శుక్ల పాడ్యమి" },
      find: (y) => lunar(y, MASA.caitra, T.pratipada),
      duration: { roman: "The day — pañcāṅga śravaṇam by evening", tel: "పగలు — సాయంత్రానికి పంచాంగ శ్రవణం" },
      who: { roman: "The Telugu and Kannada new year — the whole household.", tel: "తెలుగు, కన్నడ వారికి ఇది కొత్త సంవత్సరం. ఇంటిల్లిపాదీ జరుపుకుంటారు." },
      tagline: { roman: "The samvatsara opens — ugādi pacchadi, and the year read aloud.", tel: "కొత్త సంవత్సరం మొదటి రోజు. ఉగాది పచ్చడి తిని, పంచాంగ శ్రవణం వింటారు." },
      stotras: [{ deity: "vishnu", m: "sahasranama" }],
    },
    {
      id: "skanda-shashti", deity: "subrahmanya", brief: true,
      name: { roman: "Skanda Ṣaṣṭhī", deva: "स्कन्द षष्ठी", tel: "స్కంద షష్ఠి" },
      rule: { roman: "Kārtika · Śukla Ṣaṣṭhī", deva: "कार्तिक शुक्ल षष्ठी", tel: "కార్తిక శుక్ల షష్ఠి" },
      find: (y) => lunar(y, MASA.kartika, 5),
      duration: { roman: "Six days, ending on Ṣaṣṭhī", tel: "ఆరు రోజులు, షష్ఠితో ముగింపు" },
      who: { roman: "Kept especially in Tamil and Telugu households.", tel: "ముఖ్యంగా తమిళ, తెలుగు కుటుంబాల్లో చేస్తారు." },
      tagline: { roman: "Six days to Skanda's victory over Sūrapadma — the Kavacam is read.", tel: "స్కందుడు గెలిచిన ఆరు రోజులు ఇవి. కవచ పారాయణం చేస్తారు." },
      stotras: [{ deity: "subrahmanya", m: "skanda sasthi kavacam" }, { deity: "subrahmanya", m: "bhujangam" }, { deity: "subrahmanya", m: "kandar" }],
    },

    /* ------------------------------------------------------------------
       The jayantīs — a birth is a day, not a rite, so these are brief by
       nature: the hour, who keeps it, and what is read.
       ------------------------------------------------------------------ */
    {
      id: "nrsimha-jayanti", deity: "vishnu", brief: true,
      name: { roman: "Nṛsiṁha Jayantī", deva: "नृसिंह जयन्ती", tel: "నృసింహ జయంతి" },
      rule: { roman: "Vaiśākha · Śukla Caturdaśī", deva: "वैशाख शुक्ल चतुर्दशी", tel: "వైశాఖ శుక్ల చతుర్దశి" },
      find: (y) => lunar(y, MASA.vaisakha, 13, "sayahna"), kala: "sayahna",
      duration: { roman: "Dusk — the hour between day and night, which is when he came", tel: "సాయం సంధ్య — పగలు, రాత్రి కానివేళ; అదే ఆవిర్భావ ఘడియ" },
      who: { roman: "Kept by Vaiṣṇavas; especially those asking for protection.", tel: "వైష్ణవులు చేస్తారు. ముఖ్యంగా రక్షణ కోరుకునేవారు చేస్తారు." },
      tagline: { roman: "Neither man nor beast, neither day nor night — the pillar opens at dusk.", tel: "నరుడూ కాదు, మృగమూ కాదు. పగలూ కాదు, రాత్రీ కాదు. సంధ్యవేళ స్తంభం చీల్చుకుని వచ్చాడు." },
      stotras: [{ deity: "vishnu", m: "dasavatara" }, { deity: "vishnu", m: "sahasranama" }, { deity: "vishnu", m: "achyuta" }],
    },
    {
      id: "lalita-jayanti", deity: "devi", brief: true,
      name: { roman: "Māgha Pūrṇimā · Lalitā Jayantī", deva: "माघ पूर्णिमा · ललिता जयन्ती", tel: "మాఘ పౌర్ణమి · లలితా జయంతి" },
      rule: { roman: "Māgha · Pūrṇimā", deva: "माघ पूर्णिमा", tel: "మాఘ పౌర్ణమి" },
      find: (y) => lunar(y, MASA.magha, T.purnima),
      duration: { roman: "One day, the sahasranāma at its centre", tel: "ఒక రోజు, మధ్యలో సహస్రనామ పారాయణం" },
      who: { roman: "Śrīvidyā upāsakas above all, and any household that keeps the sahasranāma.", tel: "ముఖ్యంగా శ్రీవిద్యా ఉపాసకులు చేస్తారు. సహస్రనామం చదివే ఇళ్ళన్నీ చేస్తాయి." },
      tagline: { roman: "The day of the thousand names — Lalitā's appearance, read from Śrīmātā to Lalitāmbikā.", tel: "ఈ రోజు సహస్రనామం చదువుతారు. 'శ్రీమాతా' నుండి 'లలితాంబికా' వరకు పారాయణం చేస్తారు." },
      stotras: [{ deity: "devi", m: "lalita sahasra" }, { deity: "devi", m: "lalita pancaratna" }, { deity: "devi", m: "lalita sahasra" }],
    },
    {
      id: "sita-navami", deity: "vishnu", brief: true,
      name: { roman: "Sītā Navamī", deva: "सीता नवमी", tel: "సీతా నవమి" },
      rule: { roman: "Vaiśākha · Śukla Navamī", deva: "वैशाख शुक्ल नवमी", tel: "వైశాఖ శుక్ల నవమి" },
      find: (y) => lunar(y, MASA.vaisakha, 8),
      duration: { roman: "Forenoon", tel: "పూర్వాహ్ణం" },
      who: { roman: "Married women especially; the furrow's daughter is asked for a steady house.", tel: "ముఖ్యంగా ముత్తైదువులు చేస్తారు. భూమి కూతురైన సీతను ఇంటి స్థిరత్వం కోసం వేడుకుంటారు." },
      tagline: { roman: "Jānakī, found in the furrow — a month after Rāma's own navamī.", tel: "జానకి నాగలి చాలులో దొరికింది. ఈ రోజు రామనవమి తరువాత నెల రోజులకు వస్తుంది." },
      stotras: [{ deity: "vishnu", m: "rama raksa" }, { deity: "vishnu", m: "nama ramayanam" }],
    },
    {
      id: "parashurama-jayanti", deity: "vishnu", brief: true,
      name: { roman: "Paraśurāma Jayantī", deva: "परशुराम जयन्ती", tel: "పరశురామ జయంతి" },
      rule: { roman: "Vaiśākha · Śukla Tṛtīyā — Akṣaya Tṛtīyā", deva: "वैशाख शुक्ल तृतीया — अक्षय तृतीया", tel: "వైశాఖ శుక్ల తృతీయ — అక్షయ తృతీయ" },
      find: (y) => lunar(y, MASA.vaisakha, T.tritiya, "pradosha"), kala: "pradosha",
      duration: { roman: "Forenoon; the tithi needs no muhūrta of its own", tel: "పూర్వాహ్ణం; ఈ తిథికి వేరే ముహూర్తం అక్కరలేదు" },
      who: { roman: "Kept where the axe-bearer is the family's own; the tithi itself is kept by all.", tel: "పరశురాముణ్ణి కులదైవంగా కొలిచే ఇళ్ళలో చేస్తారు. ఈ తిథిని అందరూ పాటిస్తారు." },
      tagline: { roman: "The sixth descent, on the tithi that is said to lose nothing.", tel: "ఆయన ఆరవ అవతారం. ఏదీ తరగని తిథి నాడు పుట్టాడు." },
      stotras: [{ deity: "vishnu", m: "dasavatara" }, { deity: "vishnu", m: "sahasranama" }],
    },
    {
      id: "vamana-jayanti", deity: "vishnu", brief: true,
      name: { roman: "Vāmana Jayantī", deva: "वामन जयन्ती", tel: "వామన జయంతి" },
      rule: { roman: "Bhādrapada · Śukla Dvādaśī", deva: "भाद्रपद शुक्ल द्वादशी", tel: "భాద్రపద శుక్ల ద్వాదశి" },
      find: (y) => lunar(y, MASA.bhadrapada, 11),
      duration: { roman: "Noon — the hour of the asking", tel: "మధ్యాహ్నం — దానం అడిగిన ఘడియ" },
      who: { roman: "Vaiṣṇava households; kept with the dvādaśī's own fast.", tel: "వైష్ణవ కుటుంబాలు ద్వాదశి ఉపవాసంతో చేస్తారు." },
      tagline: { roman: "Three steps of ground, asked by a boy and given by a king.", tel: "బాలుడు మూడడుగుల నేల అడిగాడు, రాజు ఇచ్చాడు." },
      stotras: [{ deity: "vishnu", m: "dasavatara" }, { deity: "vishnu", m: "sahasranama" }],
    },
    {
      id: "radha-ashtami", deity: "vishnu", brief: true,
      name: { roman: "Rādhā Aṣṭamī", deva: "राधा अष्टमी", tel: "రాధా అష్టమి" },
      rule: { roman: "Bhādrapada · Śukla Aṣṭamī", deva: "भाद्रपद शुक्ल अष्टमी", tel: "భాద్రపద శుక్ల అష్టమి" },
      find: (y) => lunar(y, MASA.bhadrapada, 7),
      duration: { roman: "Midday", tel: "మధ్యాహ్నం" },
      who: { roman: "Kept in Vraja and by Vaiṣṇavas of the bhakti sampradāyas.", tel: "వ్రజంలో, భక్తి సంప్రదాయం పాటించే వైష్ణవుల్లో జరుపుకుంటారు." },
      tagline: { roman: "Rādhā's birthday, a fortnight after Kṛṣṇa's. Her name is spoken before his.", tel: "కృష్ణాష్టమి తరువాత పదిహేను రోజులకు రాధ పుట్టిన రోజు. ఆమె పేరు కృష్ణుడి పేరుకు ముందు చెబుతారు." },
      stotras: [{ deity: "vishnu", m: "madhura" }, { deity: "vishnu", m: "karnamrta" }],
    },
    {
      id: "shankara-jayanti", deity: "guru", brief: true,
      name: { roman: "Śaṅkara Jayantī", deva: "शङ्कर जयन्ती", tel: "శంకర జయంతి" },
      rule: { roman: "Vaiśākha · Śukla Pañcamī", deva: "वैशाख शुक्ल पञ्चमी", tel: "వైశాఖ శుక్ల పంచమి" },
      find: (y) => lunar(y, MASA.vaisakha, T.panchami),
      duration: { roman: "Forenoon", tel: "పూర్వాహ్ణం" },
      who: { roman: "Smārtas and the maṭha traditions; students of Vedānta.", tel: "స్మార్తులు, మఠాలు, వేదాంతం చదివేవారు జరుపుకుంటారు." },
      tagline: { roman: "The ācārya whose hymns half this library is — read one of his in his own metre.", tel: "ఈ సంకలనంలో సగం ఆయన రచనలే. ఈ రోజు ఆయన స్తోత్రం ఒకటి, ఆయన ఛందస్సులోనే చదవండి." },
      stotras: [{ deity: "guru", m: "totakastakam" }, { deity: "shiva", m: "nirvana" }, { deity: "devi", m: "kanakadhara" }],
    },
    {
      id: "dattatreya-jayanti", deity: "guru", brief: true,
      name: { roman: "Mārgaśīrṣa Pūrṇimā · Dattātreya Jayantī", deva: "मार्गशीर्ष पूर्णिमा · दत्तात्रेय जयन्ती", tel: "మార్గశిర పౌర్ణమి · దత్తాత్రేయ జయంతి" },
      rule: { roman: "Mārgaśīrṣa · Pūrṇimā", deva: "मार्गशीर्ष पूर्णिमा", tel: "మార్గశిర పౌర్ణమి" },
      find: (y) => lunar(y, MASA.margashirsha, T.purnima),
      duration: { roman: "Evening, at the rise of the full moon", tel: "సాయంత్రం, పూర్ణచంద్రోదయ వేళ" },
      who: { roman: "Datta upāsakas, strong in Marāṭhī and Telugu households.", tel: "దత్తుని ఉపాసకులు చేస్తారు. మరాఠీ, తెలుగు ఇళ్ళలో ఎక్కువగా చేస్తారు." },
      tagline: { roman: "Guru, Viṣṇu and Śiva in one body — the day the three were born as a teacher.", tel: "గురువు, విష్ణువు, శివుడు ఒకే రూపంలో ఉన్నారు. ఈ రోజు ముగ్గురూ గురువుగా పుట్టారు." },
      stotras: [{ deity: "guru", m: "guru stotram" }, { deity: "guru", m: "paduka" }, { deity: "guru", m: "guru gita" }],
    },
    {
      id: "hayagriva-jayanti", deity: "vishnu", brief: true,
      name: { roman: "Śrāvaṇa Pūrṇimā · Hayagrīva Jayantī", deva: "श्रावण पूर्णिमा · हयग्रीव जयन्ती", tel: "శ్రావణ పౌర్ణమి · హయగ్రీవ జయంతి" },
      rule: { roman: "Śrāvaṇa · Pūrṇimā", deva: "श्रावण पूर्णिमा", tel: "శ్రావణ పౌర్ణమి" },
      find: (y) => lunar(y, MASA.shravana, T.purnima),
      duration: { roman: "Forenoon — the same day as the upākarma", tel: "పూర్వాహ్ణం — జందెం మార్చుకునే ఉపాకర్మ రోజే" },
      who: { roman: "Students and teachers; Śrīvaiṣṇavas keep it with the upākarma.", tel: "విద్యార్థులు, ఉపాధ్యాయులు చేస్తారు. శ్రీవైష్ణవులు ఉపాకర్మతో కలిపి చేస్తారు." },
      tagline: { roman: "The horse-necked one who returned the Vedas — asked for learning, on the day the thread is changed.", tel: "వేదాలను తిరిగి తెచ్చిన హయగ్రీవుడు. జందెం మార్చుకునే రోజున చదువు కోసం వేడుకుంటారు." },
      stotras: [{ deity: "vishnu", m: "sahasranama" }, { deity: "devi", m: "sarasvati" }],
    },
    {
      id: "vasanta-panchami", deity: "devi", brief: true,
      name: { roman: "Vasanta Pañcamī · Sarasvatī Jayantī", deva: "वसन्त पञ्चमी · सरस्वती जयन्ती", tel: "వసంత పంచమి · సరస్వతీ జయంతి" },
      rule: { roman: "Māgha · Śukla Pañcamī", deva: "माघ शुक्ल पञ्चमी", tel: "మాఘ శుక్ల పంచమి" },
      find: (y) => lunar(y, MASA.magha, T.panchami, "purvahna"), kala: "purvahna",
      duration: { roman: "Forenoon; the akṣarābhyāsa is done in it", tel: "పూర్వాహ్ణం; అక్షరాభ్యాసం ఈ వేళలోనే" },
      who: { roman: "Students, musicians, and any child beginning letters.", tel: "విద్యార్థులు, పాటలు పాడేవారు, అక్షరాభ్యాసం చేసే పిల్లలు చేస్తారు." },
      tagline: { roman: "Spring's first day belongs to Sarasvatī — books are worshipped, not opened.", tel: "వసంతం మొదటి రోజు సరస్వతికి. ఆ రోజు పుస్తకాలను పూజిస్తారు, చదవరు." },
      stotras: [{ deity: "devi", m: "sarasvati" }, { deity: "devi", m: "syamala" }],
    },

    /* ------------------------------------------------------------------
       The other three navarātris. Śāradīya in Āśvina is the one everyone
       keeps; these three are kept by upāsakas, and two of them are called
       gupta — hidden — because they are done without announcement.
       ------------------------------------------------------------------ */
    {
      id: "vasanta-navaratri", deity: "devi", brief: true,
      parayana: { name: { roman: "Devī Māhātmyam · Saptaśatī", deva: "देवी माहात्म्यम् · सप्तशती", tel: "దేవీ మాహాత్మ్యం · సప్తశతి" }, sub: { roman: "Seven hundred verses, divided over the nine nights", deva: "सात सौ श्लोक, नौ रातों में विभाजित", tel: "ఏడు వందల శ్లోకాలు, తొమ్మిది రాత్రులకు విభజించి" } },
      name: { roman: "Vasanta Navarātri", deva: "वसन्त नवरात्रि", tel: "వసంత నవరాత్రి" },
      rule: { roman: "Caitra · Śukla Pratipadā to Navamī — the first nine days of Vasanta", deva: "चैत्र शुक्ल प्रतिपदा से नवमी — वसन्त के प्रथम नौ दिन", tel: "చైత్ర శుక్ల పాడ్యమి నుండి నవమి — వసంతపు మొదటి తొమ్మిది రోజులు" },
      find: (y) => lunar(y, MASA.caitra, T.pratipada), days: 9, until: (s) => onOrAfter((y) => lunar(y, MASA.caitra, 8), s),
      duration: { roman: "Nine nights, ending on Rāma Navamī", tel: "తొమ్మిది రాత్రులు, రామనవమితో ముగింపు" },
      who: { roman: "Devī upāsakas; in Rāma temples the same nine days are kept as Rāma's.", tel: "దేవీ ఉపాసకులు చేస్తారు. రామాలయాల్లో ఇవే తొమ్మిది రోజులు రాముడికి." },
      tagline: { roman: "The spring nine nights — the year's other Navarātri, closing on Rāma's birth.", tel: "వసంతంలో తొమ్మిది రాత్రులు చేస్తారు. ఏడాదిలో ఇది రెండో నవరాత్రి, రాముడు పుట్టిన రోజుతో ముగుస్తుంది." },
      stotras: [{ deity: "devi", m: "lalita sahasra" }, { deity: "devi", m: "mahisasuramardini" }, { deity: "devi", m: "argala" }],
    },
    {
      id: "shyamala-navaratri", deity: "devi", brief: true,
      parayana: { name: { roman: "Devī Māhātmyam · Saptaśatī", deva: "देवी माहात्म्यम् · सप्तशती", tel: "దేవీ మాహాత్మ్యం · సప్తశతి" }, sub: { roman: "Seven hundred verses, divided over the nine nights", deva: "सात सौ श्लोक, नौ रातों में विभाजित", tel: "ఏడు వందల శ్లోకాలు, తొమ్మిది రాత్రులకు విభజించి" } },
      name: { roman: "Śyāmalā Navarātri · Gupta Navarātri", deva: "श्यामला नवरात्रि · गुप्त नवरात्रि", tel: "శ్యామలా నవరాత్రి · గుప్త నవరాత్రి" },
      rule: { roman: "Māgha · Śukla Pratipadā to Navamī — the first nine days of Māgha", deva: "माघ शुक्ल प्रतिपदा से नवमी — माघ के प्रथम नौ दिन", tel: "మాఘ శుక్ల పాడ్యమి నుండి నవమి — మాఘపు మొదటి తొమ్మిది రోజులు" },
      find: (y) => lunar(y, MASA.magha, T.pratipada), days: 9, until: (s) => onOrAfter((y) => lunar(y, MASA.magha, 8), s),
      duration: { roman: "Nine nights, kept quietly", tel: "తొమ్మిది రాత్రులు, నిశ్శబ్దంగా" },
      who: { roman: "Śrīvidyā upāsakas; Śyāmalā is the minister of the Devī's court, asked for speech and skill.", tel: "శ్రీవిద్యా ఉపాసకులు చేస్తారు. శ్యామలాదేవి అమ్మవారి మంత్రిణి. మాట, నైపుణ్యం కోసం వేడుకుంటారు." },
      tagline: { roman: "Gupta — hidden: nine nights done without announcement, to Rāja-Mātaṅgī.", tel: "గుప్త నవరాత్రి. బయటకు చెప్పకుండా రాజమాతంగికి చేసే తొమ్మిది రాత్రుల పూజ." },
      stotras: [{ deity: "devi", m: "syamala" }, { deity: "devi", m: "lalita sahasra" }, { deity: "devi", m: "sarasvati" }],
    },
    {
      id: "varahi-navaratri", deity: "devi", brief: true,
      parayana: { name: { roman: "Devī Māhātmyam · Saptaśatī", deva: "देवी माहात्म्यम् · सप्तशती", tel: "దేవీ మాహాత్మ్యం · సప్తశతి" }, sub: { roman: "Seven hundred verses, divided over the nine nights", deva: "सात सौ श्लोक, नौ रातों में विभाजित", tel: "ఏడు వందల శ్లోకాలు, తొమ్మిది రాత్రులకు విభజించి" } },
      name: { roman: "Vārāhī Navarātri", deva: "वाराही नवरात्रि", tel: "వారాహీ నవరాత్రి" },
      rule: { roman: "Āṣāḍha · Śukla Pratipadā to Navamī — the first nine days of Āṣāḍha", deva: "आषाढ शुक्ल प्रतिपदा से नवमी — आषाढ के प्रथम नौ दिन", tel: "ఆషాఢ శుక్ల పాడ్యమి నుండి నవమి — ఆషాఢపు మొదటి తొమ్మిది రోజులు" },
      find: (y) => lunar(y, MASA.ashadha, T.pratipada), days: 9, until: (s) => onOrAfter((y) => lunar(y, MASA.ashadha, 8), s),
      duration: { roman: "Nine nights, kept quietly", tel: "తొమ్మిది రాత్రులు, నిశ్శబ్దంగా" },
      who: { roman: "Śrīvidyā upāsakas; Vārāhī is the commander of the Devī's forces, asked for protection.", tel: "శ్రీవిద్యా ఉపాసకులు చేస్తారు. వారాహీదేవి అమ్మవారి సేనాధిపతి. రక్షణ కోసం వేడుకుంటారు." },
      tagline: { roman: "The other gupta nine nights — to Daṇḍanāthā, who removes what stands in the way.", tel: "ఇది మరో గుప్త నవరాత్రి. అడ్డంకులు తొలగించే దండనాథకు చేస్తారు." },
      stotras: [{ deity: "devi", m: "lalita sahasra" }, { deity: "devi", m: "durga" }],
    },
  ];

  /* The sun's own days live in their own file: they are found by a transit
     rather than a tithi, and nothing else in this list works that way. They
     join here so the calendar, the upcoming list and the day sheets treat them
     like any other observance. */
  (((STUTI_SANKRANTI || {}).entries) || []).forEach((e) => vratas.push(e));
  /* the brief parva dinams (Holi, Kārtika Pūrṇimā, Aṭla Taddi…) borrow the
     tithi finders from here, then join the list the same way */
  if (STUTI_PARVA_EXTRA) {
    lunar.viddha = viddhaShift;
    STUTI_PARVA_EXTRA.bind({ lunar, monthStart, monthEnd, onOrAfter });
    STUTI_PARVA_EXTRA.entries.forEach((e) => vratas.push(e));
  }

  /* fixed-count vows, dīkṣās, and the calendar backlog join the same way */
  [STUTI_CYCLE_EXTRA, STUTI_DIKSHA_EXTRA, STUTI_BACKLOG_EXTRA].forEach((mod) => {
    if (!mod) return;
    mod.bind({ lunar, monthStart, monthEnd, nakshatraDay, onOrAfter });
    mod.entries.forEach((e) => vratas.push(e));
  });

  /* the tarpaṇa days need one thing the parva dinams do not: `governed`,
     because the amāvāsyā that carries pitṛ tarpaṇam is the one running at
     aparāhṇa, and only that function knows how to ask. */
  if (STUTI_TARPANA_EXTRA) {
    STUTI_TARPANA_EXTRA.bind({ lunar, monthStart, governed, ref: REF });
    STUTI_TARPANA_EXTRA.entries.forEach((e) => vratas.push(e));
  }
  /* the nine graha janma tithis — quiet marks, from stuti-graha-janma.js */
  if (STUTI_GRAHA_JANMA_EXTRA) {
    STUTI_GRAHA_JANMA_EXTRA.bind({ lunar });
    STUTI_GRAHA_JANMA_EXTRA.entries.forEach((e) => vratas.push(e));
  }
  /* the deity janma and āvirbhāva tithis that are not already parvas */
  if (STUTI_DEITY_JANMA_EXTRA) {
    STUTI_DEITY_JANMA_EXTRA.bind({ lunar });
    STUTI_DEITY_JANMA_EXTRA.entries.forEach((e) => vratas.push(e));
  }

  /* ---- memo: a vrata's find(), remembered until its inputs change ---- */
  const FIND_CACHE = new Map();
  let FIND_STAMP = "";
  const findStamp = () => {
    try { return JSON.stringify(STUTI_PREFS.get()) + "|" + STUTI_LOC.getLocId() + "|" + JSON.stringify(STUTI_LOC.getDetected()); }
    catch (e) { return ""; }
  };
  const memoFind = (v, extra = "") => {
    if (!v || v.__memoFind || typeof v.find !== "function") return v;
    const raw = v.find;
    v.find = function (...a) {
      const s = findStamp();
      if (s !== FIND_STAMP) { FIND_STAMP = s; FIND_CACHE.clear(); }
      const k = v.id + "|" + extra + "|" + a.join(",");
      if (FIND_CACHE.has(k)) { const c = FIND_CACHE.get(k); return c instanceof Date ? new Date(c) : c; }
      const r = raw.apply(v, a);
      FIND_CACHE.set(k, r instanceof Date ? new Date(r) : r);
      return r;
    };
    v.__memoFind = true;
    return v;
  };
  vratas.forEach((v) => memoFind(v));
  /* two sources can name the same day — a jayantī listed both in the deity
     janma table and the backlog, say — so collapse by id, keeping the first
     seen, before the list is ever counted or shown */
  (function dedupe() {
    const seen = new Set(); let w = 0;
    for (let r = 0; r < vratas.length; r++) { const id = vratas[r].id; if (id && seen.has(id)) continue; if (id) seen.add(id); vratas[w++] = vratas[r]; }
    vratas.length = w;
  })();
  const byId = {};
  /* every record takes its type, evidence grade and publication status from
     the one table in stuti-provenance.js; a record that already says its type
     keeps it */
  if (STUTI_PROV) vratas.forEach((v) => STUTI_PROV.stamp(v, false));
  vratas.forEach((v) => { byId[v.id] = v; });
  /* the house's own tithis, dressed as vratas — read live, since they are edited */
  const personal = () => { try { return STUTI_TITHIS ? STUTI_TITHIS.vratas().map((v) => memoFind(v, JSON.stringify(v, (k, x) => (typeof x === "function" ? undefined : x)))) : []; } catch (e) { return []; } };
  const all = () => vratas.concat(personal());
  const lookup = (id) => byId[id] || personal().find((v) => v.id === id) || null;

  /* "today" — the clock, unless Settings has pinned a preview day so the
     festival card can be checked before the day itself comes round */
  function today() {
    try {
      const k = localStorage.getItem("stuti-preview-day");
      if (k) { const [y, m, d] = k.split("-").map(Number); if (y && m && d) return new Date(y, m - 1, d); }
    } catch (e) {}
    return new Date();
  }

  /* ---------- the hour a parva is kept at ----------
     The `kala` a vrata carries names the span; the day's own sunrise and
     sunset turn it into clock minutes for the reciter's place. Madhyāhna is
     the third fifth of daylight, pradoṣa the two muhūrtas after sunset,
     niśītha the muhūrta astride true midnight. Returned in minutes after
     local midnight, like every other window the engine hands out. */
  /* the pūjā window shown on Home: the same kāla the day was chosen by
     (kalaWindowOf), so the time printed and the day picked never disagree */
  function kalaWindow(v, date, loc) {
    if (!v.kala) return null;
    const l = loc || REF(), pa = P().forDay(date, l), nx = P().forDay(addDays(date, 1), l);
    const w = kalaWindowOf(v.kala, pa, nx);
    if (!w) return null;
    /* aruṇodaya is chosen by its moment, but kept as the span up to sunrise */
    if (v.kala === "arunodaya") return { start: w[0], end: pa.sunrise };
    return { start: w[0], end: w[1] };
  }

  /* the next occurrence on or after `from` — monthly vratas roll forward;
     a many-day parva still counts while it runs, so its start is returned
     until its last day has passed */
  function nextDate(v, from) {
    const base = from || today();
    const lastDay = (d) => { const s = startOf(v, d); return addDays(s, spanDays(v, s) - 1); };
    const t0 = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    /* a weekly vrata: the next matching weekday still inside this year's
       window, else the first of next year's */
    if (v.weekly !== undefined) {
      for (const y of [t0.getFullYear(), t0.getFullYear() + 1]) {
        let win; try { win = v.window(y); } catch (e) { return null; }
        const d = new Date(win[0]);
        while (d.getDay() !== v.weekly) d.setDate(d.getDate() + 1);
        while (d <= win[1]) { if (d >= t0) return new Date(d); d.setDate(d.getDate() + 7); }
      }
      return null;
    }
    for (let i = 0; i < 14; i++) {
      const probe = new Date(t0.getFullYear(), t0.getMonth() + i, 1);
      let d;
      try { d = v.everyMonth ? v.find(probe.getFullYear(), probe.getMonth()) : v.find(probe.getFullYear()); }
      catch (e) { return null; }
      if (!d) continue;
      if (lastDay(d) >= t0) return d;
      if (!v.everyMonth) { // try next year once we have passed this year's
        try { const nd = v.find(t0.getFullYear() + 1); if (nd && lastDay(nd) >= t0) return nd; } catch (e) {}
      }
    }
    return null;
  }

  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  /* How many days a span runs from its first day. Most spans are a fixed
     count. A vow kept on every day of a lunar month (`wholeMonth`) runs as
     long as that month does: it ends the day before the next bright
     fortnight opens. A lunar month is 29 days in some years and 30 in
     others; Kārtika 2026 had 29, and a fixed 30 kept the Kārtika lamp
     showing on Mārgaśīrṣa Pratipadā. A solar month (`wholeSolarMonth`)
     ends the day before the next saṅkrānti is kept: Dhanurmāsa is 29 days
     in five of the years 2026 to 2035 and 30 in the other five, and Bhogi
     is its last day. `days` stays as the fallback. */
  /* the first and last day of a many-day parva, read from the days that
     bound it rather than counted. `from(anchor)` and `until(start)` name
     those days; a fixed count stays only where the śāstra itself counts
     (a 41-day dīkṣā). Fixed counts put Pitṛ Pakṣa 2026 a day past Mahālaya
     Amāvāsyā, ended Śarad Navarātri 2028 on Daśamī though Vijayadaśamī was
     the day before, and left Yama Dvitīyā out of Dīpāvalī 2026. */
  /* declared as functions, not consts: the data modules are bound to
     these before this point of the file has run */
  function near(d, s, before) { return d && (before ? d <= s && s - d <= 12 * 864e5 : d >= s && d - s <= 45 * 864e5); }
  function boundDay(of, s, before) {
    const fn = typeof of === "string" ? (lookup(of) || {}).find : of;
    if (!fn) return null;
    let best = null;
    for (const y of [s.getFullYear() - 1, s.getFullYear(), s.getFullYear() + 1]) {
      let d; try { d = fn(y); } catch (e) { d = null; }
      if (!d) continue;
      d = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      if (near(d, s, before) && (!best || (before ? d > best : d < best))) best = d;
    }
    return best;
  }
  function onOrAfter(of, s) { return boundDay(of, s, false); }
  function onOrBefore(of, s) { return boundDay(of, s, true); }
  function startOf(v, anchor) {
    const a = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate());
    if (v.from) { const f = v.from(a); if (f) return f; }
    return addDays(a, -(v.lead || 0));
  }
  /* the line for one day of a span: by the day's own sunrise tithi where the
     lines follow the tithis (Navarātri's alaṅkāras), by the day each line
     names where they follow other parvas (Dīpāvalī), else by day number */
  function dayLineOf(v, start, dayNo) {
    const L = v.dayLines;
    if (!L) return null;
    const d = addDays(start, dayNo - 1);
    try {
      if (v.lineByTithi != null) {
        /* the closing day carries the closing line even when its sunrise
           still holds the tithi before (Vijayadaśamī 2026 is kept on 20 Oct
           by aparāhṇa, while Navamī holds that sunrise) */
        if (v.until && dayNo === spanDays(v, start)) return L[L.length - 1];
        const ti = P().forDay(d, REF()).tithiIndex - v.lineByTithi;
        return ti >= 0 && ti < L.length ? L[ti] : null;
      }
      if (L.some((l) => l.on)) {
        return L.find((l) => { const x = l.on && onOrAfter(l.on, addDays(start, -1)); return x && dayKey(x) === dayKey(d); }) || null;
      }
    } catch (e) { return null; }
    return L[dayNo - 1] || null;
  }

  function spanDays(v, start) {
    const n = v.days || 1;
    if (v.until && start) {
      try {
        const s = new Date(start.getFullYear(), start.getMonth(), start.getDate()), e = v.until(s);
        if (e && e >= s) return Math.round((e - s) / 86400000) + 1;
      } catch (e) {}
      return n;
    }
    if (!(v.wholeMonth || v.wholeSolarMonth) || !start) return n;
    try {
      const s = new Date(start.getFullYear(), start.getMonth(), start.getDate());
      if (v.wholeSolarMonth) {
        const sd = P().solarDate(s);
        if (!sd) return n;
        const next = (sd.rashi + 1) % 12;
        let end = null;
        for (const yy of [s.getFullYear(), s.getFullYear() + 1]) {
          const k = P().sankrantiDay(yy, next);
          if (k && k > s && (!end || k < end)) end = k;
        }
        return end ? Math.round((new Date(end.getFullYear(), end.getMonth(), end.getDate()) - s) / 86400000) : n;
      }
      const nx = nextMonthStart(addDays(s, 20));
      if (!nx) return n;
      return Math.round((new Date(nx.getFullYear(), nx.getMonth(), nx.getDate()) - s) / 86400000);
    } catch (e) { return n; }
  }
  const daysAway = (d) => {
    const t = today(); t.setHours(0, 0, 0, 0);
    return Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - t) / 86400000);
  };

  /* every vrata with its next date, soonest first. A running many-day parva
     reports away = 0 and which day of it this is; `date` stays the vrata's
     own day (the pūjā day), `start` the first day of its span.
     Answered once per civil day: the list is ~80 entries and each one scans
     the ephemeris for its month, which is three quarters of a second — far
     too much to pay on every render of a card that asks "what is today". */
  /* The cache key is a fingerprint of everything the answer depends on, not a
     counter someone has to remember to bump: the civil day, the length of the
     vrata list (modules register their entries after this file loads — the
     tarpaṇa rites do), the reckoning preferences that move a date, and the
     house's own tithis field by field. Anything that can change an answer
     changes the key, from any code path, including one written later.
     The earlier version hung on a `rev` counter fed by one store's
     subscription, which is exactly the trap it sounds like: data added by a
     path that does not emit on that store would sit invisible until midnight. */
  function upFingerprint() {
    const parts = [dayKey(today()), vratas.length, sampradaya(), southern() ? "s" : "n"];
    try { const p = STUTI_PREFS.get(); parts.push(p.masaSystem, p.reckoning, p.ayanamsa, p.mana, p.tradition || ""); } catch (e) {}
    try {
      const list = (STUTI_TITHIS && STUTI_TITHIS.list()) || [];
      parts.push(list.length);
      for (const r of list) parts.push(r.id + ":" + r.masa + ":" + r.ti + ":" + (r.lead == null ? "" : r.lead) + ":" + (r.notice == null ? "" : r.notice) + ":" + (r.kind || "") + ":" + (r.place || ""));
    } catch (e) {}
    return parts.join("|");
  }
  let upCache = null, upCacheKey = null;
  function upcoming(limit) {
    const k = upFingerprint();
    if (upCacheKey !== k) {
      upCacheKey = k;
      /* kept from the last launch, under this very key (stuti-vrata-cache.ts) */
      var KEPT = (typeof window !== "undefined" && window.STUTI_VRATA_CACHE) || null;
      var restored = KEPT && KEPT.restore(k);
      if (restored) { upCache = restored; return limit ? upCache.slice(0, limit) : upCache.slice(); }
      upCache = all().map((v) => {
        const d = nextDate(v); if (!d) return null;
        const start = startOf(v, d), days = spanDays(v, start);
        const raw = daysAway(start);
        const running = raw <= 0 && -raw < days;
        return { v, date: d, start, away: running ? 0 : raw, dayNo: running ? 1 - raw : null, days };
      }).filter(Boolean).sort((a, b) => a.start - b.start);
      /* two tables can name the same day under different ids — a jayantī in
         the backlog and its deity-janma twin, say. Once dates are resolved,
         a shared name on a shared day is one occasion: keep the first (the
         base row sorts before its janma clone), drop the rest. Entries that
         share a name but fall on different days — the two Gāyatrī Jayantīs —
         keep their own rows. */
      const seenND = new Set();
      const fold = (s) => (STUTI_TRANSLIT ? STUTI_TRANSLIT.fold(s) : String(s || "").toLowerCase());
      const dayKey = (d) => d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();
      /* the deity-janma table clones a jayantī as `deity-janma-<id>` for days
         it does not already own; when the day IS owned — annapurna-jayanti as
         a parva and its janma twin both on Mārgaśīrṣa Pūrṇimā — the clone is
         pure redundancy. Gather the plain ids present on each day, then drop a
         janma clone whose base id already stands on that same day. */
      const plainByDay = {};
      upCache.forEach((u) => { if (!/^deity-janma-/.test(u.v.id || "")) (plainByDay[dayKey(u.date)] = plainByDay[dayKey(u.date)] || new Set()).add(u.v.id); });
      upCache = upCache.filter((u) => {
        const id = u.v.id || "";
        if (/^deity-janma-/.test(id)) { const base = id.replace(/^deity-janma-/, ""); const set = plainByDay[dayKey(u.date)]; if (set && set.has(base)) return false; }
        const nm = (u.v.name && u.v.name.roman) || id;
        const key = fold(nm) + "|" + dayKey(u.date);
        if (seenND.has(key)) return false; seenND.add(key); return true;
      });
      if (KEPT) KEPT.save(k, upCache);
    }
    return limit ? upCache.slice(0, limit) : upCache.slice();
  }

  /* singular annual days only — the rule the petal drift and the home card
     share. Weekly and fortnightly vratas recur too often to be an occasion,
     unless the entry says otherwise: pitṛ tarpaṇam falls every amāvāsyā and
     is still the thing that day is for, so it opts in with `parva: true`. */
  const isParva = (v) => v.parva === true || (v.weekly === undefined && !v.everyMonth && !v.quiet);
  /* the parvas running today (the house's own first), else the one falling
     tomorrow (eve: true) — a list, since a janma tithi can share the day with
     Nāga Pañcamī */
  function parvasNow() {
    const list = upcoming(80).filter((u) => isParva(u.v));
    const rank = (u) => (u.v.personal ? 0 : 1);
    const now = list.filter((u) => u.away === 0).sort((a, b) => rank(a) - rank(b));
    if (now.length) return now.map((u) => Object.assign({ eve: false }, u));
    const eve = list.filter((u) => u.away === 1).sort((a, b) => rank(a) - rank(b));
    return eve.map((u) => Object.assign({ eve: true }, u));
  }
  function parvaNow() { const l = parvasNow(); return l.length ? l[0] : null; }

  /* those falling inside a given month */
  function inMonth(y, m) {
    return upcoming().filter((x) => x.date.getFullYear() === y && x.date.getMonth() === m);
  }

  return { vratas, byId, lookup, all, nextDate, spanDays, startOf, dayLineOf, daysAway, upFingerprint, upcoming, inMonth, dayKey, today, kalaWindow, isParva, parvaNow, parvasNow, southern, lunarDay: lunar };
})();
