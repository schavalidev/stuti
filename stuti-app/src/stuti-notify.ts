import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import { STUTI } from "./stuti-data";
import { STUTI_CUES } from "./stuti-cues";
import { STUTI_L } from "./stuti-i18n";
import { journal } from "./stuti-journal";
import { STUTI_NUDGE } from "./stuti-nudge";
import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";
import { STUTI_PREFS } from "./stuti-prefs";
import { STUTI_SANDHYA } from "./stuti-sandhya-core";
import { STUTI_LOC } from "./stuti-store";
import { STUTI_PUSH } from "./stuti-push";
import { STUTI_TITHIS } from "./stuti-tithis-core";

/* ============================================================
   STUTI — the bell the phone rings
   Hand-authored; not part of the port.

   The prototype rings its bells with `new Notification(...)` from the
   page, which is honest on a desktop browser and useless everywhere the
   app actually lives: the Android WebView has no Notification
   constructor at all, so on the phone every cue was computed, found due,
   and then dropped on the floor. The reminder sheet, reading the same
   unsupported answer, told the reciter their bells were on.

   So the phone hands its cues to the OS instead. Nothing about *what* is
   due is reckoned here — STUTI_CUES still answers that and STUTI_NUDGE
   still words it, exactly as the page and a future server would; this
   file only walks the next few days, asks for each day's cues, and lays
   them in Android's own alarm table. Which means they arrive with the
   app closed, and survive a reboot.

   The horizon is a week, re-laid every time the app is opened. A cue
   cannot be computed on a phone that never opens Stuti — sunrise moves,
   vows fall due, the digest names a hymn — so a week of silence is the
   honest limit rather than a repeating alarm with a body that slowly
   stops being true.

   While this owns delivery the page timer must stand down, or a reciter
   with Stuti open at 6am hears the same cue twice. STUTI_NUDGE asks
   window.STUTI_NATIVE_CUES before it posts; the seam that teaches it to
   is tools/codemod/fix-notify-seam.mjs.
   ============================================================ */

const DAY = 86400000;
const HORIZON = 7;          /* days laid out ahead */
const CHANNEL = "stuti-cues";

const native = () => Capacitor.isNativePlatform();

/* Capacitor answers permission asynchronously; the reminder sheet asks
   synchronously, mid-render. So the answer is cached, refreshed at start
   and after every request. */
let perm: string = "prompt";
let laying = false;

/* Exact alarms are a second permission, and Android 12 onwards does not
   grant it with the notification one. The plugin's default is to schedule
   exact, and when it may not, `schedule()` opens the system "Alarms &
   reminders" screen itself — which on app open throws the reciter out of
   Stuti into Android's settings, unasked, every time the week is re-laid.
   So the week is laid inexact unless the permission is already held: a
   cue may then drift a few minutes in doze, which is the honest cost of
   not hijacking the screen. It is asked for once, in `ask()`, where the
   reciter is the one switching a bell on. */
const EXACT_ASKED = "stuti-cues-exact-asked";
let exact = "denied";
async function refreshExact() {
  if (Capacitor.getPlatform() !== "android") { exact = "granted"; return exact; }
  try { exact = (((await (LocalNotifications as any).checkExactNotificationSetting()) || {}).exact_alarm) || "denied"; }
  catch (e) { exact = "denied"; }
  return exact;
}

const lang = () => { try { return localStorage.getItem("stuti-lang") || "deva"; } catch (e) { return "deva"; } };

/* a stable positive 32-bit id for a cue on a day — the same cue re-laid on
   a later pass overwrites its own alarm instead of adding a second */
function slot(key: string) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 1) % 2000000000 || 1;
}

/* the words, taken from the same places the page takes them, so a cue that
   arrives from the OS — or from the push server, which sends these same words
   sealed (stuti-webpush.ts) — reads exactly like one that arrived from the tab.
   Each branch follows STUTI_NUDGE.post. The two in the middle were missing:
   a tarpaṇa bell fell through to the digest, found no items, and announced the
   daily pāṭha instead of the rite and its window. */
