// No reader ever sees a broken picture. Every <img> that fails is hidden at
// once, then retried (cache-busted) with backoff; it reappears only once it
// has really loaded. At launch, and whenever the device comes back online,
// every picture on the page is checked and any that failed is fetched again.
const HIDE = "data-img-retry";
const tries = new WeakMap<HTMLImageElement, number>();

function retry(img: HTMLImageElement) {
  const n = (tries.get(img) || 0) + 1;
  tries.set(img, n);
  img.style.visibility = "hidden";
  img.setAttribute(HIDE, "");
  if (n > 6) return; // give up quietly; stays hidden, retried again when online
  const base = (img.getAttribute("src") || "").replace(/[?&]r=\d+$/, "");
  if (!base || base.startsWith("data:")) return;
  const was = img.getAttribute("src");
  setTimeout(() => {
    if (!img.isConnected || img.getAttribute("src") !== was) return; // the picture changed meanwhile
    img.src = base + (base.includes("?") ? "&" : "?") + "r=" + n;
  }, Math.min(30000, 500 * 2 ** (n - 1)));
}

function shown(img: HTMLImageElement) {
  if (img.hasAttribute(HIDE)) { img.removeAttribute(HIDE); img.style.visibility = ""; }
}

function sweep() {
  document.querySelectorAll("img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) { tries.set(img, 0); retry(img); }
  });
}

export function installImgGuard() {
  document.addEventListener("error", (e) => { const t = e.target; if (t instanceof HTMLImageElement) retry(t); }, true);
  document.addEventListener("load", (e) => { const t = e.target; if (t instanceof HTMLImageElement) shown(t); }, true);
  window.addEventListener("online", sweep);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) sweep(); });
  setTimeout(sweep, 1500);
}
