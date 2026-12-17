---
name: stuti-ramayana-critical-edition
description: "Corpus-wide rule — look for a scholarly or critical edition before writing any file and collate against it; use bin/gretil.py, read the TEI XML, never the plain-text export."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: de7d21f1-4159-4b55-a4a5-7fdc0db675c2
  modified: 2026-09-13T08:23:36.830Z
---

**Standing rule (user, 2026-09-13).** Before writing any file, look for a scholarly or critical
edition of the source-work and collate against it as a matter of course. The user first agreed
this for the Rāmāyaṇa ("lets use it going fwd") and then widened it to the whole corpus ("yes
widen it to the whole corpus"). Where such an edition exists it joins Gītā Press and the other
witnesses. Where none exists — the ordinary case for stotra, āratīs and Cālīsās — say so in
`Source / recension` in those words, so it is clear the question was asked, not skipped.

**Why:** an earlier session recorded that GRETIL does not carry the Sundarakāṇḍa. That was true
only of the single GRETIL file it had checked, which holds the Ayodhyākāṇḍa alone. A different
file carries the whole Rāmāyaṇa. So a real witness sat unused across 68 files because the
question was asked once, narrowly, and the answer was generalised.

**How to apply:**
- `stotras/bin/gretil.py` — `search <word>` queries GRETIL's index, `known` lists the witnesses
  already identified for works this corpus holds, `find` and `chapter` read them. It caches under
  `stotras/bin/cache/`.
- Registered so far: Vālmīki Rāmāyaṇa (Baroda critical, all seven kāṇḍas); Mārkaṇḍeya Purāṇa
  1–93, which carries the Devī Māhātmya at 81–93 and so is a witness for `devi/durga/`; Viṣṇu
  Purāṇa critical; Bhāgavata, Brahma and Śiva Purāṇas; Ṛgveda (Aufrecht, and it *is* accented,
  in IAST with separated combining marks — do not hand-convert those to Devanāgarī svara). The
  Mahābhārata critical edition and the critical-edition Gītā are on GRETIL but outside the TEI
  section, so a `search` alone wrongly suggests they are absent.
- **Read the TEI XML, never the plain-text export**, which silently drops the first half-line of
  every verse for at least the Rāmāyaṇa.
- **GRETIL's TEI is not one shape.** Some files put the reference in an attribute per line,
  others use bare lines in a group with the reference inline. Code for one shape returns nothing
  at all for the other, silently. Test any extractor on two different files.
- **Match by opening line, never by number** — critical editions divide texts their own way.
- **Presence is strong evidence, absence is weak.** A critical edition excises much that the
  living recension carries, so absence is never on its own a reason to drop a verse Gītā Press
  prints. It is also not a rubber stamp: in the first sarga collated against it, it twice backed
  the base text against both other witnesses.
- **It does not license re-collating finished work.** The 68 files in
  `rama/valmiki_sundarakanda/` predate it and the user explicitly declined a re-collation. That
  gap is accepted. Never describe an older file as checked against an edition it was not checked
  against.

Related: [[stuti-sourcing-authority]], [[stuti-valmiki-sundarakanda-sources]],
[[stuti-header-numbers-are-claims]], [[stuti-purana-source-witnesses]],
[[stuti-suktas-carry-accent]].
