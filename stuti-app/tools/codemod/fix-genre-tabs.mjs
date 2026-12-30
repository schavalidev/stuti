#!/usr/bin/env node
// The deity page's tabs are genres, not the deity's forms (user, 30 Dec 2026):
// All, then Sahasranāma, Aṣṭottara, Aṣṭakam and Pañcaratna where the shelf has
// any. The form bar and its filter are left out; everything else stays.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const SRC = join(dirname(fileURLToPath(import.meta.url)), "../../src");
function patchFile(name, edits) {
  const p = join(SRC, name);
  let t = readFileSync(p, "utf8");
  for (const [from, to, what] of edits) {
    if (t.includes(to)) continue;
    if (!t.includes(from)) throw new Error(`fix-genre-tabs: anchor not found in ${name} — ${what}`);
    t = t.replace(from, to);
  }
  writeFileSync(p, t);
}
patchFile("stuti-reader.tsx", [
  [`  const allHymns = S.hymnsForDeity(deity.id);\n  const forms = S.formsForDeity(deity.id);`,
   `  // kṛtis and dhyāna-ślokas are not listed on a deity's page (user, 30 Dec 2026)\n  const allHymns = S.hymnsForDeity(deity.id).filter(h => h.type !== "Kṛti" && h.type !== "Dhyāna-śloka");\n  const forms = S.formsForDeity(deity.id);`,
   "the shelf list"],
  [`  const byForm = form === "all" ? allHymns : allHymns.filter(h => (h.form || "others") === form);`,
   `  const GENRE_TABS = [
    { id: "Sahasranāma", iast: "Sahasranāma", deva: "सहस्रनाम", tel: "సహస్రనామ" },
    { id: "Nāmāvali", iast: "Aṣṭottara", deva: "अष्टोत्तर", tel: "అష్టోత్తర" },
    { id: "Aṣṭakam", iast: "Aṣṭakam", deva: "अष्टक", tel: "అష్టకం" },
    { id: "Pañcaratna", iast: "Pañcaratna", deva: "पञ्चरत्न", tel: "పంచరత్నం" },
  ].map(g => ({ ...g, count: allHymns.filter(h => (h.type || "Stotra") === g.id).length })).filter(g => g.count > 0);
  const [genre, setGenre] = useState("all");
  useEffect(() => { setGenre("all"); }, [deity.id]);
  const byForm = genre === "all" ? allHymns : allHymns.filter(h => (h.type || "Stotra") === genre);`,
   "the genre filter"],
  [`      {hasForms && (
        <FormSelector forms={forms} value={form} onChange={setForm} lang={lang} showCounts={false} variant="printed" />
      )}`,
   `      {GENRE_TABS.length > 0 && (
        <FormSelector forms={GENRE_TABS} value={genre} onChange={setGenre} lang={lang} showCounts={false} variant="printed" />
      )}`,
   "the tab bar"],
  [`<GrahaJanmaTable lang={lang} form={form} />`, `<GrahaJanmaTable lang={lang} form="all" />`, "graha table"],
  [`<DeityJanmaTable deity={deity.id} lang={lang} form={form} />`, `<DeityJanmaTable deity={deity.id} lang={lang} form="all" />`, "janma table"],
]);
console.log("genre tabs applied");
