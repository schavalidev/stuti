/* ============================================================
   SANGHA — the visitor
   Places, reviews and events are readable without an account (ruled
   27 Dec 2026). A visitor has no member row, so the near lists take a
   town kept on this device alone, Hyderabad until one is picked; and
   every button that writes becomes a Sign in button, because the server
   refuses a write from anyone not joined.
   ============================================================ */
import React, { useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { SANGHA_AUTH } from "./sangha-auth";
import { SANGHA_ME } from "./sangha-me";
import { townLabel } from "./sangha-gaz";
import { Note, Row, Panel, useSub } from "./sangha-ui";
import { TownSheet } from "./sangha-town-sheet";
import type { Go } from "./sangha-app";

SANGHA_L.add({
  "sangha.visitor.note": { roman: "Sign in to add a place, write a review or post an event.", deva: "स्थान जोड़ने, समीक्षा लिखने या कार्यक्रम डालने के लिए साइन इन करें।", telugu: "స్థలం చేర్చడానికి, సమీక్ష రాయడానికి లేదా కార్యక్రమం పెట్టడానికి సైన్ ఇన్ చేయండి." },
  "sangha.visitor.near": { roman: "Near", deva: "निकट", telugu: "సమీపంలో" },
  "sangha.visitor.change": { roman: "Change the town", deva: "नगर बदलें", telugu: "ఊరు మార్చండి" },
  "sangha.visitor.browse": { roman: "Look at temples, gośālās and events first", deva: "पहले मंदिर, गोशालाएँ और कार्यक्रम देखें", telugu: "ముందు దేవాలయాలు, గోశాలలు, కార్యక్రమాలు చూడండి" },
});

/* true while nobody is signed in; re-renders the caller when that changes */
export function useVisitor(): boolean {
  useSub(SANGHA_AUTH.subscribe);
  return !SANGHA_AUTH.get();
}

/* the line and the button that stand where a write would be */
export function VisitorCta({ go, lang }: { go: Go; lang: Lang }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  return (
    <div className="set-sect">
      <Note>{t("sangha.visitor.note")}</Note>
      <button type="button" className="cta" onClick={() => go("home")}>{t("sangha.signin")}</button>
    </div>
  );
}

/* the town the visitor's near lists are drawn around, with a way to change it */
export function VisitorTownRow({ lang, overlayEl, onChanged }: { lang: Lang; overlayEl: HTMLElement | null; onChanged: () => void }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [open, setOpen] = useState(false);
  useSub(SANGHA_ME.subscribe);
  const town = SANGHA_ME.visitorTown();
  return (
    <>
      <Panel>
        <Row label={t("sangha.visitor.near") + " " + townLabel({ town: town.name, admin: town.admin, cc: town.cc })} sub={t("sangha.visitor.change")} onClick={() => setOpen(true)} />
      </Panel>
      <TownSheet open={open} onClose={() => setOpen(false)} overlayEl={overlayEl} lang={lang}
        onPick={(tw) => { SANGHA_ME.setVisitorTown(tw); onChanged(); }} />
    </>
  );
}
