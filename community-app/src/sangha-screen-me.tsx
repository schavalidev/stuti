/* ============================================================
   SANGHA — Me
   The member's own row, the device preferences, and the account
   actions. Deleting the account goes through the confirm sheet because
   it removes the person from Anushtaanam too.
   ============================================================ */
import { useEffect, useState } from "react";
import type { ScreenProps } from "./sangha-app";
import { SANGHA_AUTH } from "./sangha-auth";
import { GAZ_CREDIT, townLabel } from "./sangha-gaz";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { nameOk, SANGHA_ME } from "./sangha-me";
import { ConfirmSheet } from "./sangha-confirm-sheet";
import { TownSheet } from "./sangha-town-sheet";
import { SANGHA_PREFS } from "./sangha-store";
import { ANUSHTAANAM_URL, type Result } from "./sangha-supabase";
import { Chips, Eyebrow, Input, Note, Panel, Row, Screen, Topbar, useSub } from "./sangha-ui";

SANGHA_L.add({
  "sangha.me.title": { roman: "Me", deva: "मैं", telugu: "నేను" },
  "sangha.me.name": { roman: "Name", deva: "नाम", telugu: "పేరు" },
  "sangha.me.name.bad": { roman: "A name is one to sixty letters, with no email address or long number in it.", deva: "नाम एक से साठ अक्षरों का हो, जिसमें ईमेल पता या लंबी संख्या न हो।", telugu: "పేరు ఒకటి నుండి అరవై అక్షరాల వరకు ఉండాలి; అందులో ఈమెయిల్ చిరునామా లేదా పొడవైన సంఖ్య ఉండకూడదు." },
  "sangha.me.town": { roman: "Town", deva: "नगर", telugu: "ఊరు" },
  "sangha.me.looks": { roman: "How it looks", deva: "रूप", telugu: "రూపం" },
  "sangha.me.theme": { roman: "Theme", deva: "थीम", telugu: "థీమ్" },
  "sangha.me.theme.day": { roman: "Day", deva: "दिन", telugu: "పగలు" },
  "sangha.me.theme.night": { roman: "Night", deva: "रात", telugu: "రాత్రి" },
  "sangha.me.lang": { roman: "Language", deva: "भाषा", telugu: "భాష" },
  "sangha.me.size": { roman: "Text size", deva: "अक्षर आकार", telugu: "అక్షర పరిమాణం" },
  "sangha.me.account": { roman: "Account", deva: "खाता", telugu: "ఖాతా" },
  "sangha.me.myposts": { roman: "My posts", deva: "मेरी पोस्ट", telugu: "నా పోస్టులు" },
  "sangha.me.export": { roman: "Export my data", deva: "मेरा डेटा निर्यात करें", telugu: "నా సమాచారాన్ని ఎగుమతి చేయండి" },
  "sangha.me.export.sub": { roman: "Everything Sangha holds about you, as one file", deva: "सङ्घ के पास आपके बारे में जो कुछ है, एक फ़ाइल में", telugu: "సంఘ వద్ద మీ గురించి ఉన్నదంతా, ఒకే ఫైలుగా" },
  "sangha.me.signout": { roman: "Sign out", deva: "साइन आउट", telugu: "సైన్ అవుట్" },
  "sangha.me.delete": { roman: "Delete account", deva: "खाता हटाएँ", telugu: "ఖాతాను తొలగించండి" },
  "sangha.me.delete.body": { roman: "This removes your account from Anushtaanam and from Sangha: your circles, posts, answers, reviews and synced settings go with it. It cannot be undone.", deva: "इससे आपका खाता अनुष्ठानम् और सङ्घ दोनों से हट जाएगा: आपके मण्डल, पोस्ट, उत्तर, समीक्षाएँ और समन्वित सेटिंग भी साथ जाएँगी। इसे वापस नहीं किया जा सकता।", telugu: "ఇది మీ ఖాతాను అనుష్ఠానం నుండి, సంఘ నుండి తొలగిస్తుంది: మీ మండలాలు, పోస్టులు, జవాబులు, సమీక్షలు మరియు సమకాలీకరించిన సెట్టింగులు కూడా పోతాయి. దీన్ని వెనక్కి తీసుకోలేము." },
  "sangha.me.admin": { roman: "Admin", deva: "प्रशासन", telugu: "నిర్వహణ" },
  "sangha.me.about": { roman: "About", deva: "परिचय", telugu: "గురించి" },
  "sangha.me.anushtaanam": { roman: "Open Anushtaanam", deva: "अनुष्ठानम् खोलें", telugu: "అనుష్ఠానం తెరవండి" },
  "sangha.me.privacy": { roman: "How your data is kept", deva: "आपका डेटा कैसे रखा जाता है", telugu: "మీ సమాచారం ఎలా ఉంచబడుతుంది" },
  "sangha.me.terms": { roman: "Terms of use", deva: "उपयोग की शर्तें", telugu: "వినియోగ నియమాలు" },
  "sangha.me.signedin": { roman: "Signed in as {email}", deva: "{email} के रूप में साइन इन", telugu: "{email}గా సైన్ ఇన్ అయ్యారు" },
});

const SCALES = [0.8, 0.9, 1, 1.1, 1.2, 1.3];

