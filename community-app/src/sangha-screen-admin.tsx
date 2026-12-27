/* ============================================================
   SANGHA — Admin screen
   Reports, hidden items, member trust, removal from a circle, and the
   moderation log. Every section reads live and reloads after a change,
   because an admin's action is only known to have taken when the
   server shows it.
   ============================================================ */
import React, { useEffect, useState } from "react";
import type { ScreenProps } from "./sangha-app";
import { SANGHA_ADMIN } from "./sangha-admin";
import { SANGHA_AUTH } from "./sangha-auth";
import { townLabel } from "./sangha-gaz";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { Badge, Busy, ConfirmButton, Empty, Eyebrow, Field, Input, Note, Panel, Row, Screen, Topbar, fmtAgo, fmtWhen, useLoad } from "./sangha-ui";
import type { CircleMember, HiddenAll, HideKind, Member, ModLine, ReportCard, ReportKind, ReportTarget } from "./sangha-api";

SANGHA_L.add({
  "sangha.admin.title": { roman: "Admin", deva: "प्रशासन", telugu: "నిర్వహణ" },
  "sangha.admin.only": { roman: "This screen is for the admins.", deva: "यह स्क्रीन प्रशासकों के लिए है।", telugu: "ఈ తెర నిర్వాహకుల కోసం." },
  "sangha.admin.reports": { roman: "Open reports", deva: "खुली शिकायतें", telugu: "తెరిచి ఉన్న ఫిర్యాదులు" },
  "sangha.admin.reports.closed": { roman: "Closed reports", deva: "बंद शिकायतें", telugu: "మూసివేసిన ఫిర్యాదులు" },
  "sangha.admin.reports.none": { roman: "There are no open reports.", deva: "कोई खुली शिकायत नहीं है।", telugu: "తెరిచి ఉన్న ఫిర్యాదులు లేవు." },
  "sangha.admin.reports.noneclosed": { roman: "There are no closed reports.", deva: "कोई बंद शिकायत नहीं है।", telugu: "మూసివేసిన ఫిర్యాదులు లేవు." },
  "sangha.admin.showclosed": { roman: "Show closed reports", deva: "बंद शिकायतें दिखाएँ", telugu: "మూసివేసిన ఫిర్యాదులు చూపించు" },
  "sangha.admin.hideclosed": { roman: "Hide closed reports", deva: "बंद शिकायतें छिपाएँ", telugu: "మూసివేసిన ఫిర్యాదులు దాచు" },
  "sangha.admin.by": { roman: "Reported by {name}, {ago}", deva: "{name} ने बताया, {ago}", telugu: "{name} తెలిపారు, {ago}" },
  "sangha.admin.closedby": { roman: "Closed by {name}", deva: "{name} ने बंद किया", telugu: "{name} మూసివేశారు" },
  "sangha.admin.someone": { roman: "a member", deva: "एक सदस्य", telugu: "ఒక సభ్యులు" },
  "sangha.admin.reason": { roman: "Reason", deva: "कारण", telugu: "కారణం" },
  "sangha.admin.removed": { roman: "Removed", deva: "हटाया गया", telugu: "తొలగించబడింది" },
  "sangha.admin.open": { roman: "Open", deva: "खोलें", telugu: "తెరువు" },
  "sangha.admin.hide": { roman: "Hide", deva: "छिपाएँ", telugu: "దాచు" },
  "sangha.admin.show": { roman: "Show", deva: "दिखाएँ", telugu: "చూపించు" },
  "sangha.admin.close": { roman: "Close", deva: "बंद करें", telugu: "మూసివేయి" },
  "sangha.admin.reopen": { roman: "Reopen", deva: "फिर खोलें", telugu: "మళ్ళీ తెరువు" },
  "sangha.admin.noteph": { roman: "A note for the log, if you wish", deva: "चाहें तो लॉग के लिए एक टिप्पणी", telugu: "కావాలంటే లాగ్ కోసం ఒక గమనిక" },
  "sangha.admin.hiddennow": { roman: "Hidden now", deva: "अभी छिपाया हुआ", telugu: "ప్రస్తుతం దాచినవి" },
  "sangha.admin.hidden.none": { roman: "Nothing is hidden now.", deva: "अभी कुछ भी छिपाया नहीं है।", telugu: "ప్రస్తుతం ఏదీ దాచబడలేదు." },
  "sangha.admin.members": { roman: "Members", deva: "सदस्य", telugu: "సభ్యులు" },
  "sangha.admin.searchph": { roman: "Search by name", deva: "नाम से खोजें", telugu: "పేరుతో వెతకండి" },
  "sangha.admin.members.none": { roman: "No member by that name.", deva: "इस नाम का कोई सदस्य नहीं।", telugu: "ఆ పేరుతో సభ్యులు లేరు." },
  "sangha.admin.suspend": { roman: "Suspend", deva: "निलंबित करें", telugu: "నిలిపివేయి" },
  "sangha.admin.suspended": { roman: "Suspended", deva: "निलंबित", telugu: "నిలిపివేయబడ్డారు" },
  "sangha.admin.reinstate": { roman: "Reinstate", deva: "बहाल करें", telugu: "పునరుద్ధరించు" },
  "sangha.admin.trust.member": { roman: "Member", deva: "सदस्य", telugu: "సభ్యులు" },
  "sangha.admin.trust.suspended": { roman: "Suspended", deva: "निलंबित", telugu: "నిలిపివేయబడ్డారు" },
  "sangha.admin.removefrom": { roman: "Remove from a circle", deva: "मण्डल से हटाएँ", telugu: "మండలం నుండి తొలగించు" },
  "sangha.admin.circleid": { roman: "Circle", deva: "मण्डल", telugu: "మండలం" },
  "sangha.admin.circleidph": { roman: "Paste a circle id from a report", deva: "शिकायत से मण्डल की आईडी चिपकाएँ", telugu: "ఫిర్యాదు నుండి మండలం ఐడీ అతికించండి" },
  "sangha.admin.mycircles": { roman: "Or choose one of your circles", deva: "या अपने किसी मण्डल को चुनें", telugu: "లేదా మీ మండలాలలో ఒకటి ఎంచుకోండి" },
  "sangha.admin.load": { roman: "Load members", deva: "सदस्य दिखाएँ", telugu: "సభ్యులను చూపించు" },
  "sangha.admin.remove": { roman: "Remove", deva: "हटाएँ", telugu: "తొలగించు" },
  "sangha.admin.host": { roman: "Host", deva: "संचालक", telugu: "నిర్వాహకులు" },
  "sangha.admin.circle.none": { roman: "This circle has no members.", deva: "इस मण्डल में कोई सदस्य नहीं है।", telugu: "ఈ మండలంలో సభ్యులు లేరు." },
  "sangha.admin.log": { roman: "Log", deva: "लॉग", telugu: "లాగ్" },
  "sangha.admin.log.none": { roman: "Nothing has been logged yet.", deva: "अभी तक कुछ दर्ज नहीं हुआ।", telugu: "ఇంకా ఏదీ నమోదు కాలేదు." },
  "sangha.admin.kind.member": { roman: "Member", deva: "सदस्य", telugu: "సభ్యులు" },
  "sangha.admin.kind.circle": { roman: "Circle", deva: "मण्डल", telugu: "మండలం" },
  "sangha.admin.kind.post": { roman: "Post", deva: "पोस्ट", telugu: "పోస్ట్" },
  "sangha.admin.kind.reply": { roman: "Reply", deva: "उत्तर", telugu: "జవాబు" },
  "sangha.admin.kind.sitting": { roman: "Sitting", deva: "बैठक", telugu: "సమావేశం" },
  "sangha.admin.kind.event": { roman: "Event", deva: "कार्यक्रम", telugu: "కార్యక్రమం" },
  "sangha.admin.kind.place": { roman: "Place", deva: "स्थान", telugu: "స్థలం" },
  "sangha.admin.kind.review": { roman: "Review", deva: "समीक्षा", telugu: "సమీక్ష" },
});

