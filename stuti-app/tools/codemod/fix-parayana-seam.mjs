// The pārāyaṇa seam (S108 audit, PARAYANA_AUDIT_S108.json): a pārāyaṇa page
// lists its text in reading order, its Vidhānam pill points at a real vidhi or
// is hidden, and the Library's Rāmāyaṇam and Purāṇas cards open a list. The
// hand-authored module is templates/stuti-parayana-texts.tsx (copied by
// setup-entry.mjs). Also two data corrections the designer should carry too:
// the Bhāgavata month schedule (335 adhyāyas cannot be read one a day in a
// month) and the Viṣṇu Sahasranāma Ekādaśī keeping (once each fortnight, not
// twice). Every anchor fails loud when the design moves it.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "../../src");

function patchFile(name, edits) {
  const p = join(SRC, name);
  let t = readFileSync(p, "utf8");
  for (const [from, to, what] of edits) {
    if (t.includes(to)) continue;                        // already applied
    if (!t.includes(from)) throw new Error(`fix-parayana-seam: anchor not found in ${name} — ${what}`);
    t = t.replace(from, to);
  }
  writeFileSync(p, t);
}

patchFile("stuti-parayana.tsx", [
  [`import { VidhiJump } from "./stuti-vidhi-jump";`,
   `import { ParayanaTexts, ParayanaVidhi } from "./stuti-parayana-texts";`, "the VidhiJump import"],
  [`{VidhiJump && <VidhiJump hymnId={p.vidhiText} deity={p.deity} go={go} lang={lang} />}`,
   `<ParayanaVidhi p={p} go={go} lang={lang} />`, "the hero pill"],
  [`        <div className="vr-sect">\n          <div className="eyebrow">{L.t("toRecite", lang)}</div>`,
   `        <ParayanaTexts p={p} go={go} lang={lang} />\n\n        <div className="vr-sect">\n          <div className="eyebrow">{L.t("toRecite", lang)}</div>`,
   "the To-recite section"],
  /* Where the text has no phalaśruti, the fifth rule says so instead of asking
     for one (ruled 26 Dec 2026, S114). */
  [`<span className="vr-vidhi-detail">{parP(n, lang)}</span>`,
   `<span className="vr-vidhi-detail">{parP(n.phala && p.noPhala ? P.niyamaNoPhala : n, lang)}</span>`,
   "the no-phalaśruti niyama"],
]);

/* a corpus row has no verses until it is opened; the reader fetches it then,
   so the pill is ready as soon as the row exists */
patchFile("stuti-vidhi-jump.tsx", [
  [`  const ready = !!(hymn && hymn.verses && hymn.verses.length);\n  const open`,
   `  const ready = !!(hymn && ((hymn.verses && hymn.verses.length) || hymn.corpus));\n  const open`, "VidhiJump ready"],
  [`  return !!(hymn && hymn.verses && hymn.verses.length);\n}`,
   `  return !!(hymn && ((hymn.verses && hymn.verses.length) || hymn.corpus));\n}`, "vidhiReady"],
]);

patchFile("stuti-library.tsx", [
  [`import { ParayanaDetail, ParayanaLens } from "./stuti-parayana";`,
   `import { ParayanaDetail, ParayanaLens } from "./stuti-parayana";\nimport { CollectionDetail, collSub } from "./stuti-parayana-texts";`, "the parayana import"],
  [`        {["puranas", "ramayanam", "mahabharatam"].map((k) => (\n          <div key={k} className="coll-card coll-card-soon" aria-disabled="true">`,
   `        {["puranas", "ramayanam"].map((k) => (\n          <button key={k} className="coll-card" onClick={() => onOpenType && onOpenType("coll:" + k)}>\n            <span className="coll-ico"><Icon name="book" size={24} filled={true} /></span>\n            <div className="coll-body">\n              <div className="coll-title display" style={{ fontFamily: L.font(lang) }}>{L.t(k, lang)}</div>\n              <div className="coll-sub">{collSub(k, lang)}</div>\n            </div>\n            <span className="lens-row-chev"><Icon name="chev" size={18} /></span>\n          </button>\n        ))}\n        {["mahabharatam"].map((k) => (\n          <div key={k} className="coll-card coll-card-soon" aria-disabled="true">`,
   "the More cards"],
  [`    if (sub.kind === "parayana") return <ParayanaDetail parayanaId={sub.key} go={go} lang={lang} onBack={back} />;`,
   `    if (sub.kind === "parayana") return <ParayanaDetail parayanaId={sub.key} go={go} lang={lang} onBack={back} />;\n    if (sub.kind === "coll") return <CollectionDetail collKey={sub.key} go={go} lang={lang} onBack={sub.key.indexOf("/") !== -1 ? () => setSub({ kind: "coll", key: sub.key.split("/")[0] }) : back} onOpen={(k) => setSub({ kind: "coll", key: k })} />;`,
   "the detail switch"],
  [`onOpenType={(k) => setSub({ kind: "type", key: k })} />;`,
   `onOpenType={(k) => setSub(String(k).indexOf("coll:") === 0 ? { kind: "coll", key: String(k).slice(5) } : { kind: "type", key: k })} />;`,
   "DeityLens onOpenType"],
]);

