import React from "react";
import { STUTI } from "./stuti-data";
import { STUTI_L } from "./stuti-i18n";
import { Icon } from "./stuti-icons";
import { VidhiJump } from "./stuti-vidhi-jump";
import BHAGAVATA_TITLES_JSON from "./stuti-bhagavata-titles.json";
const BHAGAVATA_TITLES = BHAGAVATA_TITLES_JSON as unknown as Record<string, string[]>;

/* ============================================================
   Hand-authored (tools/codemod/templates, restored by setup-entry.mjs;
   wired in by fix-parayana-seam.mjs). Never edit the copy in src/.

   A pārāyaṇa page names a long text but had no way into it: "To recite"
   opened the deity, and the Sundarakāṇḍas sit on Viṣṇu's shelf, not
   Hanumān's. This lists each pārāyaṇa's text in the order it is read,
   with the common cut into days as headings, and every row opens the
   reader on that text. Ids are resolved against the catalogue as it
   stands at run time: a text that is not in it is left out, never shown
   as a row that goes nowhere.

   The same lookup gives the Library's Rāmāyaṇam and Purāṇas cards a list
   to open: kāṇḍa → sargas, and Bhāgavata skandha → adhyāyas.
   ============================================================ */
type T3 = { roman: string; deva: string; tel: string };
const pick = (o: T3, lang: string) => (lang === "telugu" ? o.tel : lang === "deva" ? o.deva : o.roman);
const DEVA_DIG = "०१२३४५६७८९";
const num = (n: number | string, lang: string) => (lang === "deva" ? String(n).replace(/\d/g, (c) => DEVA_DIG[+c]) : String(n));
const pad = (n: number) => (n < 10 ? "0" + n : String(n));
const range = (a: number, b: number) => { const o: number[] = []; for (let i = a; i <= b; i++) o.push(i); return o; };

const LBL: Record<string, T3> = {
  soon: { roman: "Coming soon.", deva: "जल्द आ रहा है।", tel: "త్వరలో వస్తుంది." },
  inOrder: { roman: "The text, in order", deva: "पाठ, क्रम से", tel: "పాఠం, క్రమంగా" },
  day: { roman: "Day {n}", deva: "दिन {n}", tel: "{n}వ రోజు" },
  purvanga: { roman: "Before the reading", deva: "पाठ से पूर्व", tel: "పారాయణకు ముందు" },
  prathama: { roman: "Prathama carita", deva: "प्रथम चरित", tel: "ప్రథమ చరితం" },
  madhyama: { roman: "Madhyama carita", deva: "मध्यम चरित", tel: "మధ్యమ చరితం" },
  uttama: { roman: "Uttama carita", deva: "उत्तम चरित", tel: "ఉత్తమ చరితం" },
  uttaranga: { roman: "After the reading", deva: "पाठ के पश्चात्", tel: "పారాయణ తరువాత" },
  closing: { roman: "To close", deva: "समापन", tel: "ముగింపు" },
  kandas: { roman: "The kāṇḍas", deva: "काण्ड", tel: "కాండలు" },
  sargas: { roman: "{n} sargas", deva: "{n} सर्ग", tel: "{n} సర్గలు" },
  bhagavata: { roman: "Śrīmad Bhāgavata — the skandhas", deva: "श्रीमद्भागवत — स्कन्ध", tel: "శ్రీమద్భాగవతం — స్కంధాలు" },
  skandha: { roman: "Skandha {n}", deva: "स्कन्ध {n}", tel: "{n}వ స్కంధం" },
  adhyayas: { roman: "{n} adhyāyas", deva: "{n} अध्याय", tel: "{n} అధ్యాయాలు" },
  ramayanam: { roman: "Śrīmad Vālmīki Rāmāyaṇa", deva: "श्रीमद्वाल्मीकि रामायण", tel: "శ్రీమద్వాల్మీకి రామాయణం" },
  ramayanamSub: { roman: "Vālmīki — the kāṇḍas, sarga by sarga", deva: "वाल्मीकि — काण्ड, सर्ग क्रम से", tel: "వాల్మీకి — కాండలు, సర్గల క్రమంలో" },
  puranasSub: { roman: "Sundarakāṇḍa, Bhāgavata, Devī Māhātmyam and more", deva: "सुन्दरकाण्ड, भागवत, देवी माहात्म्य आदि", tel: "సుందరకాండ, భాగవతం, దేవీ మాహాత్మ్యం మొదలైనవి" },
  puranas: { roman: "Pārāyaṇam", deva: "पारायण", tel: "పారాయణం" },
};
const lbl = (k: string, lang: string, n?: number | string) => pick(LBL[k], lang).replace("{n}", n == null ? "" : num(n, lang));

