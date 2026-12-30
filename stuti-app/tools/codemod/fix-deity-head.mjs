#!/usr/bin/env node
// The deity page's head takes the vrata tab's form: the name, then the search
// field beside the deity in a round medallion, then the genre tabs (user, 30 Dec 2026).
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const p = join(dirname(fileURLToPath(import.meta.url)), "../../src/stuti-reader.tsx");
const FROM = `      <div className={"gs-wm gs-wm-d-" + deity.id}><Emblem d={deity} variant="ink" /></div>
      <header className="gs-head gs-head-nb">
        <h1 className="gs-name display" style={{ fontFamily: indexFont }}>{L.name(deity, lang)}</h1>
        <div className="gs-rom">{L.epithet(deity, lang)}<span className="gs-count">· {L.hymnsCount(allHymns.length)}</span></div>
        <div className="gs-rule" />
      </header>

      {GENRE_TABS.length > 0 && (
        <FormSelector forms={GENRE_TABS} value={genre} onChange={setGenre} lang={lang} showCounts={false} variant="printed" />
      )}
      {deity.id === "navagraha" && GrahaJanmaTable && <div className="gs-ix"><GrahaJanmaTable lang={lang} form="all" /></div>}
      {deity.id !== "navagraha" && DeityJanmaTable && <div className="gs-ix"><DeityJanmaTable deity={deity.id} lang={lang} form="all" /></div>}

      <div className="vr-find vr-find-compact gs-find">
        <div className="search-field search-field-sm">
          <Icon name="search" size={17} />
          <input className="search-input" type="search" value={q} onChange={e => setQ(e.target.value)}
            placeholder={L.t("searchHint", lang)} aria-label={L.t("searchHint", lang)} style={{ fontFamily: indexFont }} />
          <VoiceButton lang={lang} size={17} onInterim={setQ} onResult={setQ} />
          {q && <button className="icon-btn vr-find-x" onClick={() => setQ("")} aria-label={L.t("startOver", lang)}><Icon name="close" size={17} /></button>}
        </div>
      </div>

`;
const TO = `      <header className="gs-head gs-head-nb gs-head-medal">
        <div className="gs-wm gs-wm-nomu gs-wm-vrata gs-wm-tile"><Portrait d={deity} lang={lang} /></div>
        <h1 className="gs-name display" style={{ fontFamily: indexFont }}>{L.name(deity, lang)}</h1>
        <div className="gs-rom">{L.epithet(deity, lang)}<span className="gs-count">· {L.hymnsCount(allHymns.length)}</span></div>
        <div className="gs-rule" />
      </header>

      {/* the vrata tab's head: search beside the medallion (user, 30 Dec 2026) */}
      <div className="gs-deity-head">
        <div className="vr-find vr-find-compact gs-find">
          <div className="search-field search-field-sm">
            <Icon name="search" size={17} />
            <input className="search-input" type="search" value={q} onChange={e => setQ(e.target.value)}
              placeholder={L.t("searchHint", lang)} aria-label={L.t("searchHint", lang)} style={{ fontFamily: indexFont }} />
            <VoiceButton lang={lang} size={17} onInterim={setQ} onResult={setQ} />
            {q && <button className="icon-btn vr-find-x" onClick={() => setQ("")} aria-label={L.t("startOver", lang)}><Icon name="close" size={17} /></button>}
          </div>
        </div>
      </div>

      {GENRE_TABS.length > 0 && (
        <FormSelector forms={GENRE_TABS} value={genre} onChange={setGenre} lang={lang} showCounts={false} variant="printed" />
      )}
      {deity.id === "navagraha" && GrahaJanmaTable && <div className="gs-ix"><GrahaJanmaTable lang={lang} form="all" /></div>}
      {deity.id !== "navagraha" && DeityJanmaTable && <div className="gs-ix"><DeityJanmaTable deity={deity.id} lang={lang} form="all" /></div>}

`;
let t = readFileSync(p, "utf8");
if (!t.includes(TO)) {
  if (!t.includes(FROM)) throw new Error("fix-deity-head: anchor not found in stuti-reader.tsx");
  writeFileSync(p, t.replace(FROM, TO));
}
t = readFileSync(p, "utf8");
if (!/import \{[^}]*\bPortrait\b[^}]*\} from "\.\/stuti-icons"/.test(t)) {
  const re = /import \{ ([^}]*) \} from "\.\/stuti-icons";/;
  if (!re.test(t)) throw new Error("fix-deity-head: stuti-icons import not found");
  writeFileSync(p, t.replace(re, (m, names) => `import { ${names}, Portrait } from "./stuti-icons";`));
}
console.log("deity head applied");
