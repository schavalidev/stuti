#!/usr/bin/env node
/* ============================================================
   The screen-walker: every screen of the built app at phone width,
   checked for text that runs into other text or out of its box.

   What it finds (1 Dec 2026, S105) is the family of faults a tester
   sends screenshots of one at a time: a "soon" pill across a long title,
   a pin drawn under the status bar, a name that escapes its row. Each is
   two text boxes whose rectangles intersect, or a box whose content is
   wider than the box with nothing to clip it. Those are measurable, so
   they are measured here, on every screen, in all three scripts.

   Run:   node tools/overlap-sweep.mjs            (serves dist/ itself)
          node tools/overlap-sweep.mjs --url http://localhost:4174
          node tools/overlap-sweep.mjs --lang telugu --only vrata
   Needs: npm run build first; playwright + chromium (devDependency).
   Writes: reports/overlap-sweep.json and reports/overlap-sweep.md,
           plus a screenshot per screen with a fault in reports/overlaps/.
   Exit code is the number of screens with faults (0 = clean).

   The app is driven through window.STUTI_NAV, which stuti-main sets to
   its own `go` — the walker takes the same path a tap takes. The beta
   latch and onboarding are preset in localStorage so the walker lands
   on the app, not the gate.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright";

const here = path.dirname(new URL(import.meta.url).pathname);
const app = path.join(here, "..");
const DIST = path.join(app, "dist");
const OUT = path.join(app, "reports");
const SHOTS = path.join(OUT, "overlaps");

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const LANGS = opt("--lang", "roman,deva,telugu").split(",");
const ONLY = opt("--only", "");
const WIDTH = Number(opt("--width", 360));   // a common Android CSS width
const HEIGHT = Number(opt("--height", 780));
const INSET = Number(opt("--inset", 36));    // status-bar inset the phone reports

/* ---- a tiny static server for dist/, so the sweep needs no other process ---- */
function serve(dir) {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".webmanifest": "application/manifest+json" };
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let f = path.join(dir, p);
    if (!f.startsWith(dir)) { res.writeHead(403); return res.end(); }
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(dir, "index.html");
    res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((ok) => srv.listen(0, "127.0.0.1", () => ok({ srv, url: `http://127.0.0.1:${srv.address().port}` })));
}

/* ---- the probe, run inside the page ----
   Leaf text boxes only: an element with its own text node, visible, with
   some size. Two of them that intersect by more than a hair, neither an
   ancestor of the other, is an overlap. A box whose scrollWidth exceeds
   its clientWidth while nothing clips it has text escaping. */
