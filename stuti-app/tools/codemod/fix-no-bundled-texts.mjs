// No text is built into the app: every one is read from the corpus (ruled
// 29 Dec 2026, S121). The catalogue rows stay, so saved favourites and links
// keep their ids; a row with no corpus text says it is coming soon.
// Runs last, after the checks that read the ported texts.
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { patcher } from "./seam-lib.mjs";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "../../src");
const edit = (file, patches) => {
  const p = join(SRC, file);
  const api = patcher("fix-no-bundled-texts " + file, readFileSync(p, "utf8"));
  for (const [from, to, what] of patches) if (!api.text.includes(to)) api.patch(from, to, what);
  writeFileSync(p, api.text);
};

/* titles the corpus writes differently, or shelves under another deity */
const ALIAS = {
  "Rucistava": "pitr/01",
  "Śrī Varasiddhi Vināyaka Vratam": "puja/smarta/14",
  "Gaṇeśa Sahasranāma Stotram": "ganesha/29",
  "Gaṇeśa Bhujaṅga Stotram": "ganesha/03",
  "Gaṇapati Atharvaśīrṣa": "ganesha/08",
  "Gaṇeśa Maṅgalāṣṭakam": "ganesha/28",
  "Mahālakṣmī Aṣṭakam": "devi/lakshmi/15",
  "Bhavānī Aṣṭakam": "devi/main/22",
  "Achyutāṣṭakam": "krishna/08",
  "Bhagavad Gītā (Dhyānam)": "bhagavadgita/19",
  "Skanda Ṣaṣṭhī Kavacam": "Subrahmanya/06",
  "Subrahmaṇya Karāvalamba Stotram": "Subrahmanya/29",
  "Ṣaṇmukha Pañcaratna Stutiḥ": "Subrahmanya/21",
  "Subrahmaṇya Kavacam": "Subrahmanya/07",
  "Saṅkaṭamocana Hanumān Aṣṭakam": "hanuman/29",
  "Viṣṇu Sahasranāma Stotram": "vishnu/25",
  "Lalitā Sahasranāma Stotram": "devi/lalita/36",
  "Āditya Hṛdayam": "navagraha/03",
  "Dakṣiṇāmūrti Stotram": "shiva/11",
  "Ṣaṣṭhī Devī Stotram": "devi/main/31",
  "Kumāra Stutiḥ (Deva-kṛtam)": "Subrahmanya/14",
  "Pitṛ Stotram (Ruci-kṛtam)": "pitr/02",
  "Pitṛ Sūktam (Vājasaneyi)": "pitr/03",
  "Madhurāṣṭakam": "krishna/03",
  "Guru Stotram": "guru/19",
};

for (const f of readdirSync(SRC))
  if (/^stuti-(body|names-(vishnu|lalita|ganesha)|hindi)[-.]?.*\.ts$/.test(f) || f === "stuti-names-lazy.ts") unlinkSync(join(SRC, f));

writeFileSync(join(SRC, "stuti-bundled.ts"), `/* No text is built into the app; stuti-corpus.ts fetches them. These keep the
   names the screens call. Written by tools/codemod/fix-no-bundled-texts.mjs. */
export const bundledHas = (_h: any) => false;
export const loadFor = (_h: any): Promise<void> => Promise.resolve();
export const loadAllBundled = (): Promise<void> => Promise.resolve();
export function installBundled() {}
export function useBundledText(_h: any) { return 0; }
export function useBundledTick() { return 0; }
`);

edit("stuti-texts.ts", [[`h.sections = t.sections; h.catalog = false;`,
  `h.sections = t.sections; h.catalog = !(h.verses && h.verses.length) && !h.corpus;`, "a row with no text says so"],
  [`if (t.namesKey) h.namesKey = t.namesKey;`, `/* the name registry is gone with the built-in texts, so no names index */`, "no names button"]]);

edit("stuti-corpus.ts", [[`    if (did) placed.add(r.id);
  }
  return added;`, `    if (did) placed.add(r.id);
  }
  const alias: Record<string, string> = ${JSON.stringify(ALIAS)};
  for (const h of hymns) {
    const r = !h.corpus && alias[h.title] && rows.find((x) => x.id === alias[h.title]);
    if (!r || (h.verses && h.verses.length)) continue;
    h.corpus = r.id; h.corpusHash = r.hash; h.catalog = false; (byCorpusId[r.id] ||= []).push(h);
  }
  return added;`, "former built-ins find their corpus text"]]);
/* the few verses typed straight into the catalogue go too */
{
  const p = join(SRC, "stuti-data.ts");
  let s = readFileSync(p, "utf8"), n = 0;
  for (;;) {
    const m = /verses: \[(?!\])/.exec(s);
    if (!m) break;
    let i = m.index + m[0].length, depth = 1, q = "";
    for (; depth && i < s.length; i++) {
      const c = s[i];
      if (q) { if (c === "\\") i++; else if (c === q) q = ""; }
      else if (c === '"' || c === "'" || c === "`") q = c;
      else if (c === "[") depth++;
      else if (c === "]") depth--;
    }
    if (depth) throw new Error("fix-no-bundled-texts: unclosed verses in stuti-data.ts");
    s = s.slice(0, m.index) + "catalog: true, verses: []" + s.slice(i);
    n++;
  }
  writeFileSync(p, s);
  console.log("catalogue verses removed:", n);
}
console.log("no bundled texts");
