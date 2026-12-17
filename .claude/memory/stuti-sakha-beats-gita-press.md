---
name: stuti-sakha-beats-gita-press
description: "When the Gītā Press edition of a text is in a different śākhā from the file being written, the śākhā rule wins and GP is not a witness at all."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 54db248e-bc37-4fe5-92cf-746a34f46368
  modified: 2026-09-12T05:31:48.137Z
---

Gītā Press is the authority for the *text*, but only within one śākhā. On 2026-09-12, writing the
Taittirīya Puruṣa Sūkta, the only GP edition on archive.org
(`NmAB_purush-sukta-and-shri-sukta-gita-press`) turned out to be headed
`अथ माध्यन्दिनीयपुरुषसूक्तम्` — the Mādhyandina recension. It was **not** used, not even as a
cross-check.

**Why:** the two rules in `CLAUDE.md` pull against each other here. The authority rule says GP
first; the śākhā rule says never collate or fill across śākhās. The śākhā rule wins, because a
Mādhyandina text is a different community's recitation, not a variant reading of the Taittirīya
one — so GP is not a weaker witness, it is *not a witness to this text at all*.

**How to apply:** before reaching for a GP edition of Vedic material, check which śākhā it prints.
If it is not the file's śākhā, say so in the `Source / recension` field, say GP was deliberately
not used, and note that its text is wanted as its own file in the other śākhā's folder. Collate
instead against an accented source in the right śākhā — sanskritdocuments.org's
`taittirIyasamhitA.itx` / `taittirIyabrAhmaNam.itx` / `taittirIyaAraNyaka.itx` are all
category "veda, svara" and are a genuinely separate lineage from stotranidhi.
See [[stuti-sourcing-authority]] and [[stuti-never-merge-files]].
