/* ============================================================
   SANGHA — interface strings
   Every user-visible string is a triple: English (roman), Hindi (deva),
   Telugu. Feature modules register their own keys at load with add().
   t() reads nothing from the DOM; the language is always passed in.
   ============================================================ */
export type Lang = "roman" | "deva" | "telugu";
export type Triple = { roman: string; deva: string; telugu: string };

const TABLE: Record<string, Triple> = {};

export const SANGHA_L = {
  t(key: string, lang: Lang): string {
    const o = TABLE[key];
    if (!o) return key;
    return o[lang] || o.roman || key;
  },
  tf(key: string, lang: Lang, vars: Record<string, string | number>): string {
    return SANGHA_L.t(key, lang).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  },
  font(lang: Lang): string {
    return lang === "telugu" ? "var(--font-telugu)" : lang === "deva" ? "var(--font-deva)" : "var(--font-display)";
  },
  add(dict: Record<string, Triple>): void {
    Object.assign(TABLE, dict);
  },
  langs: [
    { value: "roman" as Lang, label: "English" },
    { value: "deva" as Lang, label: "हिन्दी" },
    { value: "telugu" as Lang, label: "తెలుగు" },
  ],
};

SANGHA_L.add({
  "sangha.brand": { roman: "Sangha", deva: "सङ्घ", telugu: "సంఘ" },
  "sangha.tab.home": { roman: "Home", deva: "घर", telugu: "ఇల్లు" },
  "sangha.tab.circles": { roman: "Circles", deva: "मण्डल", telugu: "మండలాలు" },
  "sangha.tab.events": { roman: "Events", deva: "कार्यक्रम", telugu: "కార్యక్రమాలు" },
  "sangha.tab.places": { roman: "Places", deva: "स्थान", telugu: "స్థలాలు" },
  "sangha.tab.me": { roman: "Me", deva: "मैं", telugu: "నేను" },
  "sangha.back": { roman: "Back", deva: "वापस", telugu: "వెనుకకు" },
  "sangha.onemoment": { roman: "One moment…", deva: "एक क्षण…", telugu: "ఒక్క క్షణం…" },
  "sangha.save": { roman: "Save", deva: "सहेजें", telugu: "భద్రపరచు" },
  "sangha.cancel": { roman: "Cancel", deva: "रद्द करें", telugu: "రద్దు చేయి" },
  "sangha.close": { roman: "Close", deva: "बंद करें", telugu: "మూసివేయి" },
  "sangha.done": { roman: "Done", deva: "हो गया", telugu: "అయింది" },
  "sangha.confirm": { roman: "Tap again to confirm", deva: "पक्का करने के लिए फिर दबाएँ", telugu: "నిర్ధారించడానికి మళ్ళీ నొక్కండి" },
  "sangha.online": { roman: "Online", deva: "ऑनलाइन", telugu: "ఆన్‌లైన్" },
  "sangha.km": { roman: "{km} km", deva: "{km} कि.मी.", telugu: "{km} కి.మీ." },
  "sangha.former": { roman: "A former member", deva: "एक पूर्व सदस्य", telugu: "ఒక మాజీ సభ్యులు" },
  "sangha.hidden": { roman: "Hidden", deva: "छिपाया गया", telugu: "దాచబడింది" },
  "sangha.stopped": { roman: "This screen stopped.", deva: "यह स्क्रीन रुक गई।", telugu: "ఈ తెర ఆగిపోయింది." },
  "sangha.openagain": { roman: "Open again", deva: "फिर खोलें", telugu: "మళ్ళీ తెరవండి" },
  "sangha.err.notfound": { roman: "This could not be found.", deva: "यह नहीं मिल सका।", telugu: "ఇది దొరకలేదు." },
  "sangha.err.offline": { roman: "The server could not be reached.", deva: "सर्वर तक पहुँचा नहीं जा सका।", telugu: "సర్వర్‌ను చేరుకోలేకపోయాము." },
  "sangha.err.generic": { roman: "Something went wrong.", deva: "कुछ गड़बड़ हो गई।", telugu: "ఏదో పొరపాటు జరిగింది." },
  "sangha.err.name": { roman: "This name cannot be used. Please choose another.", deva: "यह नाम नहीं रखा जा सकता। कृपया दूसरा चुनें।", telugu: "ఈ పేరు ఉపయోగించలేము. దయచేసి మరొకటి ఎంచుకోండి." },
  "sangha.err.retry": { roman: "Try again", deva: "फिर कोशिश करें", telugu: "మళ్ళీ ప్రయత్నించండి" },
  "sangha.notfound": { roman: "This was not found. It may have been removed.", deva: "यह नहीं मिला। शायद इसे हटा दिया गया है।", telugu: "ఇది దొరకలేదు. బహుశా తొలగించబడి ఉండవచ్చు." },
  "sangha.mode.in_person": { roman: "In person", deva: "प्रत्यक्ष", telugu: "ప్రత్యక్షంగా" },
  "sangha.mode.online": { roman: "Online", deva: "ऑनलाइन", telugu: "ఆన్‌లైన్" },
  "sangha.mode.both": { roman: "In person and online", deva: "प्रत्यक्ष और ऑनलाइन", telugu: "ప్రత్యక్షంగా మరియు ఆన్‌లైన్" },
  "sangha.notyet": { roman: "This screen is being built.", deva: "यह स्क्रीन बन रही है।", telugu: "ఈ తెర నిర్మాణంలో ఉంది." },
  "sangha.signin": { roman: "Sign in", deva: "साइन इन", telugu: "సైన్ ఇన్" },
  "sangha.join": { roman: "Join", deva: "जुड़ें", telugu: "చేరండి" },
});
