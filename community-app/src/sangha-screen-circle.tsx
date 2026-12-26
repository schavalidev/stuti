/* ============================================================
   SANGHA — one circle
   Name and about, the town, what it is around, who is in it, and
   then the three sections that hang off a circle: the board, the
   sittings and the events. The board is read only by members, so the
   server returns nothing to an outsider and the page says why.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import {
  apiBoard, apiCircleMembers, apiEventsByCircle, apiRemoveMember, apiSetRole, apiSittingsByCircle,
  type CircleCard, type CircleMember, type EventCard, type PostCard, type SittingCard,
} from "./sangha-api";
import type { ScreenProps } from "./sangha-app";
import { SANGHA_AUTH } from "./sangha-auth";
import { readerLink } from "./sangha-catalogue";
import { circleAround } from "./sangha-circle-card";
import { SANGHA_CIRCLES } from "./sangha-circles";
import { EventCardView } from "./sangha-event-card";
import { EventNewSheet } from "./sangha-event-new-sheet";
import { townLabel } from "./sangha-gaz";
import { SANGHA_L } from "./sangha-i18n";
import { HideRow, ReportRow } from "./sangha-report-sheet";
import { SittingCardView } from "./sangha-sitting-card";
import { SittingNewSheet } from "./sangha-sitting-new-sheet";
import { SANGHA_SEEN } from "./sangha-store";
import { okv, type Result } from "./sangha-supabase";
import { ThreadCardView } from "./sangha-thread-card";
import { ThreadNewSheet } from "./sangha-thread-new-sheet";
import { Busy, ConfirmButton, Empty, Eyebrow, Note, Row, Screen, Topbar, useLoad, useSub } from "./sangha-ui";

type Page = { circle: CircleCard; members: CircleMember[]; board: PostCard[]; sittings: SittingCard[]; events: EventCard[] };

/* the circle and its four lists in one load; the board alone is allowed to fail for a non-member */
async function loadPage(id: string): Promise<Result<Page>> {
  const c = await SANGHA_CIRCLES.fetchOne(id);
  if (!c.ok) return c;
  const [m, b, s, e] = await Promise.all([apiCircleMembers(id), apiBoard(id), apiSittingsByCircle(id), apiEventsByCircle(id)]);
  if (!m.ok) return m;
  if (!s.ok) return s;
  if (!e.ok) return e;
  return okv({ circle: c.data, members: m.data, board: b.ok ? b.data : [], sittings: s.data, events: e.data });
}

