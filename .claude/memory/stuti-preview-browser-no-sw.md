---
name: stuti-preview-browser-no-sw
description: "The in-app preview browser blocks service-worker registration, so the console error on every load of the built Stuti bundle is the browser, not the app"
metadata:
  type: project
---

Loading `stuti-app/dist` in the Claude Browser pane always logs
**"An unknown error occurred when fetching the script."** — a failed
`navigator.serviceWorker.register('/sw.js')`. `/sw.js` is served 200 and is correct; the pane
simply does not allow service workers.

**Why it matters:** CLAUDE.md requires verifying the built bundle in the browser before shipping,
so this error appears on every such check and reads like a broken PWA precache.

**How to apply:** do not chase it, and do not report it as an app defect. The one-line proof, run
in the page, is that a script that does not exist fails identically:

    await navigator.serviceWorker.register('/definitely-missing-sw.js')   // same "unknown error"

If the PWA's offline behaviour itself has to be tested, it needs a real browser (the user's
Chrome), not the pane. The Android build does not use the service worker at all — Capacitor
serves its own files. Related: [[stuti-parallel-sessions]].

Correction, 22 Nov 2026 (S101): a service worker WAS registered on a localhost port origin in the
pane and served a stale bundle after a rebuild. Ports are reused across servers too — 4174 was the
built app one day and the design prototype the next. Before trusting a built-bundle check, compare
`document.scripts` with `dist/index.html`'s index-*.js, and unregister workers + clear caches if they differ.
