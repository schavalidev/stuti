/* ============================================================
   SANGHA — write or change a review
   One review per member per place: the server upserts, so the same
   sheet serves the first write and every change after it.
   ============================================================ */
import React, { useEffect, useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { Sheet, Field, TextArea, Stars, Note } from "./sangha-ui";
import { apiUpsertReview, type PlaceCard, type ReviewCard } from "./sangha-api";

export function ReviewSheet({ open, onClose, place, mine, onSaved, overlayEl, lang }:
  { open: boolean; onClose: () => void; place: PlaceCard; mine?: ReviewCard | null; onSaved: () => void; overlayEl: HTMLElement | null; lang: Lang }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [rating, setRating] = useState<number | null>(null);
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setRating(mine ? mine.rating : null); setBody(mine ? mine.body : ""); setError(null); setBusy(false);
  }, [open, mine]);

  const save = async () => {
    if (!rating) { setError(t("sangha.reviews.needstars")); return; }
    setBusy(true); setError(null);
    const r = await apiUpsertReview(place.id, rating, body.trim());
    setBusy(false);
    if (!r.ok) { setError(r.error); return; }
    onSaved(); onClose();
  };

  const title = t(mine ? "sangha.reviews.change" : "sangha.reviews.write");
  return (
    <Sheet open={open} onClose={onClose} label={title} overlayEl={overlayEl}>
      <h2 className="display" style={{ fontWeight: 400 }}>{title}</h2>
      <Note>{place.name}</Note>
      <Field label={t("sangha.reviews.rating")} note={rating ? SANGHA_L.tf("sangha.reviews.stars", lang, { n: rating }) : undefined}>
        <Stars value={rating} onChange={setRating} size={28} />
      </Field>
      <Field label={t("sangha.reviews.body")}>
        <TextArea value={body} onChange={(e) => setBody(e.target.value)} rows={4} maxLength={2000} />
      </Field>
      <Note>{t("sangha.reviews.named")}{place.kind === "purohit" ? " " + t("sangha.reviews.service") : ""}</Note>
      {error && <Note caution>{error}</Note>}
      <button type="button" className="cta" disabled={busy} onClick={() => { void save(); }}>{t("sangha.save")}</button>
    </Sheet>
  );
}