function download(name: string, data: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  /* revoked only after the browser has taken the click, or the download is empty */
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function MeScreen({ go, lang, overlayEl }: ScreenProps) {
  useSub(SANGHA_ME.subscribe);
  useSub(SANGHA_PREFS.subscribe);
  const me = SANGHA_ME.get();
  const prefs = SANGHA_PREFS.get();
  const user = SANGHA_AUTH.get();
  const t = (k: string) => SANGHA_L.t(k, lang);

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(me?.name || "");
  const [townSheet, setTownSheet] = useState(false);
  const [delSheet, setDelSheet] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [admin, setAdmin] = useState(false);

  useEffect(() => { let live = true; SANGHA_AUTH.isAdmin().then((a) => { if (live) setAdmin(a); }); return () => { live = false; }; }, []);

  const run = async (fn: () => Promise<Result<unknown>>): Promise<boolean> => {
    setBusy(true); setError(null);
    const r = await fn();
    setBusy(false);
    if (!r.ok) setError(r.error);
    return r.ok;
  };

  const saveName = async () => { if (await run(() => SANGHA_ME.rename(name))) setEditing(false); };
  const exportData = () => run(async () => { const r = await SANGHA_ME.exportData(); if (r.ok) download("sangha-data.json", r.data); return r; });
  const signOut = () => run(async () => { const r = await SANGHA_AUTH.signOut(); SANGHA_ME.clear(); return r; });
  const deleteAccount = async () => { if (await run(() => SANGHA_AUTH.deleteAccount())) { SANGHA_ME.clear(); setDelSheet(false); } };

  const langOpts = SANGHA_L.langs.map((l) => ({ value: l.value as Lang, label: l.label }));

  return (
    <Screen name="me">
      <Topbar title={t("sangha.me.title")} />
      <div style={{ padding: "0 var(--gut)" }}>
        {user?.handle && <Note>{SANGHA_L.tf("sangha.me.signedin", lang, { email: user.handle })}</Note>}
        {error && <Note caution>{error}</Note>}
        <Panel>
          {editing ? (
            <div className="set-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
              <Input type="text" autoFocus maxLength={60} value={name} onChange={(e) => setName(e.target.value)} aria-label={t("sangha.me.name")} />
              {name.trim().length > 0 && !nameOk(name) && <Note caution>{t("sangha.me.name.bad")}</Note>}
              <div style={{ display: "flex", gap: 8 }}>
                <button type="button" className="cta" disabled={!nameOk(name) || busy} onClick={() => void saveName()}>{t("sangha.save")}</button>
                <button type="button" className="ghost" onClick={() => { setEditing(false); setName(me?.name || ""); }}>{t("sangha.cancel")}</button>
              </div>
            </div>
          ) : (
            <Row label={t("sangha.me.name")} sub={me?.name || ""} onClick={() => { setName(me?.name || ""); setEditing(true); }} />
          )}
          <Row label={t("sangha.me.town")} sub={me ? townLabel({ town: me.town, admin: me.admin, cc: me.cc }) : ""} onClick={() => setTownSheet(true)} />
        </Panel>

        <Eyebrow>{t("sangha.me.looks")}</Eyebrow>
        <Panel>
          <Row label={t("sangha.me.theme")} ctl={<Chips options={[{ value: "day", label: t("sangha.me.theme.day") }, { value: "night", label: t("sangha.me.theme.night") }]} value={prefs.theme} onChange={(v) => SANGHA_PREFS.setTheme(v)} />} />
          <Row label={t("sangha.me.lang")} ctl={<Chips options={langOpts} value={prefs.lang} onChange={(v) => SANGHA_PREFS.setLang(v)} />} />
          <Row label={t("sangha.me.size")} ctl={<Chips options={SCALES.map((s) => ({ value: String(s), label: Math.round(s * 100) + "%" }))} value={String(prefs.uiScale)} onChange={(v) => SANGHA_PREFS.setScale(Number(v))} />} />
        </Panel>

        <Eyebrow>{t("sangha.me.account")}</Eyebrow>
        <Panel>
          <Row label={t("sangha.me.myposts")} onClick={() => go("myposts")} />
          <Row label={t("sangha.me.export")} sub={t("sangha.me.export.sub")} onClick={() => void exportData()} />
          {admin && <Row label={t("sangha.me.admin")} onClick={() => go("admin")} />}
          <Row label={t("sangha.me.signout")} onClick={() => void signOut()} />
          <Row label={t("sangha.me.delete")} caution onClick={() => setDelSheet(true)} />
        </Panel>

        <Eyebrow>{t("sangha.me.about")}</Eyebrow>
        <Panel>
          <Row label={t("sangha.me.anushtaanam")} href={ANUSHTAANAM_URL} />
          <Row label={t("sangha.me.privacy")} href="/legal/privacy.html" />
          <Row label={t("sangha.me.terms")} href="/legal/terms.html" />
        </Panel>
        <Note>{GAZ_CREDIT[lang]}</Note>
      </div>

      <TownSheet open={townSheet} onClose={() => setTownSheet(false)} onPick={(town) => void run(() => SANGHA_ME.setTown(town))} overlayEl={overlayEl} lang={lang} />
      <ConfirmSheet open={delSheet} onClose={() => setDelSheet(false)} title={t("sangha.me.delete")} body={t("sangha.me.delete.body")}
        action={t("sangha.me.delete")} caution onConfirm={deleteAccount} overlayEl={overlayEl} lang={lang} />
    </Screen>
  );
}