const shortId = (id: string) => (id.length > 8 ? id.slice(0, 8) : id);
const kindLabel = (k: string, lang: Lang) => SANGHA_L.t("sangha.admin.kind." + k, lang);

/* one report with its target read inline; Open is shown only where the target's screen can be reached from what the api gives */
function ReportView({ r, lang, go, onChanged }: { r: ReportCard; lang: Lang; go: ScreenProps["go"]; onChanged: () => void }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [note, setNote] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const target = useLoad<ReportTarget | null>(() => SANGHA_ADMIN.target(r.target_kind, r.target_id), [r.target_id]);
  const tg = target.data;

  const act = async (p: Promise<{ ok: boolean; error?: string }>) => {
    const res = await p;
    if (!res.ok) { setErr(res.error || ""); return; }
    setErr(null);
    target.reload();
    onChanged();
  };

  let open: (() => void) | null = null;
  if (tg) {
    const k = tg.kind;
    if (k === "circle") open = () => go("circle", { id: tg.id, title: tg.title });
    else if (k === "post") open = () => go("thread", { id: tg.id, title: tg.title });
    else if (k === "sitting") open = () => go("sitting", { id: tg.id, title: tg.title });
    else if (k === "event") open = () => go("event", { id: tg.id, title: tg.title });
    else if (k === "place") open = () => go("place", { id: tg.id, title: tg.title });
    else if (k === "reply" && tg.circle_id) open = () => go("thread", { id: tg.circle_id as string });
    else if (k === "review" && tg.circle_id) open = () => go("place", { id: tg.circle_id as string });
    // for a reply circle_id carries the post id, for a review the place id
  }
  const canHide = tg && tg.kind !== "member";

  return (
    <div className="sangha-post">
      <div className="sangha-post-head">
        <span>{SANGHA_L.tf("sangha.admin.by", lang, { name: r.reporter_name || t("sangha.admin.someone"), ago: fmtAgo(r.created_at, lang) })}</span>
        <span>{kindLabel(r.target_kind, lang)}</span>
      </div>
      <div className="sangha-post-body">
        <p className="set-note">{t("sangha.admin.reason")}: {r.reason}</p>
        {target.busy && <Busy />}
        {target.error && <Note caution>{target.error}</Note>}
        {!target.busy && !target.error && (tg ? (
          <div className="sangha-card">
            <div className="sangha-meta">
              <span>{tg.title}</span>
              {tg.hidden && <Badge text={t("sangha.hidden")} caution />}
              {tg.trust === "suspended" && <Badge text={t("sangha.admin.suspended")} caution />}
            </div>
            {tg.body && <p className="set-note">{tg.body}</p>}
          </div>
        ) : <Badge text={t("sangha.admin.removed")} />)}
        {r.status === "closed" && r.closed_by_name && <p className="set-note">{SANGHA_L.tf("sangha.admin.closedby", lang, { name: r.closed_by_name })}{r.note ? " — " + r.note : ""}</p>}
      </div>
      <div className="sangha-pill-row">
        {open && <button type="button" className="ghost" onClick={open}>{t("sangha.admin.open")}</button>}
        {tg && tg.kind === "member" && tg.trust && (
          <ConfirmButton label={tg.trust === "suspended" ? t("sangha.admin.reinstate") : t("sangha.admin.suspend")} confirmLabel={t("sangha.confirm")}
            caution={tg.trust !== "suspended"} onConfirm={() => void act(SANGHA_ADMIN.setTrust(tg.id, tg.trust === "suspended" ? "member" : "suspended"))} />
        )}
        {canHide && tg && (
          <button type="button" className="ghost" onClick={() => void act(SANGHA_ADMIN.hide(tg.kind as HideKind, tg.id, !tg.hidden))}>
            {tg.hidden ? t("sangha.admin.show") : t("sangha.admin.hide")}
          </button>
        )}
        {r.status === "open" ? (
          <>
            <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("sangha.admin.noteph")} />
            <button type="button" className="ghost" onClick={() => void act(SANGHA_ADMIN.close(r.id, note))}>{t("sangha.admin.close")}</button>
          </>
        ) : (
          <button type="button" className="ghost" onClick={() => void act(SANGHA_ADMIN.reopen(r.id))}>{t("sangha.admin.reopen")}</button>
        )}
      </div>
      {err && <Note caution>{err}</Note>}
    </div>
  );
}