const KANDAS: { key: string; name: T3 }[] = [
  { key: "balakanda", name: { roman: "Bālakāṇḍa", deva: "बालकाण्ड", tel: "బాలకాండ" } },
  { key: "ayodhyakanda", name: { roman: "Ayodhyākāṇḍa", deva: "अयोध्याकाण्ड", tel: "అయోధ్యాకాండ" } },
  { key: "aranyakanda", name: { roman: "Araṇyakāṇḍa", deva: "अरण्यकाण्ड", tel: "అరణ్యకాండ" } },
  { key: "kishkindhakanda", name: { roman: "Kiṣkindhākāṇḍa", deva: "किष्किन्धाकाण्ड", tel: "కిష్కింధాకాండ" } },
  { key: "sundarakanda", name: { roman: "Sundarakāṇḍa", deva: "सुन्दरकाण्ड", tel: "సుందరకాండ" } },
  { key: "yuddhakanda", name: { roman: "Yuddhakāṇḍa", deva: "युद्धकाण्ड", tel: "యుద్ధకాండ" } },
  { key: "uttarakanda", name: { roman: "Uttarakāṇḍa", deva: "उत्तरकाण्ड", tel: "ఉత్తరకాండ" } },
];

/* ---- the catalogue, as it stands ---- */
function byCorpus(): Map<string, any> {
  const S: any = STUTI, m = new Map<string, any>();
  (S.hymns || []).forEach((h: any) => { if (h.corpus && !m.has(h.corpus)) m.set(h.corpus, h); });
  return m;
}
const corpusIds = (m: Map<string, any>, prefix: string) => Array.from(m.keys()).filter((k) => k.startsWith(prefix)).sort();
/* a bundled text, found by its shelf and a title pattern (the bundled ids are
   generated from titles, so the pattern is the steadier handle) */
function bundled(deity: string, re: RegExp, not?: RegExp) {
  const S: any = STUTI;
  return (S.hymns || []).find((h: any) => h.deity === deity && re.test(h.title || "") && !(not && not.test(h.title || "")) && ((h.verses && h.verses.length) || h.corpus)) || null;
}

/* re-read when the fetched catalogue arrives (stuti-corpus.ts dispatches it) */
function useCatalogueTick() {
  const [t, setT] = React.useState(0);
  React.useEffect(() => {
    const on = () => setT((n) => n + 1);
    window.addEventListener("stuti-corpus-index", on);
    return () => window.removeEventListener("stuti-corpus-index", on);
  }, []);
  return t;
}

type Item = { head: string } | { h: any; no: string };

/* the text's own title, less the work's name it repeats on every row */
function rowTitle(h: any, lang: string) {
  /* a Bhāgavata chapter's Telugu and Devanāgarī titles are only the print's
     chapter name; its row shows the description, as the Latin row does */
  const bh = /^vishnu\/bhagavata\/(\d{4})$/.exec(h.corpus || "");
  const d = bh && BHAGAVATA_TITLES[bh[1]];
  if (d && lang === "telugu") return d[0];
  if (d && lang === "deva") return d[1];
  const t = String(STUTI_L.hymnTitle(h, lang) || "");
  /* compact: the row already carries its number and sits under its book, so only the
     chapter's own name is shown — the last part after " — ", " – ", ": " or " · ",
     unless that part is only a number or a description (user, 30 Dec 2026) */
  /* a Rāmāyaṇa sarga sits under its kāṇḍa already: "శ్రీమద్వాల్మీకీయరామాయణే బాలకాండే ప్రథమః సర్గః" shows only "ప్రథమః సర్గః" (user, 31 Dec 2026) */
  let best = t.replace(/^(?:శ్రీమద్వాల్మీక(?:ీయ|ి)\s*రామాయణ(?:ే|మునందు)|श्रीमद्वाल्मीकीय\s*रामायणे)\s+\S+\s+/, "");
  if (best !== t && !/sundarakanda/.test(String(h.corpus || ""))) return best.split(/\s+[–—]\s+/)[0];
  /* a Mānasa portion: only "దోహా ౧–౫", the work, sopāna and kāṇḍa dropped (user, 31 Dec 2026) */
  const dh = /(?:^|[–—]\s*)((?:దోహా|दोहा|Dohā)\s.*)$/.exec(best);
  if (dh) { const kk = /((?:కిష్కింధా?కాండ|किष्किन्धाकाण्ड|Kiṣkindhākāṇḍa)\s*[–—]\s*)/.exec(best); return kk ? best.slice(kk.index) : dh[1]; }
  /* "పారాయణ-విధి (శ్రీరామచరితమానస – …)": the bracket is the work's name; the row shows only what comes before it */
  const pv = /^([^(]+?)\s*\([^)]*\)\s*$/.exec(best);
  if (pv && /[–—]/.test(best.slice(pv[1].length))) return pv[1];
  for (const sep of [" — ", " – ", ": ", " · "]) {
    const i = best.lastIndexOf(sep);
    if (i <= 0) continue;
    const tail = best.slice(i + sep.length).trim();
    if (!tail || /^[a-z]/.test(tail) || /^[\d\s.–-]+$/.test(tail) || /^(?:దోహా|दोहा|Dohā)/.test(tail)) continue;
    best = tail;
  }
  return best;
}

