/* ============================================================
   SANGHA — the reply box
   One text area and one Send button. The box empties only when the
   server took the reply, so a refused one is still there to mend.
   ============================================================ */
import { useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import type { Result } from "./sangha-supabase";
import { Note, TextArea } from "./sangha-ui";

export function PostBox({ onSend, lang, placeholder }: { onSend: (body: string) => Promise<Result<unknown>>; lang: Lang; placeholder: string }) {
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const send = async () => {
    const text = body.trim();
    if (!text || busy) return;
    setBusy(true); setError(null);
    const r = await onSend(text);
    setBusy(false);
    if (r.ok) setBody(""); else setError(r.error);
  };
  return (
    <div className="set-sect sangha-post-box">
      <TextArea value={body} placeholder={placeholder} onChange={(e) => setBody(e.target.value)} disabled={busy} />
      {error && <Note caution>{error}</Note>}
      <button type="button" className="cta" style={{ marginTop: 10 }} disabled={busy || !body.trim()} onClick={() => void send()}>
        {SANGHA_L.t("sangha.board.send", lang)}
      </button>
    </div>
  );
}
