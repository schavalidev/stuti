// The floating pin/reading button sits level with the page's own title row,
// whatever the text size and on every page (home's brand bar included), and
// always below the phone's status bar. The row is measured, not guessed.
export function installPinAlign() {
  const sync = () => {
    const g = document.querySelector(".app > .app-gearrow") as HTMLElement | null;
    if (!g) return;
    const app = g.parentElement as HTMLElement;
    const bars = [...app.querySelectorAll(".topbar, .brandbar")] as HTMLElement[];
    const bar = bars.find((b) => { const r = b.getBoundingClientRect(); return r.height > 0 && r.bottom > 0 && !b.closest(".sr-sheet, .pd-wrap"); });
    const btn = g.firstElementChild as HTMLElement | null;
    if (!bar || !btn) { g.style.top = ""; return; }
    const title = bar.querySelector(".topbar-title, .brand-name, .display, h1") as HTMLElement | null;
    const ref = (title || bar).getBoundingClientRect();
    const top0 = app.getBoundingClientRect().top;
    const mid = ref.top + ref.height / 2 - top0;
    const want = Math.max(parseFloat(getComputedStyle(app).paddingTop) || 0, mid - btn.offsetHeight / 2);
    const v = Math.round(want) + "px";
    if (g.style.top !== v) g.style.top = v;
  };
  let raf = 0;
  const kick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); };
  new MutationObserver(kick).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  addEventListener("resize", kick);
  kick();
}
