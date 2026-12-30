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
    "Sūkta", "Tarpaṇa", "Daṇḍaka", "Dhyāna-śloka", "Vandanā", "Stotra", "Kṛti", "Tālam", "Vidhi", "Gītā", "Upaniṣad",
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
    "Vidhi":        { deva: "विधि",            tel: "విధానం",            note: "The order of the rite" },
  };
  function typeList() {
    const counts = {};
    S.hymns.forEach((h) => { counts[h.type] = (counts[h.type] || 0) + 1; });
    return Object.keys(counts)
      .sort((a, b) => {
        const ia = TYPE_ORDER.indexOf(a), ib = TYPE_ORDER.indexOf(b);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || b.localeCompare(a);
      })
      .map((t) => ({ type: t, count: counts[t], ...(TYPE_LABELS[t] || { deva: t, tel: t, note: "" }) }));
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
    S.hymns.forEach((h) => { const a = authorOf(h); if (a) counts[a.id] = (counts[a.id] || 0) + 1; });
    return AUTHORS.filter((a) => counts[a.id]).map((a) => ({ ...a, author: a.id, count: counts[a.id] }))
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
      tagline: { roman: "The daily twilight worship — purification, the arghya to the Sun, and the Gāyatrī japa.", deva: "नित्य सन्ध्या उपासना — शुद्धि, सूर्य अर्घ्य, गायत्री जप।", tel: "నిత్య సంధ్యోపాసన — శుద్ధి, సూర్య అర్ఘ్యం, గాయత్రీ జపం." },
      when: { roman: "At the three junctions — dawn, midday, dusk", deva: "त्रिकाल — प्रातः, मध्याह्न, सायं", tel: "త్రికాలం — ప్రాతః, మధ్యాహ్నం, సాయంత్రం" },
      steps: [
        { title: { roman: "Ācamana", deva: "आचमन", tel: "ఆచమనం" }, detail: { roman: "Sip water thrice with the names Keśava, Nārāyaṇa, Mādhava; purify the hands.", deva: "केशव-नारायण-माधव नामों से तीन बार जल आचमन; हस्त शुद्धि।", tel: "కేశవ-నారాయణ-మాధవ నామాలతో మూడుసార్లు జల ఆచమనం; హస్త శుద్ధి." } },
        { title: { roman: "Prāṇāyāma", deva: "प्राणायाम", tel: "ప్రాణాయామం" }, detail: { roman: "Steady the breath, reciting the praṇava, the vyāhṛtis, and the Gāyatrī once within.", deva: "प्रणव, व्याहृति और गायत्री सहित प्राणों का नियमन।", tel: "ప్రణవం, వ్యాహృతులు, గాయత్రితో ప్రాణ నియంత్రణ." } },
        { title: { roman: "Saṅkalpa", deva: "सङ्कल्प", tel: "సంకల్పం" }, detail: { roman: "State the time and the intent — to perform the sandhyā of this junction.", deva: "इस सन्ध्या-काल और संकल्प का उच्चारण।", tel: "ఈ సంధ్యా కాలం, సంకల్ప ఉచ్చారణ." } },
        { title: { roman: "Mārjana", deva: "मार्जन", tel: "మార్జనం" }, detail: { roman: "Sprinkle water over the head with the āpo-hi-ṣṭhā mantras — outer purification.", deva: "आपो हि ष्ठा मन्त्रों से जल-प्रोक्षण — बाह्य शुद्धि।", tel: "ఆపో హి ష్ఠా మంత్రాలతో జల ప్రోక్షణ — బాహ్య శుద్ధి." } },
        { title: { roman: "Prāśana", deva: "प्राशन", tel: "ప్రాశనం" }, detail: { roman: "Sip the purified water once — inner purification from lapses of the day.", deva: "एक बार जल प्राशन — आन्तरिक शुद्धि।", tel: "ఒకసారి నీళ్ళు తీసుకుంటారు — లోపలి శుద్ధి కోసం." } },
        { title: { roman: "Arghya-pradāna", deva: "अर्घ्य प्रदान", tel: "అర్ఘ్య ప్రదానం" }, detail: { roman: "The central act — offer water to the Sun three times, standing, facing the light. Given at or before sunrise in the morning, at or before sunset in the evening: it belongs to the joining, not to the day or the night.", deva: "मुख्य कर्म — सूर्य को तीन बार अर्घ्य, सूर्याभिमुख खड़े होकर। प्रातः सूर्योदय के पूर्व या उदयकाल में, सायं सूर्यास्त के पूर्व या अस्तकाल में — यह सन्धि का कर्म है।", tel: "ఇది ముఖ్యమైన కర్మ — సూర్యునికి ఎదురుగా నిలబడి మూడుసార్లు అర్ఘ్యం ఇస్తారు. ప్రాతఃకాలం సూర్యోదయానికి ముందు లేదా ఉదయ సమయంలో, సాయంకాలం సూర్యాస్తమయానికి ముందు లేదా అస్తమయ సమయంలో — ఇది సంధి కర్మ." } },
        { title: { roman: "Gāyatrī āvāhana", deva: "गायत्री आवाहन", tel: "గాయత్రీ ఆవాహన" }, detail: { roman: "Invoke and meditate on Gāyatrī, mother of the Vedas, seated in the heart.", deva: "वेदमाता गायत्री का आवाहन और ध्यान।", tel: "వేదమాత గాయత్రి ఆవాహన, ధ్యానం." } },
        { title: { roman: "Gāyatrī japa", deva: "गायत्री जप", tel: "గాయత్రీ జపం" }, japa: "10 · 28 · 108", detail: { roman: "Repeat the Gāyatrī mantra silently — 10, 28, or 108 times, by capacity.", deva: "गायत्री मन्त्र का मौन जप — यथाशक्ति 10 · 28 · 108 बार।", tel: "గాయత్రీ మంత్రాన్ని మనసులో జపిస్తారు — శక్తి కొద్దీ 10 · 28 · 108 సార్లు." }, recite: { deity: "surya", m: "gayatri" } },
        { title: { roman: "Sūrya upasthāna", deva: "सूर्य उपस्थान", tel: "సూర్య ఉపస్థానం" }, detail: { roman: "Stand in praise of the Sun with the Āditya hymn before concluding — after sunrise in the morning, after sunset in the evening, the sun already risen or already set.", deva: "समापन से पूर्व आदित्य स्तुति में उपस्थान — प्रातः सूर्योदय के बाद, सायं सूर्यास्त के बाद।", tel: "ముగింపుకు ముందు ఆదిత్య స్తుతిలో ఉపస్థానం — ప్రాతఃకాలం సూర్యోదయం తరువాత, సాయంకాలం సూర్యాస్తమయం తరువాత." }, recite: { deity: "surya", m: "aditya hrdayam" } },
        { title: { roman: "Abhivādana", deva: "अभिवादन", tel: "అభివాదనం" }, detail: { roman: "Announce your lineage (gotra · pravara), salute the elders and the deities, and conclude with ācamana.", deva: "गोत्र-प्रवर सहित अभिवादन, नमस्कार और आचमन से समापन।", tel: "గోత్ర-ప్రవరతో అభివాదనం, నమస్కారం, ఆచమనంతో ముగింపు." } },
      ],
      note: { roman: "A short outline of the core sequence. The full vidhi varies by Veda-śākhā and family — learn it from your ācārya.", deva: "यह मूल क्रम का संक्षिप्त रूप है। पूर्ण विधि शाखा और परम्परा अनुसार भिन्न होती है — आचार्य से सीखें।", tel: "ఇది ముఖ్యమైన క్రమాన్ని క్లుప్తంగా ఇచ్చాము. పూర్తి విధి మీ శాఖ, సంప్రదాయాన్ని బట్టి మారుతుంది, కాబట్టి ఆచార్యుల దగ్గర నేర్చుకోండి." },
    },
    {
      id: "nitya-puja", deity: "ganesha", seed: "गं",
      name: { roman: "Nitya Pūjā Vidhānam", deva: "नित्य पूजा विधानम्", tel: "నిత్య పూజా విధానం" },
      tagline: { roman: "The daily home worship — from cleansing and saṅkalpa through the sixteen upacāras to ārati.", deva: "नित्य गृह पूजा — शुद्धि और संकल्प से षोडशोपचार और आरती तक।", tel: "నిత్య గృహ పూజ — శుద్ధి, సంకల్పం నుండి షోడశోపచారం, హారతి వరకు." },
      when: { roman: "Each morning after bath, at the home altar", deva: "प्रतिदिन प्रातः स्नान के बाद, गृह देवस्थान में", tel: "ప్రతిరోజు ప్రాతః స్నానానంతరం, గృహ దేవస్థానంలో" },
      steps: [
        { title: { roman: "Śuci & dīpa", deva: "शुचि · दीप", tel: "శుచి · దీపం" }, detail: { roman: "Bathe, clean the altar, and light the lamp — the worship begins with light.", deva: "स्नान, देवस्थान शुद्धि, दीप प्रज्वलन।", tel: "స్నానం, దేవస్థాన శుద్ధి, దీప ప్రజ్వలనం." } },
        { title: { roman: "Ācamana · Prāṇāyāma", deva: "आचमन · प्राणायाम", tel: "ఆచమనం · ప్రాణాయామం" }, detail: { roman: "Sip water for purity and steady the breath before worship.", deva: "आचमन और प्राणायाम से शुद्धि।", tel: "ఆచమనం, ప్రాణాయామంతో శుద్ధి." } },
        { title: { roman: "Saṅkalpa", deva: "सङ्कल्प", tel: "సంకల్పం" }, detail: { roman: "State the day, the place, and the intent of today's pūjā.", deva: "तिथि, स्थान और आज की पूजा का संकल्प।", tel: "తిథి, స్థలం, నేటి పూజ సంకల్పం." } },
        { title: { roman: "Gaṇeśa smaraṇa", deva: "गणेश स्मरण", tel: "గణేశ స్మరణ" }, detail: { roman: "Invoke Gaṇeśa first, that the worship proceed without obstacle.", deva: "निर्विघ्नता हेतु प्रथम गणेश स्मरण।", tel: "ఏ ఆటంకం రాకుండా ముందుగా గణపతిని స్మరిస్తారు." }, recite: { deity: "ganesha", m: "vakratu" } },
        { title: { roman: "Dhyāna & āvāhana", deva: "ध्यान · आवाहन", tel: "ధ్యానం · ఆవాహన" }, detail: { roman: "Contemplate the iṣṭa-devatā and invoke the presence upon the image.", deva: "इष्ट देव का ध्यान और आवाहन।", tel: "ఇష్ట దేవత ధ్యానం, ఆవాహన." } },
        { title: { roman: "Ṣoḍaśopacāra", deva: "षोडशोपचार", tel: "షోడశోపచారం" }, detail: { roman: "Offer the sixteen services — āsana, pādya, arghya, snāna, vastra, gandha, puṣpa, dhūpa, dīpa, naivedya.", deva: "षोडश उपचार — आसन, पाद्य, अर्घ्य, स्नान, वस्त्र, गन्ध, पुष्प, धूप, दीप, नैवेद्य।", tel: "పదహారు ఉపచారాలు — ఆసనం, పాద్యం, అర్ఘ్యం, స్నానం, వస్త్రం, గంధం, పుష్పం, ధూపం, దీపం, నైవేద్యం." } },
        { title: { roman: "Aṣṭottara / stotra", deva: "अष्टोत्तर · स्तोत्र", tel: "అష్టోత్తర · స్తోత్రం" }, detail: { roman: "Recite the deity's 108 names, or a stotra, offering a flower at each name.", deva: "देव के अष्टोत्तर शतनाम या स्तोत्र, प्रत्येक नाम पर पुष्प।", tel: "దేవత అష్టోత్తర శతనామాలు గానీ స్తోత్రం గానీ చదువుతూ, ప్రతి నామానికి ఒక పువ్వు వేస్తారు." } },
        { title: { roman: "Naivedya", deva: "नैवेद्य", tel: "నైవేద్యం" }, detail: { roman: "Offer food, sprinkling water around it; offer tāmbūla and a lamp.", deva: "जल-प्रोक्षण सहित नैवेद्य, ताम्बूल और दीप अर्पण।", tel: "జల ప్రోక్షణతో నైవేద్యం, తాంబూలం, దీపం సమర్పణ." } },
        { title: { roman: "Dhūpa-dīpa & ārati", deva: "धूप-दीप · आरती", tel: "ధూప-దీప · హారతి" }, detail: { roman: "Wave incense and the camphor flame; ring the bell and sing the ārati.", deva: "धूप और कर्पूर आरती, घण्टानाद सहित।", tel: "ధూపం, కర్పూర హారతి, గంటానాదంతో." } },
        { title: { roman: "Pradakṣiṇa · Namaskāra", deva: "प्रदक्षिणा · नमस्कार", tel: "ప్రదక్షిణ · నమస్కారం" }, detail: { roman: "Circumambulate and prostrate; ask pardon for any lapse, and share the prasāda.", deva: "प्रदक्षिणा, नमस्कार, क्षमापन और प्रसाद वितरण।", tel: "ప్రదక్షిణ, నమస్కారం, క్షమాపణ, ప్రసాద వితరణ." } },
      ],
      note: { roman: "A concise household order; the number and manner of upacāras vary by tradition. Adapt to your family's practice.", deva: "यह संक्षिप्त गृह-क्रम है; उपचारों की संख्या और रीति परम्परानुसार भिन्न होती है।", tel: "ఇది ఇంట్లో చేసుకునే చిన్న క్రమం; ఎన్ని ఉపచారాలు, ఏ రీతిలో అనేది మీ సంప్రదాయాన్ని బట్టి మారుతుంది." },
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
