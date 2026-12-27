/* ============================================================
   SANGHA — sign in
   An email and a six-digit code on Anushtaanam's project: the two apps
   share one account, so the mail still says Stuti and the screen says so.
   ============================================================ */
import { useState } from "react";
import type { ScreenProps } from "./sangha-app";
import { SANGHA_AUTH } from "./sangha-auth";
import "./sangha-visitor";   /* registers sangha.visitor.browse */
import { SANGHA_L } from "./sangha-i18n";
import { Field, Input, Note, Screen } from "./sangha-ui";

SANGHA_L.add({
  "sangha.auth.email": { roman: "Email address", deva: "ईमेल पता", telugu: "ఈమెయిల్ చిరునామా" },
  "sangha.auth.email.note": { roman: "We will send a code to this address.", deva: "हम इस पते पर एक कोड भेजेंगे।", telugu: "ఈ చిరునామాకు మేము ఒక కోడ్ పంపుతాము." },
  "sangha.auth.send": { roman: "Send the code", deva: "कोड भेजें", telugu: "కోడ్ పంపండి" },
  "sangha.auth.code": { roman: "Code", deva: "कोड", telugu: "కోడ్" },
  "sangha.auth.sent": { roman: "We have sent a code to {email}. Type it here.", deva: "हमने {email} पर एक कोड भेजा है। उसे यहाँ लिखें।", telugu: "{email}కు మేము ఒక కోడ్ పంపాము. దాన్ని ఇక్కడ టైప్ చేయండి." },
  "sangha.auth.shared": { roman: "The mail is headed Stuti. Anushtaanam and Sangha share one account.", deva: "मेल का शीर्षक Stuti है। अनुष्ठानम् और सङ्घ का खाता एक ही है।", telugu: "మెయిల్ శీర్షిక Stuti అని ఉంటుంది. అనుష్ఠానం మరియు సంఘ ఒకే ఖాతాను పంచుకుంటాయి." },
  "sangha.auth.verify": { roman: "Sign in", deva: "साइन इन करें", telugu: "సైన్ ఇన్ చేయండి" },
  "sangha.auth.other": { roman: "Use another address", deva: "दूसरा पता उपयोग करें", telugu: "మరో చిరునామా వాడండి" },
  "sangha.auth.welcome": { roman: "The community side of Anushtaanam", deva: "अनुष्ठानम् का सामुदायिक पक्ष", telugu: "అనుష్ఠానం యొక్క సామూహిక పార్శ్వం" },
});

const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

export function SigninScreen({ lang, go }: ScreenProps) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const t = (k: string) => SANGHA_L.t(k, lang);

  const send = async () => {
    setBusy(true); setError(null);
    const r = await SANGHA_AUTH.sendCode(email);
    setBusy(false);
    if (r.ok) setSent(true); else setError(r.error);
  };
  const verify = async () => {
    setBusy(true); setError(null);
    const r = await SANGHA_AUTH.verify(email, code);
    setBusy(false);
    if (!r.ok) setError(r.error);
    /* on success the auth store emits and the gate moves this screen away */
  };
  const digits = code.replace(/\s+/g, "");

  return (
    <Screen name="signin">
      <header className="brandbar"><h1 className="brand display"><span className="brand-name">{t("sangha.brand")}</span></h1></header>
      <div style={{ padding: "0 var(--gut)" }}>
        <Note>{t("sangha.auth.welcome")}</Note>
        {!sent ? (
          <form onSubmit={(e) => { e.preventDefault(); if (emailOk(email) && !busy) void send(); }}>
            <Field label={t("sangha.auth.email")} note={t("sangha.auth.email.note")}>
              <Input type="email" inputMode="email" autoComplete="email" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            {error && <Note caution>{error}</Note>}
            <button type="submit" className="cta" disabled={!emailOk(email) || busy}>{busy ? t("sangha.onemoment") : t("sangha.auth.send")}</button>
            <button type="button" className="ghost" onClick={() => go("places")}>{t("sangha.visitor.browse")}</button>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (digits.length >= 6 && !busy) void verify(); }}>
            <Note>{SANGHA_L.tf("sangha.auth.sent", lang, { email: email.trim() })}</Note>
            <Field label={t("sangha.auth.code")} note={t("sangha.auth.shared")}>
              <Input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={10} autoFocus value={code} onChange={(e) => setCode(e.target.value)} />
            </Field>
            {error && <Note caution>{error}</Note>}
            <button type="submit" className="cta" disabled={digits.length < 6 || busy}>{busy ? t("sangha.onemoment") : t("sangha.auth.verify")}</button>
            <button type="button" className="ghost" onClick={() => { setSent(false); setCode(""); setError(null); }}>{t("sangha.auth.other")}</button>
          </form>
        )}
      </div>
    </Screen>
  );
}
