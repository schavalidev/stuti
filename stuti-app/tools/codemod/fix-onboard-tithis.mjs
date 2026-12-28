// Sign-up asks for the household's śrāddha tithis (ruled 28 Dec 2026, S119):
// finding them later through the pitṛ pañcāṅga is not intuitive. The step
// opens the app's own tithi sheet, set to śrāddha, so there is one editor.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { patcher } from "./seam-lib.mjs";

const F = join(dirname(fileURLToPath(import.meta.url)), "../../src/stuti-onboard.tsx");

const STEP = `/* the śrāddha tithis, asked at sign-up; Next passes it by */
const OB_PITR = {
  title: { roman: "Pitṛ tithis", deva: "पितृ तिथियाँ", telugu: "పితృ తిథులు" },
  sub: {
    roman: "Add the tithis of those you offer tarpaṇam to. The app will remind you every year. You can also add them later in the Calendar.",
    deva: "जिन पितरों का आप तर्पण करते हैं, उनकी तिथियाँ जोड़ें। ऐप हर वर्ष याद दिलाएगा। बाद में कैलेंडर में भी जोड़ सकते हैं।",
    telugu: "మీరు తర్పణం ఇచ్చే పెద్దల తిథులు చేర్చండి. యాప్ ప్రతి సంవత్సరం గుర్తు చేస్తుంది. తరువాత క్యాలెండర్‌లో కూడా చేర్చవచ్చు.",
  },
};
/* a new one opens on today, so the date shown and the tithi shown agree */
function shraddhaSeed() {
  const d = new Date(), r = STUTI_TITHIS.fromDate(d, null);
  const from = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  return { kind: "shraddha", name: "", masa: r.masa, ti: r.ti, adhika: r.adhika, lead: 1, from: from };
}
function ObPitr({ lang }) {
  const T = useTithis();
  const [open, setOpen] = useStateO(null);
  const rows = T.list().filter((r) => r.kind === "shraddha");
  const font = STUTI_L.font(lang);
  return (
    <div className="ob-pitr">
      {rows.map((r) => (
        <button key={r.id} className="ob-city" onClick={() => setOpen(r)}>
          <span className="ob-city-text">
            <span className="ob-city-name" style={{ fontFamily: font }}>{(r.names && (lang === "telugu" ? r.names.tel : lang === "deva" ? r.names.deva : r.names.roman)) || r.name}</span>
          </span>
          <Icon name="check" size={17} />
        </button>
      ))}
      <button className="ob-detect" style={{ fontFamily: font }} onClick={() => setOpen(shraddhaSeed())}>
        {ttT("add", lang)}
      </button>
      {open && <TithiSheet lang={lang} rec={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Onboarding(`;

const p = patcher("fix-onboard-tithis", readFileSync(F, "utf8"));
p.patch(`import { STUTI_PREFS } from "./stuti-prefs";\n`,
  `import { STUTI_PREFS } from "./stuti-prefs";\nimport { TithiSheet, ttT, useTithis } from "./stuti-tithis";\nimport { STUTI_TITHIS } from "./stuti-tithis-core";\n`, "import");
p.patch(`function Onboarding(`, STEP, "the step");
p.patch(`const last = 4;`, `const last = 5;`, "one more step");
p.patch(`{i === 4 && (`, `{i === 4 && (
            <ObStep lang={lang} title={OB_PITR.title[lang] || OB_PITR.title.roman} sub={OB_PITR.sub[lang] || OB_PITR.sub.roman}>
              <ObPitr lang={lang} />
            </ObStep>
          )}
          {i === 5 && (`, "the step in order");
p.patch(`{[0, 1, 2, 3, 4].map(`, `{[0, 1, 2, 3, 4, 5].map(`, "six dots");
writeFileSync(F, p.text);
console.log("onboard tithis:", p.stats.applied, "applied");

// the Library card for the Bhāgavata is named Pārāyaṇam (ruled 28 Dec 2026)
{
  const I = join(dirname(F), "stuti-i18n.ts");
  const t = readFileSync(I, "utf8");
  const re = /(\bpuranas:\s*)\{\s*roman: "Purāṇas",\s*deva: "पुराण",\s*telugu: "పురాణాలు" \}/;
  if (re.test(t)) writeFileSync(I, t.replace(re, '$1{ roman: "Pārāyaṇam", deva: "पारायण",     telugu: "పారాయణం" }'));
}
