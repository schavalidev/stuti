#!/usr/bin/env node
/* ============================================================
   The consistency walker: every screen of the built app, photographed
   and measured, so an auditor (a person or an agent) judges the app from
   evidence rather than from memory of a few screens.

   overlap-sweep.mjs asks one question (does text run into text?). This
   one gathers what a consistency audit needs and leaves the judging to
   the auditor:

     shots/       a phone-width screenshot of each screen, top and one
                  screenful down
     census.json  for every visible text leaf: family, size, weight,
                  tracking, case and colour, grouped into styles, with
                  sample text and the screens each style appears on
     flags.json   the house rules that can be checked by machine:
                  - Latin words left in a Telugu or Devanāgarī interface
                  - italic text (the house forbids it)
                  - a title attribute on a control (native tooltip)
                  - a bare <input type="date">
                  - a font face the page asked for that never loaded
                  - a control smaller than 40 × 40 px
                  - text or fill in a system blue

   Run:   node tools/ui-sweep.mjs                       (all scripts, day)
          node tools/ui-sweep.mjs --lang telugu --theme night
          node tools/ui-sweep.mjs --only deity --out reports/ui-sweep-x
   Needs: npm run build first; playwright + chromium (devDependency).
   Writes to reports/ui-sweep/<lang>-<theme>/ unless --out is given.
   Each run has its own browser context, so several can run at once.

   Screens are discovered and reached the way overlap-sweep reaches them:
   through window.STUTI_NAV and STUTI_SWEEP, which stuti-main exposes.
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
const LANGS = opt("--lang", "roman,telugu,deva").split(",");
const THEMES = opt("--theme", "day").split(",");
const ONLY = opt("--only", "");
const OUTROOT = opt("--out", path.join(app, "reports", "ui-sweep"));
const WIDTH = Number(opt("--width", 360));
const HEIGHT = Number(opt("--height", 780));

function serve(dir) {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf", ".webmanifest": "application/manifest+json" };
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

/* the same screen list overlap-sweep walks, plus the calendar and settings sub-screens it already names */
const SCREENS = () => {
  const { S, V, L } = window.STUTI_SWEEP ? window.STUTI_SWEEP() : { S: window.STUTI, V: window.STUTI_VRATA, L: window.STUTI_LIB };
  const out = [];
  for (const v of ["home", "daily", "calendar", "settings", "plans", "practices", "japa", "search"]) out.push({ id: v, view: v, payload: {} });
  for (const lens of ["deity", "type"]) out.push({ id: "browse/" + lens, view: "browse", payload: { libLens: lens, reset: true } });
  if (S && S.deities) for (const d of S.deities) out.push({ id: "deity/" + d.id, view: "deity", payload: { deity: d.id, from: "browse" } });
  if (V && V.all) for (const v of V.all()) out.push({ id: "vrata/" + v.id, view: "browse", payload: { libSub: { kind: "vrata", key: v.id } } });
  if (L && L.practices) for (const p of L.practices) out.push({ id: "practice/" + p.id, view: "practice", payload: { practice: p.id, from: "daily" } });
  if (S && S.deities && S.hymnsForDeity) for (const d of S.deities) {
    const hs = S.hymnsForDeity(d.id); if (!hs.length) continue;
    const h = hs.slice().sort((a, b) => String(b.title || b.name || "").length - String(a.title || a.name || "").length)[0];
    out.push({ id: "reader/" + d.id + "/" + h.id, view: "reader", payload: { deity: d.id, hymn: h.id, from: "deity" } });
  }
  return out;
};

