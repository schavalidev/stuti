#!/usr/bin/env node
// Search shows texts only: the dictionary "word" card above them is left out
// (user, 30 Dec 2026).
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const SRC = join(dirname(fileURLToPath(import.meta.url)), "../../src");
const FROM = `{wordHit && (\n              <div className="sr-sec">\n                <div className="eyebrow sr-cap">{L.t("srWord", lang)}</div>`;
const TO = `{false && wordHit && (\n              <div className="sr-sec">\n                <div className="eyebrow sr-cap">{L.t("srWord", lang)}</div>`;
for (const f of ["stuti-main.tsx", "stuti-wide-main.tsx"]) {
  const p = join(SRC, f); let t = readFileSync(p, "utf8");
  if (t.includes(TO)) continue;
  if (!t.includes(FROM)) throw new Error(`fix-search-no-word: anchor not found in ${f}`);
  writeFileSync(p, t.replace(FROM, TO));
}
console.log("search word card removed");
