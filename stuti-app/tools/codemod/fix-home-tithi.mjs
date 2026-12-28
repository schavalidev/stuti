// Today's card names the sunrise tithi, and adds the next one only once it
// has begun (ruled 28 Dec 2026, S119). The saṅkalpa still takes the tithi
// running at the moment.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { patcher } from "./seam-lib.mjs";

const F = join(dirname(fileURLToPath(import.meta.url)), "../../src/stuti-home.tsx");
const p = patcher("fix-home-tithi", readFileSync(F, "utf8"));

p.patch(`  const tmrwW = pa.tithiEndsTomorrow ? " (" + I18.t("tomorrowShort", L) + ")" : "";
  const tEnd = PA.fmtTime(pa.tithiEndMin);`,
`  const tmrwW = paDay.tithiEndsTomorrow ? " (" + I18.t("tomorrowShort", L) + ")" : "";
  const tEnd = PA.fmtTime(paDay.tithiEndMin);
  /* one or two tithis on from sunrise's means a later one has begun; before
     sunrise the running tithi is an earlier one and nothing is added */
  const ahead = (pa.tithiIndex - paDay.tithiIndex + 30) % 30;
  const later = ahead === 1 || ahead === 2;
  const dayTithiP = pick({ iast: paDay.tithiName, deva: paDay.tithiDeva, tel: paDay.tithiTel, telIast: paDay.tithiTelIast });
  const dayPakshaP = pick({ iast: paDay.paksha, deva: paDay.pakshaDeva, tel: paDay.pakshaTel });
  const laterName = !later ? "" : pa.paksha !== paDay.paksha && !pa.soloTithi ? pakshaP.main + " " + tithiP.main : tithiP.main;
  const laterAt = later ? PA.fmtTime(pa.tithiStartMin) : "";
  const laterStr = !later ? "" : L === "telugu" ? \`\${laterAt} నుండి \${laterName}\`
    : L === "deva" ? \`\${laterAt} से \${laterName}\` : \`\${laterName} from \${laterAt}\`;`, "sunrise tithi and what follows");

p.patch(`tithi: { main: tithiP.main, paksha: pa.soloTithi ? null : pakshaP.main, full: pa.soloTithi ? pa.tithiName : \`\${pa.paksha} \${pa.tithiName}\`, ends: endsStr },`,
`tithi: { main: dayTithiP.main, paksha: paDay.soloTithi ? null : dayPakshaP.main, full: paDay.soloTithi ? paDay.tithiName : \`\${paDay.paksha} \${paDay.tithiName}\`, ends: endsStr, later: laterName, laterAt: laterStr },`, "the card's tithi");

p.patch(`{vm.tithi.main}
            </div>
            <div className="rhb-tithi-sub">{vm.tithi.ends}</div>`,
`{vm.tithi.main}{vm.tithi.later && ", " + vm.tithi.later}
            </div>
            <div className="rhb-tithi-sub">{vm.tithi.laterAt || vm.tithi.ends}</div>`, "the hero lines");

writeFileSync(F, p.text);
console.log("home tithi:", p.stats.applied, "applied");
