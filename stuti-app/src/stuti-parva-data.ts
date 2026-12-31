import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";

/* ============================================================
   STUTI — the parva dinams the first list left out
   The vrata list began with the days that have a vidhi to teach; the
   calendar then read only from it, so a whole class of marked days — Holi,
   Kārtika Pūrṇimā, Atla Taddi, Vaikuṇṭha Ekādaśī — was simply absent from
   a month that knew its tithis to the minute. These are brief entries:
   a name, a rule, a line, the hymns. They join the vrata list the way the
   solar days do, so every surface picks them up unchanged.
   Tithi indices are 0-based across the lunar month: śukla n → n−1,
   kṛṣṇa n → 14+n. Kept Telugu smārta where traditions differ.
   ============================================================ */
export const STUTI_PARVA_EXTRA = (function () {
  const P = () => AKSHARA_PANCHANGA;
  const MASA = { caitra: 0, vaisakha: 1, jyeshtha: 2, ashadha: 3, shravana: 4, bhadrapada: 5, ashvina: 6, kartika: 7, margashirsha: 8, pausha: 9, magha: 10, phalguna: 11 };
  /* `lunar` and `monthStart` are lent by stuti-vrata-data.js at join time */
  let lunar = null, monthStart = null, monthEnd = null, onOrAfter = null;
  const L = (m, ti, rule) => (y) => (lunar ? lunar(y, m, ti, rule) : null);
  const weeklyIn = (m, wd) => ({
    weekly: wd,
    window: (y) => { const s = monthStart(y, m); if (!s) return null; return [s, (monthEnd && monthEnd(y, m)) || new Date(s.getFullYear(), s.getMonth(), s.getDate() + 29)]; },
    find: (y) => { const d = monthStart(y, m); if (!d) return null; while (d.getDay() !== wd) d.setDate(d.getDate() + 1); return d; },
  });

  const entries = [
    {
      id: "holi", deity: "vishnu", brief: true, days: 2, kala: "pradosha", kalaDay: 1,
      name: { roman: "Holikā Dahana · Holi", deva: "होलिका दहन · होली", tel: "హోళికా దహనం · హోళీ" },
      rule: { roman: "Phālguna · Pūrṇimā, the fire at pradoṣa; colours the next morning", deva: "फाल्गुन पूर्णिमा को प्रदोष में होलिका दहन, अगली सुबह रंग", tel: "ఫాల్గుణ పౌర్ణమి నాడు ప్రదోష వేళ హోళికా దహనం చేస్తారు. మరుసటి ఉదయం రంగులు చల్లుకుంటారు." },
      find: L(MASA.phalguna, 14, "pradosha"),
      dayLines: [
        { roman: "Holikā Dahana at pradoṣa", deva: "प्रदोष में होलिका दहन", tel: "ప్రదోష వేళ హోళికా దహనం" },
        { roman: "Dhuleṇḍī · the colours", deva: "धुलेंडी · रंग", tel: "రంగుల హోళీ" },
      ],
      tagline: { roman: "Prahlāda kept, Holikā burnt — the year's last full moon, and the winter with it.", tel: "ప్రహ్లాదుడు నిలిచాడు, హోళిక కాలిపోయింది. ఇది ఏడాదిలో చివరి పౌర్ణమి, దీనితో చలికాలం వెళ్ళిపోతుంది." },
      stotras: [{ deity: "vishnu", m: "nrsimha" }, { deity: "vishnu", m: "narayana" }],
    },
    {
      id: "kartika-purnima", deity: "shiva", brief: true, kala: "pradosha",
      name: { roman: "Kārtika Pūrṇimā · Kārtika Dīpam", deva: "कार्तिक पूर्णिमा · त्रिपुरारि पूर्णिमा", tel: "కార్తిక పౌర్ణమి · జ్వాలా తోరణం" },
      rule: { roman: "Kārtika · Pūrṇimā", deva: "कार्तिक पूर्णिमा", tel: "కార్తిక పౌర్ణమి" },
      find: L(MASA.kartika, 14, "pradosha"),
      tagline: { roman: "Tripurāri Pūrṇimā — 365 wicks in one lamp, the jvālā tōraṇam at the temple gate, Śiva's victory over the three cities.", tel: "త్రిపురారి పౌర్ణమి. ఒకే దీపంలో 365 వత్తులు వెలిగిస్తారు. గుడి ముందు జ్వాలాతోరణం జరుగుతుంది." },
      stotras: [{ deity: "shiva", m: "lingastakam" }, { deity: "shiva", m: "bilvastakam" }, { deity: "shiva", m: "rudram" }],
    },
    Object.assign({
      id: "kartika-somavaram", deity: "shiva", brief: true, kind: "vratam",
      name: { roman: "Kārtika Somavāram", deva: "कार्तिक सोमवार", tel: "కార్తిక సోమవారం" },
      rule: { roman: "Every Monday of Kārtika", deva: "कार्तिक के प्रत्येक सोमवार", tel: "కార్తిక మాసంలోని ప్రతి సోమవారం" },
      tagline: { roman: "A fast to Śiva through the day, broken after the evening lamp and the Rudrābhiṣeka.", tel: "పగలంతా శివుడి కోసం ఉపవాసం ఉంటారు. సాయంత్రం దీపం పెట్టి, రుద్రాభిషేకం అయ్యాక ఉపవాసం విరమిస్తారు." },
      stotras: [{ deity: "shiva", m: "rudram" }, { deity: "shiva", m: "siva pancaksara" }],
    }, weeklyIn(MASA.kartika, 1)),
    Object.assign({
      id: "shravana-shukravaram", deity: "devi", brief: true, kind: "vratam",
      name: { roman: "Śrāvaṇa Śukravāram", deva: "श्रावण शुक्रवार", tel: "శ్రావణ శుక్రవారం" },
      rule: { roman: "Every Friday of Śrāvaṇa", deva: "श्रावण के प्रत्येक शुक्रवार", tel: "శ్రావణ మాసంలోని ప్రతి శుక్రవారం" },
      tagline: { roman: "Lakṣmī's own Fridays — the sumaṅgalis invited, tāmbūlam given; the Varalakṣmī Friday is the greatest of them.", tel: "లక్ష్మీదేవికి శుక్రవారాలు. ముత్తైదువులను పిలిచి తాంబూలం ఇస్తారు. వీటిలో వరలక్ష్మీ శుక్రవారం పెద్ద పండుగ." },
      stotras: [{ deity: "devi", m: "mahalaksmi" }, { deity: "devi", m: "laksmi astottara" }],
    }, weeklyIn(MASA.shravana, 5)),
    Object.assign({
      id: "bonalu", deity: "devi", brief: true,
      name: { roman: "Bonālu", deva: "बोनालु", tel: "బోనాలు" },
      rule: { roman: "Every Sunday of Āṣāḍha — Telangana", deva: "आषाढ के प्रत्येक रविवार — तेलंगाणा", tel: "తెలంగాణలో ఆషాఢ మాసంలోని ప్రతి ఆదివారం జరుపుకుంటారు." },
      tagline: { roman: "Cooked rice carried to the Mother in a decorated pot — Golconda first, then Ujjaini Mahākāḻi, then Lāl Darwāzā.", tel: "అలంకరించిన కుండలో అమ్మవారికి బోనం తీసుకెళ్తారు. గోల్కొండ, ఉజ్జయిని మహంకాళి, లాల్ దర్వాజా, ఈ వరుసలో జరుగుతాయి." },
      stotras: [{ deity: "devi", m: "mahisasuramardini" }, { deity: "devi", m: "durga" }],
    }, weeklyIn(MASA.ashadha, 0)),
    {
      id: "ananta-caturdashi", deity: "vishnu", brief: true, kind: "vratam",
      name: { roman: "Ananta Caturdaśī", deva: "अनन्त चतुर्दशी", tel: "అనంత చతుర్దశి" },
      rule: { roman: "Bhādrapada · Śukla Caturdaśī", deva: "भाद्रपद शुक्ल चतुर्दशी", tel: "భాద్రపద శుక్ల చతుర్దశి" },
      find: L(MASA.bhadrapada, 13),
      tagline: { roman: "The fourteen-knotted thread to Ananta Padmanābha; the day the Gaṇeśa of eleven days goes to the water.", tel: "అనంత పద్మనాభుడికి పద్నాలుగు ముడుల తోరం కడతారు. పదకొండు రోజుల గణపతి నిమజ్జనం కూడా ఈ రోజే." },
      stotras: [{ deity: "vishnu", m: "visnu sahasra" }, { deity: "vishnu", m: "narayana" }],
    },
    {
      id: "mahalaya-amavasya", deity: "vishnu", brief: true,
      name: { roman: "Mahālaya Amāvāsyā", deva: "महालय अमावस्या", tel: "మహాలయ అమావాస్య" },
      rule: { roman: "Bhādrapada · Amāvāsyā — the last day of Pitṛ Pakṣa", deva: "भाद्रपद अमावस्या — पितृपक्ष का अन्त", tel: "భాద్రపద అమావాస్య. పితృపక్షంలో ఇదే చివరి రోజు." },
      find: L(MASA.bhadrapada, 29, "aparahna"), kala: "aparahna",
      tagline: { roman: "Tarpaṇa for every ancestor whose tithi is not known; the fortnight of the fathers closes, and Navarātri opens tomorrow.", tel: "తిథి తెలియని పితరులందరికీ ఈ రోజు నువ్వుల నీళ్ళు వదులుతారు. పితృపక్షం ఈ రోజుతో ముగుస్తుంది, రేపటి నుంచి నవరాత్రి." },
      stotras: [{ deity: "vishnu", m: "visnu sahasra" }],
    },
    {
      id: "polala-amavasya", deity: "devi", brief: true, kind: "vratam",
      name: { roman: "Polāla Amāvāsyā", deva: "पोलाल अमावस्या", tel: "పోలాల అమావాస్య" },
      rule: { roman: "Śrāvaṇa · Amāvāsyā", deva: "श्रावण अमावस्या", tel: "శ్రావణ అమావాస్య" },
      find: L(MASA.shravana, 29),
      tagline: { roman: "Mothers keep it for their children — the pōla plant worshipped, the story of Pōlāmma told, the threads tied.", tel: "పిల్లల కోసం తల్లులు చేసే నోము. పోలేరమ్మ కథ చదివి, తోరం కట్టి, పోలాల పూజ చేస్తారు." },
      stotras: [{ deity: "devi", m: "lalita sahasra" }],
    },
    {
      id: "atla-taddi", deity: "devi", brief: true, kind: "vratam",
      name: { roman: "Aṭla Taddi", deva: "अट्ल तद्दि", tel: "అట్ల తద్ది" },
      rule: { roman: "Āśvayuja · Kṛṣṇa Tṛtīyā", deva: "आश्विन कृष्ण तृतीया", tel: "ఆశ్వయుజ బహుళ తదియ" },
      find: L(MASA.ashvina, 17, "moonrise"), kala: "moonrise",
      tagline: { roman: "The Telugu Karvā Cauth — a day's fast to Gaurī, eleven aṭlu offered at moonrise, the swings and the gorintāku the night before.", tel: "గౌరీదేవి కోసం పగలంతా ఉపవాసం ఉండి, చంద్రుడు ఉదయించాక పదకొండు అట్లు నివేదిస్తారు. ముందు రాత్రి ఉయ్యాలలు ఊగుతారు, గోరింటాకు పెట్టుకుంటారు." },
      stotras: [{ deity: "devi", m: "gauri" }, { deity: "devi", m: "lalita sahasra" }],
    },
    {
      id: "karva-chauth", deity: "devi", brief: true, kind: "vratam",
      name: { roman: "Karvā Cauth", deva: "करवा चौथ", tel: "కర్వా చౌత్" },
      rule: { roman: "Āśvayuja · Kṛṣṇa Caturthī — the north", deva: "कार्तिक कृष्ण चतुर्थी (पूर्णिमान्त) — उत्तर भारत", tel: "ఉత్తరాదిలో ఆశ్వయుజ బహుళ చవితి నాడు చేస్తారు." },
      ruleP: { roman: "Kārtika · Kṛṣṇa Caturthī — the north", deva: "कार्तिक कृष्ण चतुर्थी — उत्तर भारत", tel: "ఉత్తరాదిలో కార్తిక బహుళ చవితి నాడు చేస్తారు." },
      find: L(MASA.ashvina, 18, "moonrise"), kala: "moonrise",
      tagline: { roman: "A waterless fast from dawn to moonrise, broken through the sieve at the husband's face.", tel: "సూర్యోదయం నుండి చంద్రోదయం వరకు నీళ్ళు కూడా ముట్టకుండా ఉపవాసం ఉంటారు. జల్లెడలోంచి భర్త ముఖం చూసి ఉపవాసం విరమిస్తారు." },
      stotras: [{ deity: "devi", m: "gauri" }],
    },
    {
      id: "tulasi-vivaha", deity: "vishnu", brief: true,
      name: { roman: "Utthāna Dvādaśī · Tulasī Vivāha", deva: "उत्थान द्वादशी · तुलसी विवाह", tel: "ఉత్థాన ద్వాదశి · తులసీ కల్యాణం" },
      rule: { roman: "Kārtika · Śukla Dvādaśī", deva: "कार्तिक शुक्ल द्वादशी", tel: "కార్తిక శుద్ధ ద్వాదశి" },
      find: L(MASA.kartika, 11, "pradosha"),
      kala: "pradosha",
      tagline: { roman: "Viṣṇu wakes from the four months' sleep; Tulasī is married to him at dusk, and the wedding season opens.", tel: "చాతుర్మాస్య నిద్ర నుండి విష్ణువు మేల్కొనే రోజు. సాయంత్రం తులసి కల్యాణం చేస్తారు. పెళ్ళిళ్ళ కాలం మొదలవుతుంది." },
      stotras: [{ deity: "vishnu", m: "visnu sahasra" }],
    },
    {
      id: "subrahmanya-shashti", deity: "subrahmanya", brief: true,
      name: { roman: "Subrahmaṇya Ṣaṣṭhī", deva: "सुब्रह्मण्य षष्ठी", tel: "సుబ్రహ్మణ్య షష్ఠి" },
      rule: { roman: "Mārgaśīrṣa · Śukla Ṣaṣṭhī", deva: "मार्गशीर्ष शुक्ल षष्ठी", tel: "మార్గశిర శుద్ధ షష్ఠి" },
      find: L(MASA.margashirsha, 5),
      tagline: { roman: "The Telugu Ṣaṣṭhī — Mopidevi and Skandagiri fill; the serpent pits are fed milk and eggs.", tel: "తెలుగువాళ్ళ షష్ఠి. మోపిదేవి, స్కందగిరి భక్తులతో నిండిపోతాయి. పుట్టలో పాలు పోస్తారు." },
      stotras: [{ deity: "subrahmanya", m: "subrahmanya bhujanga" }, { deity: "subrahmanya", m: "subrahmanya astottara" }],
    },
    {
      id: "vaikuntha-ekadashi", deity: "vishnu", brief: true, kind: "vratam", asEkadashi: true,
      alias: ["Mukkoṭi", "Mukkoti", "Mokṣadā", "Vaikunta"],
      name: { roman: "Vaikuṇṭha Ekādaśī · Gītā Jayantī", deva: "वैकुण्ठ एकादशी · गीता जयन्ती", tel: "వైకుంఠ ఏకాదశి · ముక్కోటి ఏకాదశి" },
      rule: { roman: "The Śukla Ekādaśī of Dhanurmāsa — after the sun enters Dhanu", deva: "धनुर्मास की शुक्ल एकादशी — मोक्षदा एकादशी", tel: "సూర్యుడు ధనుస్సులోకి మారాక వచ్చే మొదటి శుద్ధ ఏకాదశి ఇది." },
      /* solar-bounded: the bright ekādaśī that falls between the Dhanu and
         Makara saṅkrāntis. A tithi-in-month rule lands a month off in the
         years the two calendars part. */
      find: (y) => {
        try {
          const Pa = P(), REF = Pa.locations.find((l) => l.id === "ujjain") || Pa.locations[0];
          /* Dhanu saṅkrānti of the PREVIOUS December opens the Dhanurmāsa ending in year y */
          const s = Pa.sankrantiDay(y - 1, 8) || Pa.sankrantiDay(y, 8);
          if (!s) return null;
          const e = Pa.nextTithiFrom(s, 10, REF);
          return e ? (lunar ? lunar.viddha ? lunar.viddha(e, 10) : e : e) : null;
        } catch (err) { return lunar ? lunar(y, MASA.margashirsha, 10, "viddha") : null; }
      },
      tagline: { roman: "The northern door opens at Tirupati and Śrīraṅgam before dawn; the day the Gītā was spoken.", tel: "తిరుపతిలో, శ్రీరంగంలో తెల్లవారకముందే ఉత్తర ద్వార దర్శనం చేసుకుంటారు. గీత చెప్పిన రోజు కూడా ఇదే." },
      stotras: [{ deity: "vishnu", m: "visnu sahasra" }, { deity: "vishnu", m: "venkatesvara" }, { deity: "vishnu", m: "bhagavad gita" }],
    },
    {
      id: "bhishma-ekadashi", deity: "vishnu", brief: true, kind: "vratam", asEkadashi: true,
      alias: ["Bhaimī", "Bhaimi", "Jayā"],
      name: { roman: "Bhīṣma Ekādaśī", deva: "भीष्म एकादशी", tel: "భీష్మ ఏకాదశి" },
      rule: { roman: "Māgha · Śukla Ekādaśī", deva: "माघ शुक्ल एकादशी", tel: "మాఘ శుద్ధ ఏకాదశి" },
      find: L(MASA.magha, 10, "viddha"),
      tagline: { roman: "The day Bhīṣma spoke the thousand names on the bed of arrows — the Viṣṇu Sahasranāma's own day.", tel: "అంపశయ్య మీద ఉన్న భీష్ముడు సహస్రనామం చెప్పిన రోజు. విష్ణు సహస్రనామం పుట్టినరోజు ఇదే." },
      stotras: [{ deity: "vishnu", m: "visnu sahasra" }],
    },
    {
      id: "nirjala-ekadashi", deity: "vishnu", brief: true, kind: "vratam",
      name: { roman: "Nirjalā Ekādaśī", deva: "निर्जला एकादशी", tel: "నిర్జల ఏకాదశి" },
      rule: { roman: "Jyeṣṭha · Śukla Ekādaśī", deva: "ज्येष्ठ शुक्ल एकादशी", tel: "జ్యేష్ఠ శుద్ధ ఏకాదశి" },
      find: L(MASA.jyeshtha, 10, "viddha"),
      tagline: { roman: "Bhīma's Ekādaśī — one waterless fast in the hottest month, said to stand for all twenty-four.", tel: "భీముని ఏకాదశి. ఎండాకాలంలో ఈ ఒక్క నిర్జల ఉపవాసం ఇరవై నాలుగు ఏకాదశులతో సమానం అంటారు." },
      stotras: [{ deity: "vishnu", m: "visnu sahasra" }],
    },
    {
      id: "ganga-dashahara", deity: "devi", brief: true,
      name: { roman: "Gaṅgā Daśaharā", deva: "गङ्गा दशहरा", tel: "గంగా దశహర" },
      rule: { roman: "Jyeṣṭha · Śukla Daśamī", deva: "ज्येष्ठ शुक्ल दशमी", tel: "జ్యేష్ఠ శుద్ధ దశమి" },
      find: L(MASA.jyeshtha, 9),
      tagline: { roman: "Gaṅgā came down to earth — a bath in any river, ten of everything offered.", tel: "గంగ భూమికి దిగి వచ్చిన రోజు. ఏ నదిలోనైనా స్నానం చేసి, ఒక్కొక్కటి పదేసి సమర్పిస్తారు." },
      stotras: [{ deity: "devi", m: "sri suktam" }],
    },
    {
      id: "ratha-yatra", deity: "vishnu", brief: true,
      name: { roman: "Ratha Yātrā", deva: "रथ यात्रा", tel: "రథ యాత్ర" },
      rule: { roman: "Āṣāḍha · Śukla Dvitīyā", deva: "आषाढ शुक्ल द्वितीया", tel: "ఆషాఢ శుద్ధ విదియ" },
      find: L(MASA.ashadha, 1),
      tagline: { roman: "Jagannātha leaves his temple for his aunt's house at Purī; the one day the Lord comes out to the street.", tel: "పూరీలో జగన్నాథుడు గుడి విడిచి పిన్ని ఇంటికి వెళ్తాడు. స్వామి వీధిలోకి వచ్చే ఒకే ఒక్క రోజు ఇది." },
      stotras: [{ deity: "vishnu", m: "visnu sahasra" }],
    },
    {
      id: "dhanurmasa", deity: "vishnu", brief: true, quiet: true,
      name: { roman: "Dhanurmāsa", deva: "धनुर्मास", tel: "ధనుర్మాసం" },
      rule: { roman: "The sun in Dhanu — mid-December to Makara Saṅkrānti", deva: "सूर्य धनु राशि में — मध्य दिसम्बर से मकर सङ्क्रान्ति", tel: "సూర్యుడు ధనూరాశిలో ఉండే కాలం ఇది. డిసెంబరు మధ్య నుండి మకర సంక్రాంతి వరకు ఉంటుంది." },
      find: (y) => { try { return P().sankrantiDay(y - 1, 8) || P().sankrantiDay(y, 8); } catch (e) { return null; } },
      days: 30, wholeSolarMonth: true,
      tagline: { roman: "The month of the dawn pūjā — Tiruppāvai one verse a day, the temple doors open before the stars go.", tel: "తెల్లవారుజాము పూజల నెల. రోజుకొక తిరుప్పావై పాశురం పాడతారు. నక్షత్రాలు ఉండగానే గుడి తలుపులు తెరుస్తారు." },
      stotras: [{ deity: "vishnu", m: "venkatesvara suprabhata" }, { deity: "vishnu", m: "visnu sahasra" }],
    },
    {
      id: "pitru-paksha", deity: "vishnu", brief: true, quiet: true,
      name: { roman: "Pitṛ Pakṣa · Mahālaya", deva: "पितृपक्ष · महालय", tel: "పితృపక్షం · మహాలయం" },
      rule: { roman: "Bhādrapada · Kṛṣṇa Pratipadā to Amāvāsyā", deva: "भाद्रपद कृष्ण प्रतिपदा से अमावस्या", tel: "భాద్రపద బహుళ పాడ్యమి నుండి అమావాస్య వరకు ఉంటుంది." },
      find: L(MASA.bhadrapada, 15),
      days: 15, until: (s) => (onOrAfter ? onOrAfter("mahalaya-amavasya", s) : null),
      tagline: { roman: "The fortnight of the fathers — tarpaṇa daily, or at least on the ancestor's own tithi; the last day gathers every one left out.", tel: "పితరుల పక్షం. రోజూ పితరులకు నువ్వుల నీళ్ళు వదులుతారు, కుదరకపోతే కనీసం వాళ్ళు పోయిన తిథి నాడు. చివరి రోజు మిగిలినవాళ్ళందరికీ కలిపి విడుస్తారు." },
      stotras: [{ deity: "vishnu", m: "visnu sahasra" }],
    },
    {
      id: "upakarma", deity: "guru", brief: true,
      name: { roman: "Śrāvaṇa Pūrṇimā · Upākarma · Rakṣā Bandhana", deva: "श्रावण पूर्णिमा · उपाकर्म · रक्षा बन्धन", tel: "శ్రావణ పౌర్ణమి · జంధ్యాల పౌర్ణమి · రాఖీ" },
      rule: { roman: "Śrāvaṇa · Pūrṇimā", deva: "श्रावण पूर्णिमा", tel: "శ్రావణ పౌర్ణమి" },
      find: L(MASA.shravana, 14),
      tagline: { roman: "The sacred thread changed and the Veda begun again; the rakṣā tied at the wrist.", tel: "జంధ్యం మార్చుకుని వేదాధ్యయనం మళ్ళీ మొదలుపెడతారు. రాఖీ కట్టే రోజు కూడా ఇదే." },
      stotras: [{ deity: "guru", m: "guru" }, { deity: "surya", m: "gayatri" }],
    },
    {
      id: "vijayadashami", deity: "devi", brief: true,
      name: { roman: "Vijayadaśamī · Dasarā", deva: "विजयदशमी · दशहरा", tel: "విజయదశమి · దసరా" },
      rule: { roman: "Āśvayuja · Śukla Daśamī", deva: "आश्विन शुक्ल दशमी", tel: "ఆశ్వయుజ శుద్ధ దశమి" },
      find: L(MASA.ashvina, 9, "aparahna"),
      kala: "aparahna",
      tagline: { roman: "The tenth day: śamī pūjā at dusk, the akṣarābhyāsa, anything begun today succeeds — the one day no muhūrta is asked for.", tel: "పదో రోజు. సాయంత్రం శమీ పూజ, పిల్లలకు అక్షరాభ్యాసం చేస్తారు. ముహూర్తం చూడనక్కర్లేని ఒకే ఒక్క రోజు ఇది." },
      stotras: [{ deity: "devi", m: "mahisasuramardini" }, { deity: "devi", m: "durga" }],
    },
  ];

  return {
    entries,
    /* the vrata module hands over its finders once it has built them */
    bind: (fns) => { lunar = fns.lunar; monthStart = fns.monthStart; monthEnd = fns.monthEnd; onOrAfter = fns.onOrAfter; },
  };
})();
