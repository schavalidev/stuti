/* ============================================================
   SANGHA — events board store
   One cache of the events near the member (within 50 km, plus every
   event of the member's circles). The server drops past events; the
   client keeps a cancelled one for a week so people who saw it learn
   of the change. Every string of the events feature is registered
   here, because every events module imports this one.
   ============================================================ */
import { SANGHA_L } from "./sangha-i18n";
import { sanghaStore, onReturn } from "./sangha-store";
import { okv, type Result } from "./sangha-supabase";
import { apiEventsNear, apiEvent, type EventCard, type EventKind } from "./sangha-api";
import { SANGHA_ME } from "./sangha-me";

SANGHA_L.add({
  "sangha.events.title": { roman: "Events", deva: "कार्यक्रम", telugu: "కార్యక్రమాలు" },
  "sangha.events.one": { roman: "Event", deva: "कार्यक्रम", telugu: "కార్యక్రమం" },
  "sangha.events.kind.pravachana": { roman: "Pravachanam", deva: "प्रवचन", telugu: "ప్రవచనం" },
  "sangha.events.kind.visit": { roman: "Visit of an ācārya", deva: "आचार्य का आगमन", telugu: "ఆచార్యుల రాక" },
  "sangha.events.kind.utsava": { roman: "Utsava", deva: "उत्सव", telugu: "ఉత్సవం" },
  "sangha.events.kind.other": { roman: "Other", deva: "अन्य", telugu: "ఇతరం" },
  "sangha.events.to": { roman: "to {day}", deva: "{day} तक", telugu: "{day} వరకు" },
  "sangha.events.postedby": { roman: "Posted by {name}", deva: "{name} ने लिखा", telugu: "{name} పోస్ట్ చేశారు" },
  "sangha.events.cancelled": { roman: "Cancelled", deva: "रद्द", telugu: "రద్దు చేయబడింది" },
  "sangha.events.empty": { roman: "Nothing is on the board near you yet. Post what you know of.", deva: "आपके पास अभी कोई कार्यक्रम नहीं है। जो आप जानते हैं, वह लिखें।", telugu: "మీ దగ్గర ఇంకా ఏ కార్యక్రమమూ లేదు. మీకు తెలిసినది పోస్ట్ చేయండి." },
  "sangha.events.post": { roman: "Post an event", deva: "कार्यक्रम लिखें", telugu: "కార్యక్రమం పోస్ట్ చేయండి" },
  "sangha.events.change": { roman: "Change this event", deva: "यह कार्यक्रम बदलें", telugu: "ఈ కార్యక్రమాన్ని మార్చండి" },
  "sangha.events.edit": { roman: "Edit", deva: "बदलें", telugu: "మార్చండి" },
  "sangha.events.cancelevent": { roman: "Cancel this event", deva: "यह कार्यक्रम रद्द करें", telugu: "ఈ కార్యక్రమాన్ని రద్దు చేయండి" },
  "sangha.events.restore": { roman: "Restore", deva: "फिर से चालू करें", telugu: "తిరిగి ఉంచండి" },
  "sangha.events.filed": { roman: "Filed under", deva: "किसके अंतर्गत", telugu: "దేని కింద" },
  "sangha.events.forplace": { roman: "For this place", deva: "इस स्थान के लिए", telugu: "ఈ స్థలం కోసం" },
  "sangha.events.mylocality": { roman: "My locality", deva: "मेरा इलाक़ा", telugu: "నా ప్రాంతం" },
  "sangha.events.kind": { roman: "Kind", deva: "प्रकार", telugu: "రకం" },
  "sangha.events.when": { roman: "When", deva: "कब", telugu: "ఎప్పుడు" },
  "sangha.events.until": { roman: "Until", deva: "कब तक", telugu: "ఎప్పటి వరకు" },
  "sangha.events.speaker": { roman: "Speaker", deva: "वक्ता", telugu: "వక్త" },
  "sangha.events.about": { roman: "About", deva: "विवरण", telugu: "వివరాలు" },
  "sangha.events.mode": { roman: "How", deva: "कैसे", telugu: "ఎలా" },
  "sangha.events.place": { roman: "Place", deva: "स्थान", telugu: "స్థలం" },
  "sangha.events.link": { roman: "Link", deva: "लिंक", telugu: "లింక్" },
  "sangha.events.openlink": { roman: "Open the link", deva: "लिंक खोलें", telugu: "లింక్ తెరవండి" },
  "sangha.events.postedbycap": { roman: "Posted by", deva: "किसने लिखा", telugu: "ఎవరు పోస్ట్ చేశారు" },
  "sangha.events.f.title": { roman: "Title", deva: "शीर्षक", telugu: "శీర్షిక" },
  "sangha.events.f.speaker": { roman: "Speaker (optional)", deva: "वक्ता (वैकल्पिक)", telugu: "వక్త (ఐచ్ఛికం)" },
  "sangha.events.f.date": { roman: "Date", deva: "तारीख़", telugu: "తేదీ" },
  "sangha.events.f.time": { roman: "Time", deva: "समय", telugu: "సమయం" },
  "sangha.events.f.tz": { roman: "Times are in {tz}, the zone of this device.", deva: "समय {tz} के अनुसार है, जो इस उपकरण का क्षेत्र है।", telugu: "సమయాలు {tz} ప్రకారం, ఈ పరికరం యొక్క ప్రాంతం." },
  "sangha.events.f.end": { roman: "End date (optional, for a series)", deva: "अंतिम तारीख़ (वैकल्पिक, कई दिन चलने पर)", telugu: "ముగింపు తేదీ (ఐచ్ఛికం, కొన్ని రోజులు జరిగితే)" },
  "sangha.events.f.pick": { roman: "Choose from the directory", deva: "सूची से चुनें", telugu: "జాబితా నుండి ఎంచుకోండి" },
  "sangha.events.f.picked": { roman: "From the directory", deva: "सूची से", telugu: "జాబితా నుండి" },
  "sangha.events.f.words": { roman: "Or the place in words", deva: "या स्थान शब्दों में", telugu: "లేదా స్థలం మాటల్లో" },
  "sangha.events.f.unpick": { roman: "Use words instead", deva: "शब्दों में लिखें", telugu: "బదులుగా మాటల్లో రాయండి" },
  "sangha.events.f.link": { roman: "Link (begins with https://)", deva: "लिंक (https:// से शुरू)", telugu: "లింక్ (https:// తో మొదలయ్యేది)" },
  "sangha.events.f.about": { roman: "A few lines about it", deva: "इसके बारे में कुछ पंक्तियाँ", telugu: "దీని గురించి కొన్ని వాక్యాలు" },
  "sangha.events.f.nophone": { roman: "Please do not write a phone number here.", deva: "कृपया यहाँ फ़ोन नंबर न लिखें।", telugu: "దయచేసి ఇక్కడ ఫోన్ నంబర్ రాయవద్దు." },
  "sangha.events.need.title": { roman: "Please give it a title.", deva: "कृपया एक शीर्षक दें।", telugu: "దయచేసి ఒక శీర్షిక ఇవ్వండి." },
  "sangha.events.need.date": { roman: "Please pick a date and a time.", deva: "कृपया तारीख़ और समय चुनें।", telugu: "దయచేసి తేదీ మరియు సమయం ఎంచుకోండి." },
  "sangha.events.need.end": { roman: "The end must come after the start.", deva: "अंत, आरंभ के बाद होना चाहिए।", telugu: "ముగింపు ప్రారంభం తర్వాత ఉండాలి." },
  "sangha.events.need.place": { roman: "An event in person needs a place.", deva: "प्रत्यक्ष कार्यक्रम के लिए स्थान चाहिए।", telugu: "ప్రత్యక్ష కార్యక్రమానికి స్థలం కావాలి." },
  "sangha.events.need.link": { roman: "An online event needs a link that begins with https://.", deva: "ऑनलाइन कार्यक्रम के लिए https:// से शुरू होने वाला लिंक चाहिए।", telugu: "ఆన్‌లైన్ కార్యక్రమానికి https:// తో మొదలయ్యే లింక్ కావాలి." },
  "sangha.events.need.filing": { roman: "Please choose a circle or your locality.", deva: "कृपया एक मण्डल या अपना इलाक़ा चुनें।", telugu: "దయచేసి ఒక మండలం లేదా మీ ప్రాంతం ఎంచుకోండి." },
  "sangha.events.need.me": { roman: "Your locality is not known yet. Please set your town first.", deva: "आपका इलाक़ा अभी ज्ञात नहीं है। पहले अपना नगर चुनें।", telugu: "మీ ప్రాంతం ఇంకా తెలియదు. ముందు మీ ఊరు ఎంచుకోండి." },
  "sangha.events.posting": { roman: "Posting…", deva: "लिखा जा रहा है…", telugu: "పోస్ట్ అవుతోంది…" },
});