function words(cue: any) {
  const lg = lang(), L = STUTI_L, P = AKSHARA_PANCHANGA, SY = STUTI_SANDHYA;
  if (cue.kind === "sandhya") {
    const k = cue.kala;
    return {
      title: "Nityānuṣṭhānam · " + SY.name(k.label, lg),
      text: L.t("sandhyaNudge", lg) + " · " + P.fmtTime(((k.best.start % 1440) + 1440) % 1440) + " – " + P.fmtTime(((k.best.end % 1440) + 1440) % 1440),
      hymn: null as any,
    };
  }
  if (cue.kind === "mytithi") {
    /* the person is the title, as the page has it */
    const it = cue.item || (cue.items || [])[0] || {};
    const TT: any = STUTI_TITHIS, k = TT && TT.KINDS[it.tkind];
    const kl = k ? (lg === "telugu" ? k.label.tel : lg === "deva" ? k.label.deva : k.label.roman) : "";
    const locale = lg === "telugu" ? "te-IN" : lg === "deva" ? "hi-IN" : "en-IN";
    const when = it.away === 0 ? L.t("vrataToday", lg) : it.away === 1 ? L.t("vrataTomorrow", lg)
      : (it.date ? new Date(it.date).toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "short" }) + " · " + L.t("vrataInDays", lg).replace("{n}", it.away) : "");
    return { title: it.name || kl || "Nityānuṣṭhānam", text: kl + (when ? " · " + when : ""), hymn: null as any };
  }
  if (cue.kind === "dipa") {
    /* Kārtika: the lamp at dawn and at dusk, through the month */
    const T = { roman: "Kārtika Dīpam", deva: "कार्तिक दीप", telugu: "కార్తిక దీపం" }, X = cue.ref === "pratah" ? { roman: "Light the lamp before sunrise.", deva: "सूर्योदय से पहले दीप जलाएँ।", telugu: "సూర్యోదయానికి ముందు దీపం వెలిగించండి." } : { roman: "Light the lamp after sunset.", deva: "सूर्यास्त के बाद दीप जलाएँ।", telugu: "సూర్యాస్తమయం తర్వాత దీపం వెలిగించండి." };
    return { title: (lg === "telugu" ? T.telugu : lg === "deva" ? T.deva : T.roman), text: (lg === "telugu" ? X.telugu : lg === "deva" ? X.deva : X.roman), hymn: null as any };
  }
  if (cue.kind === "tarpana") {
    /* the rite and its window in one line — what to do, and by when */
    const rt = cue.rite || {}, nm = rt.name || {};
    const KALA: any = { aparahna: { roman: "Aparāhṇa", deva: "अपराह्ण", telugu: "అపరాహ్ణం" },
                        madhyahna: { roman: "Madhyāhna", deva: "मध्याह्न", telugu: "మధ్యాహ్నం" },
                        arunodaya: { roman: "Before sunrise", deva: "अरुणोदय", telugu: "అరుణోదయం" } };
    const k = KALA[rt.kala] || KALA.aparahna, w = cue.window;
    return {
      title: (lg === "telugu" ? (nm.tel || nm.roman) : lg === "deva" ? (nm.deva || nm.roman) : nm.roman) || "Nityānuṣṭhānam",
      text: (lg === "telugu" ? k.telugu : lg === "deva" ? k.deva : k.roman) + (w ? " · " + P.fmtTime(w.start) + " – " + P.fmtTime(w.end) : ""),
      hymn: null as any,
    };
  }
  const parts = STUTI_NUDGE.digestParts(cue.items, lg);
  const one = (cue.items || []).filter((x: any) => x.kind === "vow" || x.kind === "plan");
  if (parts.length) {
    return { title: "Nityānuṣṭhānam", text: parts.join(" · "), hymn: one.length === 1 ? STUTI.hymnById(one[0].hymn) || null : null };
  }
  const b = STUTI_NUDGE.body(lg);
  return { title: "Nityānuṣṭhānam", text: b.title + " — " + b.text, hymn: b.hymn };
}

/* every cue due between now and the horizon. STUTI_CUES.ring answers for
   the day it is handed, so the week is seven questions, de-duplicated by
   the cue's own id-and-day — sandhyā upcoming reaches into tomorrow and
   would otherwise be laid twice. */
function week() {
  const out: any[] = [], seen: Record<string, boolean> = {}, now = Date.now();
  for (let off = 0; off < HORIZON; off++) {
    const at = new Date(now + off * DAY);
    let cues: any[] = [];
    try { cues = STUTI_CUES.ring(STUTI_CUES.ctx(at)); } catch (e) { cues = []; }
    cues.forEach((c) => {
      const k = c.id + "|" + c.day;
      if (seen[k] || c.at.getTime() <= now) return;
      seen[k] = true;
      out.push(c);
    });
  }
  return out.sort((a, b) => a.at - b.at);
}

/* Android wants a channel before it will let a notification make a sound */
async function channel() {
  if (Capacitor.getPlatform() !== "android") return;
  try {
    await LocalNotifications.createChannel({
      id: CHANNEL, name: "Nityānuṣṭhānam", description: "Daily and sandhyā cues",
      importance: 4, visibility: 1, sound: undefined, vibration: true,
    } as any);
  } catch (e) {}
}

async function refresh() {
  try { perm = (await LocalNotifications.checkPermissions()).display; } catch (e) { perm = "denied"; }
  return perm;
}

/* asking is the reciter's own doing — the sheet calls this when a bell is
   switched on, never on load */
