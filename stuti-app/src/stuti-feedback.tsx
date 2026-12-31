import React from "react";
import { STUTI_BUILD } from "./stuti-build";
import { sendFeedback, sendShot, FB_SENT } from "./stuti-feedback-send";
import { STUTI_COUNT } from "./stuti-count";
import { STUTI_DANA } from "./stuti-dana-core";
import { STUTI_L } from "./stuti-i18n";
import { Icon } from "./stuti-icons";
import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";
import { OverlayPortal } from "./stuti-picker";
import { STUTI_LOC } from "./stuti-store";

/* ============================================================
   STUTI — feedback, and asking for what is missing
   Three kinds, because they go to different places in the work:
   something is broken, something is wanted, something in the
   text is wrong — the last matters most in a corpus like this
   and is worth its own door. Nothing is sent silently: the sheet
   shows exactly what will travel with the message, and the send
   hands it to the reader's own mail app rather than to a server
   this app does not have.
   ============================================================ */
const { useState: useFbS } = React;

/* the address lives on the build stamp, beside the version — one door, named once */
/* Read when the address is wanted, not when this file is first evaluated.
   As a top-level constant it depended on stuti-build having finished, and in
   the port that is a module graph rather than a list of script tags: build
   reaches this file through nudge and home, so whichever of the two the
   bundler ordered second saw the other half-built and read SUPPORT off
   undefined — a white screen on load, and only in the built bundle. */
const fbTo = () => { try { return STUTI_BUILD.SUPPORT; } catch (e) { return "feedback@stutiapp.com"; } };

/* `kind` opens the sheet on one of the three doors; `about` names the text the
   message is about, so a correction sent from the reader arrives saying which
   stotra without the reciter having to type it */
/* The held paragraph, word by word: the reader marks the words that are wrong
   and says whether the wording or the meaning is at fault. */
