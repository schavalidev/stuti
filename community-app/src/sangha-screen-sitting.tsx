/* ============================================================
   SANGHA — one sitting
   Three reads run together (the card, the answers, the circle) because
   the page needs the circle's host flag to decide whose buttons to show,
   and the caller's name comes from a fourth, small read.
   ============================================================ */
import { useEffect, useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { okv, type Result } from "./sangha-supabase";
import { SANGHA_AUTH } from "./sangha-auth";
import { readerLink } from "./sangha-catalogue";
import { Screen, Topbar, Eyebrow, Row, Panel, Field, Input, Note, Busy, Badge, ConfirmButton, useLoad, fmtWhen, fmtZone } from "./sangha-ui";
import type { ScreenProps } from "./sangha-app";
import { apiRsvps, apiAnswer, apiCircle, apiNames, apiUpdateSitting, type Answer, type Rsvp, type SittingCard, type CircleCard } from "./sangha-api";
import { SANGHA_SITTINGS, SITTING_KINDS, MODES } from "./sangha-sittings";
import { sittingWhere } from "./sangha-sitting-card";
import { ReportRow, HideRow } from "./sangha-report-sheet";

SANGHA_L.add({
  "sangha.sittings.title": { roman: "Sitting", deva: "बैठक", telugu: "సమావేశం" },
  "sangha.sittings.circle": { roman: "Circle", deva: "मण्डल", telugu: "మండలం" },
  "sangha.sittings.when": { roman: "When", deva: "कब", telugu: "ఎప్పుడు" },
  "sangha.sittings.minutes": { roman: "{n} minutes", deva: "{n} मिनट", telugu: "{n} నిమిషాలు" },
  "sangha.sittings.where": { roman: "Where", deva: "कहाँ", telugu: "ఎక్కడ" },
  "sangha.sittings.link": { roman: "Join online", deva: "ऑनलाइन जुड़ें", telugu: "ఆన్‌లైన్‌లో చేరండి" },
  "sangha.sittings.linkby": { roman: "Link given by {name}", deva: "{name} ने यह कड़ी दी है", telugu: "{name} ఇచ్చిన లింకు" },
  "sangha.sittings.text": { roman: "Text", deva: "पाठ", telugu: "పాఠం" },
  "sangha.sittings.openreader": { roman: "Open in Anushtaanam", deva: "अनुष्ठानम् में खोलें", telugu: "అనుష్ఠానంలో తెరవండి" },
  "sangha.sittings.note": { roman: "Note", deva: "टिप्पणी", telugu: "గమనిక" },
  "sangha.sittings.youranswer": { roman: "Your answer", deva: "आपका उत्तर", telugu: "మీ సమాధానం" },
  "sangha.sittings.eyebrow.coming": { roman: "Coming", deva: "आ रहे हैं", telugu: "వస్తున్నవారు" },
  "sangha.sittings.eyebrow.maybe": { roman: "Maybe", deva: "शायद", telugu: "బహుశా" },
  "sangha.sittings.nobody": { roman: "No one has answered yet.", deva: "अभी किसी ने उत्तर नहीं दिया है।", telugu: "ఇంకా ఎవరూ సమాధానం ఇవ్వలేదు." },
  "sangha.sittings.host": { roman: "For the caller and hosts", deva: "बुलाने वाले और संचालकों के लिए", telugu: "పిలిచినవారికి, నిర్వాహకులకు" },
  "sangha.sittings.markheld": { roman: "Mark held", deva: "हो चुकी, ऐसा दर्ज करें", telugu: "జరిగినట్లు నమోదు చేయండి" },
  "sangha.sittings.afterbegins": { roman: "After it begins", deva: "शुरू होने के बाद", telugu: "ప్రారంభమైన తరువాత" },
  "sangha.sittings.came": { roman: "How many came", deva: "कितने आए", telugu: "ఎంతమంది వచ్చారు" },
  "sangha.sittings.reached": { roman: "Where the reading reached", deva: "पाठ कहाँ तक पहुँचा", telugu: "పారాయణ ఎక్కడి వరకు చేరింది" },
  "sangha.sittings.cancel": { roman: "Cancel the sitting", deva: "बैठक रद्द करें", telugu: "సమావేశాన్ని రద్దు చేయండి" },
  "sangha.sittings.reopen": { roman: "Reopen", deva: "फिर से खोलें", telugu: "మళ్ళీ తెరవండి" },
  "sangha.sittings.joincircle": { roman: "Join the circle to see this sitting.", deva: "यह बैठक देखने के लिए मण्डल से जुड़ें।", telugu: "ఈ సమావేశాన్ని చూడటానికి మండలంలో చేరండి." },
  "sangha.sittings.cameneeded": { roman: "Please give how many came.", deva: "कृपया बताएँ कि कितने आए।", telugu: "దయచేసి ఎంతమంది వచ్చారో తెలపండి." },
});

type Page = { s: SittingCard; rsvps: Rsvp[]; circle: CircleCard | null; callerName: string };

async function loadPage(id: string): Promise<Result<Page>> {
  const r = await SANGHA_SITTINGS.fetchOne(id);
  if (!r.ok) return r;
  const s = r.data;
  const [rs, c, names] = await Promise.all([apiRsvps(id), apiCircle(s.circle_id), apiNames(s.created_by ? [s.created_by] : [])]);
  if (!rs.ok) return rs;
  /* a circle the viewer may not read is no reason to hide the sitting they may */
  const circle = c.ok ? c.data : null;
  const callerName = names.ok && s.created_by ? names.data[s.created_by] || "" : "";
  return okv({ s, rsvps: rs.data, circle, callerName });
}

export function SittingScreen(p: ScreenProps) {
  const { lang, id, circle: circleId } = p;
  const t = (k: string) => SANGHA_L.t(k, lang);
  const { data, error, busy, reload } = useLoad(() => loadPage(id || ""), [id]);
  const [err, setErr] = useState<string | null>(null);
  const [came, setCame] = useState("");
  const [reached, setReached] = useState("");
  const [working, setWorking] = useState(false);
  /* the clock is read on a timer so "After it begins" lifts without a reload */
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const h = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(h); }, []);

  const act = async (fn: () => Promise<Result>) => {
    setWorking(true); setErr(null);
    const r = await fn();
    setWorking(false);
    if (!r.ok) { setErr(r.error); return; }
    reload();
  };

  if (busy && !data) return <Screen name="sitting"><Topbar title={t("sangha.sittings.title")} onBack={p.back} /><Busy /></Screen>;
  if (!data) {
    return (
      <Screen name="sitting">
        <Topbar title={t("sangha.sittings.title")} onBack={p.back} />
        <div style={{ padding: "0 var(--gut)" }}>
          <Note caution>{error || t("sangha.notfound")}</Note>
          {/* a sitting of a circle the viewer is not in is unreadable, so the way forward is the circle */}
          {error === "sangha.err.notfound" && <Note>{t("sangha.sittings.joincircle")}</Note>}
          {error === "sangha.err.notfound" && circleId && (
            <Panel><Row label={t("sangha.sittings.circle")} onClick={() => p.go("circle", { id: circleId })} /></Panel>
          )}
        </div>
      </Screen>
    );
  }

  const { s, rsvps, circle, callerName } = data;
  const me = SANGHA_AUTH.get()?.id;
  const planned = s.status === "planned";
  const mayManage = !!me && (s.created_by === me || !!circle?.host);
  const begun = Date.parse(s.starts_at) <= now;
  const zone = fmtZone(s.starts_at, s.tz, lang);
  const kind = SITTING_KINDS.find((k) => k.value === s.kind);
  const mode = MODES.find((m) => m.value === s.mode);
  const where = sittingWhere(s, lang);
  const coming = rsvps.filter((r) => r.answer === "coming");
  const maybe = rsvps.filter((r) => r.answer === "maybe");
  const answers: Answer[] = ["coming", "maybe", "no"];

  const markHeld = () => {
    const n = parseInt(came, 10);
    if (!Number.isFinite(n) || n < 0) { setErr(t("sangha.sittings.cameneeded")); return; }
    void act(() => apiUpdateSitting(s.id, { status: "held", came: n, reached: s.kind === "parayana" && reached.trim() ? reached.trim() : null }));
  };

  return (
    <Screen name="sitting">
      <Topbar title={t("sangha.sittings.title")} onBack={p.back} />
      <div style={{ padding: "0 var(--gut)" }}>
        <h2 className="display" style={{ fontWeight: 400, margin: "8px 0 4px" }}>{s.title}</h2>
        <div className="sangha-meta">
          {kind && <span>{t(kind.key)}</span>}
          {s.status === "held" && <Badge text={SANGHA_L.tf("sangha.sittings.held", lang, { n: s.came ?? 0 })} />}
          {s.status === "cancelled" && <Badge caution text={t("sangha.sittings.cancelled")} />}
        </div>

        <Panel>
          <Row label={s.circle_name} sub={t("sangha.sittings.circle")} onClick={() => p.go("circle", { id: s.circle_id, title: s.circle_name })} />
          <Row label={fmtWhen(s.starts_at, lang)} sub={[zone, SANGHA_L.tf("sangha.sittings.minutes", lang, { n: s.minutes })].filter(Boolean).join(" · ")} />
          {mode && <Row label={t(mode.key)} />}
          {s.mode !== "online" && where && (
            s.place_id
              ? <Row label={s.place_name || where} sub={t("sangha.sittings.where")} onClick={() => p.go("place", { id: s.place_id!, title: s.place_name || undefined })} />
              : <Row label={s.place || ""} sub={t("sangha.sittings.where")} />
          )}
          {s.mode !== "in_person" && s.link && (
            <Row label={t("sangha.sittings.link")} sub={callerName ? SANGHA_L.tf("sangha.sittings.linkby", lang, { name: callerName }) : s.link} href={s.link} />
          )}
          {s.text_id && s.text_title && (
            <Row label={s.text_title} sub={t("sangha.sittings.openreader")} href={readerLink(s.text_id)} />
          )}
        </Panel>

        {s.note && (
          <div className="set-sect">
            <Eyebrow>{t("sangha.sittings.note")}</Eyebrow>
            <p className="sangha-post-body">{s.note}</p>
          </div>
        )}

        {planned && (
          <div className="set-sect">
            <Eyebrow>{t("sangha.sittings.youranswer")}</Eyebrow>
            <div className="sangha-answer">
              {answers.map((a) => (
                <button key={a} type="button" className={"ghost" + (s.my_answer === a ? " on" : "")} disabled={working}
                  aria-pressed={s.my_answer === a}
                  onClick={() => void act(() => apiAnswer(s.id, s.my_answer === a ? null : a))}>
                  {t("sangha.sittings.answer." + a)}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="set-sect">
          <Eyebrow count={coming.length}>{t("sangha.sittings.eyebrow.coming")}</Eyebrow>
          {coming.length ? <div className="sangha-who">{coming.map((r) => <span key={r.user_id}>{r.name || t("sangha.former")}</span>)}</div>
            : <Note>{t("sangha.sittings.nobody")}</Note>}
        </div>
        {maybe.length > 0 && (
          <div className="set-sect">
            <Eyebrow count={maybe.length}>{t("sangha.sittings.eyebrow.maybe")}</Eyebrow>
            <div className="sangha-who">{maybe.map((r) => <span key={r.user_id}>{r.name || t("sangha.former")}</span>)}</div>
          </div>
        )}

        {mayManage && (
          <div className="set-sect">
            <Eyebrow>{t("sangha.sittings.host")}</Eyebrow>
            {planned ? (
              <Panel>
                <Field label={t("sangha.sittings.came")}>
                  <Input type="number" inputMode="numeric" min={0} max={10000} value={came} disabled={!begun} onChange={(e) => setCame(e.target.value)} />
                </Field>
                {s.kind === "parayana" && (
                  <Field label={t("sangha.sittings.reached")}>
                    <Input maxLength={200} value={reached} disabled={!begun} onChange={(e) => setReached(e.target.value)} />
                  </Field>
                )}
                <Row label={t("sangha.sittings.markheld")} sub={begun ? undefined : t("sangha.sittings.afterbegins")}
                  ctl={<button type="button" className="ghost" disabled={!begun || working} onClick={markHeld}>{t("sangha.sittings.markheld")}</button>} />
                <Row label={t("sangha.sittings.cancel")} caution
                  ctl={<ConfirmButton caution label={t("sangha.sittings.cancel")} confirmLabel={t("sangha.confirm")}
                    onConfirm={() => act(() => apiUpdateSitting(s.id, { status: "cancelled" }))} />} />
              </Panel>
            ) : (
              <Panel>
                <Row label={t("sangha.sittings.reopen")}
                  ctl={<button type="button" className="ghost" disabled={working} onClick={() => void act(() => apiUpdateSitting(s.id, { status: "planned" }))}>{t("sangha.sittings.reopen")}</button>} />
              </Panel>
            )}
          </div>
        )}

        {err && <Note caution>{err}</Note>}

        <div className="set-sect">
          <Panel>
            <ReportRow kind="sitting" id={s.id} lang={lang} overlayEl={p.overlayEl} />
            <HideRow kind="sitting" id={s.id} hidden={s.hidden} lang={lang} onChanged={reload} />
          </Panel>
        </div>
      </div>
    </Screen>
  );
}
