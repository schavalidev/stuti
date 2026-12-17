---
name: stuti-gurucaritra-sources
description: "The Sanskrit Guru Caritra is written and complete; three recensions not one, the fourfold-OCR trick, and the traps that cost real time."
metadata: 
  node_type: memory
  type: reference
  originSessionId: cac60045-4642-4651-9d05-5f6141a4a8f9
  modified: 2026-09-22T20:21:19.378Z
---

**DONE, 23 Sep 2026.** `dattatreya/dvisahasri_gurucaritra/` holds the whole volume: 27 files,
2,017 units, **2,008 verses** — the pārāyaṇa vidhi, the Śrīgurustuti (112), 23 adhyāyas
(1,809), the Yogarahasya (43), the Bodharahasya (44). Do not re-author it.

Vāsudevānanda Sarasvatī rendered the Marathi Gurucaritra into Sanskrit **three separate
times**; these are different works, not editions of one. The **Dvisāhasrī** (23 adhyāyas) is
what this corpus holds. The **Gurusaṁhitā / Samaślokī** (51 adhyāyas, tracking the Marathi
chapter for chapter, so the usual saptāha divisions fit it) is located but NOT authored:
archive.org `in.ernet.dli.2015.365825`, 898,762 Devanāgarī chars. The **Triśatikāvya** (300
verses) is a citra-kāvya, not a pārāyaṇa text.

**Method that worked, and is worth reusing on any bad scan.** `DWISAHASRITeekaM` carries the
whole book **OCR'd four times over**, and the passes disagree — so readings can be
majority-voted, and the author prints his own **anvaya** (pada-split) under every śloka as a
third check. But the OCR never settles a reading: the **page image is the authority**, and
`pdftoppm -r 190` on the small `Dwisahasri` PDF renders it legibly. The OCR is for finding a
page. In adhyāya 1 it was wrong in about twenty places and the page right in all of them.

**Traps, each of which cost real time.**
- **Never take a verse count from the book's table of contents.** It is OCR and is truncated
  in six chapters. Count from the number standing immediately before each colophon, which all
  four passes read identically. This turned 1,781 into 1,820 after it had been published.
- **The print's own numbering jumps.** Adhyāya 13 runs ॥३२॥ → ॥४३॥; adhyāya 18 ॥१७३॥ → ॥१७५॥.
  Verified on the page; the ṭīkā numbers a unit the verse text does not. So *last number* and
  *verse count* are different quantities, and a gap is not missing text.
- **Chapter numbering restarts in each yoga** — *nāma tṛtīyo'dhyāyaḥ* is chapter 3 in
  jñānayoga and 16 in karmayoga; the absolute number is given separately as *āditaḥ*.
- **The page-to-PDF offset drifts** (+2 early, +5 by chapter 14). Navigate by the running
  header, which names the adhyāya, not by an arithmetic offset.
- **Interpolations vary in how they are numbered**: unnumbered in adhyāya 1, self-numbered
  ॥१॥ in 10 and 12, and a numbered pair marked क्षेपकौ in the dual at 9.
- **The daily aparādha-kṣamāpana-stotra is not a separate work** — it is Śrīgurustuti 43
  onward, under a bracketed heading, in bhujaṅgaprayāta metre.

**Weakest evidence in the folder:** the Śrīgurustuti and the two rahasyas had no OCR vote at
all (the fourfold scan does not cover the front and back matter usably), so the page alone
carries them, with 16 unresolved readings recorded at the verse. A better scan starts there.

Tooling in `stotras/bin/gurucaritra/`. See [[stuti-sanskrit-recension-always]] and
[[stuti-header-numbers-are-claims]].
