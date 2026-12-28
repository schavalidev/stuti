// The pārāyaṇa list is a grid of tiles like the deity shelf, each carrying its
// deity's portrait, and the names drop the word Pārāyaṇa, which the screen
// already says (ruled 28 Dec 2026, S119).
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { patcher } from "./seam-lib.mjs";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "../../src");
const F = join(SRC, "stuti-parayana.tsx");
const p = patcher("fix-parayana-tiles", readFileSync(F, "utf8"));
p.patch(`import { DeityLink, Icon, Seal, deityStyle } from "./stuti-icons";`,
  `import { DeityLink, DeityTile, Icon, Seal, deityStyle } from "./stuti-icons";`, "import");
p.patch(`        {(hits || P.list).map((p, i) => <ParayanaRow key={p.id} p={p} lang={lang} onOpen={onOpen} no={i + 1} />)}
      </div>`,
  `      </div>
      <div className="tile-grid lib-deity-grid lib-deity-grid-2 par-grid">
        {(hits || P.list).map((p, i) => <DeityTile key={p.id} lang={lang} i={i} onClick={() => onOpen(p.id)}
          d={{ ...STUTI.deityById[p.deity], name: p.name.roman, deva: p.name.deva, tel: p.name.tel }} />)}
      </div>`, "the tiles");
writeFileSync(F, p.text);

const D = join(SRC, "stuti-parayana-data.ts");
const t = readFileSync(D, "utf8").replace(/^(\s*name: \{ roman: .*)$/gm,
  (line) => line.replace(/ (Pārāyaṇa|पारायण|పారాయణం)(?=")/g, ""));
writeFileSync(D, t);
console.log("parayana tiles:", p.stats.applied, "applied");
