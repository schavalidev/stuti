/* ============================================================
   SANGHA — the places directory store
   One cache of the places within 30 km of the member, filtered by the
   kind last asked for. The kind lives in memory only: a person who
   reopens the app expects the whole list, not yesterday's filter.
   Every string the directory, reviews and reports show is registered
   here, so the three screens that share them load one dictionary.
   ============================================================ */
import { SANGHA_L } from "./sangha-i18n";
import { sanghaStore, onReturn } from "./sangha-store";
import { okv, type Result } from "./sangha-supabase";
import { apiPlacesNear, apiPlace, type PlaceCard, type PlaceKind } from "./sangha-api";
import { SANGHA_ME } from "./sangha-me";

export const PLACE_KINDS: { value: PlaceKind; key: string }[] = [
  { value: "temple", key: "sangha.places.kind.temple" },
  { value: "gosala", key: "sangha.places.kind.gosala" },
  { value: "purohit", key: "sangha.places.kind.purohit" },
];

const near = sanghaStore<PlaceCard[]>("sangha-places-near", [], (v) => Array.isArray(v));
let currentKind: PlaceKind | null = null;

export const SANGHA_PLACES = {
  near(): PlaceCard[] { return near.get(); },
  one(id: string): PlaceCard | undefined { return near.get().find((p) => p.id === id); },
  async refresh(kind: PlaceKind | null = currentKind): Promise<Result> {
    currentKind = kind;
    const { lat, lon } = SANGHA_ME.pos();
    const r = await apiPlacesNear(lat, lon, 30, kind);
    if (!r.ok) return r;
    /* a reply for an older filter must not overwrite the list the person is now looking at */
    if (kind !== currentKind) return okv(undefined);
    near.set(r.data);
    return okv(undefined);
  },
  async fetchOne(id: string): Promise<Result<PlaceCard>> {
    const r = await apiPlace(id);
    if (!r.ok) return r;
    const got = r.data;
    /* the cache keeps the km the near call computed; the single read has none */
    near.patch((list) => list.some((p) => p.id === id) ? list.map((p) => (p.id === id ? { ...got, km: p.km } : p)) : list);
    return r;
  },
  subscribe(fn: () => void): () => void { return near.subscribe(fn); },
};

onReturn(() => { void SANGHA_PLACES.refresh(currentKind); });