export const EVENT_KINDS: { value: EventKind; key: string }[] = [
  { value: "pravachana", key: "sangha.events.kind.pravachana" },
  { value: "visit", key: "sangha.events.kind.visit" },
  { value: "utsava", key: "sangha.events.kind.utsava" },
  { value: "other", key: "sangha.events.kind.other" },
];

const cache = sanghaStore<EventCard[]>("sangha-events-near", [], Array.isArray);

export const SANGHA_EVENTS = {
  near(): EventCard[] { return cache.get(); },
  one(id: string): EventCard | undefined { return cache.get().find((e) => e.id === id); },
  async refresh(): Promise<Result> {
    const pos = SANGHA_ME.pos();
    const r = await apiEventsNear(pos.lat, pos.lon, 50);
    if (!r.ok) return r;
    cache.set(r.data);
    return okv(undefined);
  },
  async fetchOne(id: string): Promise<Result<EventCard>> {
    const r = await apiEvent(id);
    if (r.ok) {
      /* the page is the freshest reading of this event, so the list learns from it too */
      cache.patch((list) => list.some((e) => e.id === id) ? list.map((e) => (e.id === id ? r.data : e)) : [...list, r.data]);
    }
    return r;
  },
  subscribe(fn: () => void): () => void { return cache.subscribe(fn); },
};

onReturn(() => { void SANGHA_EVENTS.refresh(); });
