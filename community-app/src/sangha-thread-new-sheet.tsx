/* ============================================================
   SANGHA — the new-thread sheet
   A title and a first post. The server's refusal (a phone number in
   the text, the day's thirty threads) is shown in its own words.
   ============================================================ */
import { useState } from "react";
import { apiCreatePost } from "./sangha-api";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { Field, Input, Note, Sheet, TextArea } from "./sangha-ui";

export function ThreadNewSheet({ open, onClose, circleId, onCreated, overlayEl, lang }:
  { open: boolean; onClose: () => void; circleId: string; onCreated: (id: string) => void; overlayEl: HTMLElement | null; lang: Lang }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ready = title.trim().length > 0 && body.trim().length > 0 && !busy;

  const post = async () => {
    if (!ready) return;
    setBusy(true); setError(null);
    const r = await apiCreatePost(circleId, title.trim(), body.trim());
    setBusy(false);
    if (!r.ok) { setError(r.error); return; }
    setTitle(""); setBody("");
    onCreated(r.data);
  };

  return (
    <Sheet open={open} onClose={onClose} label={t("sangha.board.new.title")} overlayEl={overlayEl}>
      <h2 className="display" style={{ fontSize: "1.375rem", fontWeight: 400, margin: "0 0 8px" }}>{t("sangha.board.new.title")}</h2>
      <Field label={t("sangha.board.new.heading")}>
        <Input value={title} maxLength={120} placeholder={t("sangha.board.new.headingPh")} onChange={(e) => setTitle(e.target.value)} />
      </Field>
      <Field label={t("sangha.board.new.body")}>
        <TextArea value={body} rows={5} placeholder={t("sangha.board.new.bodyPh")} onChange={(e) => setBody(e.target.value)} />
      </Field>
      {error && <Note caution>{error}</Note>}
      <button type="button" className="cta" disabled={!ready} onClick={() => void post()}>{t("sangha.board.new.go")}</button>
    </Sheet>
  );
}
