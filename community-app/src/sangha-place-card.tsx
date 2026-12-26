/* ============================================================
   SANGHA — one place in a list
   The directory, Home and the pick sheet all show a place the same way,
   so a person learns the shape once.
   ============================================================ */
import React from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { townLabel } from "./sangha-gaz";
import { Badge, Stars } from "./sangha-ui";
import type { PlaceCard } from "./sangha-api";

export function reviewsLabel(n: number, lang: Lang): string {
  if (!n) return SANGHA_L.t("sangha.places.noreviews", lang);
  if (n === 1) return SANGHA_L.t("sangha.places.onereview", lang);
  return SANGHA_L.tf("sangha.places.reviews", lang, { reviews: n });
}

export function PlaceCardView({ pl, lang, onOpen }: { pl: PlaceCard; lang: Lang; onOpen: () => void }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  return (
    <button type="button" className="hymn-card sangha-card" onClick={onOpen}>
      <div className="hymn-card-title">{pl.name}</div>
      <div className="sangha-pill-row">
        <Badge text={t("sangha.places.kind." + pl.kind)} />
        {pl.circle_id && <Badge text={t("sangha.places.hascircle")} />}
      </div>
      <div className="sangha-meta">
        <Stars value={pl.rating == null ? null : Math.round(Number(pl.rating))} size={16} />
        <span>{reviewsLabel(pl.reviews, lang)}</span>
      </div>
      <div className="sangha-meta">
        <span>{townLabel(pl)}</span>
        {pl.deity && <span>{pl.deity}</span>}
        {pl.km != null && <span>{SANGHA_L.tf("sangha.km", lang, { km: pl.km })}</span>}
      </div>
    </button>
  );
}
