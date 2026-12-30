#!/usr/bin/env node
/* ============================================================
   The click walker: on each screen of the built app, every visible
   control is pressed once from a fresh arrival, and what happened is
   recorded — where the route went, whether a page error fired, whether
   the screen went blank, or whether nothing changed at all (a dead
   button). Then the screen's back arrow is pressed and checked to lead
   somewhere. The judging of "is this the right place" is left to the
   reader of report.json, which pairs each control's label with its
   destination.

   Run:   npm run build && node tools/click-sweep.mjs [--only deity] [--lang roman]
   Writes reports/click-sweep/report.json and summary.txt.
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { chromium } from "playwright";

const here = path.dirname(new URL(import.meta.url).pathname);
const app = path.join(here, "..");
const DIST = path.join(app, "dist");
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const ONLY = opt("--only", "");
const LANG = opt("--lang", "roman");
const OUT = opt("--out", path.join(app, "reports", "click-sweep"));
const MAXPER = Number(opt("--max", 60));
const CORPUS = opt("--corpus", ""); /* e.g. http://localhost:4175 from tools/serve-corpus.mjs; the live host is CORS-bound to the web origin */

function serve(dir) {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf", ".webmanifest": "application/manifest+json", ".mp3": "audio/mpeg" };
  const srv = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let f = path.join(dir, p);
    if (!f.startsWith(dir)) { res.writeHead(403); return res.end(); }
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(dir, "index.html");
    res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((ok) => srv.listen(0, "127.0.0.1", () => ok({ srv, url: `http://127.0.0.1:${srv.address().port}` })));
}

/* a representative screen list: every top view, both library lenses, every
   practice, and the first few deities, vratas and readers (one each is the
   same component, so all 60 deities add time but not coverage) */
const SCREENS = () => {
  const { S, V, L } = window.STUTI_SWEEP();
  const out = [];
  for (const v of ["home", "daily", "calendar", "settings", "plans", "practices", "japa", "search"]) out.push({ id: v, view: v, payload: {} });
  for (const lens of ["deity", "type"]) out.push({ id: "browse/" + lens, view: "browse", payload: { libLens: lens, reset: true } });
  if (S && S.deities) for (const d of S.deities.slice(0, 4)) out.push({ id: "deity/" + d.id, view: "deity", payload: { deity: d.id, from: "browse" } });
  if (V && V.all) for (const v of V.all().slice(0, 3)) out.push({ id: "vrata/" + v.id, view: "browse", payload: { libSub: { kind: "vrata", key: v.id } } });
  if (L && L.practices) for (const p of L.practices) out.push({ id: "practice/" + p.id, view: "practice", payload: { practice: p.id, from: "daily" } });
  if (S && S.deities && S.hymnsForDeity) for (const d of S.deities.slice(0, 3)) {
    const hs = S.hymnsForDeity(d.id); if (!hs.length) continue;
    out.push({ id: "reader/" + d.id + "/" + hs[0].id, view: "reader", payload: { deity: d.id, hymn: hs[0].id, from: "deity" } });
  }
  return out;
};

/* tag every visible control on the screen with data-cs=i and describe it */
const TAG = () => {
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) < 0.05 || cs.pointerEvents === "none") return false;
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4;
  };
  document.querySelectorAll("[data-cs]").forEach((e) => e.removeAttribute("data-cs"));
  const cand = new Set(document.querySelectorAll("button, [role=button], a[href], [role=tab], [role=switch], input[type=checkbox], select, summary"));
  /* React click handlers leave no attribute; a pointer cursor is the one trace */
  for (const el of document.querySelectorAll(".app *")) {
    if (cand.has(el)) continue;
    if (getComputedStyle(el).cursor === "pointer" && !(el.parentElement && getComputedStyle(el.parentElement).cursor === "pointer")) cand.add(el);
  }
  const list = [];
  let i = 0;
  for (const el of cand) {
    if (!vis(el) || el.closest("[data-cs]")) continue;
    el.setAttribute("data-cs", String(i));
    const label = (el.getAttribute("aria-label") || el.textContent || el.getAttribute("title") || "").replace(/\s+/g, " ").trim().slice(0, 50);
    list.push({ i, tag: el.tagName.toLowerCase(), cls: String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className).slice(0, 50), label, disabled: !!el.disabled || el.getAttribute("aria-disabled") === "true" });
    i++;
  }
  return list;
};

const STATE = () => {
  const st = history.state && history.state.__stuti;
  const appEl = document.querySelector(".app");
  const txt = appEl ? appEl.innerText.replace(/\s+/g, " ").trim() : "";
  const dlg = document.querySelectorAll("[role=dialog], .sheet, .modal, [class*=sheet], [class*=popover], [class*=menu]").length;
  return {
    route: st ? st.route : null,
    sub: st ? st.libSub : null,
    lens: st ? st.libLens : null,
    textLen: txt.length,
    sig: txt.length + ":" + txt.slice(0, 120) + ":" + dlg + ":" + document.querySelectorAll(".app *").length + ":" + [...document.querySelectorAll("*")].reduce((a, e) => a + e.scrollTop, scrollY) + ":" + [...document.querySelectorAll(".app [class]")].map((e) => e.className.baseVal ?? e.className).join(" ").length + ":" + (document.activeElement && document.activeElement.tagName),
    head: txt.slice(0, 80),
  };
};

