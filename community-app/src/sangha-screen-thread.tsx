/* ============================================================
   SANGHA — one thread
   The first post, then every reply in the order it was written. The
   writer of a post or reply may mend or remove it; a host may pin the
   thread; anyone may report; an admin may hide. A deleted post takes
   its replies with it on the server, so the sheet says so first.
   ============================================================ */
import { useState, type ReactNode } from "react";
import {
  apiCreateReply, apiDeletePost, apiDeleteReply, apiPost, apiReplies, apiUpdatePost, apiUpdateReply,
  type PostCard, type ReplyCard,
} from "./sangha-api";
import type { ScreenProps } from "./sangha-app";
import { SANGHA_AUTH } from "./sangha-auth";
import { SANGHA_CIRCLES } from "./sangha-circles";
import { ConfirmSheet } from "./sangha-confirm-sheet";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { PostBox } from "./sangha-post-box";
import { HideRow, ReportRow } from "./sangha-report-sheet";
import { okv, type Result } from "./sangha-supabase";
import { Busy, ConfirmButton, Eyebrow, Note, Row, Screen, TextArea, Topbar, fmtAgo, useLoad } from "./sangha-ui";

type Page = { post: PostCard; replies: ReplyCard[] };

async function loadPage(id: string): Promise<Result<Page>> {
  const [p, r] = await Promise.all([apiPost(id), apiReplies(id)]);
  if (!p.ok) return p;
  if (!r.ok) return r;
  return okv({ post: p.data, replies: r.data });
}

/* one body of text with its writer and time; the writer sees Edit, Save and Delete */
function PostView({ head, when, body, mine, lang, onSave, onDelete, extra, children }:
  { head: string; when: string; body: string; mine: boolean; lang: Lang; onSave: (body: string) => Promise<Result<unknown>>;
    onDelete: () => void | Promise<void>; extra?: ReactNode; children?: ReactNode }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(body);
  const [err, setErr] = useState<string | null>(null);
  const save = async () => {
    const r = await onSave(draft.trim());
    if (!r.ok) { setErr(r.error); return; }
    setErr(null); setEditing(false);
  };
  return (
    <div className="sangha-post">
      <div className="sangha-post-head"><span>{head}</span><span>{fmtAgo(when, lang)}</span></div>
      {editing ? (
        <div style={{ marginTop: 8 }}>
          <TextArea value={draft} rows={4} onChange={(e) => setDraft(e.target.value)} />
          {err && <Note caution>{err}</Note>}
          <div className="sangha-pill-row" style={{ marginTop: 8 }}>
            <button type="button" className="cta" disabled={!draft.trim()} onClick={() => void save()}>{t("sangha.save")}</button>
            <button type="button" className="ghost" onClick={() => { setEditing(false); setDraft(body); }}>{t("sangha.cancel")}</button>
          </div>
        </div>
      ) : (
        <div className="sangha-post-body">{body}</div>
      )}
      {(mine || extra) && !editing && (
        <div className="sangha-pill-row" style={{ marginTop: 8 }}>
          {mine && <button type="button" className="ghost" onClick={() => setEditing(true)}>{t("sangha.board.edit")}</button>}
          {mine && <ConfirmButton label={t("sangha.board.delete")} confirmLabel={t("sangha.confirm")} caution onConfirm={onDelete} />}
          {extra}
        </div>
      )}
      {children}
    </div>
  );
}

