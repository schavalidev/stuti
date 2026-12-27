/* ============================================================
   SANGHA — one event
   Everything on the page comes from one card read. The poster alone
   sees Edit, Cancel and Restore; the server refuses anyone else, so
   the client only hides the buttons.
   ============================================================ */
import { useState } from "react";
import { SANGHA_L } from "./sangha-i18n";
import { SANGHA_AUTH } from "./sangha-auth";
import { Screen, Topbar, Eyebrow, Row, Panel, Note, Busy, Badge, ConfirmButton, useLoad, fmtWhen, fmtDay, fmtZone } from "./sangha-ui";
import { townLabel } from "./sangha-gaz";
import { apiUpdateEvent } from "./sangha-api";
import type { ScreenProps } from "./sangha-app";
import { SANGHA_EVENTS } from "./sangha-events";
import { EventNewSheet } from "./sangha-event-new-sheet";
import { ReportRow, HideRow } from "./sangha-report-sheet";
import { useVisitor } from "./sangha-visitor";

export function EventScreen({ go, back, lang, id, overlayEl }: ScreenProps) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const { data: e, error, busy, reload } = useLoad(() => SANGHA_EVENTS.fetchOne(id || ""), [id]);
  const [editing, setEditing] = useState(false);
  const [actError, setActError] = useState<string | null>(null);
  const visitor = useVisitor();

  const setStatus = async (status: "planned" | "cancelled") => {
    if (!e) return;
    const r = await apiUpdateEvent(e.id, { status });
    setActError(r.ok ? null : r.error);
    if (r.ok) { reload(); void SANGHA_EVENTS.refresh(); }
  };

  if (!e) {
    return (
      <Screen name="event">
        <Topbar title={t("sangha.events.one")} onBack={back} />
        {busy && !error && <Busy />}
        {error && <Note caution>{error}</Note>}
      </Screen>
    );
  }

  const mine = SANGHA_AUTH.get()?.id === e.created_by;
  const zone = fmtZone(e.starts_at, e.tz, lang);
  const cancelled = e.status === "cancelled";
  const placeLabel = e.place_name || e.place || "";

  return (
    <Screen name="event">
      <Topbar title={t("sangha.events.one")} onBack={back} />
      <div className="set-sect">
        <div className="sangha-pill-row">
          <Badge text={t("sangha.events.kind." + e.kind)} />
          {cancelled && <Badge text={t("sangha.events.cancelled")} caution />}
        </div>
        <h2 className="display" style={{ fontWeight: 400 }}>{e.title}</h2>
        {e.speaker && <p className="sangha-meta"><span>{t("sangha.events.speaker")}: {e.speaker}</span></p>}
      </div>
      {error && <Note caution>{error}</Note>}

      <Panel>
        <Row label={fmtWhen(e.starts_at, lang)} sub={zone || undefined} />
        {e.ends_at && <Row label={t("sangha.events.until")} sub={fmtDay(e.ends_at, lang)} />}
        <Row label={t("sangha.events.mode")} sub={t("sangha.mode." + e.mode)} />
        {e.mode !== "online" && placeLabel && (
          e.place_id
            ? <Row label={placeLabel} sub={t("sangha.events.place")} onClick={() => go("place", { id: e.place_id!, title: placeLabel })} />
            : <Row label={placeLabel} sub={t("sangha.events.place")} />
        )}
        {e.mode !== "in_person" && e.link && <Row label={t("sangha.events.openlink")} sub={e.link} href={e.link} />}
      </Panel>

      {e.about && (
        <div className="set-sect">
          <Eyebrow>{t("sangha.events.about")}</Eyebrow>
          <p className="sangha-post-body">{e.about}</p>
        </div>
      )}

      <Eyebrow>{t("sangha.events.filed")}</Eyebrow>
      <Panel>
        {e.circle_id && e.circle_name
          ? <Row label={e.circle_name} sub={townLabel(e)} onClick={() => go("circle", { id: e.circle_id!, title: e.circle_name || undefined })} />
          : <Row label={townLabel(e)} />}
        <Row label={t("sangha.events.postedbycap")} sub={e.author_name || t("sangha.former")} />
      </Panel>

      {actError && <Note caution>{actError}</Note>}
      {mine && (
        <div className="set-sect sangha-pill-row">
          <button type="button" className="ghost" onClick={() => setEditing(true)}>{t("sangha.events.edit")}</button>
          {cancelled
            ? <button type="button" className="ghost" onClick={() => void setStatus("planned")}>{t("sangha.events.restore")}</button>
            : <ConfirmButton label={t("sangha.events.cancelevent")} confirmLabel={t("sangha.confirm")} caution onConfirm={() => setStatus("cancelled")} />}
        </div>
      )}

      <Panel>
        {!visitor && <ReportRow kind="event" id={e.id} lang={lang} overlayEl={overlayEl} />}
        <HideRow kind="event" id={e.id} hidden={e.hidden} lang={lang} onChanged={reload} />
      </Panel>

      <EventNewSheet open={editing} onClose={() => setEditing(false)} overlayEl={overlayEl} lang={lang} edit={e}
        onPosted={() => { setEditing(false); reload(); void SANGHA_EVENTS.refresh(); }} />
    </Screen>
  );
}
