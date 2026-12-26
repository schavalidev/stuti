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
]);

console.log("parayana seam applied");
