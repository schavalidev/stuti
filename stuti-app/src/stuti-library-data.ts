import { STUTI } from "./stuti-data";
import { STUTI_VRATA } from "./stuti-vrata-data";

/* ============================================================
   STUTI — Library derivations + occasion & practice content
   The library is one pool of texts, re-sliced by lens:
     · by TYPE   — genre, already tagged by STUTI's typeOf()
     · by AUTHOR — attribution, already carried on every entry
     · by WEEKDAY  — vāra → deity (vratas live in stuti-vrata-data.js)
   And the daily PRACTICES (anuṣṭhānams) — step sequences, not
   single hymns. All authored content here is a careful, widely-
   accepted starting point; regional families differ in detail.
   Attaches to STUTI_LIB.
   ============================================================ */
export const STUTI_LIB = (function () {
  const S = STUTI;
  const strip = (s) => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const norm = (s) => strip(s).toLowerCase();

  /* ---------------- TYPE lens ---------------- */
  /* canonical display order; anything unlisted sorts after */
  const TYPE_ORDER = [
    "Sahasranāma", "Nāmāvali", "Aṣṭakam", "Pañcaratna", "Kavaca",
    "Sūkta", "Tarpaṇa", "Daṇḍaka", "Dhyāna-śloka", "Vandanā", "Stotra", "Kṛti", "Tālam", "Nitya-pūjā", "Nitya-pūjā-P", "Vidhi", "Vidhi-P", "Gītā", "Upaniṣad",
  ];
  const TYPE_LABELS = {
    "Sahasranāma":  { deva: "सहस्रनाम",        tel: "సహస్రనామ",          note: "The thousand names" },
    "Nāmāvali":     { deva: "नामावलि · अष्टोत्तर", tel: "నామావళి · అష్టోత్తర", note: "Litanies — 108 names & more" },
    "Aṣṭakam":      { deva: "अष्टक",           tel: "అష్టకం",             note: "Eight-verse praise" },
    "Pañcaratna":   { deva: "पञ्चरत्न",         tel: "పంచరత్నం",           note: "Five jewels" },
    "Kavaca":       { deva: "कवच",            tel: "కవచం",              note: "Armour of protection" },
    "Tarpaṇa":      { deva: "तर्पण",           tel: "తర్పణం",            note: "Water offered to the forefathers" },
    "Sūkta":        { deva: "सूक्त",           tel: "సూక్తం",             note: "Vedic hymn" },
    "Daṇḍaka":      { deva: "दण्डक",           tel: "దండకం",             note: "Unbroken metric praise" },
    "Dhyāna-śloka": { deva: "ध्यान श्लोक",       tel: "ధ్యాన శ్లోకం",         note: "Verse of contemplation" },
    "Vandanā":      { deva: "वन्दना",          tel: "వందన",              note: "Salutation" },
    "Stotra":       { deva: "स्तोत्र",          tel: "స్తోత్రం",            note: "Hymn of praise" },
    "Gītā":         { deva: "गीता",            tel: "గీత",               note: "Song" },
    "Upaniṣad":     { deva: "उपनिषद्",         tel: "ఉపనిషత్",           note: "Esoteric teaching" },
    "Kṛti":         { deva: "कृति",            tel: "కృతి",              note: "Karnatic composition" },
    "Tālam":        { deva: "ताळम्",           tel: "తాళం",              note: "Sung to a rhythmic cycle" },
    "Nitya-pūjā":   { deva: "नित्य पूजा विधान — वैदिक", tel: "నిత్య పూజా విధానం — వైదిక పద్ధతి", note: "The daily worship of each deity, with Vedic mantras" },
    "Nitya-pūjā-P": { deva: "नित्य पूजा विधान — पौराणिक", tel: "నిత్య పూజా విధానం — పౌరాణిక పద్ధతి", note: "The daily worship of each deity, without Vedic mantras" },
    "Vidhi-P":      { deva: "विधि — पौराणिक", tel: "విధానం — పౌరాణిక పద్ధతి", note: "The order of the rite, without Vedic mantras" },
    "Vidhi":        { deva: "विधि",            tel: "విధానం",            note: "The order of the rite" },
  };
  /* a chaptered work counts once (S129); the same rule as STUTI_L.works */
  const works = (list) => { const s = new Set(); for (const h of list || []) s.add(h.set || String(h.title || "").split(/ — | \d/)[0].trim()); return s.size; };
  function typeList() {
    const counts = {};
    S.hymns.forEach((h) => { (counts[h.type] ||= []).push(h); });
    return Object.keys(counts)
      .sort((a, b) => {
        const ia = TYPE_ORDER.indexOf(a), ib = TYPE_ORDER.indexOf(b);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || b.localeCompare(a);
      })
      .map((t) => ({ type: t, count: works(counts[t]), ...(TYPE_LABELS[t] || { deva: t, tel: t, note: "" }) }));
  }
  const hymnsOfType = (t) => S.hymns.filter((h) => h.type === t);
  /* the other members of a recension set — the six Durgā stotras, the two
     Cālīsās — linked by the catalogue's `set`; empty until a text carries one */
  const siblingsOf = (h) => (!h || !h.set) ? [] : S.hymns.filter((x) => x.set === h.set && x.id !== h.id);

  /* ---------------- AUTHOR lens ---------------- */
  /* Named composers only (user, 30 Dec 2026). A `by` line is free prose —
     "Vedavyāsa, by tradition.", "Traditionally attributed to Ādi Śaṅkarācārya"
     — so it is matched against this list, earliest name in the line winning.
     Traditional and anonymous texts are not an author and are left out, and
     so are chapters of a long work (a corpus id of three parts, such as
     mahabharata/01_adi/006): those are read through Pārāyaṇa, and two
     thousand adhyāyas would bury Vyāsa's stotras. */
  const AUTHORS = [
    { id: "shankara",   re: /(?<!disciple of\s)ādi\s+śaṅkara|śaṅkara\s+bhagavat|(?<!svāmi\s)(?<!sarasvatī\s)śaṅkarācārya(?!\s+svām)/i, roman: "Ādi Śaṅkarācārya",         deva: "आदि शङ्कराचार्य",        tel: "ఆది శంకరాచార్య" },
    { id: "vyasa",      re: /vyāsa/i,                       roman: "Vedavyāsa",                deva: "वेदव्यास",               tel: "వేదవ్యాస" },
    { id: "valmiki",    re: /vālmīki/i,                     roman: "Vālmīki",                  deva: "वाल्मीकि",               tel: "వాల్మీకి" },
    { id: "tulasi",     re: /tuls[iī]|tulas[iī]/i,          roman: "Gosvāmī Tulasīdāsa",       deva: "गोस्वामी तुलसीदास",      tel: "గోస్వామి తులసీదాస" },
    { id: "bhattatiri", re: /bhaṭṭatiri/i,                  roman: "Nārāyaṇa Bhaṭṭatiri",      deva: "नारायण भट्टतिरि",        tel: "నారాయణ భట్టతిరి" },
    { id: "vasudev",    re: /vāsudevānanda/i,               roman: "Vāsudevānanda Sarasvatī",  deva: "वासुदेवानन्द सरस्वती",    tel: "వాసుదేవానంద సరస్వతీ" },
    { id: "desika",     re: /vedānta deśika/i,              roman: "Vedānta Deśika",           deva: "वेदान्त देशिक",          tel: "వేదాంత దేశిక" },
    { id: "ashtavakra", re: /aṣṭāvakra/i,                   roman: "Aṣṭāvakra",                deva: "अष्टावक्र",              tel: "అష్టావక్ర" },
    { id: "appayya",    re: /appayya/i,                     roman: "Appayya Dīkṣita",          deva: "अप्पय्य दीक्षित",         tel: "అప్పయ్య దీక్షిత" },
    { id: "vallabha",   re: /vallabhācārya/i,               roman: "Vallabhācārya",            deva: "वल्लभाचार्य",            tel: "వల్లభాచార్య" },
    { id: "kalidasa",   re: /kālidāsa/i,                    roman: "Kālidāsa",                 deva: "कालिदास",               tel: "కాళిదాస" },
    { id: "pushpadanta",re: /puṣpadanta/i,                  roman: "Puṣpadanta",               deva: "पुष्पदन्त",              tel: "పుష్పదంత" },
    { id: "andal",      re: /āṇṭāḷ|āṇḍāḷ|godā devi/i,       roman: "Āṇḍāḷ",                    deva: "आण्डाळ्",               tel: "ఆండాళ్" },
    { id: "jagannatha", re: /jagannātha/i,                  roman: "Paṇḍitarāja Jagannātha",   deva: "पण्डितराज जगन्नाथ",      tel: "పండితరాజ జగన్నాథ" },
    { id: "nrsimha",    re: /śivābhinava nṛsiṁha/i,         roman: "Śivābhinava Nṛsiṁha Bhāratī", deva: "शिवाभिनव नृसिंह भारती", tel: "శివాభినవ నృసింహ భారతీ" },
    { id: "agastya",    re: /agastya/i,                     roman: "Agastya",                  deva: "अगस्त्य",                tel: "అగస్త్య" },
    { id: "parashara",  re: /parāśara bhaṭṭar/i,            roman: "Parāśara Bhaṭṭar",         deva: "पराशर भट्टर्",            tel: "పరాశర భట్టర్" },
  ];
  function authorOf(h) {
    if (!h || !h.by || (h.corpus && h.corpus.split("/").length > 2)) return null;
    const by = String(h.by).slice(0, 160);
    if (/^(traditional|anonymous|unattributed|no |not )/i.test(by) && !/attribut|ascrib/i.test(by)) return null;
    if (/^(anonymous|spoken within)/i.test(by)) return null;
    let best = null, at = 1e9;
    for (const a of AUTHORS) { const m = by.search(a.re); if (m !== -1 && m < at) { at = m; best = a; } }
    return best;
  }
  const primaryAuthor = (by) => { const a = authorOf({ by }); return a ? a.roman : "Traditional"; };
  function authorList() {
    const counts = {};
    S.hymns.forEach((h) => { const a = authorOf(h); if (a) (counts[a.id] ||= []).push(h); });
    return AUTHORS.filter((a) => counts[a.id]).map((a) => ({ ...a, author: a.id, count: works(counts[a.id]) }))
      .sort((a, b) => b.count - a.count || a.roman.localeCompare(b.roman));
  }
  const hymnsByAuthor = (id) => S.hymns.filter((h) => { const a = authorOf(h); return a && a.id === id; });
  const authorById = (id) => AUTHORS.find((a) => a.id === id);

  /* ---------------- OCCASION lens ---------------- */
  /* weekday → deity (STUTI.weekday), with day names in three scripts */
  const WEEKDAYS = [
    { roman: "Sunday",    deva: "रविवार",    tel: "ఆదివారం" },
    { roman: "Monday",    deva: "सोमवार",    tel: "సోమవారం" },
    { roman: "Tuesday",   deva: "मङ्गलवार",  tel: "మంగళవారం" },
    { roman: "Wednesday", deva: "बुधवार",    tel: "బుధవారం" },
    { roman: "Thursday",  deva: "गुरुवार",   tel: "గురువారం" },
    { roman: "Friday",    deva: "शुक्रवार",  tel: "శుక్రవారం" },
    { roman: "Saturday",  deva: "शनिवार",    tel: "శనివారం" },
  ];
  function weekPlan() {
    return S.weekday.map((w, i) => ({ ...WEEKDAYS[i], idx: i, deity: S.deityById[w.deity] }));
  }
  const todayIdx = () => new Date().getDay();

  /* Festivals & vrathams moved to stuti-vrata-data.js (STUTI_VRATA),
     where each one carries its date rule, samagri and vidhi as well. */

  /* Resolve a curated pick list — [{ deity, m }], where `m` is a substring
     of the title — into real hymns from the pool. Kept here because both
     the vrata guides and the practice steps point into the pool this way. */
  function resolveStotras(picks) {
    if (!picks || !picks.length) return [];
    const out = [];
    picks.forEach((p) => {
      const want = norm(p.m || "");
      const pool = S.hymnsForDeity(p.deity) || [];
      const hit = pool.find((h) => norm(h.title).indexOf(want) !== -1)
               || pool.find((h) => norm([h.title, h.deva, h.tel].join(" ")).indexOf(want) !== -1);
      if (hit && out.indexOf(hit) === -1) out.push(hit);
    });
    return out;
  }

  /* ---------------- PRACTICES (anuṣṭhānams) ----------------
     Step sequences, not single hymns. A step may carry a `japa`
     count and/or a `recite` pointer into the pool ({deity, m}). */
  const practices = [
    {
      id: "sandhya-vandanam", deity: "surya", seed: "गायत्री",
      name: { roman: "Sandhyā Vandanam", deva: "सन्ध्या वन्दनम्", tel: "సంధ్యా వందనం" },
      tagline: { roman: "The daily twilight worship — purification, the arghya to the Sun, and the Gāyatrī japa.", deva: "रोज़ की सन्ध्या उपासना। इसमें शुद्धि होती है, सूर्य को अर्घ्य दिया जाता है और गायत्री का जप किया जाता है।", tel: "ఇది నిత్య సంధ్యోపాసన. ఇందులో శుద్ధి, సూర్యునికి అర్ఘ్యం, గాయత్రీ జపం ఉంటాయి." },
      when: { roman: "At the three junctions — dawn, midday, dusk", deva: "त्रिकाल — प्रातः, मध्याह्न, सायं", tel: "మూడు కాలాలు: ప్రాతఃకాలం, మధ్యాహ్నం, సాయంత్రం" },
      steps: [
        { title: { roman: "Ācamana", deva: "आचमन", tel: "ఆచమనం" }, detail: { roman: "Sip water thrice with the names Keśava, Nārāyaṇa, Mādhava; purify the hands.", deva: "केशव, नारायण और माधव नाम लेकर तीन बार जल का आचमन करें, और हाथ शुद्ध करें।", tel: "కేశవ, నారాయణ, మాధవ నామాలతో మూడుసార్లు ఆచమనం చేస్తారు. తరువాత చేతులు శుద్ధి చేసుకుంటారు." } },
        { title: { roman: "Prāṇāyāma", deva: "प्राणायाम", tel: "ప్రాణాయామం" }, detail: { roman: "Steady the breath, reciting the praṇava, the vyāhṛtis, and the Gāyatrī once within.", deva: "प्रणव, व्याहृति और गायत्री के साथ साँस को साधें।", tel: "ప్రణవం, వ్యాహృతులు, గాయత్రి చెబుతూ ప్రాణాయామం చేస్తారు." } },
        { title: { roman: "Saṅkalpa", deva: "सङ्कल्प", tel: "సంకల్పం" }, detail: { roman: "State the time and the intent — to perform the sandhyā of this junction.", deva: "इस सन्ध्या के समय का नाम लेकर संकल्प बोलें।", tel: "ఏ సంధ్యా కాలమో, ఏ కర్మ చేస్తున్నామో చెప్పుకుంటారు." } },
        { title: { roman: "Mārjana", deva: "मार्जन", tel: "మార్జనం" }, detail: { roman: "Sprinkle water over the head with the āpo-hi-ṣṭhā mantras — outer purification.", deva: "आपो हि ष्ठा मन्त्रों से जल छिड़कें। यह बाहर की शुद्धि है।", tel: "ఆపో హి ష్ఠా మంత్రాలతో నీళ్ళు ప్రోక్షించుకుంటారు. ఇది బాహ్య శుద్ధి." } },
        { title: { roman: "Prāśana", deva: "प्राशन", tel: "ప్రాశనం" }, detail: { roman: "Sip the purified water once — inner purification from lapses of the day.", deva: "एक बार जल पिएँ। यह भीतर की शुद्धि है।", tel: "లోపలి శుద్ధి కోసం ఒకసారి నీళ్ళు తీసుకుంటారు." } },
        { title: { roman: "Arghya-pradāna", deva: "अर्घ्य प्रदान", tel: "అర్ఘ్య ప్రదానం" }, detail: { roman: "The central act — offer water to the Sun three times, standing, facing the light. Given at or before sunrise in the morning, at or before sunset in the evening: it belongs to the joining, not to the day or the night.", deva: "यही मुख्य कर्म है। सूर्य की ओर मुँह करके खड़े हों और तीन बार अर्घ्य दें। सुबह यह सूर्योदय से पहले या उगते समय करें, और शाम को सूर्यास्त से पहले या डूबते समय। यह दिन और रात के मिलने के समय का कर्म है।", tel: "ఇది ముఖ్యమైన కర్మ. సూర్యునికి ఎదురుగా నిలబడి మూడుసార్లు అర్ఘ్యం ఇస్తారు. ప్రాతఃకాలం సూర్యోదయానికి ముందు గానీ ఉదయ సమయంలో గానీ ఇస్తారు. సాయంకాలం సూర్యాస్తమయానికి ముందు గానీ అస్తమయ సమయంలో గానీ ఇస్తారు. పగలూ రాత్రీ కలిసే వేళ చేసే కర్మ ఇది." } },
        { title: { roman: "Gāyatrī āvāhana", deva: "गायत्री आवाहन", tel: "గాయత్రీ ఆవాహన" }, detail: { roman: "Invoke and meditate on Gāyatrī, mother of the Vedas, seated in the heart.", deva: "वेदमाता गायत्री को बुलाएँ और उनका ध्यान करें।", tel: "వేదమాత గాయత్రిని ఆవాహన చేసి ధ్యానిస్తారు." } },
        { title: { roman: "Gāyatrī japa", deva: "गायत्री जप", tel: "గాయత్రీ జపం" }, japa: "10 · 28 · 108", detail: { roman: "Repeat the Gāyatrī mantra silently — 10, 28, or 108 times, by capacity.", deva: "गायत्री मन्त्र का मन में जप करें, जितना हो सके, 10, 28 या 108 बार।", tel: "గాయత్రీ మంత్రాన్ని మనసులో జపిస్తారు. శక్తి కొద్దీ పది, ఇరవై ఎనిమిది లేదా నూట ఎనిమిది సార్లు జపిస్తారు." }, recite: { deity: "surya", m: "gayatri" } },
        { title: { roman: "Sūrya upasthāna", deva: "सूर्य उपस्थान", tel: "సూర్య ఉపస్థానం" }, detail: { roman: "Stand in praise of the Sun with the Āditya hymn before concluding — after sunrise in the morning, after sunset in the evening, the sun already risen or already set.", deva: "समाप्त करने से पहले आदित्य की स्तुति से उपस्थान करें। सुबह यह सूर्योदय के बाद होता है, और शाम को सूर्यास्त के बाद।", tel: "ముగింపుకు ముందు ఆదిత్య స్తుతితో ఉపస్థానం చేస్తారు. ప్రాతఃకాలం సూర్యోదయం తరువాత, సాయంకాలం సూర్యాస్తమయం తరువాత చేస్తారు." }, recite: { deity: "surya", m: "aditya hrdayam" } },
        { title: { roman: "Abhivādana", deva: "अभिवादन", tel: "అభివాదనం" }, detail: { roman: "Announce your lineage (gotra · pravara), salute the elders and the deities, and conclude with ācamana.", deva: "अपने गोत्र और प्रवर के साथ अभिवादन करें, नमस्कार करें, और आचमन करके समाप्त करें।", tel: "గోత్రం, ప్రవర చెప్పి అభివాదనం చేస్తారు. నమస్కారం చేసి ఆచమనంతో ముగిస్తారు." } },
      ],
      note: { roman: "A short outline of the core sequence. The full vidhi varies by Veda-śākhā and family — learn it from your ācārya.", deva: "यह मूल क्रम का छोटा रूप है। पूरी विधि हर शाखा और परम्परा में थोड़ी अलग होती है, इसलिए इसे अपने आचार्य से सीखें।", tel: "ఇది ముఖ్యమైన క్రమాన్ని క్లుప్తంగా ఇచ్చాము. పూర్తి విధి మీ శాఖ, సంప్రదాయాన్ని బట్టి మారుతుంది, కాబట్టి ఆచార్యుల దగ్గర నేర్చుకోండి." },
    },
    {
      id: "nitya-puja", deity: "ganesha", seed: "गं",
      name: { roman: "Nitya Pūjā Vidhānam", deva: "नित्य पूजा विधानम्", tel: "నిత్య పూజా విధానం" },
      tagline: { roman: "The daily home worship — from cleansing and saṅkalpa through the sixteen upacāras to ārati.", deva: "घर की रोज़ की पूजा। यह शुद्धि और संकल्प से शुरू होकर षोडशोपचार और आरती तक चलती है।", tel: "ఇది ఇంట్లో రోజూ చేసే పూజ. శుద్ధి, సంకల్పం నుండి షోడశోపచారం, హారతి వరకు ఉంటుంది." },
      when: { roman: "Each morning after bath, at the home altar", deva: "रोज़ सुबह नहाने के बाद, घर के पूजा-स्थान में", tel: "ప్రతిరోజూ ప్రాతఃస్నానం తరువాత ఇంట్లో దేవుని గదిలో చేస్తారు." },
      steps: [
        { title: { roman: "Śuci & dīpa", deva: "शुचि · दीप", tel: "శుచి · దీపం" }, detail: { roman: "Bathe, clean the altar, and light the lamp — the worship begins with light.", deva: "नहाकर पूजा-स्थान साफ़ करें और दीपक जलाएँ।", tel: "స్నానం చేసి, దేవుని గది శుద్ధి చేసి, దీపం వెలిగిస్తారు." } },
        { title: { roman: "Ācamana · Prāṇāyāma", deva: "आचमन · प्राणायाम", tel: "ఆచమనం · ప్రాణాయామం" }, detail: { roman: "Sip water for purity and steady the breath before worship.", deva: "आचमन और प्राणायाम करके अपने को शुद्ध करें।", tel: "ఆచమనం, ప్రాణాయామం చేసి శుద్ధి చేసుకుంటారు." } },
        { title: { roman: "Saṅkalpa", deva: "सङ्कल्प", tel: "సంకల్పం" }, detail: { roman: "State the day, the place, and the intent of today's pūjā.", deva: "तिथि और स्थान का नाम लेकर आज की पूजा का संकल्प करें।", tel: "తిథి, స్థలం చెప్పి ఈ రోజు పూజకు సంకల్పం చెప్పుకుంటారు." } },
        { title: { roman: "Gaṇeśa smaraṇa", deva: "गणेश स्मरण", tel: "గణేశ స్మరణ" }, detail: { roman: "Invoke Gaṇeśa first, that the worship proceed without obstacle.", deva: "सबसे पहले गणेश जी को याद करें, ताकि कोई विघ्न न आए।", tel: "ఏ ఆటంకం రాకుండా ముందుగా గణపతిని స్మరిస్తారు." }, recite: { deity: "ganesha", m: "vakratu" } },
        { title: { roman: "Dhyāna & āvāhana", deva: "ध्यान · आवाहन", tel: "ధ్యానం · ఆవాహన" }, detail: { roman: "Contemplate the iṣṭa-devatā and invoke the presence upon the image.", deva: "अपने इष्ट देव का ध्यान करें और उन्हें बुलाएँ।", tel: "ఇష్ట దేవతను ధ్యానించి ఆవాహన చేస్తారు." } },
        { title: { roman: "Ṣoḍaśopacāra", deva: "षोडशोपचार", tel: "షోడశోపచారం" }, detail: { roman: "Offer the sixteen services — āsana, pādya, arghya, snāna, vastra, gandha, puṣpa, dhūpa, dīpa, naivedya.", deva: "सोलह उपचार अर्पित करें, जैसे आसन, पाद्य, अर्घ्य, स्नान, वस्त्र, गन्ध, पुष्प, धूप, दीप और नैवेद्य।", tel: "పదహారు ఉపచారాలు చేస్తారు: ఆసనం, పాద్యం, అర్ఘ్యం, స్నానం, వస్త్రం, గంధం, పుష్పం, ధూపం, దీపం, నైవేద్యం." } },
        { title: { roman: "Aṣṭottara / stotra", deva: "अष्टोत्तर · स्तोत्र", tel: "అష్టోత్తర · స్తోత్రం" }, detail: { roman: "Recite the deity's 108 names, or a stotra, offering a flower at each name.", deva: "देवता के एक सौ आठ नाम या स्तोत्र पढ़ें, और हर नाम पर एक फूल चढ़ाएँ।", tel: "దేవత అష్టోత్తర శతనామాలు గానీ స్తోత్రం గానీ చదువుతూ, ప్రతి నామానికి ఒక పువ్వు వేస్తారు." } },
        { title: { roman: "Naivedya", deva: "नैवेद्य", tel: "నైవేద్యం" }, detail: { roman: "Offer food, sprinkling water around it; offer tāmbūla and a lamp.", deva: "जल छिड़ककर नैवेद्य, पान और दीपक अर्पित करें।", tel: "నీళ్ళు ప్రోక్షించి నైవేద్యం పెడతారు. తరువాత తాంబూలం, దీపం సమర్పిస్తారు." } },
        { title: { roman: "Dhūpa-dīpa & ārati", deva: "धूप-दीप · आरती", tel: "ధూప-దీప · హారతి" }, detail: { roman: "Wave incense and the camphor flame; ring the bell and sing the ārati.", deva: "घण्टी बजाते हुए धूप और कपूर से आरती करें।", tel: "ధూపం చూపించి, గంట మోగిస్తూ కర్పూర హారతి ఇస్తారు." } },
        { title: { roman: "Pradakṣiṇa · Namaskāra", deva: "प्रदक्षिणा · नमस्कार", tel: "ప్రదక్షిణ · నమస్కారం" }, detail: { roman: "Circumambulate and prostrate; ask pardon for any lapse, and share the prasāda.", deva: "परिक्रमा करें, नमस्कार करें, भूल-चूक के लिए क्षमा माँगें और प्रसाद बाँटें।", tel: "ప్రదక్షిణ చేసి నమస్కారం చేస్తారు. క్షమాపణ చెప్పుకుని ప్రసాదం పంచుతారు." } },
      ],
      note: { roman: "A concise household order; the number and manner of upacāras vary by tradition. Adapt to your family's practice.", deva: "यह घर की पूजा का छोटा क्रम है। कितने उपचार हों और कैसे हों, यह हर परम्परा में अलग होता है।", tel: "ఇది ఇంట్లో చేసుకునే చిన్న క్రమం. ఎన్ని ఉపచారాలు, ఏ విధంగా చేయాలి అన్నది మీ సంప్రదాయాన్ని బట్టి మారుతుంది." },
    },
  ];
  const practiceById = (id) => practices.find((p) => p.id === id) || null;
  /* a text's type in the reader's script; the roman label is the IAST word itself */
  const typeLabel = (t, lang) => { const lab = TYPE_LABELS[t]; return !lab ? t : lang === "telugu" ? lab.tel : lang === "deva" ? lab.deva : t; };

  return {
    // type
    typeList, hymnsOfType, siblingsOf, TYPE_LABELS, typeLabel,
    // author
    authorList, hymnsByAuthor, primaryAuthor, authorById,
    // weekday plan (still used by the deity-of-the-day reference)
    weekPlan, todayIdx, resolveStotras,
    // practices
    practices, practiceById,
  };
})();