const FB_SPOT = {
  roman: { mark: "Tap the word that is wrong", wording: "The wording", meaning: "The meaning" },
  deva: { mark: "जो शब्द अशुद्ध है, उसे छुएँ", wording: "पाठ", meaning: "अर्थ" },
  telugu: { mark: "తప్పుగా ఉన్న పదాన్ని తాకండి", wording: "పాఠం", meaning: "అర్థం" },
};
function FeedbackSheet({ lang = "deva", onClose, kind: kind0, about, quote = "", place = "", spot = "", shot = "" }) {
  const S = FB_SPOT[lang] || FB_SPOT.roman;
  const qWords = quote ? quote.split(" ") : [];
  const [marked, setMarked] = useFbS([]);
  const [what, setWhat] = useFbS("wording");
  const toggleWord = (i) => setMarked(m => m.includes(i) ? m.filter(x => x !== i) : m.concat(i).sort((a, b) => a - b));
  const L = STUTI_L;
  const [kind, setKind] = useFbS(kind0 || "problem");
  const [text, setText] = useFbS("");
  const [reply, setReply] = useFbS("");
  const [sent, setSent] = useFbS("");
  const script = lang === "telugu" ? { fontFamily: "var(--font-telugu)" } : lang === "deva" ? { fontFamily: "var(--font-deva)" } : null;

  /* What travels with the message, shown rather than attached quietly. The build
     stamp is the app's own — STUTI_BUILD names the version once, so the chip in
     About, a tester's diagnostics paste and this message cannot disagree. A
     broken thing gets the full diagnostics, which is exactly what they are for;
     an idea or a textual correction needs the build and the reading script and
     nothing else about the device. */
  const facts = () => {
    const B = STUTI_BUILD;
    if (kind === "problem" && B && B.diagnostics) { try { return B.diagnostics(); } catch (e) {} }
    const out = [B && B.label ? B.label() : "Nityānuṣṭhānam"];
    if (about) out.push("text: " + about);
    if (place) out.push("at: " + place);
    if (quote) out.push("problem: " + what);
    if (marked.length) out.push("words: " + marked.map(i => qWords[i]).join(" | "));
    out.push("script: " + lang);
    try {
      const LOC = STUTI_LOC, LOCS = AKSHARA_PANCHANGA.locations;
      const id = LOC.getLocId(), det = LOC.getDetected();
      const p = (id === "detected" && det) ? det : (LOCS.find(l => l.id === id) || LOCS[0]);
      if (p) out.push("place: " + (p.city || p.name || p.label || p.id));
    } catch (e) {}
    try { if (STUTI_DANA.gave()) out.push("lamp: lit"); } catch (e) {}
    return out.join(" · ");
  };

  const subject = "[Stuti] " + L.t("fbKind_" + kind, "roman");
  const body = () => text.trim() + (spot ? "\n\npressed: " + spot : "") + (shot ? "\nscreenshot: filed beside this message" : "") + (quote ? "\n\nparagraph: " + quote : "") + "\n\n—\n" + facts() + (reply.trim() ? "\nreply to: " + reply.trim() : "");

  const ready = !!(text.trim() || marked.length);
  const send = async () => {
    if (!ready || sent === "sending") return;
    setSent("sending");
    if (shot) sendShot(shot, place);
    if (await sendFeedback(kind, subject, body())) { setSent("server"); setText(""); count(); return; }
    const href = "mailto:" + fbTo() + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body());
    try { window.location.href = href; setSent("mail"); count(); } catch (e) { setSent("fail"); }
  };
  const count = () => { try { STUTI_COUNT.hit("feedback", { kind }); } catch (e) {} };
  const copy = () => {
    const t = subject + "\n\n" + body();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => { setSent("copied"); count(); }, () => setSent("fail"));
    else setSent("fail");
  };

  return (
    <OverlayPortal>
      <div className="pd-wrap">
        <div className="pd-scrim" onClick={onClose} />
        <div className="pd-sheet" role="dialog" aria-label={L.t("fbTitle", lang)}>
          <div className="pd-grip" />
        <button className="pd-x" onClick={onClose} aria-label={STUTI_L.t("close", lang)}><Icon name="close" size={18} /></button>
          <div className="rm-head">
            <div className="eyebrow" style={{ color: "var(--accent-ink)" }}>{L.t("fbCap", lang)}</div>
            <div className="rm-head-title display" style={script}>{L.t("fbTitle", lang)}</div>
            <div className="rm-head-sub">{L.t("fbLede", lang)}</div>
          </div>
          <div className="pd-body scroll">
            <div className="fb-kinds">
              {["problem", "idea", "text"].map(k => (
                <button key={k} className={"fb-kind" + (kind === k ? " on" : "")} onClick={() => setKind(k)} aria-pressed={kind === k}>
                  {L.t("fbKind_" + k, lang)}
                </button>
              ))}
            </div>
            <p className="fb-hint">{L.t("fbHint_" + kind, lang)}</p>
            {(shot || spot) && (
              <div className="fb-shot">
                {shot && <img src={shot} alt="" />}
                {spot && <div className="fb-shot-text" style={script}>{spot}</div>}
              </div>
            )}
            {quote && kind === "text" && (
              <div className="fb-spot">
                <div className="eyebrow">{S.mark}{place ? " · " + place : ""}</div>
                <div className="fb-spot-words" style={script}>
                  {qWords.map((w, i) => (
                    <button key={i} type="button" className={"fb-word" + (marked.includes(i) ? " on" : "")}
                      aria-pressed={marked.includes(i)} onClick={() => toggleWord(i)}>{w}</button>
                  ))}
                </div>
                <div className="fb-kinds">
                  {["wording", "meaning"].map(k => (
                    <button key={k} className={"fb-kind" + (what === k ? " on" : "")} onClick={() => setWhat(k)} aria-pressed={what === k}>{S[k]}</button>
                  ))}
                </div>
              </div>
            )}

            <label className="acc-field">
              <span>{L.t("fbYourWords", lang)}</span>
              <textarea className="fb-area" value={text} rows={6}
                onChange={e => { setText(e.target.value); setSent(""); }}
                placeholder={L.t("fbPlaceholder_" + kind, lang)} />
            </label>
            <label className="acc-field">
              <span>{L.t("fbReply", lang)}</span>
              <input value={reply} onChange={e => setReply(e.target.value)} placeholder={L.t("fbReplyPh", lang)} />
            </label>

            <div className="fb-facts">
              <div className="eyebrow">{L.t("fbSentWith", lang)}</div>
              <code>{facts()}</code>
              <p>{L.t("fbNoTrack", lang)}</p>
            </div>

            <div className="dana-acts">
              <button className="dana-cta" disabled={!ready} onClick={send}>{L.t("fbSend", lang)}</button>
              <button className="dana-later" onClick={copy}>{L.t("fbCopy", lang)}</button>
            </div>
            {sent && sent !== "sending" && <p className="fb-done">{sent === "server" ? (FB_SENT[lang] || FB_SENT.roman) : L.t(sent === "copied" ? "fbCopied" : sent === "mail" ? "fbHanded" : "fbFailed", lang)}</p>}
          </div>
        </div>
      </div>
    </OverlayPortal>
  );
}

export { FeedbackSheet };
