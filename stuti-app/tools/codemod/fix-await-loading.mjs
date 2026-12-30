#!/usr/bin/env node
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
    if (!t.includes(from)) throw new Error(`fix-await-loading: anchor not found in ${name} — ${what}`);
    t = t.replace(from, to);
  }
  writeFileSync(p, t);
}

/* a text still downloading says Loading, not "not typed yet"; if the fetch
   fails the design's waiting page shows as before */
patchFile("stuti-await.tsx", [
  [`function AwaitingText({`, `import { corpusText } from "./stuti-corpus";\nfunction AwaitingText({`, "the corpus import"],
  [`  const font = L.font(lang);\n`,
   `  const font = L.font(lang);\n  const [loading, setLoading] = useStateW(!!hymn.corpus);\n  useEffectW(() => {\n    let live = true;\n    setLoading(!!hymn.corpus);\n    if (hymn.corpus) corpusText(hymn).then((d) => { if (live && !d) setLoading(false); });\n    return () => { live = false; };\n  }, [hymn.id]);\n`,
   "the loading state"],
  [`          <div className="aw-badge">`,
   `          {loading ? <p className="aw-body" role="status">{({ roman: "Loading…", deva: "लोड हो रहा है…", telugu: "లోడ్ అవుతోంది…" })[lang] || "Loading…"}</p> : <React.Fragment>\n          <div className="aw-badge">`,
   "the loading line"],
  [`          <div style={{ height: 30 }} />`, `          </React.Fragment>}\n          <div style={{ height: 30 }} />`, "the end of the waiting page"],
]);

console.log("await loading applied");
