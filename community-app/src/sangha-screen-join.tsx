/* ============================================================
   SANGHA — join
   The one-time step between an account and membership: a shown name
   and a town. Nothing else about the person is asked, so the screen
   says exactly what other members will see.
   ============================================================ */
import { useState } from "react";
import type { ScreenProps } from "./sangha-app";
import { SANGHA_AUTH } from "./sangha-auth";
import { townLabel, type Town } from "./sangha-gaz";
import { SANGHA_L } from "./sangha-i18n";
import { nameOk, SANGHA_ME } from "./sangha-me";
import { TownSheet } from "./sangha-town-sheet";
import { Field, Input, Note, Panel, Row, Screen, Switch, Topbar } from "./sangha-ui";

SANGHA_L.add({
  "sangha.join.title": { roman: "Join Sangha", deva: "सङ्घ से जुड़ें", telugu: "సంఘలో చేరండి" },
  "sangha.join.name": { roman: "Your name, as members will see it", deva: "आपका नाम, जैसा सदस्य देखेंगे", telugu: "మీ పేరు, సభ్యులు చూసే విధంగా" },
  "sangha.join.name.bad": { roman: "A name is one to sixty letters, with no email address or long number in it.", deva: "नाम एक से साठ अक्षरों का हो, जिसमें ईमेल पता या लंबी संख्या न हो।", telugu: "పేరు ఒకటి నుండి అరవై అక్షరాల వరకు ఉండాలి; అందులో ఈమెయిల్ చిరునామా లేదా పొడవైన సంఖ్య ఉండకూడదు." },
  "sangha.join.town": { roman: "Your town", deva: "आपका नगर", telugu: "మీ ఊరు" },
  "sangha.join.town.pick": { roman: "Choose a town", deva: "नगर चुनें", telugu: "ఊరు ఎంచుకోండి" },
  "sangha.join.seen": { roman: "Other members will see this name and your town. The town is kept to about a kilometre. Nothing else about you is stored.", deva: "अन्य सदस्य यह नाम और आपका नगर देखेंगे। नगर लगभग एक किलोमीटर तक ही रखा जाता है। आपके बारे में और कुछ नहीं रखा जाता।", telugu: "ఇతర సభ్యులు ఈ పేరును, మీ ఊరును చూస్తారు. ఊరు సుమారు ఒక కిలోమీటరు వరకే ఉంచబడుతుంది. మీ గురించి ఇంకేమీ నిల్వ చేయబడదు." },
  "sangha.join.privacy": { roman: "How your data is kept", deva: "आपका डेटा कैसे रखा जाता है", telugu: "మీ సమాచారం ఎలా ఉంచబడుతుంది" },
  "sangha.join.terms": { roman: "Terms of use", deva: "उपयोग की शर्तें", telugu: "వినియోగ నియమాలు" },
  "sangha.join.agree": { roman: "I have read the terms and the privacy note, and I agree to them.", deva: "मैंने शर्तें और गोपनीयता की सूचना पढ़ ली है, और मैं इनसे सहमत हूँ।", telugu: "నేను నియమాలను, గోప్యతా సూచనను చదివాను, వాటికి అంగీకరిస్తున్నాను." },
  "sangha.join.cta": { roman: "Join", deva: "जुड़ें", telugu: "చేరండి" },
  "sangha.join.signout": { roman: "Sign out", deva: "साइन आउट", telugu: "సైన్ అవుట్" },
  "sangha.join.signout.sub": { roman: "If this is not the address you meant", deva: "यदि यह वह पता नहीं है जो आप चाहते थे", telugu: "ఇది మీరు అనుకున్న చిరునామా కాకపోతే" },
});

export function JoinScreen({ go, lang, overlayEl }: ScreenProps) {
  const [name, setName] = useState(() => SANGHA_AUTH.get()?.name || "");
  const [town, setTown] = useState<Town | null>(null);
  const [sheet, setSheet] = useState(false);
  const [busy, setBusy] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = (k: string) => SANGHA_L.t(k, lang);
  const signed = SANGHA_AUTH.get();

  const join = async () => {
    if (!town || !nameOk(name) || !agreed) return;
    setBusy(true); setError(null);
    const r = await SANGHA_ME.join(name, town);
    setBusy(false);
    if (r.ok) go("home"); else setError(r.error);
  };

  return (
    <Screen name="join">
      <Topbar title={t("sangha.join.title")} />
      <div style={{ padding: "0 var(--gut)" }}>
        {signed?.handle && <Note>{signed.handle}</Note>}
        <Field label={t("sangha.join.name")}>
          <Input type="text" autoComplete="nickname" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        {name.trim().length > 0 && !nameOk(name) && <Note caution>{t("sangha.join.name.bad")}</Note>}
        <Panel>
          <Row label={t("sangha.join.town")} sub={town ? townLabel({ town: town.name, admin: town.admin, cc: town.cc }) : t("sangha.join.town.pick")} onClick={() => setSheet(true)} />
        </Panel>
        <Note>{t("sangha.join.seen")}</Note>
        <Panel>
          <Row label={t("sangha.join.privacy")} href="/legal/privacy.html" />
          <Row label={t("sangha.join.terms")} href="/legal/terms.html" />
        </Panel>
        <Switch on={agreed} onChange={setAgreed} label={t("sangha.join.agree")} />
        {error && <Note caution>{error}</Note>}
        <button type="button" className="cta" disabled={!town || !nameOk(name) || !agreed || busy} onClick={() => void join()}>
          {busy ? t("sangha.onemoment") : t("sangha.join.cta")}
        </button>
        <Panel>
          <Row label={t("sangha.join.signout")} sub={t("sangha.join.signout.sub")} onClick={() => { void SANGHA_AUTH.signOut().then(() => SANGHA_ME.clear()); }} />
        </Panel>
      </div>
      <TownSheet open={sheet} onClose={() => setSheet(false)} onPick={setTown} overlayEl={overlayEl} lang={lang} />
    </Screen>
  );
}
