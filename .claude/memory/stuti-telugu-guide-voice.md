---
name: stuti-telugu-guide-voice
description: "App UI Telugu/Hindi is colloquial guide voice — full short sentences, but no padding; రోజు not దినం."
metadata:
  node_type: memory
  type: feedback
  originSessionId: 54c69c90-388b-48b1-ab3e-3c325b540434
  modified: 2026-12-30T11:50:14.050Z
---

App guidance text (not sourced texts) is written as a guide speaking to an elder: full short sentences instead of em-dash fragments, plain words. But economical: "ఈ రోజు సాధారణ దినం. చదువుకోవడానికి, పారాయణకు మంచి రోజు." was rejected as padded; "ఈ రోజు చదువుకోవడానికి, పారాయణకు మంచి రోజు." is right. Use రోజు, not దినం.

**Why:** user, 30 Dec 2026 (S122), during the app-wide humanize pass.
**How to apply:** don't add filler sentences when rewriting; when unsure of a wording, ask the user. Related: [[stuti-telugu-spoken-register]], [[stuti-prose-register]].

Ruling 30 Dec 2026 (S122): nomu and vrata kathās stay as printed (book Telugu); only the guidance around them (how, when, udyāpana) gets the spoken voice.

Sweep 31 Dec 2026 (S147): the user raised this again, pointing at the Makara Saṅkrānti page. The data files (parva, saṅkrānti, māsa, vrata, nomu, pārāyaṇa, dīkṣā, library) had been written as translations of their own English `roman:` line, keeping English punctuation and shape. All ~750 prose strings were rewritten as whole spoken sentences, and the nomu guidance was unified to the modern forms (చేయాలి, కలుగుతుంది), book forms kept only inside `katha:`. **Never write a `tel:` string by translating the `roman:` one** — the English gives the meaning only.
