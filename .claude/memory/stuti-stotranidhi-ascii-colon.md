---
name: stuti-stotranidhi-ascii-colon
description: "stotranidhi's accented Veda pages write visarga as an ASCII colon, which makes a mechanical collation look like it failed."
metadata: 
  node_type: memory
  type: reference
  originSessionId: 54db248e-bc37-4fe5-92cf-746a34f46368
  modified: 2026-09-12T05:31:54.914Z
---

On stotranidhi.com's accented Veda pages the visarga is an **ASCII colon `:`**, not `ः`
(U+0903). Found 2026-09-12 while collating the pañca-sūkta.

**Why it matters:** a normaliser that strips punctuation before diffing deletes every visarga on
the stotranidhi side and keeps it on the witness side, so a text that actually agrees character
for character reports dozens of mismatches. It looks like a failed collation.

**How to apply:** map `:` → `ः` *before* normalising, alongside the accent-stripping
`CLAUDE.md` already warns about. Two more conventions differ harmlessly between editions and
should also be normalised before diffing, not reported as variants: `थ्स` for `त्स`, and
visarga written as the following sibilant (`ः` vs `स्`) in saṁhitā sandhi. Also fix the colon
when transcribing into a file — the `deva:` field should carry a real `ः`.
