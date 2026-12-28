// The pārāyaṇa list is one open book per deity, its portrait on the left leaf
// and its readings on the right; the names drop the word Pārāyaṇa, which the
// screen already says (ruled 28 Dec 2026, S119).
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { patcher } from "./seam-lib.mjs";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "../../src");
const F = join(SRC, "stuti-parayana.tsx");
const p = patcher("fix-parayana-tiles", readFileSync(F, "utf8"));
p.patch(`        {(hits || P.list).map((p, i) => <ParayanaRow key={p.id} p={p} lang={lang} onOpen={onOpen} no={i + 1} />)}
      </div>`,
  `      </div>
      <div className="par-books">
        {Array.from(new Set((hits || P.list).map((p) => p.deity))).map((id) => {
          const d = STUTI.deityById[id];
          return (
            <div key={id} className="par-book" style={deityStyle(d)}>
              <div className="par-leaf par-leaf-pic">
                <Seal d={d} size={104} />
                <span className="par-deity" style={{ fontFamily: parFont(lang) }}>{STUTI_L.name(d, lang)}</span>
              </div>
              <div className="par-stitch" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="par-leaf par-leaf-list">
                {(hits || P.list).filter((p) => p.deity === id).map((p) => (
                  <button key={p.id} className="par-item" style={{ fontFamily: parFont(lang) }} onClick={() => onOpen(p.id)}>{parP(p.name, lang)}</button>
                ))}
              </div>
            </div>
          );
        })}
      </div>`, "the books");
writeFileSync(F, p.text);

const D = join(SRC, "stuti-parayana-data.ts");
const t = readFileSync(D, "utf8").replace(/^(\s*name: \{ roman: .*)$/gm,
  (line) => line.replace(/ (Pārāyaṇa|पारायण|పారాయణం)(?=")/g, ""));
writeFileSync(D, t);
console.log("parayana books:", p.stats.applied, "applied");
