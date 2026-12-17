---
name: stuti-telugu-svara-sits-on-sunna
description: "In printed Telugu Vedic text the svara mark sits on the sunna when the syllable ends in one, so the app's Telugu rendering is faithful and must not be 'corrected' to match Devanagari."
metadata:
  node_type: memory
  type: reference
  originSessionId: 81b5400a-6c9e-4149-b77a-cccc50575e05
  modified: 2026-10-14T07:08:45.773Z
---

When a Telugu syllable ends in the sunna (anusvāra `ం`), **the printed Vedic tradition puts
the svara marks on the sunna itself** — the svarita stroke directly above the circle, the
anudātta directly below it — not on the consonant that precedes it.

Verified 14 Oct 2026 on *Samula Srimadandhra Rigveda Samhita* (1981, archive.org
`samulasrimadandh015268mbp`), read at 8× off the 600 dpi 1-bit original scan. In `హ్యంచ్చా` both
marks sit on the sunna, unmistakably.

**Why this keeps coming up.** On screen it looks as though the accent has slipped one syllable
to the right — `హిం॑సిష్ట` reads as though the mark were on `సి` — because Telugu writes the
sunna as a full-width letter, so the mark lands after the consonant. Devanāgarī stacks the
anusvāra and the accent on the same akṣara, so the question never arises there. **Both scripts
are right. Nothing needs fixing**, and the Telugu font must not be patched to shift the mark
left — that would make the app differ from every printed Telugu Veda.

**How to check it again, because the first attempt got it backwards.** A render of the
Taittirīya Brāhmaṇa scan (`taittiriya-brahmanam`) appeared to show the mark on the consonant
with the sunna bare; that reading was wrong, and it was wrong because the crop was too coarse.
Two things make the difference: use `pdfimages` and check the extracted layer is the ink, not a
mask or a background (see [[stuti-pdfimages-not-pdftoppm]]); and magnify a single syllable
rather than reading a band.

**The OCR is useless for this.** Both scans carry a text layer — 290k and 1.03M Telugu
characters — and **zero** accent marks in each. Accent questions on Telugu scans are always a
page-image job.

Related: [[stuti-telugu-anusvara-first]] (the orthographic bracket rule, a different matter),
[[stuti-lift-accented-text-dont-type]], [[stuti-measure-what-you-cannot-read]].
