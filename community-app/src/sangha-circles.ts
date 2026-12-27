/* ============================================================
   SANGHA — circles store
   Two cached lists, the circles near the member and the circles the
   member is in, so the Circles tab draws at once from the last visit
   and refreshes behind it. Every method returns a Result and never
   throws; the words every circle screen shows are registered here,
   because this module loads before any of them.
   ============================================================ */
import {
  apiCircle, apiCirclesNear, apiCreateCircle, apiJoinCircle, apiLeaveCircle, apiMyCircles,
  type CircleCard, type CircleIn, type CircleKind,
} from "./sangha-api";
import { SANGHA_L } from "./sangha-i18n";
import { SANGHA_ME } from "./sangha-me";
import { onReturn, sanghaStore } from "./sangha-store";
import { okv, type Result } from "./sangha-supabase";

export const CIRCLE_KINDS: { value: CircleKind; key: string }[] = [
  { value: "locality", key: "sangha.circles.kind.locality" },
  { value: "temple", key: "sangha.circles.kind.temple" },
  { value: "gosala", key: "sangha.circles.kind.gosala" },
  { value: "parayana", key: "sangha.circles.kind.parayana" },
];

const isList = (v: unknown) => Array.isArray(v);
const near = sanghaStore<CircleCard[]>("sangha-circles-near", [], isList);
const mine = sanghaStore<CircleCard[]>("sangha-circles-mine", [], isList);

/* a fetched card replaces its older copy in whichever list holds it */
function place(c: CircleCard) {
  const swap = (list: CircleCard[]) => (list.some((x) => x.id === c.id) ? list.map((x) => (x.id === c.id ? { ...x, km: x.km ?? c.km } : x)) : list);
  near.set(swap(near.get()));
  if (c.mine) {
    const cur = mine.get();
    mine.set(cur.some((x) => x.id === c.id) ? cur.map((x) => (x.id === c.id ? c : x)) : [c, ...cur]);
  } else {
    mine.set(mine.get().filter((x) => x.id !== c.id));
  }
}

export const SANGHA_CIRCLES = {
  near(): CircleCard[] { return near.get(); },
  mine(): CircleCard[] { return mine.get(); },
  one(id: string): CircleCard | undefined {
    return mine.get().find((c) => c.id === id) || near.get().find((c) => c.id === id);
  },

  async refresh(): Promise<Result> {
    const p = SANGHA_ME.pos();
    const [n, m] = await Promise.all([apiCirclesNear(p.lat, p.lon, 30), apiMyCircles()]);
    if (n.ok) near.set(n.data);
    if (m.ok) mine.set(m.data);
    if (!n.ok) return n;
    if (!m.ok) return m;
    return okv(undefined);
  },

  async fetchOne(id: string): Promise<Result<CircleCard>> {
    const r = await apiCircle(id);
    if (r.ok) place(r.data);
    return r;
  },

  async create(c: CircleIn): Promise<Result<string>> {
    const r = await apiCreateCircle(c);
    if (r.ok) void SANGHA_CIRCLES.refresh();
    return r;
  },

  async join(id: string): Promise<Result> {
    const r = await apiJoinCircle(id);
    if (r.ok) await SANGHA_CIRCLES.fetchOne(id);
    return r;
  },

  async leave(id: string): Promise<Result> {
    const r = await apiLeaveCircle(id);
    if (r.ok) await SANGHA_CIRCLES.fetchOne(id);
    return r;
  },

  subscribe(fn: () => void): () => void {
    const a = near.subscribe(fn), b = mine.subscribe(fn);
    return () => { a(); b(); };
  },
};

onReturn(() => { void SANGHA_CIRCLES.refresh(); });

