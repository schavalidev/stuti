import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";

/* ============================================================
   STUTI — the sun's own days
   Every other observance in this app is lunar: a tithi inside a
   named month. These six are not. They are saṅkramaṇas — the
   instants the sun crosses from one rāśi into the next — and the
   tithi-based finder cannot produce them at any price. That is why
   Makara Saṅkrānti sat missing from a calendar that knew, to the
   minute, when the sun entered Makara.

   Each one asks the engine for its transit and for the civil day
   the puṇyakāla falls on. Because they are solar they barely move
   in the Gregorian year — mid-January, mid-April — while every
   lunar festival wanders a month either way.

   Concatenated into the vrata list by stuti-vrata-data.js, so they
   flow into the calendar, the upcoming list and the day sheets
   with no special casing anywhere.
   ============================================================ */
export const STUTI_SANKRANTI = (function () {
  const P = () => AKSHARA_PANCHANGA;
  /* rāśi indices, as the engine numbers them: Meṣa 0 … Mīna 11 */
  const R = { mesha: 0, karka: 3, kanya: 5, tula: 6, dhanu: 8, makara: 9 };
  const on = (rashi) => (y) => { try { return P().sankrantiParvaDay(y, rashi); } catch (e) { return null; } };

  const entries = [
    /* ---------------------------------------------------------- */
    {
      id: "makara-sankranti", deity: "surya", solar: R.makara,
      name: { roman: "Makara Saṅkrānti", deva: "मकर सङ्क्रान्ति", tel: "మకర సంక్రాంతి" },
      rule: { roman: "The sun enters Makara — Uttarāyaṇa begins", deva: "सूर्य का मकर प्रवेश — उत्तरायण आरम्भ", tel: "సూర్యుడు మకరంలో ప్రవేశిస్తాడు. ఉత్తరాయణం మొదలవుతుంది." },
      find: on(R.makara),
      duration: { roman: "One day; kept as four in Tamil households, from Bhogi to Kāṇum", tel: "ఒక రోజు. తమిళుల ఇళ్ళలో భోగి నుండి కాణుం వరకు నాలుగు రోజులు జరుపుకుంటారు." },
      tagline: { roman: "The sun turns north. The only major festival fixed to the sun rather than the moon — which is why it holds to mid-January while everything else wanders.",
                 tel: "ఈ రోజు సూర్యుడు ఉత్తరం వైపు తిరుగుతాడు. చంద్రుణ్ణి బట్టి కాకుండా సూర్యుణ్ణి బట్టి వచ్చే పెద్ద పండుగ ఇదొక్కటే. అందుకే ఇది ఏటా జనవరి మధ్యలోనే వస్తుంది." },
      who: { roman: "Kept across the whole country under different names — Saṅkrānti, Poṅgal, Lohṛī, Māgha Bihu, Uttarāyaṇ, Khicaṛī.",
             tel: "దేశమంతటా జరుపుకుంటారు, ఒక్కోచోట ఒక్కో పేరుతో: సంక్రాంతి, పొంగల్, లోహ్రీ, మాఘ బిహు, ఉత్తరాయణ్, ఖిచడీ." },
      significance: [
        { roman: "Uttarāyaṇa is the devayāna, the gods' half of the year; the six months it opens are held fit for every auspicious undertaking.", tel: "ఉత్తరాయణం దేవతల దారి. ఈ ఆరు నెలలూ దేవతల కాలం. శుభకార్యాలకు మంచివి." },
        { roman: "The puṇyakāla is the bathing and giving hour around the transit — sesame, jaggery, a blanket, ghee, and food to whoever asks.", tel: "సూర్యుడు ఒక రాశి నుండి మరో రాశిలోకి మారే వేళను పుణ్యకాలం అంటారు. ఆ వేళ స్నానం చేసి దానం చేస్తారు. నువ్వులు, బెల్లం, కంబళి, నెయ్యి ఇస్తారు. అడిగినవారికి అన్నం పెడతారు." },
        { roman: "Sesame and jaggery are the day's own foods, and its own courtesy: take the til and the gur, and speak sweetly.", tel: "ఈ రోజు నువ్వులు, బెల్లం తింటారు. ఒకరికొకరు నువ్వుండలు ఇచ్చుకుని తియ్యగా మాట్లాడుకుంటారు." },
      ],
      timeline: [
        { t: { roman: "The eve — Bhogi", tel: "ముందు రోజు — భోగి" }, d: { roman: "The old is burnt: worn things onto the bonfire before dawn, and the house swept out for the turning year.", tel: "తెల్లవారుజామున భోగి మంట వేసి పాత సామాను అందులో వేస్తారు. ఇల్లంతా శుభ్రం చేసుకుంటారు." } },
        { t: { roman: "Before the transit", tel: "సంక్రమణానికి ముందు" }, d: { roman: "Bathe — in a river if one is near, with sesame in the water if not. New cloth. Ancestors are remembered with tarpaṇa.", tel: "దగ్గరలో నది ఉంటే నదిలో స్నానం చేస్తారు. లేకపోతే స్నానం నీళ్ళలో నువ్వులు వేసుకుంటారు. కొత్త బట్టలు కట్టుకుని, పితరులకు నువ్వుల నీళ్ళు వదులుతారు." } },
        { t: { roman: "The puṇyakāla", tel: "పుణ్యకాలం" }, d: { roman: "Sūrya is offered arghya and the Gāyatrī; then the giving — sesame, jaggery, rice, cloth, and a blanket to someone who needs one.", tel: "సూర్యుడికి అర్ఘ్యం ఇచ్చి, గాయత్రి చెప్పుకుంటారు. తరువాత నువ్వులు, బెల్లం, బియ్యం, బట్టలు దానం చేస్తారు. అవసరమైనవాళ్ళకు కంబళి ఇస్తారు." } },
        { t: { roman: "The day after — Kanuma", tel: "మరునాడు — కనుమ" }, d: { roman: "The cattle are washed, painted and garlanded; nothing is asked of them. In Tamil households this is Māṭṭu Poṅgal.", tel: "పశువులకు స్నానం చేయించి, రంగులు వేసి, పూలదండలు వేస్తారు. ఆ రోజు వాటితో పని చేయించరు. తమిళుల ఇళ్ళలో దీన్ని మాట్టు పొంగల్ అంటారు." } },
      ],
      samagri: [
        { roman: "Sesame — white and black — and jaggery", tel: "నువ్వులు — తెల్లవి, నల్లవి — బెల్లం" },
        { roman: "New rice, moong dal and jaggery for the pongal", tel: "పొంగలికి కొత్త బియ్యం, పెసరపప్పు, బెల్లం" },
        { roman: "Sugarcane, turmeric with the root, bananas", tel: "చెరకు, కొమ్ములతో పసుపు, అరటిపండ్లు" },
        { roman: "A blanket, cloth or ghee to give away", tel: "దానం చేయడానికి కంబళి, వస్త్రం లేదా నెయ్యి" },
        { roman: "Rangoli powders and cow dung for the gobbemma", tel: "ముగ్గు పిండి, గొబ్బెమ్మలకు ఆవు పేడ" },
      ],
      stotras: [{ deity: "surya", m: "aditya" }, { deity: "surya", m: "japakusuma" }, { deity: "surya", m: "suryastakam" }],
      dos: [
        { roman: "Bathe before the transit, not after — the puṇyakāla is for giving, and one gives clean.", tel: "సూర్యుడు రాశి మారకముందే స్నానం చేయాలి. ఆ తరువాతి వేళ దానం చేసే వేళ. శుచిగా ఉండి దానం చేయాలి." },
        { roman: "Give something warm. In the coldest fortnight of the year the blanket is the point, not the symbol.", tel: "వెచ్చని వస్తువు ఏదైనా ఇవ్వాలి. ఏడాదిలో అతి చలి ఉండే పక్షం ఇదే. ఇక్కడ కంబళి ప్రతీక కాదు, నిజంగా అవసరం." },
        { roman: "Feed the cattle and the birds first on Kanuma.", tel: "కనుమనాడు ముందు పశువులకు, పక్షులకు ఆహారం పెట్టాలి." },
      ],
      donts: [
        { roman: "Do not set out on a journey on Kanuma — the day is for the household and its animals.", tel: "కనుమనాడు ప్రయాణం చేయరాదు. ఆ రోజు ఇంటికి, ఇంటి జంతువులకు కేటాయించాలి." },
        { roman: "Do not turn away anyone who comes to the door on Saṅkrānti.", tel: "సంక్రాంతినాడు ఇంటికి వచ్చినవారిని తిప్పి పంపరాదు." },
      ],
      source: { roman: "Following Telugu household practice; the four-day sequence and the names differ across Tamil Nadu, Maharashtra, Punjab and Assam.", tel: "తెలుగు గృహాచారం ప్రకారం ఇది రాసినది. నాలుగు రోజుల క్రమం, పేర్లు తమిళనాడు, మహారాష్ట్ర, పంజాబ్, అస్సాంలలో మారతాయి." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "mesha-sankranti", deity: "surya", solar: R.mesha,
      name: { roman: "Meṣa Saṅkrānti", deva: "मेष सङ्क्रान्ति", tel: "మేష సంక్రాంతి" },
      rule: { roman: "The sun enters Meṣa — the solar year begins", deva: "सूर्य का मेष प्रवेश — सौर वर्षारम्भ", tel: "సూర్యుడు మేషంలో ప్రవేశిస్తాడు. సౌర సంవత్సరం మొదలవుతుంది." },
      find: on(R.mesha),
      duration: { roman: "One day", tel: "ఒక రోజు" },
      tagline: { roman: "The sun returns to the first degree of the zodiac. Half of India keeps its new year here — and keeps it on the same date every year, because the sun does not wander.",
                 tel: "సూర్యుడు రాశిచక్రంలో మొదటి రాశికి తిరిగి వస్తాడు. భారతదేశంలో సగం మంది ఈ రోజే కొత్త సంవత్సరం జరుపుకుంటారు. సూర్యుడి లెక్క మారదు కాబట్టి ఇది ఏటా అదే తేదీన వస్తుంది." },
      who: { roman: "The solar new year of Tamil Nadu, Kerala, Bengal, Assam, Odisha and Punjab — Puthāṇḍu, Viṣu, Poilā Boiśākh, Bohāg Bihu, Paṇā Saṅkrānti, Baisākhī.",
             tel: "తమిళనాడు, కేరళ, బెంగాల్, అస్సాం, ఒడిశా, పంజాబ్ వాళ్ళకు ఇది సౌర కొత్త సంవత్సరం. పుత్తాండు, విషు, పొయిలా బోయిశాఖ్, బోహాగ్ బిహు, పణా సంక్రాంతి, బైసాఖీ అని పిలుస్తారు." },
      significance: [
        { roman: "Meṣa is the head of the zodiac, so this transit is the viṣuva — the balance point the solar calendar counts from.", tel: "మేషం రాశిచక్రంలో మొదటిది. ఈ రోజు పగలూ రాత్రీ సమానంగా ఉంటాయి. అలాంటి రోజును విషువం అంటారు. సౌర పంచాంగం ఇక్కడినుండే లెక్క మొదలుపెడుతుంది." },
        { roman: "In Kerala the first thing seen on waking is arranged the night before — the viṣu-kaṇi of grain, gold, fruit, mirror and lamp. What the year is met with, it returns.", tel: "కేరళలో మేల్కొన్నాక మొదట కనిపించేదాన్ని ముందు రాత్రే సిద్ధం చేస్తారు. ధాన్యం, బంగారం, పండ్లు, అద్దం, దీపం పెట్టి విషు-కణి అమరుస్తారు. సంవత్సరాన్ని ఎలా ఎదురుకొంటామో అదే తిరిగి వస్తుందని నమ్ముతారు." },
        { roman: "The pañcāṅga for the coming year is read aloud on this day in Tamil households — the year's almanac, opened in company.", tel: "తమిళ ఇళ్లలో ఈ రోజు రాబోయే సంవత్సర పంచాంగం చదువుతారు. అందరూ కలిసి కూర్చుని వింటారు." },
      ],
      timeline: [
        { t: { roman: "The night before", tel: "ముందు రాత్రి" }, d: { roman: "Set out the kaṇi or the auspicious tray — grain, fruit, coin, mirror, a lamp — to be the first sight of the year.", tel: "ముందు రోజే కణి, అంటే శుభపాత్ర, సిద్ధం చేసుకుంటారు. అందులో ధాన్యం, పండ్లు, నాణెం, అద్దం, దీపం పెడతారు. కొత్త సంవత్సరంలో మొదట చూసేది ఇదే." },
        },
        { t: { roman: "At dawn", tel: "వేకువన" }, d: { roman: "Bathe, light the lamp, and look on the kaṇi before anything else. Elders give the year's first coin to the young.", tel: "తెల్లవారి లేవగానే అన్నిటికంటే ముందు కణి చూస్తారు. తరువాత స్నానం చేసి దీపం పెడతారు. పెద్దలు పిల్లలకు సంవత్సరపు మొదటి నాణెం ఇస్తారు." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Sūrya-arghya and the pañcāṅga reading; the year's fortunes and the harvest are heard together.", tel: "సూర్యుడికి అర్ఘ్యం ఇస్తారు. అందరూ కలిసి కూర్చుని పంచాంగ శ్రవణం వింటారు. ఈ ఏడాది ఫలితాలు, పంటలు ఎలా ఉంటాయో తెలుసుకుంటారు." } },
        { t: { roman: "The meal", tel: "భోజనం" }, d: { roman: "All six tastes on one leaf — bitter with the sweet, deliberately. The year will hold both.", tel: "ఒకే ఆకులో ఆరు రుచులు వడ్డిస్తారు. తీపితో పాటు చేదు కూడా కావాలనే పెడతారు. ఏడాదిలో రెండూ ఉంటాయని గుర్తు చేసుకోవడానికి." } },
      ],
      samagri: [
        { roman: "New rice, jaggery, raw mango, neem flower, tamarind, salt and chilli — the six tastes", tel: "కొత్త బియ్యం, బెల్లం, పచ్చి మామిడి, వేప పువ్వు, చింతపండు, ఉప్పు, మిరప — ఆరు రుచులు" },
        { roman: "A mirror, a gold ornament, a coin, an uncut fruit", tel: "అద్దం, బంగారు నగ, నాణెం, కోయని పండు" },
        { roman: "The year's new pañcāṅga", tel: "సంవత్సరపు కొత్త పంచాంగం" },
        { roman: "Mango leaves and flowers for the doorway", tel: "గుమ్మానికి మామిడాకులు, పూలు" },
      ],
      stotras: [{ deity: "surya", m: "aditya" }, { deity: "surya", m: "japakusuma" }, { deity: "vishnu", m: "sahasranama" }],
      dos: [
        { roman: "Arrange the first sight the night before. The point is that the year is met deliberately, not stumbled into.", tel: "మొదట కనిపించే దృశ్యాన్ని ముందు రాత్రే సిద్ధం చేయాలి. సంవత్సరాన్ని తెలిసి ఎదురుకోవాలి, తడబడుతూ కాదు." },
        { roman: "Include the bitter taste in the meal — neem flower with the jaggery.", tel: "భోజనంలో చేదు కూడా ఉండాలి. బెల్లంతో పాటు వేప పువ్వు వేసుకోవాలి." },
      ],
      donts: [
        { roman: "Do not quarrel or settle accounts on this day; what the year opens with, it repeats.", tel: "ఈ రోజు కలహాలు పెట్టుకోరాదు, లెక్కల తగాదాలు తీర్చరాదు. సంవత్సరం దేనితో మొదలైతే అదే మళ్ళీ మళ్ళీ వస్తుంది." },
      ],
      source: { roman: "Composite of Tamil and Malayalam practice; Bengal, Assam, Odisha and Punjab keep the same transit with quite different customs.", tel: "తమిళ, మలయాళ ఆచారాలను కలిపి రాసినది. బెంగాల్, అస్సాం, ఒడిశా, పంజాబ్ కూడా అదే సంక్రమణాన్ని జరుపుకుంటాయి, కానీ అక్కడి ఆచారాలు వేరు." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "karka-sankranti", deity: "surya", solar: R.karka,
      name: { roman: "Karka Saṅkrānti", deva: "कर्क सङ्क्रान्ति", tel: "కర్కాటక సంక్రాంతి" },
      rule: { roman: "The sun enters Karka — Dakṣiṇāyana begins", deva: "सूर्य का कर्क प्रवेश — दक्षिणायन आरम्भ", tel: "సూర్యుడు కర్కాటకంలో ప్రవేశిస్తాడు. దక్షిణాయనం మొదలవుతుంది." },
      find: on(R.karka),
      duration: { roman: "One day; the month it opens is kept for the ancestors", tel: "ఒక రోజు. ఈ రోజు మొదలయ్యే మాసం పితరులకు కేటాయించినది." },
      tagline: { roman: "The sun turns south and the gods' night begins. The half of the year in which one does less, and remembers more.",
                 tel: "ఈ రోజు సూర్యుడు దక్షిణం వైపు తిరుగుతాడు, దేవతలకు రాత్రి మొదలవుతుంది. ఈ ఆరు నెలలు హడావిడి తగ్గించి, ఎక్కువగా భగవంతుణ్ణి తలచుకునే కాలం." },
      who: { roman: "Marked in Tamil Nadu as the opening of Āḍi, in Kerala as Karkiḍakam, and by anyone who keeps the pitṛ observances.",
             tel: "తమిళనాడులో ఆడి నెల మొదలుగా, కేరళలో కర్కిడకంగా జరుపుకుంటారు. పితృకార్యాలు చేసేవాళ్ళందరూ ఈ రోజును పాటిస్తారు." },
      significance: [
        { roman: "Dakṣiṇāyana is the pitṛyāna — the ancestors' road. Tarpaṇa on this day carries further than on most.", tel: "దక్షిణాయనం పితరుల దారి. ఈ ఆరు నెలలూ పితరుల కాలం. ఈ రోజు పితరులకు వదిలే నీళ్ళు మిగిలిన రోజులకంటే దూరం చేరుతాయి." },
        { roman: "Āḍi and Karkiḍakam are held inauspicious for weddings and new ventures — not from ill omen but because the monsoon is the season to consolidate, not to begin.", tel: "ఆడి, కర్కిడకం నెలలు పెళ్లిళ్లకు, కొత్త పనులకు పనికిరావు. అపశకునం వల్ల కాదు. వర్షాకాలం ఉన్నది కూడబెట్టుకునే కాలం, కొత్తగా మొదలుపెట్టే కాలం కాదు." },
        { roman: "In Kerala the whole month is given to reading the Rāmāyaṇa through, a little each evening.", tel: "కేరళలో ఈ నెలంతా రామాయణం చదువుతారు. ప్రతి సాయంత్రం కొంత భాగం చదువుతారు." },
      ],
      timeline: [
        { t: { roman: "At dawn", tel: "వేకువన" }, d: { roman: "Bathe and offer arghya; the transit day is a snāna-dāna day like every saṅkramaṇa.", tel: "స్నానం చేసి సూర్యుడికి అర్ఘ్యం ఇస్తారు. ప్రతి సంక్రమణం లాగే ఈ రోజు కూడా స్నానం, దానం చేసే రోజు." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Tarpaṇa for the ancestors, with sesame and water, facing south.", tel: "దక్షిణం వైపు తిరిగి, పితరులకు నువ్వుల నీళ్ళు వదలడం." } },
        { t: { roman: "Through the month", tel: "మాసమంతా" }, d: { roman: "Begin the Rāmāyaṇa, or a daily reading of one's own choosing, and hold to it till the next transit.", tel: "ఈ రోజు రామాయణం గానీ మీకు ఇష్టమైన ఏదైనా నిత్యపారాయణం గానీ మొదలుపెట్టి, తరువాతి సంక్రమణం వరకు రోజూ చదువుతారు." } },
      ],
      stotras: [{ deity: "surya", m: "aditya" }, { deity: "vishnu", m: "rama" }, { deity: "vishnu", m: "sahasranama" }],
      dos: [
        { roman: "Offer tarpaṇa if you know the rite; if not, give food in the ancestors' name.", tel: "విధి తెలిస్తే పితరులకు నువ్వుల నీళ్ళు వదలాలి. తెలియకపోతే పితరుల పేరున అన్నదానం చేయాలి." },
        { roman: "Start the reading you have been putting off. The month is built for it.", tel: "వాయిదా వేస్తున్న పారాయణం ఈ రోజు మొదలుపెట్టాలి. ఈ మాసం అందుకే ఉంది." },
      ],
      donts: [
        { roman: "Weddings and house-warmings are held over past Āḍi in most southern families.", tel: "చాలా దక్షిణ కుటుంబాలలో పెళ్లిళ్లు, గృహప్రవేశాలు ఆడి నెల దాటాకే చేస్తారు." },
      ],
      source: { roman: "Following southern practice; the pitṛ observances vary considerably by sampradāya.", tel: "దక్షిణ ఆచారం ప్రకారం ఇది రాసినది. పితృ కర్మలు సంప్రదాయాన్ని బట్టి బాగా మారతాయి." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "kanya-sankranti", deity: "surya", solar: R.kanya,
      name: { roman: "Kanyā Saṅkrānti", deva: "कन्या सङ्क्रान्ति", tel: "కన్యా సంక్రాంతి" },
      rule: { roman: "The sun enters Kanyā", deva: "सूर्य का कन्या प्रवेश", tel: "సూర్యుడు కన్యారాశిలో ప్రవేశిస్తాడు." },
      find: on(R.kanya),
      duration: { roman: "One day", tel: "ఒక రోజు" },
      tagline: { roman: "Viśvakarmā's day — the tools are put down, cleaned, and worshipped as what they are.",
                 tel: "విశ్వకర్మ దినం. ఈ రోజు పనిముట్లన్నీ కింద పెట్టి, శుభ్రం చేసి, ఉన్నవి ఉన్నట్టుగా పూజిస్తారు." },
      who: { roman: "Kept by artisans, smiths, weavers, mechanics and engineers, chiefly in the east and north; and as Kanni saṅkramaṇa in Kerala.",
             tel: "శిల్పులు, కమ్మరులు, నేతపనివాళ్ళు, మెకానిక్‌లు, ఇంజినీర్లు ఎక్కువగా జరుపుకుంటారు. ముఖ్యంగా తూర్పు, ఉత్తర భారతంలో. కేరళలో దీన్ని కన్ని సంక్రమణం అంటారు." },
      significance: [
        { roman: "Viśvakarmā is the maker — of Indra's weapon, of the gods' chariots, of the first city. The craft is his, and so is the tool.", tel: "విశ్వకర్మ నిర్మాత. ఇంద్రుని ఆయుధం, దేవతల రథాలు, తొలి నగరం ఆయన చేసినవే. శిల్పం ఆయనది, పనిముట్టు కూడా ఆయనదే." },
        { roman: "This is the one day the workshop stops for its own sake: machines cleaned, oiled, garlanded, and left idle.", tel: "పనిశాల తన కోసమే ఆగే రోజు ఇదొక్కటే. యంత్రాలు శుభ్రం చేసి, నూనె పెట్టి, పూలదండ వేస్తారు. ఆ రోజు వాటితో పని చేయించరు." },
        { roman: "Kanyā opens the fortnight in which the ancestors are remembered; the transit day itself is a snāna-dāna day.", tel: "సూర్యుడు కన్యారాశిలోకి మారడంతో పితరులను స్మరించే పక్షం మొదలవుతుంది. ఆ రోజు స్నానం చేసి దానం చేస్తారు." },
      ],
      timeline: [
        { t: { roman: "Morning", tel: "ఉదయం" }, d: { roman: "Clean the workspace and every tool in it before the pūjā — the cleaning is the pūjā's first half.", tel: "పూజకు ముందు పనిచేసే చోటు, ప్రతి పనిముట్టు శుభ్రం చేస్తారు. శుభ్రం చేయడమే సగం పూజ." } },
        { t: { roman: "Pūjā", tel: "పూజ" }, d: { roman: "Viśvakarmā is invoked over the assembled tools; kalaśa, dhūpa, dīpa, and a red thread tied to each.", tel: "పనిముట్లన్నీ ఒకచోట పెట్టి వాటిలో విశ్వకర్మను ఆవాహన చేస్తారు. కలశం పెట్టి, ధూపం, దీపం చూపించి, ఒక్కో పనిముట్టుకు ఎర్రదారం కడతారు." } },
        { t: { roman: "The rest of the day", tel: "మిగిలిన రోజు" }, d: { roman: "No work with them. Prasāda is shared with everyone who works in the place.", tel: "ఆ రోజు వాటితో పని చేయించరు. ఆ చోట పనిచేసే అందరికీ ప్రసాదం పంచుతారు." } },
      ],
      stotras: [{ deity: "surya", m: "aditya" }, { deity: "ganesha", m: "vakratu" }],
      dos: [
        { roman: "Include every tool, however humble — the broom belongs on the cloth beside the lathe.", tel: "ఎంత చిన్నదైనా ప్రతి పనిముట్టూ చేర్చాలి. లేత్ పక్కన వస్త్రం మీద చీపురుకూ చోటు ఉంటుంది." },
        { roman: "Feed those who work with you before eating.", tel: "తినే ముందు తనతో పనిచేసేవారికి పెట్టాలి." },
      ],
      donts: [
        { roman: "Do not use the tools once they have been worshipped, until the next day.", tel: "పూజ చేసిన పనిముట్లను మరునాటి వరకు వాడరాదు." },
      ],
      source: { roman: "Following eastern and northern artisan practice; the date is the transit, not a tithi, so it holds to mid-September.", tel: "తూర్పు, ఉత్తర భారత శిల్పుల ఆచారం ప్రకారం ఇది రాసినది. ఇది తిథిని బట్టి రాదు, సూర్యుడు రాశి మారడాన్ని బట్టి వస్తుంది. అందుకే ఏటా సెప్టెంబర్ మధ్యలోనే వస్తుంది." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "tula-sankranti", deity: "surya", solar: R.tula,
      name: { roman: "Tulā Saṅkrānti", deva: "तुला सङ्क्रान्ति", tel: "తులా సంక్రాంతి" },
      rule: { roman: "The sun enters Tulā — Kāverī saṅkramaṇa", deva: "सूर्य का तुला प्रवेश — कावेरी सङ्क्रमण", tel: "సూర్యుడు తులారాశిలో ప్రవేశిస్తాడు. దీన్ని కావేరీ సంక్రమణం అంటారు." },
      find: on(R.tula),
      duration: { roman: "One day; the Kāverī bathing month follows", tel: "ఒక రోజు. తరువాత కావేరీ స్నాన మాసం వస్తుంది." },
      tagline: { roman: "At the moment of the transit the spring at Talakāverī rises of itself. The river's birthday, kept where it is born.",
                 tel: "సంక్రమణం జరిగే క్షణంలో తలకావేరిలో ఊట తనంతట తానే పైకి ఉబుకుతుంది. ఇది నది పుట్టినరోజు, అదీ నది పుట్టిన చోటే." },
      who: { roman: "Kept through Kodagu and the Kāverī basin, and in Odisha as Garbhaṇa Saṅkrānti, when the paddy is in ear.",
             tel: "కొడగులో, కావేరి ప్రవహించే ప్రాంతమంతటా జరుపుకుంటారు. ఒడిశాలో వరి ఈనే సమయంలో గర్భణ సంక్రాంతిగా జరుపుకుంటారు." },
      significance: [
        { roman: "Tulā is the second viṣuva, the balance opposite Meṣa — day and night level again, the year's other hinge.", tel: "ఈ రోజు కూడా పగలూ రాత్రీ సమానంగా ఉంటాయి. ఏడాదిలో అలాంటి రెండో రోజు ఇది. మేషానికి సరిగ్గా ఎదురుగా వచ్చే, సంవత్సరపు మరో మలుపు." },
        { roman: "Bathing in the Kāverī through the month that follows is held equal to bathing in the Gaṅgā.", tel: "తరువాతి మాసంలో కావేరీలో స్నానం చేస్తే అది గంగా స్నానంతో సమానమని చెబుతారు." },
        { roman: "In Odisha the standing paddy is treated as a woman with child — the field is given turmeric, and nothing is cut.", tel: "ఒడిశాలో ఈనిన వరిని గర్భిణిగా భావిస్తారు. పొలానికి పసుపు పెడతారు. ఆ రోజు కోత కోయరు." },
      ],
      timeline: [
        { t: { roman: "At the transit", tel: "సంక్రమణ సమయం" }, d: { roman: "Where the river is near, bathe at the hour itself; elsewhere, water from the household vessel with the river named over it.", tel: "నది దగ్గర ఉంటే ఆ ఘడియలోనే స్నానం చేస్తారు. లేకపోతే ఇంట్లో పాత్రలోని నీళ్ళ మీద నదిని తలచుకుని స్నానం చేస్తారు." } },
        { t: { roman: "Forenoon", tel: "పూర్వాహ్ణం" }, d: { roman: "Arghya to Sūrya, and giving — rice, oil, a lamp; the harvest is close and the giving comes before it, not after.", tel: "సూర్యుడికి అర్ఘ్యం ఇచ్చి, బియ్యం, నూనె, దీపం దానం చేస్తారు. పంట కోతకు దగ్గరపడింది. దానం పంట వచ్చాక కాదు, ముందే చేస్తారు." } },
      ],
      stotras: [{ deity: "surya", m: "aditya" }, { deity: "devi", m: "sarva mangala" }],
      dos: [
        { roman: "Give from what is about to be harvested, not from what is already stored.", tel: "నిల్వ ఉన్నదానినుండి కాదు, కోయబోయే దానినుండి ఇవ్వాలి." },
      ],
      donts: [
        { roman: "Do not cut or harvest on this day where the crop is in ear.", tel: "పంట ఈనిన చోట ఈ రోజు కోత కోయరాదు." },
      ],
      source: { roman: "Kodagu and Odia practice; observed thinly elsewhere, though the transit is reckoned everywhere.", tel: "కొడగు, ఒడియా ఆచారం ప్రకారం ఇది రాసినది. ఇతర చోట్ల దీన్ని తక్కువగా జరుపుకుంటారు, కానీ సంక్రమణాన్ని మాత్రం అంతటా లెక్కిస్తారు." },
    },

    /* ---------------------------------------------------------- */
    {
      id: "dhanu-sankranti", deity: "vishnu", solar: R.dhanu,
      name: { roman: "Dhanurmāsa ārambha", deva: "धनुर्मास आरम्भ", tel: "ధనుర్మాస ఆరంభం" },
      rule: { roman: "The sun enters Dhanu — Dhanurmāsa begins, and runs to Makara Saṅkrānti", deva: "सूर्य का धनु प्रवेश — मकर सङ्क्रान्ति तक धनुर्मास", tel: "సూర్యుడు ధనూరాశిలో ప్రవేశిస్తాడు. అక్కడి నుండి మకర సంక్రాంతి వరకు ధనుర్మాసం." },
      find: on(R.dhanu),
      duration: { roman: "Thirty days, ending at Makara Saṅkrānti", tel: "ముప్పై రోజులు. మకర సంక్రాంతితో ముగుస్తుంది." },
      tagline: { roman: "The month of the earliest hour. Viṣṇu is woken before dawn for thirty days, and the Tiruppāvai is sung a verse a day.",
                 tel: "ఇది తెల్లవారుజాము పూజల నెల. ముప్పై రోజులూ వేకువకు ముందే విష్ణువును మేల్కొలుపుతారు. రోజుకొక తిరుప్పావై పాశురం పాడతారు." },
      who: { roman: "Kept in every Vaiṣṇava temple and household; Mārgaḻi in Tamil Nadu, where the streets are awake before the sky is.",
             tel: "ప్రతి వైష్ణవ ఆలయంలో, ఇంట్లో జరుపుకుంటారు. తమిళనాడులో దీన్ని మార్గళి అంటారు. అక్కడ తెల్లవారకముందే వీధులన్నీ మేల్కొంటాయి." },
      significance: [
        { roman: "Dhanurmāsa worship is done at aruṇodaya, before sunrise — the hour the Tiruppāvai calls the girls out of their houses.", tel: "ధనుర్మాస పూజ అరుణోదయంలో, సూర్యోదయానికి ముందు చేస్తారు. తిరుప్పావై గోపికలను ఇళ్లలోంచి పిలిచే వేళ ఇదే." },
        { roman: "Āṇḍāḷ's thirty pāsurams are sung one a day through the month, and the Tirupalliyeḻucci wakes the deity.", tel: "ఆండాళ్ రాసిన ముప్పై పాశురాలను నెలంతా రోజుకొకటి చొప్పున పాడతారు. తిరుప్పళ్ళియెళుచ్చితో స్వామిని మేల్కొలుపుతారు." },
        { roman: "The month is held unfit for weddings and new undertakings — it is given wholly to the morning worship, and ends the moment the sun turns north.", tel: "ఈ మాసం పెళ్లిళ్లకు, కొత్త పనులకు పనికిరాదు. ఇది పూర్తిగా ప్రాతఃకాల పూజకే కేటాయించినది. సూర్యుడు ఉత్తరం వైపు తిరిగిన క్షణం ఈ మాసం ముగుస్తుంది." },
      ],
      timeline: [
        { t: { roman: "Before dawn, daily", tel: "ప్రతిరోజు వేకువకు ముందు" }, d: { roman: "Bathe and finish the worship before sunrise. The whole discipline of the month is that hour.", tel: "సూర్యోదయానికి ముందే స్నానం, పూజ పూర్తి చేసుకుంటారు. ఈ నెల నియమమంతా ఆ తెల్లవారుజాము వేళే." } },
        { t: { roman: "The pāsuram", tel: "పాశురం" }, d: { roman: "One verse of the Tiruppāvai each day, in order, from the first to the thirtieth.", tel: "రోజుకొక తిరుప్పావై పాశురం, మొదటిది నుండి ముప్పైవది వరకు వరుసగా చదువుతారు." } },
        { t: { roman: "Naivedya", tel: "నైవేద్యం" }, d: { roman: "Huggi or veṇ poṅgal in the morning, and akkāra aḍisil on the closing days.", tel: "ఉదయం హుగ్గి గానీ వెణ్ పొంగలి గానీ నివేదిస్తారు. చివరి రోజుల్లో అక్కార అడిసిల్ చేస్తారు." } },
        { t: { roman: "The close", tel: "ముగింపు" }, d: { roman: "The month ends at Makara Saṅkrānti, when the sun turns and ordinary undertakings resume.", tel: "మకర సంక్రాంతితో ఈ నెల పూర్తవుతుంది. సూర్యుడు ఉత్తరం వైపు తిరుగుతాడు, మామూలు శుభకార్యాలు మళ్ళీ మొదలవుతాయి." } },
      ],
      samagri: [
        { roman: "Tulasī, and fresh flowers gathered before light", tel: "తులసి, వెలుగుకు ముందే కోసిన పూలు" },
        { roman: "Rice and moong for huggi; jaggery, ghee, cashew for akkāra aḍisil", tel: "హుగ్గికి బియ్యం, పెసరపప్పు; అక్కార అడిసిల్‌కు బెల్లం, నెయ్యి, జీడిపప్పు" },
        { roman: "A lamp that will hold for the whole hour before dawn", tel: "వేకువ ముందు ఘడియంతా వెలిగే దీపం" },
      ],
      stotras: [{ deity: "vishnu", m: "venkatesvara suprabhata" }, { deity: "vishnu", m: "sahasranama" }, { deity: "vishnu", m: "madhurastakam" }],
      dos: [
        { roman: "Finish before sunrise. A Dhanurmāsa pūjā after sunrise has missed its own point.", tel: "సూర్యోదయానికి ముందే ముగించాలి. సూర్యోదయం తరువాతి ధనుర్మాస పూజ తన ప్రయోజనాన్నే కోల్పోతుంది." },
        { roman: "Keep the same hour every day for the thirty. The month is a habit, not thirty separate rites.", tel: "ముప్పై రోజులూ ఒకే వేళకు పూజ చేయాలి. ఈ మాసం ఒక అలవాటు, ముప్పై వేరు వేరు పూజలు కాదు." },
      ],
      donts: [
        { roman: "Weddings, gṛhapraveśa and new ventures wait for Makara Saṅkrānti.", tel: "పెళ్లిళ్లు, గృహప్రవేశం, కొత్త పనులు మకర సంక్రాంతి వరకు ఆగాలి." },
      ],
      source: { roman: "Following Śrīvaiṣṇava and Telugu household practice; the naivedya and the pāsuram order are as commonly kept.", tel: "శ్రీవైష్ణవ, తెలుగు గృహాచారం ప్రకారం ఇది రాసినది. నైవేద్యం, పాశురాల క్రమం సాధారణంగా ఆచరించే విధంగానే ఉన్నాయి." },
    },
  ];

  return { entries };
})();
