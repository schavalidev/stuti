---
name: stuti-mahabharata-build
description: "Mahābhārata begun 26 Dec 2026 (S117) from GP's digital six volumes on archive.org; vol 1 decoded by glyph re-shaping, vols 2/3/5/6 Chanakya, vol 4 scan only; read stotras/bin/mahabharata/README.md first"
metadata:
  node_type: memory
  type: project
  originSessionId: a93ba669-d1a4-40f7-90ad-b27dfbaa8d94
  modified: 2026-12-26T11:01:09.499Z
---

Started 26 Dec 2026 (S117). The user asked to "start mahabharata, use as many agents as you can" and ruled "gita press is authentic", so GP is the base and GRETIL's Poona edition is a witness only.

The source is archive.org `20221031_20221031_0328`, GP's six volumes as digital PDFs, with copies in `stotras/bin/cache/gitapress_mahabharata/`.
- Vol 1 is Unicode Noto Sans Devanāgarī 1.06. Its glyph ids equal the 1.05 release, so `decode.py` recovers exact text by shaping syllables and verifying the round trip. 43 of 62,695 lines still fail. The uploader calls vol 1 a draft, so collate it against a GP scan before writing.
- Vols 2, 3, 5 and 6 are in Chanakya, a legacy encoding, and need their own reader.
- Vol 4 is a scan only.

**Why:** no agents were used yet. The decoding is script work, and agents only pay off later for scan reads such as vol 4 and the adjudication of disagreements.

**How to apply:** the README holds the ordered next steps. Keep agent batches to 16–18 ([[workflow-resume-is-session-bound]]) and follow [[stuti-agents-read-with-the-crib-open]]. Related: [[stuti-valmiki-ramayana-build]], [[stuti-ramayana-critical-edition]].
