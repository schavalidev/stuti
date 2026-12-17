---
name: stuti-bhagavata-sources
description: "The whole Bhāgavata (335 adhyāyas, 14,099 verses) is in vishnu/bhagavata/, decoded from GP code 26/27, text AND meanings complete (26 Oct 2026); only the two māhātmyas are unwritten; the GP PDFs are not kept on disk."
metadata:
  node_type: memory
  type: project
  originSessionId: ca9e7eb1-3c21-481b-ba46-46612c873ffe
  modified: 2026-11-14T17:07:04.371Z
---

Done 1 Oct 2026 (S60). The user said "do the whole text first" (meanings in a later pass) and
"keep vimalāṁ matim" at 8.4.25. `stotras/vishnu/bhagavata/SSAA_<slug>.txt`: 0802–0804
(Gajendra) have full en/tel/hi; the rest were deva + IAST only, and the meanings pass began on 20 Oct 2026 (see [[stuti-gloss-pass]]), each with a machine-written
GRETIL comparison and the edition's footnoted older readings (909), unadjudicated. Read the
folder `README.md` first — it lists every layout trap and the tools.

Essentials:
- Both GP volumes (codes 26, 27) have a **Chanakya text layer**; `bin/bhagavata/chanakya.py`
  decodes it. Extraction needs PyMuPDF in a venv; vol. 2 text starts at PDF page 7.
- File names are `SSAA_…`, never `SS_AA_…`: corpus id = folder + leading number.
- `gretil_bhp.py`, not `gretil.lines()`, for GRETIL: the latter mislabels long-metre verses and
  misses the prose.
- Do not auto-close intra-word spaces against GRETIL (tried; it joins real word boundaries).

**Meanings pass: DONE 26 Oct 2026** (see [[stuti-gloss-pass]]); `bin/unglossed.py` returned 0 on
14 Nov 2026 (S99). The launch checklist box was stale until then, which is likely why the user
asked for "Bhagavatham next" on 14 Nov.

**Māhātmyas DONE 14 Nov 2026 (S99):** Padma `0001`–`0006`, Skanda `1301`–`1304`, 703 verses,
meanings read twice, hyphenated, `Published: 2026-11-14`, NOT uploaded. 00 and 13 are not
skandhas. Built by `bin/bhagavata/build_mahatmya.py`; the folder README has the details. The GP
PDFs are now cached at `stotras/bin/cache/bhagavata_gp/code26.pdf`, `code27.pdf` (gitignored).

**Open for the user's ruling (both recorded in the file notes, print stands):** Padma 3.71
गोविन्दस्वरूप (print, breaks the Indravajrā) against the witness's गोविन्दसरूप (scans); Skanda 1.27
युवयोः against आवयोः.

**Noticed, not acted on:** the hyphenation merge of 14 Nov proposed hyphens on ~150 unhyphenated
lines in 71 other corpus files (texts added after 31 Oct, or lines the first apply skipped).
Out of scope then; worth a look when the epic-wave verify pass is done.

See [[stuti-sourcing-authority]], [[stuti-never-merge-files]].
