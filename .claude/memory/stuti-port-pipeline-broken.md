---
name: stuti-port-pipeline-broken
description: run-all.sh failed on 30 Dec 2026 and leaves stuti-app/src half-rewritten; do not run it for a small design edit
metadata:
  node_type: memory
  type: project
  originSessionId: 018ea25c-b131-4827-8896-c0bb7a2f8d4c
  modified: 2026-12-30T05:53:01.086Z
---

On 30 Dec 2026 (S123) `stuti-app/tools/codemod/run-all.sh` stopped at `fix-follow-seam.mjs`, after rewriting most of `stuti-app/src/` and re-creating bundled text files removed in [[stuti-no-bundled-texts]].

**Why:** the design folder is behind the app.

**How to apply:** for a small UI change, edit `design_handoff_stuti/app/` and the matching `stuti-app/src/` file by hand. If the pipeline is run, start from a clean `src` so it can be restored.