export function ThreadScreen({ go, back, lang, id, title, overlayEl }: ScreenProps) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const pid = id || "";
  const { data, error, busy, reload } = useLoad(() => loadPage(pid), [pid]);
  const [askDelete, setAskDelete] = useState(false);
  const [actErr, setActErr] = useState<string | null>(null);

  const me = SANGHA_AUTH.get()?.id || "";
  const post = data?.post;
  const circle = post ? SANGHA_CIRCLES.one(post.circle_id) : undefined;
  const isHost = !!circle && circle.host;
  /* a member of the circle may reply; the card's circle may not be cached yet, so the post itself being readable is the second sign */
  const member = circle ? circle.mine : !!post;

  const act = async (fn: () => Promise<Result<unknown>>, after?: () => void) => {
    setActErr(null);
    const r = await fn();
    if (!r.ok) { setActErr(r.error); return; }
    if (after) after(); else reload();
  };

  return (
    <Screen name="thread">
      <Topbar title={post?.title || title || t("sangha.board.thread.title")} onBack={back} />
      <div style={{ padding: "0 var(--gut) 24px" }}>
        {error && <Note caution>{error}</Note>}
        {busy && !data && <Busy />}
        {post && (
          <>
            <Row label={SANGHA_L.tf("sangha.board.inCircle", lang, { circle: post.circle_name })} onClick={() => go("circle", { id: post.circle_id, title: post.circle_name })} />
            {post.hidden && <Note caution>{t("sangha.hidden")}</Note>}

            <PostView head={(post.author_name || t("sangha.former")) + (post.pinned ? " · " + t("sangha.circles.pinned") : "")} when={post.created_at}
              body={post.body} mine={post.mine || post.created_by === me} lang={lang}
              onSave={(body) => apiUpdatePost(pid, { body }).then((r) => { if (r.ok) reload(); return r; })}
              onDelete={() => setAskDelete(true)}
              extra={isHost && (
                <button type="button" className="ghost" onClick={() => void act(() => apiUpdatePost(pid, { pinned: !post.pinned }))}>
                  {post.pinned ? t("sangha.board.unpin") : t("sangha.board.pin")}
                </button>
              )}>
              <div className="set-body" style={{ marginTop: 10 }}>
                <ReportRow kind="post" id={pid} lang={lang} overlayEl={overlayEl} />
                <HideRow kind="post" id={pid} hidden={post.hidden} lang={lang} onChanged={reload} />
              </div>
            </PostView>

            <div className="set-sect">
              <Eyebrow count={data!.replies.length}>{data!.replies.length === 1 ? t("sangha.board.reply1") : SANGHA_L.tf("sangha.board.replies", lang, { n: data!.replies.length })}</Eyebrow>
              {data!.replies.length === 0 && <Note>{t("sangha.board.noReplies")}</Note>}
              {data!.replies.map((r) => (
                <PostView key={r.id} head={r.author_name || t("sangha.former")} when={r.created_at} body={r.body}
                  mine={r.created_by === me} lang={lang}
                  onSave={(body) => apiUpdateReply(r.id, body).then((x) => { if (x.ok) reload(); return x; })}
                  onDelete={() => act(() => apiDeleteReply(r.id))}>
                  <div className="set-body" style={{ marginTop: 10 }}>
                    <ReportRow kind="reply" id={r.id} lang={lang} overlayEl={overlayEl} />
                    <HideRow kind="reply" id={r.id} hidden={r.hidden} lang={lang} onChanged={reload} />
                  </div>
                </PostView>
              ))}
            </div>

            {actErr && <Note caution>{actErr}</Note>}
            {member
              ? <PostBox lang={lang} placeholder={t("sangha.board.replyPh")} onSend={(body) => apiCreateReply(pid, body).then((r) => { if (r.ok) reload(); return r; })} />
              : <Note>{t("sangha.board.joinToReply")}</Note>}

            <ConfirmSheet open={askDelete} onClose={() => setAskDelete(false)} overlayEl={overlayEl} lang={lang} caution
              title={t("sangha.board.deleteThread")} body={t("sangha.board.deleteBody")} action={t("sangha.board.delete")}
              onConfirm={() => act(() => apiDeletePost(pid), () => { setAskDelete(false); go("circle", { id: post.circle_id, title: post.circle_name }); })} />
          </>
        )}
      </div>
    </Screen>
  );
}
