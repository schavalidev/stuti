---
name: stuti-measure-what-you-cannot-read
description: "When a script defeats reading, measure the page instead — line pitch gives a name count without transcribing a single glyph."
metadata:
  node_type: memory
  type: feedback
  originSessionId: 740f9858-cb7b-4fb3-859c-0ab8cd9198d6
  modified: 2026-09-23T13:44:00.509Z
---

A scan can be too poor to read and still be good enough to measure. Autocorrelate each
column's horizontal ink profile to find the line pitch, divide the inked span by it, and
you have a line count; calibrate against any running total the book states itself and you
have a name count.

**Why:** five attempts to transcribe the 1899 Grantha nāmāvalī of the Subrahmaṇya
sahasranāma failed. `pitch.py` measured 1168 lines over 28 pages in seconds, and the one
running total the print gives (300 names in 351 lines) turned that into ≈1000 names —
enough to confirm the colophon's claim of 1008 and refute an agent's guess of ~50 extras.
Segmenting the ink bands directly over-counts, because superscript vowel signs and
subscript conjuncts sit in bands of their own; the pitch is not fooled by them.

**How to apply:** when glyph-level reading stalls, ask what the question actually needs.
Counts, lengths, column structure and section boundaries are all measurable without
reading. Say in the file's header what was measured and what was read.
See [[stuti-pdfimages-not-pdftoppm]].
