import React from "react";
import { STUTI } from "./stuti-data";
import { STUTI_L } from "./stuti-i18n";
import { Icon } from "./stuti-icons";

/* the pill beside a rite's title that opens its vidhānam — the full text,
   saṅkalpa and all, read from in the reader like Pitṛ Tarpaṇa Vidhiḥ.
   A rite names its text by hymn id as `vidhiText`. Until the text is in the
   library the pill stands, marked as coming, and does not answer a press. */
function VidhiJump({ hymnId, deity, go, lang, label }) {
  const L = STUTI_L, S = STUTI;
  const hymn = hymnId && S && S.hymnById ? S.hymnById(hymnId) : null;
  const ready = !!(hymn && ((hymn.verses && hymn.verses.length) || hymn.corpus));
  const open = () => { if (ready && go) go("reader", { hymn: hymn.id, deity: deity || hymn.deity, from: "browse" }); };
  /* a card under the hero, not a pill beside the title (user, 30 Dec 2026);
     it stands only when the text is in the library */
  /* the Vidhānam card is removed everywhere (user, 30 Dec 2026) */
  return null;
  return (
    <div className="vr-sect vr-open">
      <button className="vr-open-row" onClick={open}>
        <span className="vr-open-mark"><Icon name="diya" size={22} /></span>
        <span className="vr-row-body">
          <span className="vr-row-name display">{label || L.t("vidhanamOpen", lang)}</span>
          <span className="vr-row-rule">{L.t("vidhanamOpenSub", lang)}</span>
        </span>
        <Icon name="chev" size={16} />
      </button>
    </div>
  );
}
/* true only when the rite's text is in the library — the hero shows the pill
   only then; while it is still coming, the Vidhānam card below says so, and
   the pill no longer sits across a long title. */
function vidhiReady(hymnId) {
  const S = STUTI;
  const hymn = hymnId && S && S.hymnById ? S.hymnById(hymnId) : null;
  return !!(hymn && ((hymn.verses && hymn.verses.length) || hymn.corpus));
}
export { VidhiJump, vidhiReady };
