---
name: stuti-corpus-delivery-state
description: "Corpus delivery is LIVE since 27 Oct 2026: 2,015 texts on corpus.stutiapp.com (Cloudflare R2), STUTI_CORPUS_URL set, verified in the built bundle and shipped in 0.9.114."
metadata: 
  node_type: memory
  type: project
  originSessionId: f5bd9142-671c-4fc9-9d85-bda73bef6c5a
  modified: 2026-10-27T08:13:21.075Z
---

The corpus the app does not bundle is hosted and reaching readers as of 27 Oct 2026 (S83). Host: Cloudflare R2, bucket `stuti-corpus`, custom domain `corpus.stutiapp.com`. `STUTI_CORPUS_URL` in `stuti-cloud-config.ts` is set to it. 2,015 texts and `index.json` uploaded (~102 MB) by `stuti-app/tools/sync-corpus.mjs`, which signs its own S3 requests (no SDK); `tools/sync-corpus-selftest.mjs` checks the signing against AWS's published vectors. Shipped in 0.9.114 — web and Stuti-v56.apk.

**Why:** a new text used to mean a deploy and an APK, and every deploy makes each device re-download the app; now a text is an upload.

**How to apply:**
- **CORS is per-origin and the app's web origin is `stuti-app.netlify.app`, not `stutiapp.com`.** Allowed: that, `https://localhost` (Android), `capacitor://localhost`, `http://localhost:4173`. The dev server's `:5173` is NOT allowed, so the corpus is invisible there — add it if the dev server is ever pointed at the live host.
- **`redirects.json` must go up with the index.** The sync originally never uploaded it, so a retired id had nothing pointing at its successor and the app 404'd on every launch. Fixed; the sync now sends it before the index and refuses to run if the build did not write it.
- Credentials are environment variables only (`R2_ACCOUNT_ID`, `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`), never in the repo, and the secret is entered at a `read -rs` prompt.
- Still open: verifying on a real phone and offline after one read. Later steps: seed in `public/corpus/`, dropping the bundled text modules, per-deity download.
- 153 of the 2,015 live rows carry no gloss yet; those show the meaning-gap notice ([[stuti-gloss-pass]]).