/* ---- words ---- */
SANGHA_L.add({
  "sangha.circles.title": { roman: "Circles", deva: "मण्डल", telugu: "మండలాలు" },
  "sangha.circles.yours": { roman: "Yours", deva: "आपके", telugu: "మీవి" },
  "sangha.circles.near": { roman: "Near you", deva: "आपके पास", telugu: "మీ దగ్గర" },
  "sangha.circles.emptyMine": { roman: "You are not in a circle yet. Join one below, or start one.", deva: "आप अभी किसी मण्डल में नहीं हैं। नीचे किसी में जुड़ें, या एक शुरू करें।", telugu: "మీరు ఇంకా ఏ మండలంలోనూ లేరు. క్రింద ఒకదానిలో చేరండి, లేదా ఒకటి మొదలుపెట్టండి." },
  "sangha.circles.emptyNear": { roman: "No circle near you yet. You could start the first.", deva: "आपके पास अभी कोई मण्डल नहीं है। आप पहला शुरू कर सकते हैं।", telugu: "మీ దగ్గర ఇంకా మండలం లేదు. మీరు మొదటిది మొదలుపెట్టవచ్చు." },
  "sangha.circles.start": { roman: "Start a circle", deva: "मण्डल शुरू करें", telugu: "మండలం మొదలుపెట్టండి" },
  "sangha.circles.kind.locality": { roman: "Locality", deva: "मोहल्ला", telugu: "ప్రాంతం" },
  "sangha.circles.kind.temple": { roman: "Temple", deva: "मन्दिर", telugu: "దేవాలయం" },
  "sangha.circles.kind.gosala": { roman: "Gośālā", deva: "गोशाला", telugu: "గోశాల" },
  "sangha.circles.kind.parayana": { roman: "Pārāyaṇa", deva: "पारायण", telugu: "పారాయణ" },
  "sangha.circles.members": { roman: "{n} members", deva: "{n} सदस्य", telugu: "{n} సభ్యులు" },
  "sangha.circles.member1": { roman: "1 member", deva: "1 सदस्य", telugu: "1 సభ్యులు" },
  "sangha.circles.threads": { roman: "{n} threads", deva: "{n} चर्चाएँ", telugu: "{n} చర్చలు" },
  "sangha.circles.thread1": { roman: "1 thread", deva: "1 चर्चा", telugu: "1 చర్చ" },
  "sangha.circles.newReplies": { roman: "New replies", deva: "नए उत्तर", telugu: "కొత్త జవాబులు" },
  "sangha.circles.next": { roman: "Next: {when}", deva: "अगली: {when}", telugu: "తదుపరి: {when}" },
  /* the sheet */
  "sangha.circles.new.title": { roman: "Start a circle", deva: "मण्डल शुरू करें", telugu: "మండలం మొదలుపెట్టండి" },
  "sangha.circles.new.name": { roman: "Name", deva: "नाम", telugu: "పేరు" },
  "sangha.circles.new.namePh": { roman: "What the circle is called", deva: "मण्डल का नाम", telugu: "మండలం పేరు" },
  "sangha.circles.new.about": { roman: "About", deva: "परिचय", telugu: "గురించి" },
  "sangha.circles.new.aboutPh": { roman: "A line about who meets here and why", deva: "यहाँ कौन मिलते हैं और क्यों, एक पंक्ति", telugu: "ఇక్కడ ఎవరు కలుస్తారు, ఎందుకు, ఒక వాక్యం" },
  "sangha.circles.new.kind": { roman: "What it is around", deva: "यह किसके चारों ओर है", telugu: "ఇది దేని చుట్టూ" },
  "sangha.circles.new.choosePlace": { roman: "Choose from the directory", deva: "सूची से चुनें", telugu: "జాబితా నుండి ఎంచుకోండి" },
  "sangha.circles.new.placeNote": { roman: "The circle takes the place's town.", deva: "मण्डल उस स्थान का नगर लेता है।", telugu: "మండలం ఆ స్థలం ఊరిని తీసుకుంటుంది." },
  "sangha.circles.new.placeHas": { roman: "This place already has a circle.", deva: "इस स्थान का मण्डल पहले से है।", telugu: "ఈ స్థలానికి ఇప్పటికే మండలం ఉంది." },
  "sangha.circles.new.text": { roman: "Text", deva: "पाठ", telugu: "పాఠం" },
  "sangha.circles.new.textPh": { roman: "Search the Anushtaanam texts", deva: "अनुष्ठानम् के पाठ खोजें", telugu: "అనుష్ఠానం పాఠాలను వెతకండి" },
  "sangha.circles.new.textHas": { roman: "This text already has a circle here.", deva: "इस पाठ का मण्डल यहाँ पहले से है।", telugu: "ఈ పాఠానికి ఇక్కడ ఇప్పటికే మండలం ఉంది." },
  "sangha.circles.new.town": { roman: "Town", deva: "नगर", telugu: "ఊరు" },
  "sangha.circles.new.townPick": { roman: "Choose a town", deva: "नगर चुनें", telugu: "ఊరు ఎంచుకోండి" },
  "sangha.circles.new.open": { roman: "Open", deva: "खोलें", telugu: "తెరవండి" },
  "sangha.circles.new.go": { roman: "Start", deva: "शुरू करें", telugu: "మొదలుపెట్టండి" },
  /* the circle page */
  "sangha.circles.join": { roman: "Join", deva: "जुड़ें", telugu: "చేరండి" },
  "sangha.circles.leave": { roman: "Leave", deva: "छोड़ें", telugu: "వదిలివెళ్ళండి" },
  "sangha.circles.handOver": { roman: "Hand over first", deva: "पहले किसी को सौंपें", telugu: "ముందు మరొకరికి అప్పగించండి" },
  "sangha.circles.handOverNote": { roman: "You are the only host. If you leave, the longest-standing member becomes host.", deva: "आप अकेले संचालक हैं। यदि आप छोड़ते हैं, तो सबसे पुराने सदस्य संचालक बन जाएँगे।", telugu: "మీరు ఒక్కరే నిర్వాహకులు. మీరు వదిలివెళ్తే, అత్యంత పాత సభ్యులు నిర్వాహకులవుతారు." },
  "sangha.circles.membersCap": { roman: "Members", deva: "सदस्य", telugu: "సభ్యులు" },
  "sangha.circles.host": { roman: "(host)", deva: "(संचालक)", telugu: "(నిర్వాహకులు)" },
  "sangha.circles.makeHost": { roman: "Make host", deva: "संचालक बनाएँ", telugu: "నిర్వాహకుడిగా చేయండి" },
  "sangha.circles.remove": { roman: "Remove", deva: "हटाएँ", telugu: "తొలగించండి" },
  "sangha.circles.place": { roman: "The place", deva: "स्थान", telugu: "స్థలం" },
  "sangha.circles.openReader": { roman: "Open in Anushtaanam", deva: "अनुष्ठानम् में खोलें", telugu: "అనుష్ఠానంలో తెరవండి" },
  "sangha.circles.board": { roman: "Board", deva: "पटल", telugu: "పలక" },
  "sangha.circles.boardEmpty": { roman: "Nothing has been said here yet.", deva: "यहाँ अभी कुछ नहीं कहा गया है।", telugu: "ఇక్కడ ఇంకా ఏమీ చెప్పలేదు." },
  "sangha.circles.boardJoin": { roman: "Join the circle to read and write on its board.", deva: "पटल पढ़ने और लिखने के लिए मण्डल में जुड़ें।", telugu: "పలక చదవడానికి, రాయడానికి మండలంలో చేరండి." },
  "sangha.circles.startThread": { roman: "Start a thread", deva: "चर्चा शुरू करें", telugu: "చర్చ మొదలుపెట్టండి" },
  "sangha.circles.sittings": { roman: "Sittings", deva: "बैठकें", telugu: "కూర్చుబాట్లు" },
  "sangha.circles.sittingsEmpty": { roman: "No sitting has been called yet.", deva: "अभी कोई बैठक नहीं बुलाई गई है।", telugu: "ఇంకా ఏ కూర్చుబాటూ పిలవలేదు." },
  "sangha.circles.callSitting": { roman: "Call a sitting", deva: "बैठक बुलाएँ", telugu: "కూర్చుబాటు పిలవండి" },
  "sangha.circles.events": { roman: "Events", deva: "कार्यक्रम", telugu: "కార్యక్రమాలు" },
  "sangha.circles.eventsEmpty": { roman: "No event is filed under this circle.", deva: "इस मण्डल के अन्तर्गत कोई कार्यक्रम नहीं है।", telugu: "ఈ మండలం కింద ఏ కార్యక్రమమూ లేదు." },
  "sangha.circles.postEvent": { roman: "Post an event", deva: "कार्यक्रम लिखें", telugu: "కార్యక్రమం పెట్టండి" },
  "sangha.circles.pinned": { roman: "Pinned", deva: "ऊपर रखा", telugu: "పైన ఉంచినది" },
  "sangha.circles.hiddenNote": { roman: "This circle is hidden. Only admins see it.", deva: "यह मण्डल छिपाया गया है। केवल प्रबन्धक इसे देखते हैं।", telugu: "ఈ మండలం దాచబడింది. నిర్వాహకులు మాత్రమే చూస్తారు." },
  /* the board */
  "sangha.board.thread.title": { roman: "Thread", deva: "चर्चा", telugu: "చర్చ" },
  "sangha.board.new.title": { roman: "Start a thread", deva: "चर्चा शुरू करें", telugu: "చర్చ మొదలుపెట్టండి" },
  "sangha.board.new.heading": { roman: "Title", deva: "शीर्षक", telugu: "శీర్షిక" },
  "sangha.board.new.headingPh": { roman: "What it is about", deva: "यह किस विषय में है", telugu: "ఇది దేని గురించి" },
  "sangha.board.new.body": { roman: "First post", deva: "पहली बात", telugu: "మొదటి మాట" },
  "sangha.board.new.bodyPh": { roman: "Say it plainly. No phone numbers here.", deva: "सीधे कहें। यहाँ फ़ोन नम्बर नहीं।", telugu: "సూటిగా చెప్పండి. ఇక్కడ ఫోన్ నంబర్లు వద్దు." },
  "sangha.board.new.go": { roman: "Post", deva: "लिखें", telugu: "పెట్టండి" },
  "sangha.board.replies": { roman: "{n} replies", deva: "{n} उत्तर", telugu: "{n} జవాబులు" },
  "sangha.board.reply1": { roman: "1 reply", deva: "1 उत्तर", telugu: "1 జవాబు" },
  "sangha.board.noReplies": { roman: "No reply yet.", deva: "अभी कोई उत्तर नहीं।", telugu: "ఇంకా జవాబు లేదు." },
  "sangha.board.replyPh": { roman: "Write a reply", deva: "उत्तर लिखें", telugu: "జవాబు రాయండి" },
  "sangha.board.send": { roman: "Send", deva: "भेजें", telugu: "పంపండి" },
  "sangha.board.edit": { roman: "Edit", deva: "सुधारें", telugu: "సవరించండి" },
  "sangha.board.delete": { roman: "Delete", deva: "मिटाएँ", telugu: "తొలగించండి" },
  "sangha.board.deleteThread": { roman: "Delete this thread", deva: "यह चर्चा मिटाएँ", telugu: "ఈ చర్చను తొలగించండి" },
  "sangha.board.deleteBody": { roman: "Its replies go with it. This cannot be undone.", deva: "इसके उत्तर भी साथ मिट जाएँगे। यह वापस नहीं हो सकता।", telugu: "దాని జవాబులు కూడా దానితో పోతాయి. ఇది వెనక్కి తీసుకోలేము." },
  "sangha.board.pin": { roman: "Pin", deva: "ऊपर रखें", telugu: "పైన ఉంచండి" },
  "sangha.board.unpin": { roman: "Unpin", deva: "ऊपर से हटाएँ", telugu: "పై నుండి తీయండి" },
  "sangha.board.inCircle": { roman: "In {circle}", deva: "{circle} में", telugu: "{circle} లో" },
  "sangha.board.joinToReply": { roman: "Join the circle to reply.", deva: "उत्तर देने के लिए मण्डल में जुड़ें।", telugu: "జవాబివ్వడానికి మండలంలో చేరండి." },
});