function Reports({ lang, go, onChanged, tick }: { lang: Lang; go: ScreenProps["go"]; onChanged: () => void; tick: number }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [closed, setClosed] = useState(false);
  const open = useLoad<ReportCard[]>(() => SANGHA_ADMIN.reports("open"), [tick]);
  const done = useLoad<ReportCard[]>(() => (closed ? SANGHA_ADMIN.reports("closed") : Promise.resolve({ ok: true as const, data: [] as ReportCard[] })), [closed, tick]);
  return (
    <>
      <Eyebrow count={open.data ? open.data.length : undefined}>{t("sangha.admin.reports")}</Eyebrow>
      <Panel>
        {open.busy && <Busy />}
        {open.error && <Note caution>{open.error}</Note>}
        {open.data && open.data.length === 0 && <Empty text={t("sangha.admin.reports.none")} />}
        {open.data?.map((r) => <ReportView key={r.id} r={r} lang={lang} go={go} onChanged={onChanged} />)}
      </Panel>
      <div className="sangha-pill-row">
        <button type="button" className="ghost" onClick={() => setClosed((v) => !v)}>{closed ? t("sangha.admin.hideclosed") : t("sangha.admin.showclosed")}</button>
      </div>
      {closed && (
        <>
          <Eyebrow count={done.data ? done.data.length : undefined}>{t("sangha.admin.reports.closed")}</Eyebrow>
          <Panel>
            {done.busy && <Busy />}
            {done.error && <Note caution>{done.error}</Note>}
            {done.data && done.data.length === 0 && <Empty text={t("sangha.admin.reports.noneclosed")} />}
            {done.data?.map((r) => <ReportView key={r.id} r={r} lang={lang} go={go} onChanged={onChanged} />)}
          </Panel>
        </>
      )}
    </>
  );
}