function orderFor(id: string, lang: string): Item[] {
  const m = byCorpus(), out: Item[] = [];
  const add = (cid: string, no: string) => { const h = m.get(cid); if (h) out.push({ h, no }); };
  const head = (s: string) => out.push({ head: s });
  if (id === "sundarakanda") {
    const cuts = [[1, 5], [6, 12], [13, 21], [22, 28], [29, 36], [37, 43], [44, 51], [52, 60], [61, 68]];
    cuts.forEach(([a, b], i) => { head(lbl("day", lang, i + 1)); range(a, b).forEach((n) => add("rama/valmiki_sundarakanda/" + pad(n), num(n, lang))); });
  } else if (id === "manasa-sundarkand") {
    /* the order of the Gītā Press Sundarkāṇḍ (code 1349), ruled S114: Jānakīnātha
       āratī (p. 4), vidhi (5–8), the kāṇḍa, Cālīsā (119–123), Saṅkaṭamocana
       aṣṭak (123–126), Hanumān and Rāmāyaṇa āratīs (127), Rāma Stuti (128) */
    add("rama/25", "");
    add("rama/sundarkand/00_parayana_vidhi", "");
    add("rama/sundarkand/00", num(0, lang));
    range(1, 12).forEach((n) => add("rama/sundarkand/" + pad(n), num(n, lang)));
    const c = m.get("hanuman/32") || bundled("hanuman", /c[aā]l[iī]s[aā]/i, /awadhi/i) || m.get("hanuman/02");
    if (c) out.push({ h: c, no: "" });
    ["hanuman/29", "hanuman/30", "rama/24", "rama/27"].forEach((k) => add(k, ""));
  } else if (id === "valmiki-ramayana-parayana") {
    /* no division into days is printed (S114): kāṇḍa by kāṇḍa, after the
       print's own pāṭhavidhi (vol. 1 pp. 25–30, S130) */
    add("rama/valmiki/00", "");
    KANDAS.forEach((k) => {
      const ids = corpusIds(m, "rama/valmiki_" + k.key + "/").filter((c) => /\/\d+$/.test(c));
      if (!ids.length) return;
      head(pick(k.name, lang));
      ids.forEach((c) => add(c, num(+c.split("/").pop()!, lang)));
    });
  } else if (id === "narayaniyam-parayana") {
    range(1, 100).forEach((n) => add("vishnu/narayaniyam/" + (n < 10 ? "00" : n < 100 ? "0" : "") + n, num(n, lang)));
  } else if (id === "gurucaritam-saptaha") {
    /* the edition's own saptāha: each day opens with the Śrīgurustuti */
    const g = "dattatreya/dvisahasri_gurucaritra/";
    [[1, 4], [5, 9], [10, 14], [15, 17], [18, 19], [20, 21], [22, 23]].forEach(([a, b], i) => {
      head(lbl("day", lang, i + 1));
      add(g + "00a_srigurustuti", "");
      range(a, b).forEach((n) => add(g + pad(n), num(n, lang)));
    });
    add(g + "24", ""); add(g + "25", "");
  } else if (id === "devi-mahatmyam") {
    head(lbl("purvanga", lang));
    ["devi/durga/05", "devi/durga/03", "devi/durga/04", "devi/durga/41"].forEach((c) => add(c, ""));
    head(lbl("prathama", lang)); add("devi/durga_saptashati/01", num(1, lang));
    head(lbl("madhyama", lang)); range(2, 4).forEach((n) => add("devi/durga_saptashati/" + pad(n), num(n, lang)));
    head(lbl("uttama", lang)); range(5, 13).forEach((n) => add("devi/durga_saptashati/" + pad(n), num(n, lang)));
    head(lbl("uttaranga", lang));
    ["devi/durga/42", "devi/durga/43"].forEach((c) => add(c, ""));
    range(14, 16).forEach((n) => add("devi/durga_saptashati/" + pad(n), ""));
  } else if (id === "bhagavata-saptaha") {
    /* the seven-day cut of the schedule: 1–2 · 3 · 4–5 · 6–7 · 8–9 ·
       10.1–49 (pūrva) · 10.50 to the end of 12 (uttara) */
    const ids = corpusIds(m, "vishnu/bhagavata/").filter((k) => /\/(0[1-9]|1[0-2])\d\d$/.test(k));
    const dayOf = (k: string) => {
      const s = +k.slice(-4, -2), a = +k.slice(-2);
      return s <= 2 ? 1 : s === 3 ? 2 : s <= 5 ? 3 : s <= 7 ? 4 : s <= 9 ? 5 : s === 10 && a <= 49 ? 6 : 7;
    };
    let cur = 0;
    ids.forEach((k) => {
      const d = dayOf(k);
      if (d !== cur) { cur = d; head(lbl("day", lang, d)); }
      add(k, num(+k.slice(-4, -2) + "." + +k.slice(-2), lang));
    });
  } else if (id === "bhagavad-gita") {
    range(1, 18).forEach((n) => add("bhagavadgita/" + pad(n), num(n, lang)));
  } else if (id === "vishnu-sahasranama-parayana") {
    const h = (STUTI as any).hymnById && (STUTI as any).hymnById("vishnu-visnu-sahasranama-stotram");
    if (h) out.push({ h, no: "" }); else add("vishnu/25", "");
  } else if (id === "lalita-parayana") {
    const h = bundled("devi", /lalit[aā]\s*sahasran[aā]ma\s*stotram/i);
    if (h) out.push({ h, no: "" }); else add("devi/lalita/36", "");
  } else if (id === "hanuman-chalisa-mandala") {
    const h = bundled("hanuman", /c[aā]l[iī]s[aā]/i, /awadhi/i);
    if (h) out.push({ h, no: "" }); else add("hanuman/02", "");
  } else if (id === "saundaryalahari-parayana") {
    add("devi/lalita/14", "");
  } else if (id === "saundaryalahari-parayana") {
    add("devi/lalita/14", "");
  } else if (id === "rudram-ekadasini") {
    /* written into the corpus 5 Dec 2026; listed here at last (user, 30 Dec 2026) */
    add("veda/taittiriya/08", ""); add("veda/taittiriya/09", "");
  }
  /* a day heading with nothing under it is dropped */
  return out.filter((it, i) => !("head" in it) || (out[i + 1] && !("head" in out[i + 1])));
}

