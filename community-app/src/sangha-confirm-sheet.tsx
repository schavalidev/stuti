/* ============================================================
   SANGHA — confirm sheet
   For the two actions that cannot be undone (deleting the account,
   deleting a thread). Everything else uses the two-tap ConfirmButton.
   ============================================================ */
import { useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { Sheet } from "./sangha-ui";

export function ConfirmSheet({ open, onClose, title, body, action, caution, onConfirm, overlayEl, lang }:
  { open: boolean; onClose: () => void; title: string; body: string; action: string; caution?: boolean;
    onConfirm: () => void | Promise<void>; overlayEl: HTMLElement | null; lang: Lang }) {
  const [busy, setBusy] = useState(false);
  const run = async () => {
    if (busy) return;
    setBusy(true);
    try { await onConfirm(); } finally { setBusy(false); }
  };
  return (
    <Sheet open={open} onClose={onClose} label={title} overlayEl={overlayEl}>
      <h2 className="display" style={{ fontWeight: 400, margin: "0 0 8px" }}>{title}</h2>
      <p className="set-note">{body}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
        <button type="button" className="cta" disabled={busy} style={caution ? { background: "var(--caution)" } : undefined} onClick={() => void run()}>
          {busy ? SANGHA_L.t("sangha.onemoment", lang) : action}
        </button>
        <button type="button" className="ghost" onClick={onClose}>{SANGHA_L.t("sangha.cancel", lang)}</button>
      </div>
    </Sheet>
  );
}
