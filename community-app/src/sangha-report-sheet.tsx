/* ============================================================
   SANGHA — report, and (for admins) hide
   ReportRow owns its sheet so any screen can drop one line in. HideRow
   asks whether the person is an admin once and draws nothing until the
   answer is yes: a member never sees a control the server would refuse.
   ============================================================ */
import React, { useEffect, useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { SANGHA_AUTH } from "./sangha-auth";
import { Sheet, TextArea, Row, Note } from "./sangha-ui";
import { apiReport, apiSetHidden, type HideKind, type ReportKind } from "./sangha-api";

export function ReportSheet({ open, onClose, kind, id, overlayEl, lang }:
  { open: boolean; onClose: () => void; kind: ReportKind; id: string; overlayEl: HTMLElement | null; lang: Lang }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { if (open) { setReason(""); setSent(false); setError(null); setBusy(false); } }, [open, kind, id]);

  const send = async () => {
    if (!reason.trim()) { setError(t("sangha.report.needreason")); return; }
    setBusy(true); setError(null);
    const r = await apiReport(kind, id, reason.trim());
    setBusy(false);
    if (!r.ok) { setError(r.error); return; }
    setSent(true);
  };

  return (
    <Sheet open={open} onClose={onClose} label={t("sangha.report.title")} overlayEl={overlayEl}>
      <h2 className="display" style={{ fontWeight: 400 }}>{t("sangha.report.title")}</h2>
      {sent ? (
        <>
          <Note>{t("sangha.report.thanks")}</Note>
          <button type="button" className="cta" onClick={onClose}>{t("sangha.close")}</button>
        </>
      ) : (
        <>
          <TextArea value={reason} onChange={(e) => setReason(e.target.value)} placeholder={t("sangha.report.what")} aria-label={t("sangha.report.what")} rows={4} maxLength={1000} />
          {error && <Note caution>{error}</Note>}
          <button type="button" className="cta" disabled={busy} onClick={() => { void send(); }}>{t(busy ? "sangha.report.sending" : "sangha.report.send")}</button>
        </>
      )}
    </Sheet>
  );
}

export function ReportRow({ kind, id, lang, overlayEl }: { kind: ReportKind; id: string; lang: Lang; overlayEl: HTMLElement | null }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Row label={SANGHA_L.t("sangha.report.row", lang)} caution onClick={() => setOpen(true)} />
      <ReportSheet open={open} onClose={() => setOpen(false)} kind={kind} id={id} overlayEl={overlayEl} lang={lang} />
    </>
  );
}

export function HideRow({ kind, id, hidden, lang, onChanged }: { kind: HideKind; id: string; hidden: boolean; lang: Lang; onChanged: () => void }) {
  const [admin, setAdmin] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    SANGHA_AUTH.isAdmin().then((ok) => { if (live) setAdmin(ok); }).catch(() => { /* not an admin as far as this row knows */ });
    return () => { live = false; };
  }, []);
  if (!admin) return null;
  const flip = async () => {
    const r = await apiSetHidden(kind, id, !hidden);
    if (!r.ok) { setError(r.error); return; }
    setError(null); onChanged();
  };
  return (
    <>
      <Row label={SANGHA_L.t(hidden ? "sangha.report.show" : "sangha.report.hide", lang)} sub={SANGHA_L.t("sangha.report.adminonly", lang)} caution onClick={() => { void flip(); }} />
      {error && <Note caution>{error}</Note>}
    </>
  );
}