export function CircleScreen({ go, back, lang, id, title, overlayEl }: ScreenProps) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  useSub(SANGHA_CIRCLES.subscribe);
  const cid = id || "";
  const { data, error, busy, reload } = useLoad(() => loadPage(cid), [cid]);
  const [sheet, setSheet] = useState<"thread" | "sitting" | "event" | null>(null);
  const [actErr, setActErr] = useState<string | null>(null);
  const [acting, setActing] = useState(false);
  const marked = useRef(false);

  /* the unread mark moves once the board has actually been read here, not on a failed load */
  useEffect(() => {
    if (data && data.circle.mine && !marked.current) { marked.current = true; SANGHA_SEEN.mark(cid); }
  }, [data, cid]);

  const act = async (fn: () => Promise<Result<unknown>>) => {
    if (acting) return;
    setActing(true); setActErr(null);
    const r = await fn();
    setActing(false);
    if (!r.ok) setActErr(r.error); else reload();
  };

  const c = data?.circle;
  const me = SANGHA_AUTH.get()?.id || "";
  const hosts = data ? data.members.filter((m) => m.role === "host") : [];
  const loneHost = !!c && c.host && hosts.length === 1 && (data?.members.length || 0) > 1;

  const planned = data ? data.sittings.filter((s) => s.status === "planned") : [];
  const past = data ? data.sittings.filter((s) => s.status !== "planned").slice().reverse() : [];
  const pinned = data ? data.board.filter((p) => p.pinned) : [];
  const rest = data ? data.board.filter((p) => !p.pinned) : [];

  return (
    <Screen name="circle">
      <Topbar title={c?.name || title || t("sangha.circles.title")} onBack={back} />
      <div style={{ padding: "0 var(--gut) 24px" }}>
        {error && <Note caution>{error}</Note>}
        {busy && !data && <Busy />}
        {c && (
          <>
            {c.hidden && <Note caution>{t("sangha.circles.hiddenNote")}</Note>}
            {c.about && <p className="set-note" style={{ fontSize: "1rem", color: "var(--ink)" }}>{c.about}</p>}
            <div className="sangha-meta">
              <span>{circleAround(c, lang)}</span>
              <span>{townLabel(c)}</span>
            </div>

            <div className="set-body" style={{ marginTop: 14 }}>
              {c.place_id && <Row label={c.place_name || t("sangha.circles.place")} sub={t("sangha.circles.kind." + c.kind)} onClick={() => go("place", { id: c.place_id! })} />}
              {c.text_id && <Row label={t("sangha.circles.openReader")} sub={c.text_title || undefined} href={readerLink(c.text_id)} />}
            </div>

            <div className="set-sect">
              <Eyebrow count={data!.members.length}>{t("sangha.circles.membersCap")}</Eyebrow>
              <div className="sangha-who">
                {data!.members.map((m) => (
                  <span key={m.user_id}>{m.name || t("sangha.former")}{m.role === "host" ? " " + t("sangha.circles.host") : ""}</span>
                ))}
              </div>
              {c.host && data!.members.some((m) => m.user_id !== me) && (
                <div className="set-body" style={{ marginTop: 12 }}>
                  {data!.members.filter((m) => m.user_id !== me).map((m) => (
                    <Row key={m.user_id} label={m.name || t("sangha.former")} sub={m.role === "host" ? t("sangha.circles.host") : undefined}
                      ctl={
                        <span className="sangha-pill-row">
                          {m.role !== "host" && (
                            <ConfirmButton label={t("sangha.circles.makeHost")} confirmLabel={t("sangha.confirm")}
                              onConfirm={() => act(() => apiSetRole(cid, m.user_id, "host"))} />
                          )}
                          <ConfirmButton label={t("sangha.circles.remove")} confirmLabel={t("sangha.confirm")} caution
                            onConfirm={() => act(() => apiRemoveMember(cid, m.user_id))} />
                        </span>
                      } />
                  ))}
                </div>
              )}
              <div className="sangha-pill-row" style={{ marginTop: 12 }}>
                {!c.mine && (
                  <button type="button" className="cta" disabled={acting} onClick={() => void act(() => SANGHA_CIRCLES.join(cid))}>{t("sangha.circles.join")}</button>
                )}
                {c.mine && loneHost && <button type="button" className="ghost" disabled>{t("sangha.circles.handOver")}</button>}
                {c.mine && !loneHost && (
                  <ConfirmButton label={t("sangha.circles.leave")} confirmLabel={t("sangha.confirm")} caution
                    onConfirm={() => act(() => SANGHA_CIRCLES.leave(cid))} />
                )}
              </div>
              {c.mine && loneHost && <Note>{t("sangha.circles.handOverNote")}</Note>}
              {actErr && <Note caution>{actErr}</Note>}
            </div>

            <div className="set-sect">
              <Eyebrow count={data!.board.length || undefined}>{t("sangha.circles.board")}</Eyebrow>
              {!c.mine && <Note>{t("sangha.circles.boardJoin")}</Note>}
              {c.mine && data!.board.length === 0 && <Empty text={t("sangha.circles.boardEmpty")} />}
              <div className="set-body">
                {[...pinned, ...rest].map((p) => <ThreadCardView key={p.id} t={p} lang={lang} onOpen={() => go("thread", { id: p.id, title: p.title })} />)}
              </div>
              {c.mine && <button type="button" className="cta" style={{ marginTop: 12 }} onClick={() => setSheet("thread")}>{t("sangha.circles.startThread")}</button>}
            </div>

            <div className="set-sect">
              <Eyebrow count={data!.sittings.length || undefined}>{t("sangha.circles.sittings")}</Eyebrow>
              {data!.sittings.length === 0 && <Empty text={t("sangha.circles.sittingsEmpty")} />}
              <div className="set-body">
                {[...planned, ...past].map((s) => <SittingCardView key={s.id} s={s} lang={lang} showCircle={false} onOpen={() => go("sitting", { id: s.id, title: s.title })} />)}
              </div>
              {c.mine && <button type="button" className="ghost" style={{ marginTop: 12 }} onClick={() => setSheet("sitting")}>{t("sangha.circles.callSitting")}</button>}
            </div>

            <div className="set-sect">
              <Eyebrow count={data!.events.length || undefined}>{t("sangha.circles.events")}</Eyebrow>
              {data!.events.length === 0 && <Empty text={t("sangha.circles.eventsEmpty")} />}
              <div className="set-body">
                {data!.events.map((e) => <EventCardView key={e.id} e={e} lang={lang} onOpen={() => go("event", { id: e.id, title: e.title })} />)}
              </div>
              {c.mine && <button type="button" className="ghost" style={{ marginTop: 12 }} onClick={() => setSheet("event")}>{t("sangha.circles.postEvent")}</button>}
            </div>

            <div className="set-sect set-body">
              <ReportRow kind="circle" id={cid} lang={lang} overlayEl={overlayEl} />
              <HideRow kind="circle" id={cid} hidden={c.hidden} lang={lang} onChanged={reload} />
            </div>

            <ThreadNewSheet open={sheet === "thread"} onClose={() => setSheet(null)} circleId={cid} overlayEl={overlayEl} lang={lang}
              onCreated={(pid) => { setSheet(null); go("thread", { id: pid }); }} />
            <SittingNewSheet open={sheet === "sitting"} onClose={() => setSheet(null)} circle={c} overlayEl={overlayEl} lang={lang}
              onCalled={(sid) => { setSheet(null); go("sitting", { id: sid }); }} />
            <EventNewSheet open={sheet === "event"} onClose={() => setSheet(null)} circle={c} overlayEl={overlayEl} lang={lang}
              onPosted={(eid) => { setSheet(null); go("event", { id: eid }); }} />
          </>
        )}
      </div>
    </Screen>
  );
}