async function ask() {
  if (!native()) return "unsupported";
  try { perm = (await LocalNotifications.requestPermissions()).display; } catch (e) {}
  /* and, once, the alarm permission the junctures want — here and nowhere
     else, because here the reciter has just asked for the bell themselves */
  if (perm === "granted" && (await refreshExact()) !== "granted") {
    let asked = false; try { asked = localStorage.getItem(EXACT_ASKED) === "1"; } catch (e) {}
    if (!asked) {
      try { localStorage.setItem(EXACT_ASKED, "1"); } catch (e) {}
      try { await (LocalNotifications as any).changeExactNotificationSetting(); } catch (e) {}
      await refreshExact();
    }
  }
  lay();
  return perm;
}

/* clear what we laid before and lay the week again. Only ours are cancelled:
   getPending is filtered to the ids we would have minted. */
async function lay() {
  if (!native() || laying) return;
  if (perm !== "granted") return;
  laying = true;
  try {
    const cues = week();
    const wanted: Record<number, any> = {};
    cues.forEach((c) => { wanted[slot(c.id + "|" + c.day)] = c; });

    let pending: any[] = [];
    try { pending = ((await LocalNotifications.getPending()) || {}).notifications || []; } catch (e) {}
    const stale = pending.filter((n: any) => n.extra && n.extra.stuti && !wanted[n.id]).map((n: any) => ({ id: n.id }));
    if (stale.length) { try { await LocalNotifications.cancel({ notifications: stale }); } catch (e) {} }

    const held: Record<number, boolean> = {};
    pending.forEach((n: any) => { if (n.extra && n.extra.stuti) held[n.id] = true; });

    const fresh = cues
      .filter((c) => !held[slot(c.id + "|" + c.day)])
      .map((c) => {
        const w = words(c);
        return {
          id: slot(c.id + "|" + c.day),
          title: w.title,
          body: w.text,
          channelId: CHANNEL,
          schedule: { at: new Date(c.at), allowWhileIdle: true },
          /* never true unless the permission is already held: see refreshExact */
          isExactNotification: exact === "granted",
          extra: { stuti: 1, cue: c.id, day: c.day, hymn: w.hymn ? { id: w.hymn.id, deity: w.hymn.deity } : null },
        };
      });
    if (fresh.length) { try { await LocalNotifications.schedule({ notifications: fresh } as any); } catch (e) {} }
    /* the first night of this shipped, the journal could say the bells were
       permitted but not whether anything had been laid — which is the only
       question that matters when a reciter reports silence */
    try {
      const next = cues[0];
      journal("cues", "laid=" + fresh.length + " held=" + (cues.length - fresh.length) + " dropped=" + stale.length + " exact=" + exact
        + (next ? " next=" + next.id + "@" + new Date(next.at).toISOString() : " next=none"));
    } catch (e) {}
  } finally { laying = false; }
}

/* a tapped cue opens what it named */
function routing() {
  try {
    LocalNotifications.addListener("localNotificationActionPerformed", (ev: any) => {
      const h = ev && ev.notification && ev.notification.extra && ev.notification.extra.hymn;
      if (!h || !h.id || !h.deity) return;
      /* the shells listen for hashchange (tools/codemod/fix-deeplink-seam.mjs),
         and setting a hash to what it already says raises no event — which is
         exactly the case of the same hymn cued two mornings running */
      const to = "#reader/" + h.deity + "/" + h.id;
      try {
        if (location.hash === to) window.dispatchEvent(new Event("hashchange"));
        else location.hash = to;
      } catch (e) {}
    });
  } catch (e) {}
}

/* what STUTI_NUDGE and the reminder sheet see through the seam */
const owner = {
  supported: () => native(),
  permission: () => (perm === "prompt" || perm === "prompt-with-rationale" ? "default" : perm === "granted" ? "granted" : "denied"),
  ask: () => ask().then(() => owner.permission()),
  owns: () => native() && perm === "granted",
};

export async function installNotify() {
  if (!native()) return;
  (window as any).STUTI_NATIVE_CUES = owner;
  routing();
  await channel();
  await refresh();
  await refreshExact();
  lay();
  /* anything that changes what is due re-lays the week: the reminder sheet,
     a change of place, and every return to the app — which is also the only
     moment a phone that has been closed for days gets its horizon back */
  try { STUTI_PREFS.subscribe(() => lay()); } catch (e) {}
  try { STUTI_LOC.subscribe(() => lay()); } catch (e) {}
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh().then(refreshExact).then(lay); });
}

export const STUTI_NOTIFY = { installNotify, lay, ask, refresh, week, words, slot, permission: () => owner.permission(), available: native };

/* the web's own way of holding the week: a push subscription the server has
   accepted a lay for (stuti-webpush.ts notes it only then) */
const webOwns = () => { try { return !native() && STUTI_PUSH.subscribed(); } catch (e) { return false; } };