patchFile("stuti-parayana-data.ts", [
  [`how: { roman: "Māsa pārāyaṇa — roughly one adhyāya a day through Kārtika or Śrāvaṇa.", deva: "मास-पारायण — कार्तिक या श्रावण भर प्रतिदिन लगभग एक अध्याय।", tel: "మాస పారాయణం — కార్తికం లేదా శ్రావణం అంతా రోజుకు సుమారు ఒక అధ్యాయం." }`,
   `how: { roman: "Māsa pārāyaṇa — about eleven adhyāyas a day through Kārtika or Śrāvaṇa, so that all 335 are read within the month.", deva: "मास-पारायण — कार्तिक या श्रावण भर प्रतिदिन लगभग ग्यारह अध्याय, जिससे मास भर में सभी ३३५ अध्याय पूरे हों।", tel: "మాస పారాయణం — కార్తికం లేదా శ్రావణం అంతా రోజుకు సుమారు పదకొండు అధ్యాయాలు; ఇలా నెలలోగా మొత్తం 335 అధ్యాయాలు పూర్తవుతాయి." }`,
   "the Bhāgavata month schedule"],
  [`how: { roman: "The lighter keeping — twice a fortnight and once a week.", deva: "सरल रीति — पक्ष में दो बार, सप्ताह में एक बार।", tel: "తేలికైన పద్ధతి — పక్షానికి రెండుసార్లు, వారానికి ఒకసారి." }`,
   `how: { roman: "The lighter keeping — once each fortnight, on Ekādaśī, and once each week, on Saturday.", deva: "सरल रीति — प्रत्येक पक्ष में एक बार, एकादशी को; और प्रत्येक सप्ताह में एक बार, शनिवार को।", tel: "తేలికైన పద్ధతి — ప్రతి పక్షంలో ఒకసారి, ఏకాదశి నాడు; ప్రతి వారం ఒకసారి, శనివారం నాడు." }`,
   "the VSN Ekādaśī keeping"],
  /* the Mānasa reading in the Gītā Press book's own order (ruled S114) */
  [`{ roman: "The reading opens with the Śrī Rāma Stuti and the maṅgalācaraṇa dohās, and closes with the Hanumān Cālīsā and an āratī. That closing is not optional in practice — it is how the pāṭh is known to be finished.", deva: "पाठ श्रीराम स्तुति और मङ्गलाचरण के दोहों से आरम्भ होता है, हनुमान् चालीसा तथा आरती से समाप्त। यह समापन व्यवहार में अनिवार्य है।", tel: "పాఠం శ్రీరామ స్తుతి, మంగళాచరణ దోహాలతో మొదలవుతుంది; హనుమాన్ చాలీసా, ఆరతితో ముగుస్తుంది. ఆచారంలో ఈ ముగింపు తప్పనిసరి — పాఠం పూర్తయిందని తెలిసేది ఇలానే." }`,
   `{ roman: "The reading follows the order of the Gītā Press book. It opens with the Jānakīnātha āratī and the pārāyaṇa-vidhi, then the kāṇḍa. It closes with the Hanumān Cālīsā, the Saṅkaṭamocana Aṣṭak, the Hanumān and Rāmāyaṇa āratīs, and the Śrī Rāma Stuti. That closing is how the pāṭh is known to be finished.", deva: "पाठ गीताप्रेस की पुस्तक के क्रम से होता है। आरम्भ श्रीजानकीनाथजी की आरती और पारायण-विधि से, फिर काण्ड। समापन हनुमान् चालीसा, संकटमोचन हनुमानाष्टक, श्रीहनुमान्जी तथा श्रीरामायणजी की आरती, और श्रीराम स्तुति से। इसी समापन से पाठ पूर्ण माना जाता है।", tel: "పాఠం గీతాప్రెస్ పుస్తకంలోని క్రమంలోనే జరుగుతుంది. జానకీనాథ ఆరతి, పారాయణ విధితో మొదలై, తర్వాత కాండ. హనుమాన్ చాలీసా, సంకటమోచన హనుమానష్టకం, హనుమాన్ ఆరతి, రామాయణ ఆరతి, శ్రీరామ స్తుతితో ముగుస్తుంది. ఈ ముగింపుతోనే పాఠం పూర్తయినట్టు." }`,
   "the Mānasa gist order"],
  /* three more entries, ruled S114. Only the Gurucaritam's edition prints a
     division into days; the other two list the text and give no days. */
  [`  ];\n  /* The niyama is the same for every pārāyaṇa here`,
   `    {
      id: "valmiki-ramayana-parayana", deity: "vishnu",
      name: { roman: "Vālmīki Rāmāyaṇa Pārāyaṇa", deva: "वाल्मीकि रामायण पारायण", tel: "వాల్మీకి రామాయణ పారాయణం" },
      source: { roman: "Vālmīki · the whole Rāmāyaṇa", deva: "वाल्मीकि · सम्पूर्ण रामायण", tel: "వాల్మీకి · సంపూర్ణ రామాయణం" },
      span: { roman: "The kāṇḍas, sarga by sarga", deva: "काण्ड, सर्ग क्रम से", tel: "కాండలు, సర్గల వారీగా" },
      tagline: { roman: "The whole of Vālmīki's poem, read from the first sarga to the last.", deva: "वाल्मीकि का सम्पूर्ण काव्य, पहले सर्ग से अन्तिम सर्ग तक।", tel: "వాల్మీకి కావ్యం మొత్తం, మొదటి సర్గ నుంచి చివరి సర్గ వరకు." },
      gist: [
        { roman: "The text is given below, kāṇḍa by kāṇḍa, in the order it is read. The book prints no division into days. Read at the pace your family or your guru has set.", deva: "पाठ नीचे काण्ड क्रम से दिया गया है। ग्रन्थ में दिनों का विभाजन नहीं छपा है। अपने कुल या गुरु की रीति से पढ़ें।", tel: "పాఠం కింద కాండల వారీగా, చదివే క్రమంలోనే ఉంది. పుస్తకంలో రోజుల విభజన లేదు. మీ ఇంటి పద్ధతి ప్రకారం గానీ, గురువు చెప్పినట్టు గానీ చదవండి." },
      ],
    },
    {
      id: "narayaniyam-parayana", deity: "vishnu",
      name: { roman: "Nārāyaṇīyam Pārāyaṇa", deva: "नारायणीयम् पारायण", tel: "నారాయణీయం పారాయణం" },
      source: { roman: "Nārāyaṇa Bhaṭṭatiri · the Bhāgavata in a hundred daśakas", deva: "नारायण भट्टतिरि · सौ दशकों में भागवत", tel: "నారాయణ భట్టతిరి · వంద దశకాల్లో భాగవతం" },
      span: { roman: "100 daśakas · 1036 ślokas", deva: "१०० दशक · १०३६ श्लोक", tel: "100 దశకాలు · 1036 శ్లోకాలు" },
      tagline: { roman: "The story of the Bhāgavata in a hundred daśakas, addressed to the Lord of Guruvāyūr.", deva: "सौ दशकों में भागवत की कथा, गुरुवायूर के भगवान् को सम्बोधित।", tel: "వంద దశకాల్లో భాగవత కథ, గురువాయూరు స్వామిని ఉద్దేశించి చెప్పినది." },
      gist: [
        { roman: "The text is given below, daśaka by daśaka, in the order it is read. The book prints no division into days. Read at the pace your family or your guru has set.", deva: "पाठ नीचे दशक क्रम से दिया गया है। ग्रन्थ में दिनों का विभाजन नहीं छपा है। अपने कुल या गुरु की रीति से पढ़ें।", tel: "పాఠం కింద దశకాల వారీగా, చదివే క్రమంలోనే ఉంది. పుస్తకంలో రోజుల విభజన లేదు. మీ ఇంటి పద్ధతి ప్రకారం గానీ, గురువు చెప్పినట్టు గానీ చదవండి." },
      ],
    },
    {
      id: "gurucaritam-saptaha", deity: "guru",
      name: { roman: "Śrī Gurucaritam Saptāha", deva: "श्रीगुरुचरितम् सप्ताह", tel: "శ్రీ గురుచరితం సప్తాహం" },
      source: { roman: "Vāsudevānanda Sarasvatī · Dvisāhasrī, in Sanskrit", deva: "वासुदेवानन्द सरस्वती · द्विसाहस्री, संस्कृत", tel: "వాసుదేవానంద సరస్వతి · ద్విసాహస్రి, సంస్కృతం" },
      span: { roman: "23 adhyāyas · seven days", deva: "२३ अध्याय · सात दिन", tel: "23 అధ్యాయాలు · ఏడు రోజులు" },
      tagline: { roman: "Seven days, divided where the book itself divides them.", deva: "सात दिन, जैसा ग्रन्थ स्वयं विभाजित करता है।", tel: "ఏడు రోజులు, పుస్తకమే చెప్పిన విభజన ప్రకారం." },
      gist: [
        { roman: "This is the Sanskrit Gurucaritam, and its seven days are the ones its own edition prints. The days used for the Marathi Guru Caritra do not apply to it. That is a longer book.", deva: "यह संस्कृत गुरुचरितम् है, और इसके सात दिन वही हैं जो इसका अपना संस्करण छापता है। मराठी गुरुचरित्र के दिन इस पर लागू नहीं होते। वह बड़ा ग्रन्थ है।", tel: "ఇది సంస్కృత గురుచరితం. దీని ఏడు రోజుల విభజన దీని సొంత ప్రతిలోనే ఉంది. మరాఠీ గురుచరిత్ర రోజులు దీనికి వర్తించవు. అది పెద్ద గ్రంథం." },
        { roman: "Each day begins with the worship of the book and the Śrīgurustuti. Each day ends with the closing worship and the stotra of apology, which is part of the same Gurustuti.", deva: "प्रतिदिन आरम्भ में ग्रन्थ-पूजन और श्रीगुरुस्तुति। प्रतिदिन अन्त में उत्तर-पूजन और अपराध-क्षमापन स्तोत्र, जो इसी गुरुस्तुति का भाग है।", tel: "ప్రతిరోజూ మొదట పుస్తక పూజ, శ్రీగురుస్తుతి. ప్రతిరోజూ చివర ఉత్తర పూజ, అపరాధ క్షమాపణ స్తోత్రం. ఆ స్తోత్రం ఇదే గురుస్తుతిలో ఒక భాగం." },
      ],
      schedules: [
        { span: { roman: "Seven days", deva: "सात दिन", tel: "ఏడు రోజులు" }, how: { roman: "Day 1 to the end of adhyāya 4. Day 2 to 9. Day 3 to 14. Day 4 to 17. Day 5 to 19. Day 6 to 21. Day 7 to 23, and then the two rahasyas.", deva: "पहला दिन अध्याय ४ के अन्त तक। दूसरा ९ तक। तीसरा १४ तक। चौथा १७ तक। पाँचवाँ १९ तक। छठा २१ तक। सातवाँ २३ तक, फिर दोनों रहस्य।", tel: "మొదటి రోజు 4వ అధ్యాయం చివరి వరకు. రెండో రోజు 9 వరకు. మూడో రోజు 14 వరకు. నాలుగో రోజు 17 వరకు. అయిదో రోజు 19 వరకు. ఆరో రోజు 21 వరకు. ఏడో రోజు 23 వరకు, తర్వాత రెండు రహస్యాలు." } },
      ],
    },
  ];\n  /* The niyama is the same for every pārāyaṇa here`,
   "three new entries"],
  /* No phalaśruti: the Vālmīki Sundarakāṇḍa (sarga 68 closes without one) and
     the Rudram (Namakam and Camakam carry none). Checked against the corpus
     files, 26 Dec 2026, S114. */
  [`id: "sundarakanda", deity: "hanuman",`, `id: "sundarakanda", deity: "hanuman", noPhala: true,`, "Sundarakāṇḍa has no phalaśruti"],
  [`id: "rudram-ekadasini", deity: "shiva",`, `id: "rudram-ekadasini", deity: "shiva", noPhala: true,`, "Rudram has no phalaśruti"],
  [`    { roman: "Close with the phalaśruti,`, `    { phala: true, roman: "Close with the phalaśruti,`, "mark the phalaśruti niyama"],
  [`  const byId = {};\n  list.forEach((p) => { byId[p.id] = p; });\n  return { list, byId, niyama, get:`,
   `  const niyamaNoPhala = {
    roman: "This text has no phalaśruti, so close where the text ends. On the last day, give something away: food, a book, or the reading itself, aloud, to someone who cannot read it.",
    deva: "इस ग्रन्थ में फलश्रुति नहीं है, इसलिए ग्रन्थ जहाँ समाप्त हो वहीं समापन करें। अन्तिम दिन कुछ दान करें: अन्न, ग्रन्थ, या किसी अपाठक को सस्वर पाठ।",
    tel: "ఈ గ్రంథంలో ఫలశ్రుతి లేదు, కాబట్టి గ్రంథం ముగిసిన చోటనే ముగించండి. చివరి రోజు ఏదైనా దానం చేయండి: అన్నం, పుస్తకం, లేదా చదవలేని వారికి పైకి చదివి వినిపించడం." };
  const byId = {};\n  list.forEach((p) => { byId[p.id] = p; });\n  return { list, byId, niyama, niyamaNoPhala, get:`,
   "the no-phalaśruti niyama text"],
]);

console.log("parayana seam applied");
