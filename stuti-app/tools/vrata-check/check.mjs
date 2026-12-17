/* Compares every vrata's computed day with the reference dates of the S110 audit
   (audits/vrata-days/reference-dates.json). Usage: node stuti-app/tools/vrata-check/check.mjs [--all]
   Bundles the generated src, so run the port first after a design edit. */
import { rolldown } from "../../node_modules/rolldown/dist/index.mjs";
import fs from "node:fs"; import path from "node:path"; import os from "node:os"; import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, "../../..");
const mem = {}; globalThis.localStorage = { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
globalThis.window = globalThis; globalThis.addEventListener = () => {}; globalThis.removeEventListener = () => {}; globalThis.document = { addEventListener() {}, createElement() { return {}; } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "vrata-check-"));
fs.writeFileSync(tmp + "/e.ts", `import { STUTI_VRATA as V } from "${root}/stuti-app/src/stuti-vrata-data"; export { V };`);
const b = await rolldown({ input: tmp + "/e.ts", platform: "node", logLevel: "silent" });
await b.write({ file: tmp + "/b.mjs", format: "esm" });
const { V } = await import(tmp + "/b.mjs");
const ref = JSON.parse(fs.readFileSync(root + "/audits/vrata-days/reference-dates.json", "utf8"));
const k = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const P = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const occ = v => { const s = new Set(); for (let y = 2025; y <= 2030; y++) { try { const d = v.find(y); if (d) s.add(k(d)); } catch (e) {} } return s; };
let ok = 0, bad = [], missing = [];
for (const [id, dates] of Object.entries(ref.single)) {
  const v = V.lookup(id); if (!v) { missing.push(id + " (no entry)"); continue; }
  const S = occ(v);
  for (const r of dates) { if (!r) continue;
    if (S.has(r)) { ok++; continue; }
    const near = [...S].filter(x => Math.abs(P(x) - P(r)) <= 5 * 864e5);
    bad.push(`${id.padEnd(32)} ref ${r}  app ${near.join(",") || "none near"}`); }
}
let sok = 0;
for (const [id, list] of Object.entries(ref.spans)) {
  const v = V.lookup(id === "dipavali-span" ? "dipavali" : id); if (!v) continue;
  for (const [s, e] of list) { const anchor = P(e || s);
    let hit = null; for (let y = 2025; y <= 2030; y++) { let d; try { d = v.find(y); } catch (x) { continue; } if (!d) continue;
      const st = V.startOf ? V.startOf(v, d) : new Date(d.getFullYear(), d.getMonth(), d.getDate() - (v.lead || 0)); const n = V.spanDays ? V.spanDays(v, st) : (v.days || 1);
      const en = new Date(st.getFullYear(), st.getMonth(), st.getDate() + n - 1);
      if (Math.abs(st - anchor) < 40 * 864e5) hit = [k(st), k(en)]; }
    const good = hit && (!s || hit[0] === s) && (!e || hit[1] === e);
    if (good) sok++; else bad.push(`${("span " + id).padEnd(32)} ref ${s}..${e}  app ${hit ? hit.join("..") : "none"}`); }
}
console.log(`single-day MATCH ${ok}, spans MATCH ${sok}, DIFF ${bad.length}${missing.length ? ", missing " + missing.join(" ") : ""}`);
console.log(bad.join("\n"));
