---
name: launch-checklist
description: "The pending-for-launch list lives in the repo at LAUNCH_CHECKLIST.md (written 3 Oct 2026, S61); read and tick that file rather than re-deriving the state from the code."
metadata:
  type: project
---

`LAUNCH_CHECKLIST.md` at the repo root holds 96 tickable items grouped by what
unblocks what: the four blank switches in `stuti-cloud-config.ts` (Supabase,
Razorpay, corpus host, Resend), publishing the corpus, push and recorded
recitation as the only unbuilt features, the legal and entity work, release
mechanics, and the rulings awaiting the user.

**Why:** the September planning docs in `design_handoff_stuti/docs/`
(`Launch Tracker.html`, `Pending.html`) still describe the port, the corpus build
and the whole server side as missing, so they read as current and are not. The
checklist was derived from disk instead, and each item names the command that
re-derives it.

**How to apply:** update the boxes in that file as work lands rather than writing
a fresh survey. Related: [[stuti-corpus-delivery-state]],
[[stuti-variant-bracket-audit]], [[stuti-relay-token-and-publish-permission]].
