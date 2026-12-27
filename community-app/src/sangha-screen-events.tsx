/* ============================================================
   SANGHA — the Events tab
   The list is the store's cache, refreshed on mount and on return.
   A cancelled event is kept for seven days after its start so that
   people who saw it learn of the change, then dropped here.
   ============================================================ */
import { useEffect, useState } from "react";
import { SANGHA_L } from "./sangha-i18n";
import { Screen, Topbar, Empty, Note, Busy, useSub } from "./sangha-ui";
import type { ScreenProps } from "./sangha-app";
import type { EventCard } from "./sangha-api";
import { SANGHA_EVENTS } from "./sangha-events";
import { EventCardView } from "./sangha-event-card";
import { EventNewSheet } from "./sangha-event-new-sheet";
import { useVisitor, VisitorCta, VisitorTownRow } from "./sangha-visitor";

const WEEK = 7 * 24 * 60 * 60 * 1000;

function shown(list: EventCard[]): EventCard[] {
  const cut = Date.now() - WEEK;
  return list
    .filter((e) => e.status !== "cancelled" || Date.parse(e.starts_at) >= cut)
    .sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at));
}

export function EventsScreen({ go, lang, overlayEl }: ScreenProps) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  useSub(SANGHA_EVENTS.subscribe);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(SANGHA_EVENTS.near().length === 0);
  const [open, setOpen] = useState(false);
  const visitor = useVisitor();

  useEffect(() => {
    let live = true;
    SANGHA_EVENTS.refresh().then((r) => { if (!live) return; setError(r.ok ? null : r.error); setBusy(false); });
    return () => { live = false; };
  }, []);

  const list = shown(SANGHA_EVENTS.near());
  return (
    <Screen name="events">
      <Topbar title={t("sangha.events.title")} />
      {visitor && <VisitorTownRow lang={lang} overlayEl={overlayEl} onChanged={() => { setBusy(true); void SANGHA_EVENTS.refresh().then((r) => { setError(r.ok ? null : r.error); setBusy(false); }); }} />}
      {error && <Note caution>{error}</Note>}
      {busy && list.length === 0 && !error && <Busy />}
      {!busy && list.length === 0 && !error && <Empty text={t("sangha.events.empty")} />}
      <div className="set-sect">
        {list.map((e) => <EventCardView key={e.id} e={e} lang={lang} onOpen={() => go("event", { id: e.id, title: e.title })} />)}
      </div>
      {visitor ? <VisitorCta go={go} lang={lang} /> : (
        <div className="set-sect">
          <button type="button" className="cta" onClick={() => setOpen(true)}>{t("sangha.events.post")}</button>
        </div>
      )}
      <EventNewSheet open={open} onClose={() => setOpen(false)} overlayEl={overlayEl} lang={lang}
        onPosted={(id) => { setOpen(false); void SANGHA_EVENTS.refresh(); go("event", { id }); }} />
    </Screen>
  );
}
