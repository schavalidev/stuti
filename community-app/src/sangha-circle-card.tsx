/* ============================================================
   SANGHA — one circle as a card
   The name, what it is around, the town, how many are in it, and a
   mark when its board has moved since this device last opened it.
   ============================================================ */
import type { CircleCard } from "./sangha-api";
import { townLabel } from "./sangha-gaz";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { SANGHA_SEEN } from "./sangha-store";
import { Badge, fmtWhen } from "./sangha-ui";

/* the kind label, or the thing the circle is formed around when it has one */
export function circleAround(c: CircleCard, lang: Lang): string {
  if ((c.kind === "temple" || c.kind === "gosala") && c.place_name) return c.place_name;
  if (c.kind === "parayana" && c.text_title) return c.text_title;
  return SANGHA_L.t("sangha.circles.kind." + c.kind, lang);
}

export function CircleCardView({ c, lang, onOpen }: { c: CircleCard; lang: Lang; onOpen: () => void }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const tf = (k: string, v: Record<string, string | number>) => SANGHA_L.tf(k, lang, v);
  const fresh = c.mine && SANGHA_SEEN.unread(c.id, c.last_post_at);
  return (
    <button type="button" className="hymn-card sangha-card" onClick={onOpen}>
      <div className="hymn-card-title display">{c.name}</div>
      <div className="sangha-meta">
        <span>{circleAround(c, lang)}</span>
        <span>{townLabel(c)}</span>
        <span>{c.members === 1 ? t("sangha.circles.member1") : tf("sangha.circles.members", { n: c.members })}</span>
        <span>{c.threads === 1 ? t("sangha.circles.thread1") : tf("sangha.circles.threads", { n: c.threads })}</span>
        {c.km != null && <span>{tf("sangha.km", { km: c.km })}</span>}
      </div>
      {(fresh || c.next_at) && (
        <div className="sangha-meta">
          {fresh && <Badge text={t("sangha.circles.newReplies")} />}
          {c.next_at && <span>{tf("sangha.circles.next", { when: fmtWhen(c.next_at, lang) })}</span>}
        </div>
      )}
    </button>
  );
}
