import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";

/* ============================================================
   STUTI — dīkṣās
   A dīkṣā is a sustained discipline, most often forty-one days, taken
   with a mālā from a guru or a temple, kept with niyamas, and ended at
   a shrine. It is not a kathā vrata. The guru's word and the temple's
   rule govern every detail; this file gives the span, the common
   niyamas, and the texts. Where the end day is fixed by the calendar
   the span is marked on it; where it is not, the entry is optional
   and shows only when opened.
   ============================================================ */
export const STUTI_DIKSHA_EXTRA = (function () {
  const P = () => AKSHARA_PANCHANGA;
  const MASA = { caitra: 0, vaisakha: 1, bhadrapada: 5, ashvina: 6, kartika: 7, margashirsha: 8 };
  let lunar = null;
  const L = (m, ti, rule) => (y) => (lunar ? lunar(y, m, ti, rule) : null);
  const S = (step, detail) => ({ step, detail });
  const common = [
    S({ roman: "The mālā", deva: "माला", tel: "మాల" },
      { roman: "Taken from the guru or at the temple, with the saṅkalpa. Worn until the dīkṣā ends.", deva: "माला गुरु से या मन्दिर में सङ्कल्प लेकर पहनी जाती है। दीक्षा पूरी होने तक इसे पहने रखते हैं।", tel: "గురువు దగ్గర లేదా గుడిలో సంకల్పంతో ధరిస్తారు. దీక్ష ముగిసేదాకా తీయరు." }),
    S({ roman: "Food", deva: "आहार", tel: "ఆహారం" },
      { roman: "One cooked meal a day, sattvika, without onion or garlic. No meat, no drink, no tobacco.", deva: "दिन में एक बार सादा सात्त्विक भोजन करते हैं, बिना प्याज़-लहसुन के। मांस, शराब और तम्बाकू नहीं लेते।", tel: "రోజుకు ఒక పూట మాత్రమే సాత్త్విక భోజనం చేస్తారు. ఉల్లి, వెల్లుల్లి వాడరు. మాంసం, మద్యం, పొగాకు ముట్టరు." }),
    S({ roman: "Conduct", deva: "आचरण", tel: "నడవడి" },
      { roman: "Brahmacarya. Bare feet or plain footwear. Sleep on the floor. No harsh words.", deva: "ब्रह्मचर्य रखते हैं। नंगे पाँव या सादी चप्पल में चलते हैं, ज़मीन पर सोते हैं, और कड़वा नहीं बोलते।", tel: "బ్రహ్మచర్యం పాటిస్తారు. చెప్పులు లేకుండా గానీ సాధారణ చెప్పులతో గానీ నడుస్తారు. నేల మీద పడుకుంటారు. కటువుగా మాట్లాడరు." }),
    S({ roman: "Pūjā", deva: "पूजा", tel: "పూజ" },
      { roman: "Bath before dawn and at dusk. The deity's names or the given stotra, twice a day, with the lamp.", deva: "सुबह और शाम नहाते हैं। दिन में दो बार दीया जलाकर नाम या गुरु का दिया स्तोत्र पढ़ते हैं।", tel: "వేకువనా సాయంత్రమూ స్నానం చేస్తారు. రోజుకు రెండు పూటలు దీపం పెట్టి నామాలు గానీ గురువు ఇచ్చిన స్తోత్రం గానీ చదువుకుంటారు." }),
  ];

  const entries = [
    {
      id: "ayyappa-mandala", masa: [MASA.kartika, MASA.margashirsha], deity: "vishnu", brief: true, kind: "vratam", type: "diksha", quiet: true,
      name: { roman: "Ayyappa Maṇḍala Vratam", deva: "अय्यप्प मण्डल व्रतम्", tel: "అయ్యప్ప మండల దీక్ష" },
      rule: { roman: "Forty-one days from Vṛścika Saṅkrānti, the first of the Malayalam month Vṛścikam.", deva: "वृश्चिक सङ्क्रान्ति से इकतालीस दिन।", tel: "వృశ్చిక సంక్రాంతి నుంచి నలభై ఒక్క రోజులు చేస్తారు." },
      find: (y) => { try { return P().sankrantiDay(y, 7); } catch (e) { return null; } }, days: 41,
      tagline: { roman: "The black cloth, the mālā, and the irumudi. The dīkṣā ends at Śabarimalai, or at the local Ayyappa temple with the guru-svāmi.",
                 tel: "నల్లని బట్టలు, మాల, ఇరుముడి. దీక్ష శబరిమలలో గానీ, గురుస్వామితో కలిసి ఊరి అయ్యప్ప గుడిలో గానీ ముగుస్తుంది." },
      vidhi: common.concat([S({ roman: "Address", deva: "सम्बोधन", tel: "సంబోధన" },
        { roman: "Every other dīkṣādhāri is called Svāmi; the greeting is Svāmiye Śaraṇam Ayyappā.", deva: "हर दीक्षा लेने वाले को स्वामी कहते हैं। आपस में स्वामिये शरणम् अय्यप्पा कहकर नमस्कार करते हैं।", tel: "దీక్షలో ఉన్న ప్రతివారినీ స్వామి అని పిలుస్తారు. ఒకరినొకరు స్వామియే శరణం అయ్యప్ప అని పలకరించుకుంటారు." })]),
    },
    {
      id: "bhavani-diksha", masa: [MASA.bhadrapada, MASA.ashvina], deity: "devi", brief: true, kind: "vratam", type: "diksha", quiet: true,
      name: { roman: "Bhavānī Dīkṣā", deva: "भवानी दीक्षा", tel: "భవానీ దీక్ష" },
      rule: { roman: "Forty-one days, ending on Vijayadaśamī. Some take twenty-one or eleven days.", deva: "इकतालीस दिन, जो विजयदशमी को पूरे होते हैं। कुछ लोग इक्कीस या ग्यारह दिन रखते हैं।", tel: "నలభై ఒక్క రోజులు చేస్తారు, విజయదశమితో ముగుస్తుంది. కొందరు ఇరవై ఒక్క రోజులు గానీ పదకొండు రోజులు గానీ చేస్తారు." },
      find: L(MASA.ashvina, 9), days: 41, lead: 40,
      tagline: { roman: "The red cloth and the mālā of Kanaka Durgā of Vijayavāḍa. The dīkṣā ends on Indrakīlādri at Dasarā.",
                 tel: "విజయవాడ కనకదుర్గమ్మ కోసం ఎర్రని బట్టలు, మాల వేసుకుంటారు. దీక్ష దసరా నాడు ఇంద్రకీలాద్రి మీద ముగుస్తుంది." },
      vidhi: common,
    },
    {
      id: "kedara-gauri-diksha", udyapana: true, masa: MASA.ashvina, deity: "shiva", brief: true, kind: "vratam", type: "diksha", quiet: true,
      name: { roman: "Kedāra Gaurī Dīkṣā", deva: "केदार गौरी दीक्षा", tel: "కేదార గౌరీ దీక్ష" },
      rule: { roman: "Twenty-one days, ending on Dīpāvalī Amāvāsyā.", deva: "इक्कीस दिन, जो दीपावली की अमावस्या को पूरे होते हैं।", tel: "ఇరవై ఒక్క రోజులు చేస్తారు. దీపావళి అమావాస్యతో ముగుస్తుంది." },
      find: L(MASA.ashvina, 29, "pradosha"), days: 21, lead: 20,
      tagline: { roman: "The twenty-one-strand thread and the mālā. Twenty-one of each offering, the pūjā daily, and the udyāpana on Amāvāsyā at the Śiva temple. The one-day Kedāreśvara Vratam is under Nomus.",
                 tel: "ఇరవై ఒక్క పోగుల తోరం, మాల వేసుకుంటారు. ఒక్కొక్కటి ఇరవై ఒకటి చొప్పున రోజూ పూజ చేస్తారు. అమావాస్య నాడు శివాలయంలో ఉద్యాపన, అంటే ముగింపు పూజ చేస్తారు. ఒక్క రోజు చేసే కేదారేశ్వర వ్రతం నోముల జాబితాలో ఉంది." },
      vidhi: common,
    },
    {
      id: "hanuman-diksha", masa: [MASA.caitra, MASA.vaisakha], deity: "hanuman", brief: true, kind: "vratam", type: "diksha", quiet: true,
      name: { roman: "Hanumān Dīkṣā", deva: "हनुमान् दीक्षा", tel: "హనుమాన్ దీక్ష" },
      rule: { roman: "Forty-one days, ending on Hanumān Jayantī, Vaiśākha Kṛṣṇa Daśamī in the Telugu reckoning.", deva: "इकतालीस दिन, जो तेलुगु गणना की हनुमान् जयन्ती, यानी वैशाख कृष्ण दशमी को पूरे होते हैं।", tel: "నలభై ఒక్క రోజులు చేస్తారు. వైశాఖ బహుళ దశమి, హనుమాన్ జయంతి నాడు ముగుస్తుంది." },
      find: L(MASA.vaisakha, 24), days: 41, lead: 40,
      tagline: { roman: "The saffron cloth and the mālā. The dīkṣā ends at Koṇḍagaṭṭu or the family's Hanumān temple with the Cālīsā and the Sundarakāṇḍa.",
                 tel: "కాషాయ బట్టలు, మాల వేసుకుంటారు. దీక్ష కొండగట్టులో గానీ ఊరి హనుమాన్ గుడిలో గానీ, హనుమాన్ చాలీసా, సుందరకాండ చదువుకుని ముగిస్తారు." },
      vidhi: common,
    },
    Object.assign({
      id: "govinda-mala", floating: true, days: 41, deity: "vishnu", brief: true, kind: "vratam", type: "diksha", optional: true,
      name: { roman: "Govinda Mālā · Veṅkaṭeśvara Dīkṣā", deva: "गोविन्द माला · वेङ्कटेश्वर दीक्षा", tel: "గోవింద మాల · వేంకటేశ్వర దీక్ష" },
      rule: { roman: "Begun on a Saturday. The length is set by the guru, often forty-one days, and ends at Tirumala or the local Veṅkaṭeśvara temple.",
              deva: "शनिवार से शुरू करते हैं। कितने दिन, यह गुरु तय करते हैं, अक्सर इकतालीस दिन। दीक्षा तिरुमला या पास के वेङ्कटेश्वर मन्दिर में पूरी होती है।",
              tel: "శనివారం మొదలుపెడతారు. ఎన్ని రోజులు అనేది గురువు చెబుతారు, చాలాసార్లు నలభై ఒక్క రోజులు. తిరుమలలో గానీ ఊరి వేంకటేశ్వర గుడిలో గానీ ముగుస్తుంది." },
      tagline: { roman: "The blue cloth and the tulasī mālā. The Govinda nāmas morning and evening.",
                 tel: "నీలి బట్టలు, తులసి మాల వేసుకుంటారు. ఉదయం, సాయంత్రం గోవింద నామాలు చదువుకుంటారు." },
      vidhi: common,
    }, { weekly: 6, window: (y) => [new Date(y, 0, 1), new Date(y, 11, 31)], find: (y) => { const d = new Date(y, 0, 1); while (d.getDay() !== 6) d.setDate(d.getDate() + 1); return d; } }),
  ];

  return { entries, bind: (fns) => { lunar = fns.lunar; } };
})();
