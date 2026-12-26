/* ============================================================
   SANGHA — one thread as a card
   Title, the circle when the list spans circles, who began it, how
   many answered, and when it last moved.
   ============================================================ */
import type { PostCard } from "./sangha-api";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { Badge, fmtAgo } from "./sangha-ui";

export function ThreadCardView({ t: post, lang, onOpen, showCircle }: { t: PostCard; lang: Lang; onOpen: () => void; showCircle?: boolean }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const tf = (k: string, v: Record<string, string | number>) => SANGHA_L.tf(k, lang, v);
  return (
    <button type="button" className="hymn-card sangha-card" onClick={onOpen}>
      <div className="hymn-card-title display">{post.title}</div>
      <div className="sangha-meta">
        {post.pinned && <Badge text={t("sangha.circles.pinned")} />}
        {showCircle && <span>{post.circle_name}</span>}
        <span>{post.author_name || t("sangha.former")}</span>
        <span>{post.replies === 1 ? t("sangha.board.reply1") : tf("sangha.board.replies", { n: post.replies })}</span>
        <span>{fmtAgo(post.last_reply_at, lang)}</span>
      </div>
    </button>
  );
}