const PROBE = () => {
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) === 0) return false;
    return true;
  };
  /* what a scrolling ancestor clips is not on screen: cut a box down to
     every overflow-hidden/auto ancestor; null if nothing is left. Also says
     how much a non-scrolling (hidden) ancestor cut off sideways. */
  const clip = (el, box) => {
    let sideways = 0;
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.overflowX === "visible" && cs.overflowY === "visible") continue;
      const c = e.getBoundingClientRect();
      const nb = { left: Math.max(box.left, c.left), top: Math.max(box.top, c.top), right: Math.min(box.right, c.right), bottom: Math.min(box.bottom, c.bottom) };
      if (nb.right - nb.left < 2 || nb.bottom - nb.top < 2) return { box: null, sideways };
      if (/hidden|clip/.test(cs.overflowX)) sideways = Math.max(sideways, (box.right - box.left) - (nb.right - nb.left));
      box = nb;
    }
    return { box, sideways };
  };
  const sel = (el) => {
    const parts = [];
    for (let e = el, n = 0; e && e !== document.body && n < 4; e = e.parentElement, n++) {
      const cls = [...e.classList].filter((c) => !/^is-|^has-/.test(c)).slice(0, 2).join(".");
      parts.unshift(e.tagName.toLowerCase() + (cls ? "." + cls : ""));
    }
    return parts.join(" > ");
  };
  const clippedFaults = [];
  const leaves = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
  for (let el = walker.nextNode(); el; el = walker.nextNode()) {
    if (!el.childNodes.length) continue;
    let own = "";
    for (const n of el.childNodes) if (n.nodeType === 3) own += n.textContent;
    own = own.replace(/\s+/g, " ").trim();
    if (!own) continue;
    if (!vis(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    if (r.bottom < 0 || r.top > innerHeight) continue;
    /* one text box per element: rects of its own text runs, not the padding box */
    const range = document.createRange();
    for (const n of el.childNodes) if (n.nodeType === 3) { range.selectNodeContents(n); }
    const rr = range.getBoundingClientRect();
    const full = rr.width ? rr : r;
    const cut = clip(el, full);
    if (!cut.box) continue;
    const box = cut.box;
    /* a non-scrolling ancestor that cuts the text sideways is a name cut off
       mid-word, unless the element asked for an ellipsis, which is a choice */
    if (cut.sideways > 2 && getComputedStyle(el).textOverflow !== "ellipsis") clippedFaults.push({ kind: "cut-off", a: { text: own.slice(0, 60), sel: sel(el) }, by: [Math.round(cut.sideways), 0] });
    /* a fixed or sticky layer (the tab bar, a pinned bar) rides over the page
       by design; text scrolling beneath it is not a fault, so each leaf is
       marked with the layer it belongs to and only like is compared with like */
    let layer = "page";
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.position === "fixed" || cs.position === "sticky") { layer = "stuck:" + (e.className || e.tagName); break; }
      if (e.matches("[role=dialog], .sheet, .sr-sheet, .rd-toppanel-scrim, .japa-blind")) { layer = "over:" + (e.className || e.tagName); break; }
    }
    leaves.push({ el, layer, text: own.slice(0, 60), x1: box.left, y1: box.top, x2: box.right, y2: box.bottom });
  }
  const faults = clippedFaults;
  const TOL = 2;
  for (let i = 0; i < leaves.length; i++) for (let j = i + 1; j < leaves.length; j++) {
    const a = leaves[i], b = leaves[j];
    if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
    const ox = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1);
    const oy = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
    const minH = Math.min(a.y2 - a.y1, b.y2 - b.y1), minW = Math.min(a.x2 - a.x1, b.x2 - b.x1);
    /* two lines stacked in a column touch by their descenders when the
       line-height is tight; that is typesetting, not a fault, so a vertical-
       only overlap of under half a line is let be */
    const stacked = ox >= minW * 0.9 && oy < minH * 0.6;
    if (ox > TOL && oy > TOL && !stacked) {
      if (a.layer !== b.layer) continue;
      faults.push({ kind: "overlap", a: { text: a.text, sel: sel(a.el) }, b: { text: b.text, sel: sel(b.el) }, by: [Math.round(ox), Math.round(oy)] });
    }
  }
  for (const l of leaves) {
    const el = l.el;
    const cs = getComputedStyle(el);
    if (cs.overflowX !== "visible") continue;
    if (el.scrollWidth > el.clientWidth + 3 && el.clientWidth > 0) {
      let clipped = false;
      for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
        const o = getComputedStyle(e).overflowX; if (o !== "visible") { clipped = true; break; }
      }
      if (!clipped) faults.push({ kind: "escapes", a: { text: l.text, sel: sel(el) }, by: [el.scrollWidth - el.clientWidth, 0] });
    }
  }
  /* the status-bar band: anything drawn above the frame's inset is under the phone's bar */
  const inset = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-area-inset-top")) || 0;
  if (inset) for (const l of leaves) if (l.y1 < inset - 1) faults.push({ kind: "under-status-bar", a: { text: l.text, sel: sel(l.el) }, by: [0, Math.round(inset - l.y1)] });
  for (const b of document.querySelectorAll("button, [role=button]")) {
    if (!vis(b)) continue;
    const r = clip(b, b.getBoundingClientRect()).box;
    if (inset && r && r.top < inset - 1) faults.push({ kind: "under-status-bar", a: { text: (b.getAttribute("aria-label") || b.textContent || "").trim().slice(0, 40), sel: sel(b) }, by: [0, Math.round(inset - r.top)] });
  }
  const wide = document.documentElement.scrollWidth > innerWidth + 2;
  if (wide) faults.push({ kind: "page-wider-than-screen", a: { text: "", sel: "html" }, by: [document.documentElement.scrollWidth - innerWidth, 0] });
  return faults;
};

/* ---- the screens, discovered from the app's own data ---- */
const SCREENS = () => {
  const { S, V, L } = window.STUTI_SWEEP ? window.STUTI_SWEEP() : { S: window.STUTI, V: window.STUTI_VRATA, L: window.STUTI_LIB };
  const out = [];
  for (const v of ["home", "daily", "calendar", "settings", "plans", "practices", "japa", "search"]) out.push({ id: v, view: v, payload: {} });
  for (const lens of ["deity", "type"]) out.push({ id: "browse/" + lens, view: "browse", payload: { libLens: lens, reset: true } });
  if (S && S.deities) for (const d of S.deities) out.push({ id: "deity/" + d.id, view: "deity", payload: { deity: d.id, from: "browse" } });
  if (V && V.all) for (const v of V.all()) out.push({ id: "vrata/" + v.id, view: "browse", payload: { libSub: { kind: "vrata", key: v.id } } });
  if (L && L.practices) for (const p of L.practices) out.push({ id: "practice/" + p.id, view: "practice", payload: { practice: p.id, from: "daily" } });
  /* readers: one hymn per deity, the one with the longest title, since that is where a row breaks */
  if (S && S.deities && S.hymnsForDeity) for (const d of S.deities) {
    const hs = S.hymnsForDeity(d.id); if (!hs.length) continue;
    const h = hs.slice().sort((a, b) => String(b.title || b.name || "").length - String(a.title || a.name || "").length)[0];
    out.push({ id: "reader/" + d.id + "/" + h.id, view: "reader", payload: { deity: d.id, hymn: h.id, from: "deity" } });
  }
  return out;
};

