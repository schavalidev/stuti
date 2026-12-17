---
name: stuti-pdfimages-not-pdftoppm
description: "On a scanned book, extract pages with pdfimages, never pdftoppm — pdftoppm re-renders and upsamples, and a whole recension was misidentified because of it."
metadata:
  node_type: memory
  type: feedback
  originSessionId: 740f9858-cb7b-4fb3-859c-0ab8cd9198d6
  modified: 2026-09-23T13:43:53.615Z
---

`pdftoppm -r N` re-renders the page at the resolution you ask for and upsamples if the
stored scan is coarser, silently losing strokes. `pdfimages -png` extracts the bitmap the
PDF actually stores. Check with `pdfimages -list` first — it prints the stored width,
height and dpi.

**Why:** on 2026-09-23 the 1899 Grantha print of the Subrahmaṇya sahasranāma was read
through `pdftoppm -r 200` and pronounced a match for the 1000-name digital recension.
Read from its stored 600-dpi bitonal images it is a different text — a fuller nyāsa, a
different dhyāna verse, extra names. The user was told the wrong thing and had to be
corrected mid-task.

**How to apply:** before concluding anything from a page image, run `pdfimages -list`,
extract with `pdfimages -png`, and crop with PIL. Brief image-reading subagents with that
recipe explicitly, because they will otherwise reach for `pdftoppm`. See
[[stuti-measure-what-you-cannot-read]] and [[stuti-agents-read-with-the-crib-open]].