/* What the reminder sheet may honestly say once the OS holds the cues. The
   generated copy is written for the web — "only while the app is open in a
   tab", "the browser's settings" — and is simply untrue on a phone. Kept
   here rather than in stuti-i18n.ts, which the port overwrites. */
export function notifyNote(lang: string, perm: string) {
  if (!native()) {
    if (!webOwns() || perm !== "granted") return null;
    const w = {
      roman: "Cues are sent to this browser from Nityānuṣṭhānam's server, so they arrive with Nityānuṣṭhānam closed. The week ahead is sent again each time you open the app.",
      deva: "सूचनाएँ नित्यानुष्ठानम् के सर्वर से इस ब्राउज़र में आती हैं, इसलिए ऐप बंद होने पर भी आ जाती हैं। जब भी आप ऐप खोलते हैं, अगले हफ़्ते की सूचनाएँ फिर से भेज दी जाती हैं।",
      telugu: "గుర్తు చేసే సూచనలను మా సర్వర్ ఈ బ్రౌజర్‌కు పంపుతుంది, కాబట్టి యాప్ మూసి ఉన్నా అవి వస్తాయి. మీరు యాప్ తెరిచిన ప్రతిసారీ రాబోయే వారం సూచనలు మళ్లీ పంపుతాము.",
    };
    return lang === "telugu" ? w.telugu : lang === "roman" ? w.roman : w.deva;
  }
  const s = perm === "denied"
    ? {
        roman: "Notifications are turned off for Nityānuṣṭhānam. Allow them in the phone's settings, then reopen this panel.",
        deva: "नित्यानुष्ठानम् की सूचनाएँ बंद हैं। फ़ोन की सेटिंग्स में जाकर इन्हें चालू कीजिए, फिर यह पैनल दोबारा खोलिए।",
        telugu: "ఈ యాప్‌కు నోటిఫికేషన్‌లు ఆపి ఉన్నాయి. ఫోన్ సెట్టింగ్‌లలో వాటిని అనుమతించి, ఈ ప్యానెల్ మళ్లీ తెరవండి.",
      }
    : {
        roman: "Cues are handed to the phone, so they arrive with Nityānuṣṭhānam closed. The week ahead is laid out again each time you open the app.",
        deva: "सूचनाएँ फ़ोन को सौंप दी जाती हैं, इसलिए ऐप बंद होने पर भी आ जाती हैं। जब भी आप ऐप खोलते हैं, अगले हफ़्ते की सूचनाएँ फिर से तय हो जाती हैं।",
        telugu: "గుర్తు చేసే సూచనలను ఫోన్‌కే అప్పగిస్తాము, కాబట్టి యాప్ మూసి ఉన్నా అవి వస్తాయి. మీరు యాప్ తెరిచిన ప్రతిసారీ రాబోయే వారం సూచనలు మళ్లీ సిద్ధం చేస్తాము.",
      };
  return lang === "telugu" ? s.telugu : lang === "roman" ? s.roman : s.deva;
}

/* When a bell is switched on, say when it will actually ring. The sky plate
   promised "while Stuti is open", which the phone no longer needs — and said
   nothing about the case that brought this on: a sāyaṃ bell set at 6:52pm,
   two hours after that evening's window had opened, so the first cue it could
   possibly ring was the next day's. Nothing was broken and nothing was going
   to arrive, and the screen had no way to say so. */
export function cueNote(count: number, lead: number) {
  if ((!native() && !webOwns()) || !count) return null;
  const soon = week().filter((c: any) => c.kind === "sandhya")[0];
  if (!soon) return "Set — but nothing falls in the next week. Check the quiet hours, which may be swallowing every chosen juncture.";
  const at = new Date(soon.at), now = new Date();
  const sameDay = at.toDateString() === now.toDateString();
  const tomorrow = at.toDateString() === new Date(now.getTime() + 86400000).toDateString();
  const when = (sameDay ? "today" : tomorrow ? "tomorrow" : at.toLocaleDateString(undefined, { weekday: "long" }))
    + " " + at.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  const name = STUTI_SANDHYA.name(soon.kala.label, "roman");
  const opens = new Date(at.getTime() + lead * 60000);   // the cue is laid lead minutes before the window
  return "Next: " + name + ", " + when + (lead ? " (" + lead + " min before it opens at " + opens.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) + ")" : "")
    + ". Reminders arrive with Nityānuṣṭhānam closed.";
}

/* the sky plate's two refusals, which speak of browsers and sites */
export function cueRefusal(kind: "unsupported" | "denied") {
  if (!native()) return null;
  return kind === "denied"
    ? "Notifications are turned off for Nityānuṣṭhānam — allow them in the phone's settings to get sandhyā reminders."
    : "This device cannot post notifications.";
}