function HiddenNow({ lang, onChanged, tick }: { lang: Lang; onChanged: () => void; tick: number }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [err, setErr] = useState<string | null>(null);
  const h = useLoad<HiddenAll>(() => SANGHA_ADMIN.hidden(), [tick]);
  const d = h.data;
  const items: { kind: HideKind; id: string; label: string; sub: string }[] = [];
  if (d) {
    d.circles.forEach((c) => items.push({ kind: "circle", id: c.id, label: c.name, sub: c.about }));
    d.posts.forEach((p) => items.push({ kind: "post", id: p.id, label: p.title, sub: p.circle_name }));
    d.replies.forEach((r) => items.push({ kind: "reply", id: r.id, label: r.body.slice(0, 80), sub: r.author_name || "" }));
    d.sittings.forEach((s) => items.push({ kind: "sitting", id: s.id, label: s.title, sub: s.circle_name }));
    d.events.forEach((e) => items.push({ kind: "event", id: e.id, label: e.title, sub: e.town }));
    d.places.forEach((p) => items.push({ kind: "place", id: p.id, label: p.name, sub: p.town }));
    d.reviews.forEach((r) => items.push({ kind: "review", id: r.id, label: r.place_name, sub: r.body.slice(0, 80) }));
  }
  const show = async (kind: HideKind, id: string) => {
    const r = await SANGHA_ADMIN.hide(kind, id, false);
    if (!r.ok) { setErr(r.error); return; }
    setErr(null);
    onChanged();
  };
  return (
    <>
      <Eyebrow count={d ? items.length : undefined}>{t("sangha.admin.hiddennow")}</Eyebrow>
      <Panel>
        {h.busy && <Busy />}
        {h.error && <Note caution>{h.error}</Note>}
        {err && <Note caution>{err}</Note>}
        {d && items.length === 0 && <Empty text={t("sangha.admin.hidden.none")} />}
        {items.map((it) => (
          <Row key={it.kind + it.id} label={it.label} sub={kindLabel(it.kind, lang) + (it.sub ? " · " + it.sub : "")}
            ctl={<button type="button" className="ghost" onClick={() => void show(it.kind, it.id)}>{t("sangha.admin.show")}</button>} />
        ))}
      </Panel>
    </>
  );
}

