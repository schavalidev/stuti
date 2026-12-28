// The sūktas are listed by how commonly they are recited, not by catalogue
// order (asked 28 Dec 2026, S119). A title not named here follows the named ones.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { patcher } from "./seam-lib.mjs";

const F = join(dirname(fileURLToPath(import.meta.url)), "../../src/stuti-library.tsx");
const p = patcher("fix-sukta-order", readFileSync(F, "utf8"));
p.patch(`  const hymns = LIB.hymnsOfType(typeKey).slice().sort((a, b) =>
    ((a.sort`,
  `  const known = ["Puruṣa", "Śrī Sūkt", "Nārāyaṇa", "Durgā", "Bhū ", "Nīḷā", "Manyu", "Devī", "Rātri", "Sūrya", "Nakṣatra", "Agni", "Pitṛ", "Nadī"];
  const rank = (h) => { const i = typeKey === "Sūkta" ? known.findIndex((k) => h.title.indexOf(k) !== -1) : -1; return i < 0 ? known.length : i; };
  /* a placeholder gives way to a written text of the same sūkta, and one title is listed once */
  const all = LIB.hymnsOfType(typeKey);
  const shown = typeKey !== "Sūkta" ? all : all.filter((h, i) =>
    !(h.catalog && rank(h) < known.length && all.some((o) => !o.catalog && rank(o) === rank(h))) &&
    all.findIndex((o) => o.deity === h.deity && o.tel === h.tel) === i);
  const hymns = shown.slice().sort((a, b) =>
    (rank(a) - rank(b)) || ((a.sort`, "sukta order");
writeFileSync(F, p.text);
console.log("sukta order:", p.stats.applied, "applied");