function TextRows({ items, go, lang }: { items: Item[]; go: any; lang: string }) {
  const font = STUTI_L.font(lang);
  const open = (h: any) => go("reader", { hymn: h.id, deity: h.deity, from: "browse" });
  return (
    <div className="gs-ix par-flat">
      {items.map((it: any, i) =>
        "head" in it
          ? <div key={"h" + i} className="gs-sec" style={{ fontFamily: font }}>{it.head}</div>
          : (
            <div key={it.h.id} className="gs-en">
              <button className="gs-main" onClick={() => open(it.h)}>
                <span className="gs-no" style={{ fontFamily: font }}>{it.no}</span>
                <span className="gs-ti">{(() => { const t = String(rowTitle(it.h, lang) || ""); const k = t.indexOf(", "); /* "Name, the gloss": the name large, the gloss small below it (user, 31 Dec 2026) */
                  return k > 0 && !/\s/.test(t.slice(0, k)) && /sundarakanda/.test(String(it.h.corpus || it.h.id)) ? <><span className="gs-d" style={{ fontFamily: font, fontStyle: "normal" }}>{t.slice(0, k)}</span><span className="gs-gl">{t.slice(k + 2)}</span></> : <span className="gs-d" style={{ fontFamily: font, fontStyle: "normal" }}>{t}</span>; })()}</span>
                <span className="gs-dl" />
                <span className="gs-vc"><Icon name="chev" size={15} /></span>
              </button>
            </div>
          ))}
    </div>
  );
}