function Members({ lang, onChanged }: { lang: Lang; onChanged: () => void }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [q, setQ] = useState("");
  const [rows, setRows] = useState<Member[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const search = async (text: string) => {
    if (text.trim().length < 2) { setRows(null); return; }
    setBusy(true);
    const r = await SANGHA_ADMIN.members(text);
    setBusy(false);
    if (!r.ok) { setErr(r.error); return; }
    setErr(null);
    setRows(r.data);
  };
  useEffect(() => { const h = setTimeout(() => void search(q), 350); return () => clearTimeout(h); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [q]);
  const setTrust = async (m: Member) => {
    const r = await SANGHA_ADMIN.setTrust(m.user_id, m.trust === "suspended" ? "member" : "suspended");
    if (!r.ok) { setErr(r.error); return; }
    setErr(null);
    await search(q);
    onChanged();
  };
  return (
    <>
      <Eyebrow>{t("sangha.admin.members")}</Eyebrow>
      <Panel>
        <Field label={t("sangha.admin.searchph")}>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("sangha.admin.searchph")} />
        </Field>
        {busy && <Busy />}
        {err && <Note caution>{err}</Note>}
        {rows && rows.length === 0 && <Empty text={t("sangha.admin.members.none")} />}
        {rows?.map((m) => (
          <Row key={m.user_id} label={m.name} sub={townLabel(m) + " · " + t("sangha.admin.trust." + m.trust)} caution={m.trust === "suspended"}
            ctl={<ConfirmButton label={m.trust === "suspended" ? t("sangha.admin.reinstate") : t("sangha.admin.suspend")} confirmLabel={t("sangha.confirm")}
              caution={m.trust !== "suspended"} onConfirm={() => setTrust(m)} />} />
        ))}
      </Panel>
    </>
  );
}

function RemoveFromCircle({ lang, onChanged }: { lang: Lang; onChanged: () => void }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [cid, setCid] = useState("");
  const [members, setMembers] = useState<CircleMember[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const mine = useLoad(() => SANGHA_ADMIN.myCircles(), []);
  const load = async (id: string) => {
    const clean = id.trim();
    if (!clean) return;
    setBusy(true);
    const r = await SANGHA_ADMIN.circleMembers(clean);
    setBusy(false);
    if (!r.ok) { setErr(r.error); setMembers(null); return; }
    setErr(null);
    setMembers(r.data);
  };
  const remove = async (m: CircleMember) => {
    const r = await SANGHA_ADMIN.removeMember(m.circle_id, m.user_id);
    if (!r.ok) { setErr(r.error); return; }
    setErr(null);
    await load(m.circle_id);
    onChanged();
  };
  return (
    <>
      <Eyebrow>{t("sangha.admin.removefrom")}</Eyebrow>
      <Panel>
        <Field label={t("sangha.admin.circleid")}>
          <Input value={cid} onChange={(e) => setCid(e.target.value)} placeholder={t("sangha.admin.circleidph")} />
        </Field>
        <div className="sangha-pill-row">
          <button type="button" className="ghost" onClick={() => void load(cid)} disabled={!cid.trim()}>{t("sangha.admin.load")}</button>
        </div>
        {mine.data && mine.data.length > 0 && (
          <>
            <p className="set-note">{t("sangha.admin.mycircles")}</p>
            <div className="sangha-pill-row">
              {mine.data.map((c) => (
                <button key={c.id} type="button" className={"chip" + (c.id === cid ? " chip-on" : "")} onClick={() => { setCid(c.id); void load(c.id); }}>{c.name}</button>
              ))}
            </div>
          </>
        )}
        {busy && <Busy />}
        {err && <Note caution>{err}</Note>}
        {members && members.length === 0 && <Empty text={t("sangha.admin.circle.none")} />}
        {members?.map((m) => (
          <Row key={m.user_id} label={m.name || t("sangha.former")} sub={m.role === "host" ? t("sangha.admin.host") : fmtAgo(m.joined_at, lang)}
            ctl={<ConfirmButton label={t("sangha.admin.remove")} confirmLabel={t("sangha.confirm")} caution onConfirm={() => remove(m)} />} />
        ))}
      </Panel>
    </>
  );
}

function Log({ lang, tick }: { lang: Lang; tick: number }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const l = useLoad<ModLine[]>(() => SANGHA_ADMIN.log(), [tick]);
  return (
    <>
      <Eyebrow>{t("sangha.admin.log")}</Eyebrow>
      <Panel>
        {l.busy && <Busy />}
        {l.error && <Note caution>{l.error}</Note>}
        {l.data && l.data.length === 0 && <Empty text={t("sangha.admin.log.none")} />}
        {l.data?.map((m) => (
          <Row key={m.id} label={m.action + " · " + kindLabel(m.target_kind, lang) + " " + shortId(m.target_id)}
            sub={fmtWhen(m.at, lang) + (m.note ? " · " + m.note : "")} />
        ))}
      </Panel>
    </>
  );
}

export function AdminScreen(p: ScreenProps) {
  const { lang, go, back } = p;
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [admin, setAdmin] = useState<boolean | null>(null);
  /* every section re-reads when any one of them changes, so a hide made from a report shows under Hidden now at once */
  const [tick, setTick] = useState(0);
  const changed = () => setTick((x) => x + 1);
  useEffect(() => { let live = true; SANGHA_AUTH.isAdmin().then((v) => { if (live) setAdmin(v); }); return () => { live = false; }; }, []);

  return (
    <Screen name="admin">
      <Topbar title={t("sangha.admin.title")} onBack={back} />
      {admin === null && <Busy />}
      {admin === false && <Note>{t("sangha.admin.only")}</Note>}
      {admin === true && (
        <>
          <Reports lang={lang} go={go} onChanged={changed} tick={tick} />
          <HiddenNow lang={lang} onChanged={changed} tick={tick} />
          <Members lang={lang} onChanged={changed} />
          <RemoveFromCircle lang={lang} onChanged={changed} />
          <Log lang={lang} tick={tick} />
        </>
      )}
    </Screen>
  );
}
