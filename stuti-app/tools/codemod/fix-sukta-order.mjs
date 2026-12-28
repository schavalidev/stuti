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
  `  const known = ["Śrī Sūktam", "Nārāyaṇa Sūktam", "Manyu Sūktam", "Bhū Sūktam", "Sūrya Sūktam", "Nakṣatra Sūktam", "Agni Sūktam", "Pitṛ Sūktam (Ṛgveda)", "Pitṛ Sūktam (Vājasaneyi)", "Nadī Stuti Sūktam"];
  const rank = (h) => { const i = typeKey === "Sūkta" ? known.indexOf(h.title) : -1; return i < 0 ? known.length : i; };
  const hymns = LIB.hymnsOfType(typeKey).slice().sort((a, b) =>
    (rank(a) - rank(b)) || ((a.sort`, "sukta order");
writeFileSync(F, p.text);
console.log("sukta order:", p.stats.applied, "applied");
