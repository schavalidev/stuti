// Builds public/catalogue.json, the list of Anushtaanam texts a circle or a
// sitting can be formed around. Run from community-app:
//
//   node tools/catalogue-build.mjs      (also: npm run catalogue)
//
// Node 24 strips TypeScript types natively, so stuti-data.ts can be imported
// as it is. It imports "./stotra-index-data" without an extension, which
// Node's loader refuses, so both files are copied into a temp folder and
// that one import is rewritten to name the .ts file before the import().
import { mkdtempSync, readFileSync, writeFileSync, copyFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const stutiSrc = join(here, "..", "..", "stuti-app", "src");
const out = join(here, "..", "public", "catalogue.json");

const tmp = mkdtempSync(join(tmpdir(), "sangha-catalogue-"));
try {
  const data = readFileSync(join(stutiSrc, "stuti-data.ts"), "utf8")
    .replace('from "./stotra-index-data"', 'from "./stotra-index-data.ts"');
  writeFileSync(join(tmp, "stuti-data.ts"), data);
  copyFileSync(join(stutiSrc, "stotra-index-data.ts"), join(tmp, "stotra-index-data.ts"));

  const { STUTI } = await import(pathToFileURL(join(tmp, "stuti-data.ts")).href);
  // id is "<deity>/<hymn>", the shape Anushtaanam's #reader/<deity>/<hymn> route reads
  const list = STUTI.hymns.map((h) => ({
    id: h.deity + "/" + h.id,
    title: { roman: h.title, deva: h.deva || h.title, telugu: h.tel || h.title },
    deity: h.deity,
    hue: (STUTI.deityById[h.deity] && STUTI.deityById[h.deity].hue) || 36,
  }));
  writeFileSync(out, JSON.stringify(list));
  console.log(`wrote ${list.length} texts to ${out}`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