async function main() {
  if (!fs.existsSync(path.join(DIST, "index.html"))) { console.error("overlap-sweep: no dist/index.html — run npm run build first"); process.exit(2); }
  const url0 = opt("--url", "");
  const own = url0 ? null : await serve(DIST);
  const base = url0 || own.url;
  fs.mkdirSync(SHOTS, { recursive: true });
  for (const f of fs.readdirSync(SHOTS)) fs.unlinkSync(path.join(SHOTS, f));

  const browser = await chromium.launch();
  const report = { when: new Date().toISOString(), width: WIDTH, height: HEIGHT, inset: INSET, screens: [] };
  let bad = 0, total = 0;
  for (const lang of LANGS) {
    const ctx = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(({ lang, inset }) => {
      try {
        localStorage.setItem("stuti-prefs", JSON.stringify({ onboarded: true }));
        localStorage.setItem("stuti-beta-key", "1");
        localStorage.setItem("stuti-lang", lang);
        localStorage.setItem("stuti-ui-lang", lang);
        localStorage.setItem("stuti-rdbar-pin", "1");
      } catch (e) {}
      document.addEventListener("DOMContentLoaded", () => document.documentElement.style.setProperty("--safe-area-inset-top", inset + "px"));
    }, { lang, inset: INSET });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => console.error("  page error:", e.message));
    await page.goto(base + "/", { waitUntil: "load" });
    await page.waitForFunction(() => !!window.STUTI_NAV, null, { timeout: 20000 });
    await page.waitForTimeout(800);
    const screens = (await page.evaluate(SCREENS)).filter((s) => !ONLY || s.id.startsWith(ONLY));
    console.log(`${lang}: ${screens.length} screens`);
    for (const s of screens) {
      total++;
      await page.evaluate(({ view, payload }) => window.STUTI_NAV(view, payload), s);
      await page.waitForTimeout(500);
      /* the tools panel pinned on every screen, since that is how the tester keeps it */
      /* the screen is probed at every scroll position, a screenful at a time,
         so a row at the foot of a long page is measured as well as the top */
      const faults = await page.evaluate(async (probe) => {
        const run = new Function("return (" + probe + ")()");
        const sc = [...document.querySelectorAll("*")].filter((e) => { const cs = getComputedStyle(e); return /auto|scroll/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 200; })
          .sort((a, b) => b.clientHeight - a.clientHeight)[0];
        const seen = new Map();
        const take = () => { for (const f of run()) { const k = JSON.stringify([f.kind, f.a.sel, f.a.text, f.b && f.b.sel, f.b && f.b.text]); if (!seen.has(k)) seen.set(k, f); } };
        take();
        if (sc) {
          for (let y = sc.clientHeight * 0.8; y < sc.scrollHeight && y < 20000; y += sc.clientHeight * 0.8) {
            sc.scrollTop = y; await new Promise((r) => setTimeout(r, 120)); take();
          }
          sc.scrollTop = 0;
        }
        return [...seen.values()];
      }, PROBE.toString());
      const entry = { lang, id: s.id, faults };
      report.screens.push(entry);
      if (faults.length) {
        bad++;
        const shot = path.join(SHOTS, `${lang}-${s.id.replace(/[^a-z0-9]+/gi, "_")}.png`);
        await page.screenshot({ path: shot });
        entry.shot = path.relative(app, shot);
        console.log(`  ✗ ${s.id}: ${faults.length} fault(s)`);
      }
    }
    await ctx.close();
  }
  await browser.close();
  if (own) own.srv.close();

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "overlap-sweep.json"), JSON.stringify(report, null, 1));
  const md = [`# Overlap sweep — ${report.when}`, ``, `${WIDTH}×${HEIGHT} CSS px, top inset ${INSET}px, scripts: ${LANGS.join(", ")}. ${bad} of ${total} screens with faults.`, ``];
  /* group by the selector pair, since one bad row shows on many screens */
  const byKey = new Map();
  for (const e of report.screens) for (const f of e.faults) {
    const key = f.kind + " | " + f.a.sel + (f.b ? " × " + f.b.sel : "");
    if (!byKey.has(key)) byKey.set(key, { kind: f.kind, key, where: [], sample: f });
    byKey.get(key).where.push(`${e.lang}:${e.id}`);
  }
  const groups = [...byKey.values()].sort((a, b) => b.where.length - a.where.length);
  md.push(`## ${groups.length} distinct fault(s)`, ``);
  for (const g of groups) {
    md.push(`### ${g.kind}: \`${g.key.split(" | ")[1]}\``);
    md.push(`- seen on ${g.where.length} screen(s): ${g.where.slice(0, 6).join(", ")}${g.where.length > 6 ? ", …" : ""}`);
    md.push(`- e.g. "${g.sample.a.text}"${g.sample.b ? ` runs into "${g.sample.b.text}"` : ""} by ${g.sample.by.join("×")}px`);
    const shot = report.screens.find((e) => e.faults.includes(g.sample))?.shot;
    if (shot) md.push(`- ${shot}`);
    md.push(``);
  }
  fs.writeFileSync(path.join(OUT, "overlap-sweep.md"), md.join("\n"));
  console.log(`\n${bad} of ${total} screens with faults · ${groups.length} distinct · reports/overlap-sweep.md`);
  process.exit(bad);
}
main().catch((e) => { console.error(e); process.exit(2); });