/* runs in the page: the census of visible text, and the machine-checkable rules */
const PROBE = (uiLang) => {
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || Number(cs.opacity) < 0.05) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  };
  const sel = (el) => {
    const bits = [];
    for (let e = el, n = 0; e && e !== document.body && n < 3; e = e.parentElement, n++) {
      const c = [...e.classList].filter((x) => !/^(is-|on$|sel$|active$|shut$)/.test(x)).slice(0, 2).join(".");
      bits.unshift(e.tagName.toLowerCase() + (c ? "." + c : ""));
    }
    return bits.join(" > ");
  };
  const leaves = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seenEl = new Set();
  let n;
  while ((n = walker.nextNode())) {
    const t = n.textContent.replace(/\s+/g, " ").trim();
    const el = n.parentElement;
    if (!t || !el || seenEl.has(el) || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName)) continue;
    if (!vis(el)) continue;
    seenEl.add(el);
    leaves.push({ el, t });
  }
  const styles = [];
  const flags = [];
  const first = (f) => f.split(",")[0].replace(/["']/g, "").trim();
  const fams = new Set();
  for (const { el, t } of leaves) {
    const cs = getComputedStyle(el);
    fams.add(first(cs.fontFamily) + "|" + cs.fontWeight + "|" + cs.fontStyle);
    styles.push({
      key: [first(cs.fontFamily), cs.fontSize, cs.fontWeight, cs.letterSpacing, cs.textTransform, cs.color].join(" | "),
      text: t.slice(0, 40), sel: sel(el),
    });
    if (cs.fontStyle === "italic" || cs.fontStyle.startsWith("oblique")) flags.push({ rule: "italic", text: t.slice(0, 40), sel: sel(el) });
    if (uiLang !== "roman") {
      /* Latin words in a non-roman interface: IAST-only words are a reading
         choice and are reported apart, since a title may rightly be in IAST */
      const words = t.match(/[A-Za-zĀāĪīŪūṚṛṜṝḶḷṄṅÑñṬṭḌḍṆṇŚśṢṣḤḥṀṁṂṃ]{3,}/g) || [];
      const real = words.filter((w) => !/^(am|pm|AM|PM)$/.test(w));
      if (real.length) flags.push({ rule: "latin-in-" + uiLang, text: t.slice(0, 60), sel: sel(el) });
      /* the other Indic script: Telugu under a Hindi interface is the fault the
         Latin check could not see (S102: vrata lines fell back to Telugu) */
      const other = uiLang === "deva" ? /[\u0C00-\u0C7F]/ : /[\u0900-\u0963\u0966-\u097F]/; /* the dandas ।॥ are shared by both scripts */
      if (other.test(t)) flags.push({ rule: (uiLang === "deva" ? "telugu" : "deva") + "-in-" + uiLang, text: t.slice(0, 60), sel: sel(el) });
    }
    const m = cs.color.match(/\d+(\.\d+)?/g);
    if (m) { const [r, g, b] = m.map(Number); if (b > 180 && r < 90 && g > 80 && g < 170) flags.push({ rule: "system-blue-text", text: t.slice(0, 40), sel: sel(el), color: cs.color }); }
  }
  for (const el of document.querySelectorAll("[title]")) {
    if (el.tagName === "svg" || el.closest("svg") || el.tagName === "IFRAME") continue;
    if (vis(el)) flags.push({ rule: "title-attribute", text: el.getAttribute("title").slice(0, 40), sel: sel(el) });
  }
  for (const el of document.querySelectorAll('input[type="date"], input[type="time"], input[type="datetime-local"]')) {
    if (vis(el)) flags.push({ rule: "native-" + el.type + "-input", text: "", sel: sel(el) });
  }
  for (const el of document.querySelectorAll("button, [role=button], a[href], input, select")) {
    if (!vis(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 40 && r.height < 40) flags.push({ rule: "small-target", text: (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 30), sel: sel(el), size: [Math.round(r.width), Math.round(r.height)] });
  }
  for (const el of document.querySelectorAll("*")) {
    if (!vis(el)) continue;
    const bg = getComputedStyle(el).backgroundColor.match(/\d+(\.\d+)?/g);
    if (bg && (bg.length < 4 || Number(bg[3]) > 0.3)) { const [r, g, b] = bg.map(Number); if (b > 180 && r < 90 && g > 80 && g < 170) flags.push({ rule: "system-blue-fill", text: "", sel: sel(el), color: `rgb(${r},${g},${b})` }); }
  }
  const unloaded = [];
  for (const f of fams) {
    const [fam, w, st] = f.split("|");
    if (/^(system-ui|sans-serif|serif|monospace|inherit)$/.test(fam)) continue;
    try { if (!document.fonts.check(`${st} ${w} 16px "${fam}"`)) unloaded.push(`${fam} ${w} ${st}`); } catch (e) {}
  }
  for (const u of unloaded) flags.push({ rule: "font-not-loaded", text: u, sel: "" });
  return { styles, flags };
};

async function main() {
  if (!fs.existsSync(path.join(DIST, "index.html"))) { console.error("ui-sweep: no dist/index.html — run npm run build first"); process.exit(2); }
  const url0 = opt("--url", "");
  const own = url0 ? null : await serve(DIST);
  const base = url0 || own.url;
  const browser = await chromium.launch();

  for (const lang of LANGS) for (const theme of THEMES) {
    const out = path.join(OUTROOT, `${lang}-${theme}`);
    const shots = path.join(out, "shots");
    fs.rmSync(out, { recursive: true, force: true });
    fs.mkdirSync(shots, { recursive: true });
    const ctx = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(({ lang, theme }) => {
      try {
        localStorage.setItem("stuti-prefs", JSON.stringify({ onboarded: true }));
        localStorage.setItem("stuti-beta-key", "1");
        localStorage.setItem("stuti-lang", lang);
        localStorage.setItem("stuti-ui-lang", lang);
        localStorage.setItem("stuti-theme", theme);
      } catch (e) {}
    }, { lang, theme });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(base + "/", { waitUntil: "load" });
    await page.waitForFunction(() => !!window.STUTI_NAV, null, { timeout: 20000 });
    await page.waitForTimeout(1000);
    const screens = (await page.evaluate(SCREENS)).filter((s) => !ONLY || s.id.startsWith(ONLY));
    console.log(`${lang}-${theme}: ${screens.length} screens`);

    const styleMap = new Map();
    const flags = [];
    for (const s of screens) {
      await page.evaluate(({ view, payload }) => window.STUTI_NAV(view, payload), s);
      await page.waitForTimeout(700);
      const name = s.id.replace(/[^a-z0-9]+/gi, "_");
      const sc = await page.evaluateHandle(() => [...document.querySelectorAll("*")]
        .filter((e) => { const cs = getComputedStyle(e); return /auto|scroll/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 200; })
        .sort((a, b) => b.clientHeight - a.clientHeight)[0] || null);
      for (const pos of [0, 1]) {
        if (pos === 1) {
          const moved = await page.evaluate((el) => { if (!el) { const before = scrollY; scrollTo(0, innerHeight * 0.85); return scrollY !== before; } el.scrollTop = el.clientHeight * 0.85; return el.scrollTop > 0; }, sc);
          if (!moved) break;
          await page.waitForTimeout(250);
        }
        await page.screenshot({ path: path.join(shots, `${name}${pos ? "-2" : ""}.png`) });
        const r = await page.evaluate(PROBE, lang);
        for (const st of r.styles) {
          if (!styleMap.has(st.key)) styleMap.set(st.key, { key: st.key, count: 0, samples: [], screens: new Set() });
          const g = styleMap.get(st.key);
          g.count++; g.screens.add(s.id);
          if (g.samples.length < 4 && !g.samples.some((x) => x.text === st.text)) g.samples.push({ text: st.text, sel: st.sel });
        }
        for (const f of r.flags) flags.push({ screen: s.id, ...f });
      }
      await page.evaluate((el) => { if (el) el.scrollTop = 0; scrollTo(0, 0); }, sc);
    }
    await ctx.close();

    const census = [...styleMap.values()].map((g) => ({ ...g, screens: [...g.screens].slice(0, 12), screenCount: g.screens.size }))
      .sort((a, b) => b.count - a.count);
    /* flags folded by rule + selector + text, since one row repeats on many screens */
    const fold = new Map();
    for (const f of flags) {
      const k = [f.rule, f.sel, f.text].join(" ¦ ");
      if (!fold.has(k)) fold.set(k, { ...f, screens: [] });
      const e = fold.get(k); if (!e.screens.includes(f.screen)) e.screens.push(f.screen);
      delete e.screen;
    }
    const folded = [...fold.values()].sort((a, b) => a.rule.localeCompare(b.rule) || b.screens.length - a.screens.length);
    fs.writeFileSync(path.join(out, "census.json"), JSON.stringify({ lang, theme, width: WIDTH, screens: screens.map((s) => s.id), styleCount: census.length, census }, null, 1));
    fs.writeFileSync(path.join(out, "flags.json"), JSON.stringify({ lang, theme, errors: [...new Set(errors)], flags: folded }, null, 1));
    const byRule = {};
    for (const f of folded) byRule[f.rule] = (byRule[f.rule] || 0) + 1;
    console.log(`  ${census.length} text styles · flags: ${JSON.stringify(byRule)} · page errors: ${new Set(errors).size}`);
    console.log(`  → ${path.relative(app, out)}`);
  }
  await browser.close();
  if (own) own.srv.close();
}
main().catch((e) => { console.error(e); process.exit(2); });
