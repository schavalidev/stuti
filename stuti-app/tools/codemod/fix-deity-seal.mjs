// One picture per deity (ruled 28 Dec 2026, S119): the round seal used on
// sign-up and in the lists shows the same portrait as the Library's tile.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { patcher } from "./seam-lib.mjs";

const F = join(dirname(fileURLToPath(import.meta.url)), "../../src/stuti-icons.tsx");
const p = patcher("fix-deity-seal", readFileSync(F, "utf8"));
p.patch(`const colour = d && DEITY_COLOUR[d.id];\n  if (colour) return (`,
  `const colour = d && (DEITY_PORTRAIT[d.id] || DEITY_COLOUR[d.id]);\n  if (colour) return (`, "Seal takes the portrait");
writeFileSync(F, p.text);
console.log("deity seal:", p.stats.applied, "applied");
