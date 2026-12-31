import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";

/* ============================================================
   STUTI — fixed-count vows
   A cycle is a vow kept a set number of times: seven Saturdays,
   sixteen Mondays, twenty-one days, fourteen years. It has no date of
   its own. The devotee chooses a start; the app shows the next day on
   which one could begin, and the count. Counts, start rules and the
   udyāpana differ by the book a family follows, and this file says so
   in every rule. Joined into STUTI_VRATA the same way the parva dinams
   are; the tithi finders are lent at bind time.
   ============================================================ */
export const STUTI_CYCLE_EXTRA = (function () {
  const P = () => AKSHARA_PANCHANGA;
  const MASA = { shravana: 4, bhadrapada: 5, ashvina: 6, kartika: 7 };
  let lunar = null, monthStart = null, monthEnd = null;
  const L = (m, ti, rule) => (y) => (lunar ? lunar(y, m, ti, rule) : null);
  /* any week of the year: the next such weekday is a day one could begin.
     `floating` marks a vow bound to no month: the lens lists it apart, and
     the bell asks which month to keep it in */
  const anyWeek = (wd) => ({
    weekly: wd,
    window: (y) => [new Date(y, 0, 1), new Date(y, 11, 31)],
    find: (y) => { const d = new Date(y, 0, 1); while (d.getDay() !== wd) d.setDate(d.getDate() + 1); return d; },
  });
  const weeklyIn = (m, wd) => ({
    weekly: wd,
    window: (y) => { const s = monthStart(y, m); if (!s) return null; return [s, (monthEnd && monthEnd(y, m)) || new Date(s.getFullYear(), s.getMonth(), s.getDate() + 29)]; },
    find: (y) => { const d = monthStart(y, m); if (!d) return null; while (d.getDay() !== wd) d.setDate(d.getDate() + 1); return d; },
  });

  const entries = [
    Object.assign({
      id: "sapta-shanivara", floating: true, count: 7, deity: "vishnu", brief: true, kind: "vratam", type: "cycle",
      name: { roman: "Sapta Śanivāra Vratam", deva: "सप्त शनिवार व्रतम्", tel: "సప్త శనివార వ్రతం" },
      rule: { roman: "Seven Saturdays in a row, begun on any Saturday. Many begin in Śrāvaṇa or Kārtika.",
              deva: "लगातार सात शनिवार करते हैं, किसी भी शनिवार से शुरू कर सकते हैं। बहुत लोग श्रावण या कार्तिक में शुरू करते हैं।",
              tel: "వరుసగా ఏడు శనివారాలు చేస్తారు. ఏ శనివారం నుంచైనా మొదలుపెట్టవచ్చు. చాలామంది శ్రావణంలో గానీ కార్తికంలో గానీ మొదలుపెడతారు." },
      tagline: { roman: "Seven Saturdays to Śrī Veṅkaṭeśvara. One meal a day, the lamp at dusk, the Suprabhātam or the Govinda nāmas.",
                 tel: "శ్రీ వేంకటేశ్వరుడికి ఏడు శనివారాలు. ఆ రోజు ఒక్క పూటే భోజనం చేస్తారు. సాయంత్రం దీపం పెట్టి, సుప్రభాతం గానీ గోవింద నామాలు గానీ చదువుకుంటారు." },
      who: { roman: "Kept by the household or by one member on its behalf. The count is not broken for illness; the missed Saturday is added at the end.",
             tel: "ఇంట్లో అందరూ కలిసి గానీ, ఇంటి తరఫున ఒక్కరు గానీ చేస్తారు. ఒంట్లో బాగోక ఒక శనివారం తప్పిపోతే, దాన్ని చివర్లో కలుపుకుంటారు. లెక్క తెగిపోదు." },
    }, anyWeek(6)),
    Object.assign({
      id: "ekadasha-somavara", floating: true, count: 11, deity: "shiva", brief: true, kind: "vratam", type: "cycle",
      name: { roman: "Ekādaśa Somavāra Vratam", deva: "एकादश सोमवार व्रतम्", tel: "ఏకాదశ సోమవార వ్రతం" },
      rule: { roman: "Eleven Mondays in a row, begun on any Monday. Śrāvaṇa and Kārtika are favoured.",
              deva: "लगातार ग्यारह सोमवार करते हैं, किसी भी सोमवार से शुरू कर सकते हैं। श्रावण और कार्तिक सबसे अच्छे माने जाते हैं।",
              tel: "వరుసగా పదకొండు సోమవారాలు చేస్తారు, ఏ సోమవారం నుంచైనా మొదలుపెట్టవచ్చు. శ్రావణం, కార్తికం మంచివి." },
      tagline: { roman: "Eleven Mondays to Śiva. Fast through the day, abhiṣeka and the lamp in the evening, one meal after.",
                 tel: "శివుడికి పదకొండు సోమవారాలు. పగలంతా ఉపవాసం ఉండి, సాయంత్రం అభిషేకం చేసి దీపం పెడతారు. ఆ తర్వాత ఒక్క పూట భోజనం చేస్తారు." },
    }, anyWeek(1)),
    Object.assign({
      id: "shodasha-somavara", floating: true, count: 16, udyapana: true, deity: "shiva", brief: true, kind: "vratam", type: "cycle",
      name: { roman: "Ṣoḍaśa Somavāra Vratam", deva: "षोडश सोमवार व्रतम्", tel: "షోడశ సోమవార వ్రతం" },
      rule: { roman: "Sixteen Mondays in a row, begun on any Monday. The udyāpana is on the seventeenth.",
              deva: "लगातार सोलह सोमवार करते हैं, किसी भी सोमवार से शुरू कर सकते हैं। सत्रहवें सोमवार को उद्यापन होता है।",
              tel: "వరుసగా పదహారు సోమవారాలు చేస్తారు, ఏ సోమవారం నుంచైనా మొదలుపెట్టవచ్చు. పదిహేడో సోమవారం ఉద్యాపన, అంటే ముగింపు పూజ చేస్తారు." },
      tagline: { roman: "Sixteen Mondays to Śiva and Pārvatī. The kathā is read each Monday; the procedure differs by the book followed.",
                 tel: "శివపార్వతులకు పదహారు సోమవారాలు. ప్రతి సోమవారం కథ చదువుకుంటారు. విధానం మాత్రం ఏ పుస్తకం చూస్తున్నారో దాన్ని బట్టి మారుతుంది." },
    }, anyWeek(1)),
    Object.assign({
      id: "vaibhava-lakshmi", floating: true, count: 11, deity: "devi", brief: true, kind: "vratam", type: "cycle",
      name: { roman: "Vaibhava Lakṣmī Vratam", deva: "वैभव लक्ष्मी व्रतम्", tel: "వైభవ లక్ష్మీ వ్రతం" },
      rule: { roman: "Eleven or twenty-one Fridays in a row, begun on any Friday.",
              deva: "लगातार ग्यारह या इक्कीस शुक्रवार करते हैं, किसी भी शुक्रवार से शुरू कर सकते हैं।",
              tel: "వరుసగా పదకొండు గానీ ఇరవై ఒక్క గానీ శుక్రవారాలు చేస్తారు. ఏ శుక్రవారం నుంచైనా మొదలుపెట్టవచ్చు." },
      tagline: { roman: "Fridays to Mahālakṣmī, following a modern booklet. A gold ornament is placed before her; the kathā is read; sweets are offered.",
                 tel: "మహాలక్ష్మికి శుక్రవారాలు, ఇటీవలి పుస్తకం ప్రకారం. అమ్మవారి ముందు బంగారు నగ పెట్టి కథ చదువుకుంటారు. తీపి పదార్థం నివేదిస్తారు." },
    }, anyWeek(5)),
    Object.assign({
      id: "mangala-gauri-5", masa: MASA.shravana, deity: "devi", brief: true, kind: "vratam", type: "cycle", quiet: true,
      name: { roman: "Pañcavārṣika Maṅgaḷa Gaurī Vratam", deva: "पञ्चवार्षिक मङ्गल गौरी व्रतम्", tel: "పంచవార్షిక మంగళ గౌరీ వ్రతం" },
      rule: { roman: "Every Tuesday of Śrāvaṇa, for the first five years after marriage. The udyāpana is in the fifth year.",
              deva: "शादी के बाद पाँच साल तक श्रावण के हर मङ्गलवार को करते हैं। पाँचवें साल उद्यापन होता है।",
              tel: "పెళ్ళయిన తరువాత ఐదేళ్ళు, శ్రావణంలో ప్రతి మంగళవారం చేస్తారు. ఐదో ఏట ఉద్యాపన, అంటే ముగింపు పూజ చేస్తారు." },
      tagline: { roman: "The same Tuesday pūjā as Maṅgaḷa Gaurī, kept as a five-year cycle. The number of years follows the family.",
                 tel: "మంగళవారం చేసే మంగళ గౌరీ పూజనే ఐదేళ్ళ నోముగా చేస్తారు. ఎన్నేళ్ళు అనేది కుటుంబాన్ని బట్టి ఉంటుంది." },
    }, weeklyIn(MASA.shravana, 2)),
    {
      id: "ananta-padmanabha-14", masa: MASA.bhadrapada, deity: "vishnu", brief: true, kind: "vratam", type: "cycle", quiet: true,
      name: { roman: "Ananta Padmanābha Vratam", deva: "अनन्त पद्मनाभ व्रतम्", tel: "అనంత పద్మనాభ వ్రతం" },
      rule: { roman: "Bhādrapada · Śukla Caturdaśī, each year for fourteen years. The udyāpana is in the fourteenth.",
              deva: "भाद्रपद शुक्ल चतुर्दशी को, चौदह साल तक हर साल करते हैं। चौदहवें साल उद्यापन होता है।",
              tel: "భాద్రపద శుద్ధ చతుర్దశి నాడు, పద్నాలుగేళ్ళు ప్రతి ఏటా చేస్తారు. పద్నాలుగో ఏట ఉద్యాపన, అంటే ముగింపు పూజ చేస్తారు." },
      find: L(MASA.bhadrapada, 13),
      tagline: { roman: "The annual Ananta Caturdaśī kept as a continued vow. The fourteen-knot thread is renewed each year. Some families keep it once; the count is not a rule for all.",
                 tel: "ఏటా వచ్చే అనంత చతుర్దశిని ఏళ్ళ తరబడి కొనసాగించే నోము ఇది. పద్నాలుగు ముడుల తోరం ఏటా మార్చుకుంటారు. కొన్ని కుటుంబాలు ఒక్కసారే చేస్తారు. పద్నాలుగేళ్ళు అనేది అందరికీ నియమం కాదు." },
    },
    {
      id: "kartika-dipa-damodara", masa: MASA.kartika, deity: "vishnu", brief: true, type: "seasonal", quiet: true,
      name: { roman: "Kārtika Dīpam · Dāmodara Māsa", deva: "कार्तिक दीप · दामोदर मास", tel: "కార్తిక దీపం · దామోదర మాసం" },
      rule: { roman: "Every day of Kārtika, from Pratipadā to Pūrṇimā and on.", deva: "कार्तिक के हर दिन, प्रतिपदा से पूर्णिमा तक और उसके आगे भी।", tel: "కార్తికమాసంలో ప్రతిరోజూ, పాడ్యమి నుంచి పౌర్ణమి దాకా, ఆ తర్వాత కూడా చేస్తారు." },
      find: (y) => (monthStart ? monthStart(y, MASA.kartika) : null), days: 30, wholeMonth: true,
      tagline: { roman: "A lamp at dawn and at dusk through the month, at the door, at the tulasī, and at the temple. Vaiṣṇavas offer it to Dāmodara; Śaivas keep the same lamp for Śiva.",
                 tel: "నెలంతా ఉదయం, సాయంత్రం దీపం పెడతారు. గుమ్మం దగ్గర, తులసికోట దగ్గర, గుడిలో. వైష్ణవులు దామోదరుడికి పెడతారు, శైవులు అదే దీపం శివుడికి పెడతారు." },
    },
  ];

  return { entries, bind: (fns) => { lunar = fns.lunar; monthStart = fns.monthStart; monthEnd = fns.monthEnd; } };
})();