/* ---- a pārāyaṇa the reciter has taken up: the day it began and the chapters opened since (user, 31 Dec 2026) ---- */
const parSubs = new Set<() => void>();
const parToday = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
export const PAR_RUN = {
  key: (id: string) => "stuti-par-run-" + id,
  get(id: string): { start: string; read: string[]; only?: number[] } | null { try { return JSON.parse(localStorage.getItem(PAR_RUN.key(id)) || "null"); } catch { return null; } },
  put(id: string, r: any) { if (r) localStorage.setItem(PAR_RUN.key(id), JSON.stringify(r)); else localStorage.removeItem(PAR_RUN.key(id)); parSubs.forEach((fn) => fn()); },
  start(id: string, only?: number[]) { PAR_RUN.put(id, { start: parToday(), read: [], ...(only ? { only } : {}) }); },
  stop(id: string) { PAR_RUN.put(id, null); },
  read(id: string, hid: string) { const r = PAR_RUN.get(id); if (!r || r.read.includes(hid)) return; r.read.push(hid); PAR_RUN.put(id, r); },
  day(r: { start: string }) { const [y, m, d] = r.start.split("-").map(Number); const t = new Date(); t.setHours(0, 0, 0, 0); return Math.max(1, Math.round((t.getTime() - new Date(y, m - 1, d).getTime()) / 86400000) + 1); },
  subscribe(fn: () => void) { parSubs.add(fn); return () => { parSubs.delete(fn); }; },
};
export function useParRun(id: string) {
  const [, bump] = React.useState(0);
  React.useEffect(() => PAR_RUN.subscribe(() => bump((x) => x + 1)), []);
  return PAR_RUN.get(id);
}
/* the chapters a pārāyaṇa counts: every row of its order that is a text */
export function parTotal(id: string, lang: string) { return orderFor(id, lang).filter((it: any) => !("head" in it) && it.h).map((it: any) => it.h.id as string); }

function ParayanaTexts({ p, go, lang }: { p: any; go: any; lang: string }) {
  const tick = useCatalogueTick();
  const items = React.useMemo(() => orderFor(p.id, lang), [p.id, lang, tick]);
  /* a pārāyaṇa whose text is still being written into the corpus (user, 30 Dec 2026) */
  if (p.soon) return (<div className="vr-sect"><p className="vr-para">{lbl("soon", lang)}</p></div>);
  if (!items.some((it) => !("head" in it))) return null;
  return (
    <div className="vr-sect">
      <div className="eyebrow">{lbl("inOrder", lang)}</div>
      <TextRows items={items} go={(v: any, a: any) => { if (v === "reader" && a && a.hymn) PAR_RUN.read(p.id, a.hymn); go(v, a); }} lang={lang} />
    </div>
  );
}

/* the Vidhānam pill: only where a real vidhi is in the library */
const VIDHI: Record<string, { corpus?: string; id?: string }> = {
  "manasa-sundarkand": { corpus: "rama/sundarkand/00_parayana_vidhi" },
  "valmiki-ramayana-parayana": { corpus: "rama/valmiki/00" },
  "devi-mahatmyam": { corpus: "devi/durga/38" },
  "gurucaritam-saptaha": { corpus: "dattatreya/dvisahasri_gurucaritra/00" },
  "vishnu-sahasranama-parayana": { id: "vishnu-visnu-sahasranama-stotram" },
};
function ParayanaVidhi({ p, go, lang }: { p: any; go: any; lang: string }) {
  const tick = useCatalogueTick();
  const h = React.useMemo(() => {
    const S: any = STUTI, v = VIDHI[p.id];
    const id = p.vidhiText || (v && v.id);
    if (id && S.hymnById) { const x = S.hymnById(id); if (x && ((x.verses && x.verses.length) || x.corpus)) return x; }
    if (v && v.corpus) return byCorpus().get(v.corpus) || null;
    return null;
  }, [p.id, tick]);
  if (!h || !VidhiJump) return null;
  return <VidhiJump hymnId={h.id} deity={h.deity || p.deity} go={go} lang={lang} />;
}