SANGHA_L.add({
  "sangha.places.title": { roman: "Places", deva: "स्थान", telugu: "స్థలాలు" },
  "sangha.places.kind.all": { roman: "All", deva: "सभी", telugu: "అన్నీ" },
  "sangha.places.kind.temple": { roman: "Temple", deva: "मन्दिर", telugu: "దేవాలయం" },
  "sangha.places.kind.gosala": { roman: "Gośālā", deva: "गोशाला", telugu: "గోశాల" },
  "sangha.places.kind.purohit": { roman: "Purohit", deva: "पुरोहित", telugu: "పురోహితులు" },
  "sangha.places.kind.temple.plural": { roman: "temple", deva: "मन्दिर", telugu: "దేవాలయం" },
  "sangha.places.kind.gosala.plural": { roman: "gośālā", deva: "गोशाला", telugu: "గోశాల" },
  "sangha.places.kind.purohit.plural": { roman: "purohit", deva: "पुरोहित", telugu: "పురోహితులు" },
  "sangha.places.kind.all.plural": { roman: "place", deva: "स्थान", telugu: "స్థలం" },
  "sangha.places.search": { roman: "Search by name", deva: "नाम से खोजें", telugu: "పేరుతో వెతకండి" },
  "sangha.places.noresults": { roman: "Nothing by that name is listed.", deva: "इस नाम का कुछ सूचीबद्ध नहीं है।", telugu: "ఆ పేరుతో ఏదీ నమోదు కాలేదు." },
  "sangha.places.empty": { roman: "No {kind} is listed near you yet. Add one you know.", deva: "आपके पास अभी कोई {kind} सूचीबद्ध नहीं है। जिसे आप जानते हैं, उसे जोड़ें।", telugu: "మీ దగ్గర ఇంకా ఏ {kind} నమోదు కాలేదు. మీకు తెలిసిన దాన్ని చేర్చండి." },
  "sangha.places.add": { roman: "Add a place", deva: "स्थान जोड़ें", telugu: "స్థలం చేర్చండి" },
  "sangha.places.edit": { roman: "Edit this listing", deva: "यह प्रविष्टि बदलें", telugu: "ఈ నమోదును మార్చండి" },
  "sangha.places.editsheet": { roman: "Change the listing", deva: "प्रविष्टि बदलें", telugu: "నమోదును మార్చండి" },
  "sangha.places.reviews": { roman: "{reviews} reviews", deva: "{reviews} समीक्षाएँ", telugu: "{reviews} సమీక్షలు" },
  "sangha.places.onereview": { roman: "1 review", deva: "1 समीक्षा", telugu: "1 సమీక్ష" },
  "sangha.places.noreviews": { roman: "No reviews yet", deva: "अभी कोई समीक्षा नहीं", telugu: "ఇంకా సమీక్షలు లేవు" },
  "sangha.places.hascircle": { roman: "Has a circle", deva: "मण्डल है", telugu: "మండలం ఉంది" },
  "sangha.places.opencircle": { roman: "Open the circle", deva: "मण्डल खोलें", telugu: "మండలాన్ని తెరవండి" },
  "sangha.places.startcircle": { roman: "Start a circle for this place", deva: "इस स्थान के लिए मण्डल शुरू करें", telugu: "ఈ స్థలానికి మండలం ప్రారంభించండి" },
  "sangha.places.deity": { roman: "Deity", deva: "देवता", telugu: "దేవత" },
  "sangha.places.about": { roman: "About", deva: "परिचय", telugu: "వివరాలు" },
  "sangha.places.address": { roman: "Address", deva: "पता", telugu: "చిరునామా" },
  "sangha.places.link": { roman: "Website", deva: "वेबसाइट", telugu: "వెబ్‌సైట్" },
  "sangha.places.phone": { roman: "Phone", deva: "फ़ोन", telugu: "ఫోన్" },
  "sangha.places.call": { roman: "Call", deva: "कॉल करें", telugu: "కాల్ చేయండి" },
  "sangha.places.listedby": { roman: "Listed by a member, not by the purohit.", deva: "यह प्रविष्टि एक सदस्य ने की है, पुरोहित ने नहीं।", telugu: "ఈ నమోదు ఒక సభ్యులు చేసినది, పురోహితులు కాదు." },
  "sangha.places.sittings": { roman: "Sittings here", deva: "यहाँ की बैठकें", telugu: "ఇక్కడి సమావేశాలు" },
  "sangha.places.events": { roman: "Events here", deva: "यहाँ के कार्यक्रम", telugu: "ఇక్కడి కార్యక్రమాలు" },
  "sangha.places.postevent": { roman: "Post an event here", deva: "यहाँ कार्यक्रम डालें", telugu: "ఇక్కడ కార్యక్రమం పెట్టండి" },
  "sangha.places.nosittings": { roman: "No sitting is planned here.", deva: "यहाँ कोई बैठक तय नहीं है।", telugu: "ఇక్కడ ఏ సమావేశమూ నిర్ణయించబడలేదు." },
  "sangha.places.noevents": { roman: "No event is on the board for this place.", deva: "इस स्थान के लिए कोई कार्यक्रम नहीं है।", telugu: "ఈ స్థలానికి ఏ కార్యక్రమమూ లేదు." },
  "sangha.places.notfound": { roman: "This place was not found. It may have been removed.", deva: "यह स्थान नहीं मिला। शायद इसे हटा दिया गया है।", telugu: "ఈ స్థలం దొరకలేదు. బహుశా తొలగించబడి ఉండవచ్చు." },
  /* the add and edit sheet */
  "sangha.places.new.kind": { roman: "What is it", deva: "यह क्या है", telugu: "ఇది ఏమిటి" },
  "sangha.places.new.name": { roman: "Name", deva: "नाम", telugu: "పేరు" },
  "sangha.places.new.name.hint": { roman: "As people know it", deva: "जैसे लोग इसे जानते हैं", telugu: "ప్రజలు దీన్ని ఎలా పిలుస్తారో అలా" },
  "sangha.places.new.deity": { roman: "Deity", deva: "देवता", telugu: "దేవత" },
  "sangha.places.new.deity.hint": { roman: "The main deity of the temple", deva: "मन्दिर के मुख्य देवता", telugu: "దేవాలయపు ప్రధాన దేవత" },
  "sangha.places.new.about": { roman: "About", deva: "परिचय", telugu: "వివరాలు" },
  "sangha.places.new.about.note": { roman: "Timings, and for a purohit the languages and rites served, go here.", deva: "समय, और पुरोहित के लिए भाषाएँ और कराए जाने वाले कर्म, यहाँ लिखें।", telugu: "సమయాలు, పురోహితులకైతే భాషలు మరియు చేయించే కర్మలు ఇక్కడ రాయండి." },
  "sangha.places.new.address": { roman: "Address", deva: "पता", telugu: "చిరునామా" },
  "sangha.places.new.address.note": { roman: "In words, as you would tell a friend the way.", deva: "शब्दों में, जैसे किसी मित्र को रास्ता बताते हैं।", telugu: "మాటల్లో, స్నేహితునికి దారి చెప్పినట్టు." },
  "sangha.places.new.phone": { roman: "Phone", deva: "फ़ोन", telugu: "ఫోన్" },
  "sangha.places.new.phone.note": { roman: "Shown only to signed-in members of the Sangha.", deva: "केवल सङ्घ के साइन-इन किए हुए सदस्यों को दिखेगा।", telugu: "సంఘంలో సైన్ ఇన్ అయిన సభ్యులకు మాత్రమే కనిపిస్తుంది." },
  "sangha.places.new.link": { roman: "Website", deva: "वेबसाइट", telugu: "వెబ్‌సైట్" },
  "sangha.places.new.link.note": { roman: "An https address, if there is one.", deva: "यदि हो तो https पता।", telugu: "ఉంటే https చిరునామా." },
  "sangha.places.new.town": { roman: "Town", deva: "नगर", telugu: "ఊరు" },
  "sangha.places.new.town.pick": { roman: "Choose a town", deva: "नगर चुनें", telugu: "ఊరు ఎంచుకోండి" },
  "sangha.places.new.add": { roman: "Add", deva: "जोड़ें", telugu: "చేర్చు" },
  "sangha.places.new.saving": { roman: "Saving…", deva: "सहेजा जा रहा है…", telugu: "భద్రపరుస్తున్నాం…" },
  "sangha.places.new.needname": { roman: "Give the place a name.", deva: "स्थान का नाम लिखें।", telugu: "స్థలానికి పేరు ఇవ్వండి." },
  "sangha.places.new.needtown": { roman: "Choose the town it is in.", deva: "यह जिस नगर में है, वह चुनें।", telugu: "అది ఉన్న ఊరు ఎంచుకోండి." },
  "sangha.places.new.badlink": { roman: "The website should begin with https://", deva: "वेबसाइट https:// से शुरू होनी चाहिए", telugu: "వెబ్‌సైట్ https:// తో మొదలవ్వాలి" },
  /* the pick sheet */
  "sangha.places.pick.title": { roman: "Choose a place", deva: "स्थान चुनें", telugu: "స్థలం ఎంచుకోండి" },
  "sangha.places.pick.near": { roman: "Near you", deva: "आपके पास", telugu: "మీ దగ్గర" },
  "sangha.places.pick.found": { roman: "Found", deva: "मिले", telugu: "దొరికినవి" },
  "sangha.places.pick.empty": { roman: "Nothing is listed near you yet.", deva: "आपके पास अभी कुछ सूचीबद्ध नहीं है।", telugu: "మీ దగ్గర ఇంకా ఏదీ నమోదు కాలేదు." },
  "sangha.places.pick.footer": { roman: "Not listed? Add it under Places first.", deva: "सूची में नहीं है? पहले इसे स्थान में जोड़ें।", telugu: "జాబితాలో లేదా? ముందు స్థలాలలో చేర్చండి." },
  /* reviews */
  "sangha.reviews.title": { roman: "Reviews", deva: "समीक्षाएँ", telugu: "సమీక్షలు" },
  "sangha.reviews.write": { roman: "Write a review", deva: "समीक्षा लिखें", telugu: "సమీక్ష రాయండి" },
  "sangha.reviews.change": { roman: "Change my review", deva: "मेरी समीक्षा बदलें", telugu: "నా సమీక్ష మార్చండి" },
  "sangha.reviews.empty": { roman: "Nobody has written about this place yet.", deva: "इस स्थान के बारे में अभी किसी ने नहीं लिखा।", telugu: "ఈ స్థలం గురించి ఇంకా ఎవరూ రాయలేదు." },
  "sangha.reviews.rating": { roman: "Your rating", deva: "आपका मूल्यांकन", telugu: "మీ రేటింగ్" },
  "sangha.reviews.body": { roman: "A few words", deva: "कुछ शब्द", telugu: "కొన్ని మాటలు" },
  "sangha.reviews.named": { roman: "Your name will be shown with this review.", deva: "इस समीक्षा के साथ आपका नाम दिखेगा।", telugu: "ఈ సమీక్షతో పాటు మీ పేరు కనిపిస్తుంది." },
  "sangha.reviews.service": { roman: "A review is for a service you received, not for what you have heard.", deva: "समीक्षा उस सेवा के लिए है जो आपने पाई, सुनी-सुनाई बात के लिए नहीं।", telugu: "సమీక్ష మీరు పొందిన సేవ గురించి, విన్న మాటల గురించి కాదు." },
  "sangha.reviews.needstars": { roman: "Choose the stars first.", deva: "पहले तारे चुनें।", telugu: "ముందు నక్షత్రాలు ఎంచుకోండి." },
  "sangha.reviews.edit": { roman: "Edit", deva: "बदलें", telugu: "మార్చు" },
  "sangha.reviews.delete": { roman: "Delete", deva: "हटाएँ", telugu: "తొలగించు" },
  "sangha.reviews.stars": { roman: "{n} of 5", deva: "5 में से {n}", telugu: "5 లో {n}" },
  /* reports and hiding */
  "sangha.report.row": { roman: "Report this", deva: "इसकी शिकायत करें", telugu: "దీని గురించి ఫిర్యాదు చేయండి" },
  "sangha.report.title": { roman: "Report", deva: "शिकायत", telugu: "ఫిర్యాదు" },
  "sangha.report.what": { roman: "What is wrong, in a few words.", deva: "क्या गलत है, कुछ शब्दों में।", telugu: "ఏమి తప్పు ఉందో కొన్ని మాటల్లో." },
  "sangha.report.send": { roman: "Send", deva: "भेजें", telugu: "పంపు" },
  "sangha.report.sending": { roman: "Sending…", deva: "भेजा जा रहा है…", telugu: "పంపుతున్నాం…" },
  "sangha.report.thanks": { roman: "Thank you. An admin will look at it.", deva: "धन्यवाद। एक प्रबंधक इसे देखेंगे।", telugu: "ధన్యవాదాలు. ఒక నిర్వాహకులు దీన్ని చూస్తారు." },
  "sangha.report.needreason": { roman: "Say in a few words what is wrong.", deva: "कुछ शब्दों में बताएँ कि क्या गलत है।", telugu: "ఏమి తప్పు ఉందో కొన్ని మాటల్లో చెప్పండి." },
  "sangha.report.hide": { roman: "Hide from everyone", deva: "सबसे छिपाएँ", telugu: "అందరి నుండి దాచండి" },
  "sangha.report.show": { roman: "Show again", deva: "फिर दिखाएँ", telugu: "మళ్ళీ చూపించండి" },
  "sangha.report.adminonly": { roman: "Admins only. Every hide is logged.", deva: "केवल प्रबंधकों के लिए। हर छिपाना दर्ज होता है।", telugu: "నిర్వాహకులకు మాత్రమే. ప్రతి దాచడం నమోదవుతుంది." },
});
