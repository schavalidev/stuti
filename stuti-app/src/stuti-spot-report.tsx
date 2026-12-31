/* ============================================================
   STUTI — long-press to report (S122, user 31 Dec 2026)
   Hand-authored. On any screen, sign-in included, a long press on
   something opens the feedback sheet with a screenshot of the screen,
   the pressed element outlined, and its text quoted, so a tester can
   say what works or what does not. Controls that already own a long
   press (the Follow mic, the record chip, the lens bar's arranging)
   keep theirs.
   ============================================================ */
import React from "react";
import ReactDOM from "react-dom/client";
import { toJpeg } from "html-to-image";
import { FeedbackSheet } from "./stuti-feedback";

const HOLD = 650, SLOP = 10;
const OWN = ".rd-follow-btn, .chip-record, .lensbar-inner, input, textarea, select, [contenteditable], .pd-wrap, .spot-mark";

function describe(el: Element) {
  const tag = el.tagName.toLowerCase();
  const cls = (el.getAttribute("class") || "").split(/\s+/).filter(Boolean).slice(0, 3).join(".");
  const lab = el.getAttribute("aria-label") || "";
  return tag + (cls ? "." + cls : "") + (lab ? ' "' + lab.slice(0, 60) + '"' : "");
}
function screenName() {
  const h = document.querySelector(".topbar h1, .topbar .display, .ob-title, h1, h2");
  return (h && h.textContent || "").trim().slice(0, 60);
}

async function capture(el: Element): Promise<string> {
  const r = el.getBoundingClientRect();
  const mark = document.createElement("div");
  mark.className = "spot-mark";
  Object.assign(mark.style, { position: "fixed", left: r.left - 3 + "px", top: r.top - 3 + "px", width: r.width + 6 + "px", height: r.height + 6 + "px",
    border: "3px solid #e0322b", borderRadius: "8px", zIndex: "99999", pointerEvents: "none" });
  document.body.appendChild(mark);
  try {
    const node = document.body;
    return await toJpeg(node, { quality: 0.6, pixelRatio: Math.min(1.5, window.devicePixelRatio || 1), width: innerWidth, height: innerHeight,
      style: { transform: "translateY(" + -scrollY + "px)" }, cacheBust: false, skipFonts: false });
  } catch (e) { return ""; }
  finally { mark.remove(); }
}

function lang(): string {
  try { const v = localStorage.getItem("stuti-lang") || ""; return /telugu|deva|roman/.test(v) ? v.replace(/"/g, "") : "telugu"; } catch (e) { return "telugu"; }
}

let open = false;
async function report(el: Element) {
  if (open) return; open = true;
  try { navigator.vibrate && navigator.vibrate(15); } catch (e) {}
  const shot = await capture(el);
  const quote = ((el as HTMLElement).innerText || el.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim().slice(0, 240);
  const host = document.createElement("div"); document.body.appendChild(host);
  const root = ReactDOM.createRoot(host);
  const close = () => { root.unmount(); host.remove(); open = false; };
  root.render(<FeedbackSheet lang={lang()} kind="problem" onClose={close} quote="" place={[screenName(), describe(el)].filter(Boolean).join(" · ")}
    spot={quote} shot={shot} />);
}

export function installSpotReport() {
  let t: any = null, x = 0, y = 0, fired = false;
  const cancel = () => { clearTimeout(t); t = null; };
  document.addEventListener("pointerdown", (e) => {
    fired = false; cancel();
    const el = e.target as Element;
    if (!(el instanceof Element) || el.closest(OWN) || e.button > 0) return;
    x = e.clientX; y = e.clientY;
    t = setTimeout(() => { t = null; fired = true; report(el); }, HOLD);
  }, true);
  document.addEventListener("pointermove", (e) => { if (t && (Math.abs(e.clientX - x) > SLOP || Math.abs(e.clientY - y) > SLOP)) cancel(); }, true);
  ["pointerup", "pointercancel", "scroll"].forEach((k) => document.addEventListener(k, cancel, true));
  // the press that opened the sheet must not also click what was under it
  document.addEventListener("click", (e) => { if (fired) { fired = false; e.preventDefault(); e.stopPropagation(); } }, true);
  document.addEventListener("contextmenu", (e) => { if (fired || t) e.preventDefault(); }, true);
}