/* ---- the Library's Rāmāyaṇam and Purāṇas ---- */
function collItems(key: string, lang: string): { title: string; rows?: { key: string; label: string; sub: string }[]; items?: Item[] } {
  const m = byCorpus();
  const [coll, part] = key.split("/");
  if (coll === "ramayanam") {
    if (!part) {
      const rows = KANDAS.map((k) => ({ k, n: corpusIds(m, "rama/valmiki_" + k.key + "/").length }))
        .filter((x) => x.n > 0)
        .map((x) => ({ key: "ramayanam/" + x.k.key, label: pick(x.k.name, lang), sub: lbl("sargas", lang, x.n) }));
      return { title: lbl("ramayanam", lang), rows };
    }
    const k = KANDAS.find((x) => x.key === part);
    const items: Item[] = corpusIds(m, "rama/valmiki_" + part + "/").filter((c) => /\/\d+$/.test(c))
      .map((c) => ({ h: m.get(c), no: num(+c.split("/").pop()!, lang) }));
    return { title: k ? pick(k.name, lang) : part, items };
  }
  if (coll === "puranas") {
    const ids = corpusIds(m, "vishnu/bhagavata/").filter((k) => /\/(0[1-9]|1[0-2])\d\d$/.test(k));
    if (!part) {
      const per = new Map<number, number>();
      ids.forEach((k) => { const s = +k.slice(-4, -2); per.set(s, (per.get(s) || 0) + 1); });
      const rows = Array.from(per.keys()).sort((a, b) => a - b)
        .map((s) => ({ key: "puranas/" + s, label: lbl("skandha", lang, s), sub: lbl("adhyayas", lang, per.get(s)!) }));
      return { title: lbl("puranas", lang), rows };
    }
    const s = +part;
    const items: Item[] = ids.filter((k) => +k.slice(-4, -2) === s).map((k) => ({ h: m.get(k), no: num(s + "." + +k.slice(-2), lang) }));
    return { title: lbl("skandha", lang, s), items };
  }
  return { title: "", rows: [] };
}

function CollectionDetail({ collKey, go, lang, onBack, onOpen }: { collKey: string; go: any; lang: string; onBack: any; onOpen: any }) {
  const tick = useCatalogueTick();
  const c = React.useMemo(() => collItems(collKey, lang), [collKey, lang, tick]);
  const font = STUTI_L.font(lang);
  const top = collKey.split("/")[0] === "puranas" && !collKey.includes("/");
  return (
    <div className="view libhub scroll">
      <div className="topbar">
        <button className="icon-btn" onClick={onBack} aria-label={STUTI_L.a("aBack")}><Icon name="back" /></button>
        <div className="topbar-title display" style={{ fontFamily: font }}>{c.title}</div>
        <div style={{ width: 50 }} />
      </div>
      <div className="lens-pad">
        {c.rows && (
          <div className="gs-ix">
            <div className="gs-sec" style={{ fontFamily: font }}>{top ? lbl("bhagavata", lang) : lbl("kandas", lang)}</div>
            {c.rows.map((r, i) => (
              <div key={r.key} className="gs-en">
                <button className="gs-main" onClick={() => onOpen(r.key)}>
                  <span className="gs-no" style={{ fontFamily: font }}>{num(i + 1, lang)}</span>
                  <span className="gs-ti"><span className="gs-d" style={{ fontFamily: font, fontStyle: "normal" }}>{r.label}</span></span>
                  <span className="gs-dl" />
                  <span className="gs-vc" style={{ fontFamily: font }}>{r.sub}</span>
                </button>
              </div>
            ))}
          </div>
        )}
        {c.items && <div className="coll-texts"><TextRows items={c.items.filter((it: any) => "head" in it || it.h)} go={go} lang={lang} /></div>}
        <div style={{ height: 32 }} />
      </div>
    </div>
  );
}

/* the More card's line under Rāmāyaṇam and Purāṇas: says what is there now */
const collSub = (k: string, lang: string) => lbl(k + "Sub", lang);

export { ParayanaTexts, ParayanaVidhi, CollectionDetail, collSub };