const rkey = (s) => s.route ? [s.route.view, s.route.deity, s.route.hymn, s.route.practice, s.route.plan, s.sub && JSON.stringify(s.sub), s.lens].filter(Boolean).join(" ") : "?";

async function main() {
  if (!fs.existsSync(path.join(DIST, "index.html"))) { console.error("click-sweep: run npm run build first"); process.exit(2); }
  const own = await serve(DIST);
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true, serviceWorkers: "block", permissions: [] });
  await ctx.addInitScript(({ lang, corpus }) => {
    try {
      localStorage.setItem("stuti-prefs", JSON.stringify({ onboarded: true }));
      localStorage.setItem("stuti-beta-key", "1");
      localStorage.setItem("stuti-lang", lang);
      localStorage.setItem("stuti-ui-lang", lang);
      if (corpus) localStorage.setItem("stuti-corpus-url", corpus);
    } catch (e) {}
    window.open = () => null; /* external links: record, don't leave */
    window.print = () => {};
  }, { lang: LANG, corpus: CORPUS });
  const page = await ctx.newPage();
  page.on("dialog", (d) => d.dismiss().catch(() => {}));
  let errors = [];
  page.on("pageerror", (e) => errors.push(e.message.slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error" && !/service ?worker|Failed to load resource|net::/i.test(m.text())) errors.push("console: " + m.text().slice(0, 200)); });

  const boot = async () => {
    await page.goto(own.url + "/", { waitUntil: "load" });
    await page.waitForFunction(() => !!window.STUTI_NAV, null, { timeout: 20000 });
    await page.waitForTimeout(CORPUS ? 2500 : 800);
  };
  await boot();
  const screens = (await page.evaluate(SCREENS)).filter((s) => !ONLY || s.id.startsWith(ONLY));
  const report = [];
  const arrive = async (s) => {
    /* a fresh boot per screen, so a modal or state left by the last click can't leak */
    await page.evaluate(() => { try { window.STUTI_NAV("home", { reset: true }); } catch (e) {} });
    await page.waitForTimeout(150);
    await page.evaluate(({ view, payload }) => window.STUTI_NAV(view, payload), s);
    await page.waitForTimeout(600);
  };

  for (const s of screens) {
    await boot();
    errors = [];
    await arrive(s);
    const arriveErr = errors.slice();
    const base = await page.evaluate(STATE);
    const controls = await page.evaluate(TAG);
    const entry = { screen: s.id, arrivedAt: rkey(base), arriveErrors: arriveErr, blankOnArrive: base.textLen < 20, controls: [] };
    console.log(`${s.id}: ${controls.length} controls`);
    for (const c of controls.slice(0, MAXPER)) {
      if (c.disabled) { entry.controls.push({ ...c, result: "disabled" }); continue; }
      errors = [];
      await arrive(s);
      const before = await page.evaluate(STATE);
      /* re-tag: the index belongs to this arrival's DOM */
      await page.evaluate(TAG);
      const loc = page.locator(`[data-cs="${c.i}"]`);
      let clickErr = null;
      try { await loc.click({ timeout: 2500, force: false }); } catch (e) {
        try { await loc.click({ timeout: 1500, force: true }); } catch (e2) { clickErr = e2.message.split("\n")[0].slice(0, 120); }
      }
      await page.waitForTimeout(500);
      const after = await page.evaluate(STATE);
      const r = { ...c, to: rkey(after), head: after.head.slice(0, 50) };
      if (clickErr) r.result = "unclickable: " + clickErr;
      else if (errors.length) { r.result = "ERROR"; r.errors = errors.slice(0, 3); }
      else if (after.textLen < 20) r.result = "BLANK";
      else if (rkey(after) !== rkey(before)) r.result = "navigated";
      else if (after.sig !== before.sig) r.result = "changed";
      else r.result = "NO-CHANGE";
      /* if it navigated, the new screen's back must lead somewhere */
      if (r.result === "navigated") {
        errors = [];
        await page.goBack().catch(() => {});
        await page.waitForTimeout(500);
        const back = await page.evaluate(STATE);
        r.deviceBack = rkey(back);
        if (errors.length) r.backErrors = errors.slice(0, 2);
      }
      entry.controls.push(r);
    }
    report.push(entry);
  }
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 1));
  const lines = [];
  for (const e of report) {
    if (e.arriveErrors.length || e.blankOnArrive) lines.push(`${e.screen} ARRIVE ${e.blankOnArrive ? "BLANK " : ""}${e.arriveErrors.join(" | ")}`);
    for (const c of e.controls) {
      if (/^(navigated|changed|disabled)$/.test(c.result) && !c.backErrors && !(c.result === "navigated" && c.deviceBack !== e.arrivedAt)) continue;
      lines.push(`${e.screen} [${c.i}] "${c.label}" <${c.tag}.${c.cls}> → ${c.result}${c.errors ? " " + c.errors.join(" | ") : ""}${c.deviceBack && c.deviceBack !== e.arrivedAt ? " · back→" + c.deviceBack : ""}${c.backErrors ? " backErr " + c.backErrors.join("|") : ""}`);
    }
  }
  fs.writeFileSync(path.join(OUT, "summary.txt"), lines.join("\n") + "\n");
  console.log(`\n${report.length} screens, ${report.reduce((a, e) => a + e.controls.length, 0)} controls, ${lines.length} lines to look at → ${path.join(OUT, "summary.txt")}`);
  await browser.close(); own.srv.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
