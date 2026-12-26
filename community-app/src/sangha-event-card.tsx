/* ============================================================
   SANGHA — one event on the board
   A card is a whole button, so the tap target is the whole card.
   ============================================================ */
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { Badge, fmtWhen, fmtDay, fmtZone } from "./sangha-ui";
import { townLabel } from "./sangha-gaz";
import type { EventCard } from "./sangha-api";
import "./sangha-events";

export function EventCardView({ e, lang, onOpen }: { e: EventCard; lang: Lang; onOpen: () => void }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const zone = fmtZone(e.starts_at, e.tz, lang);
  const where = e.mode === "online" ? t("sangha.online")
    : (e.place_name || e.place || "") + (e.mode === "both" ? " · " + t("sangha.online") : "");
  const under = e.circle_name || townLabel(e);
  return (
    <button type="button" className="hymn-card sangha-card" onClick={onOpen}>
      <div className="sangha-pill-row">
        <Badge text={t("sangha.events.kind." + e.kind)} />
        {e.status === "cancelled" && <Badge text={t("sangha.events.cancelled")} caution />}
      </div>
      <div className="hymn-card-title">{e.title}</div>
      <div className="hymn-card-meta">
        <span>{fmtWhen(e.starts_at, lang)}</span>
        {e.ends_at && <span>{SANGHA_L.tf("sangha.events.to", lang, { day: fmtDay(e.ends_at, lang) })}</span>}
      </div>
      {zone && <div className="sangha-zone">{zone}</div>}
      <div className="sangha-meta">
        {where && <span>{where}</span>}
        {e.speaker && <span>{e.speaker}</span>}
        {e.km != null && <span>{SANGHA_L.tf("sangha.km", lang, { km: e.km })}</span>}
      </div>
      <div className="sangha-meta">
        <span>{SANGHA_L.tf("sangha.events.postedby", lang, { name: e.author_name || t("sangha.former") })}</span>
        <span>{under}</span>
      </div>
    </button>
  );
}
