---
name: stuti-mahabharata-build
description: "Mahābhārata TEXT WRITTEN 26 Dec 2026 (S117): 2,113 adhyāya files in stotras/mahabharata/, GP Sanskrit + GP Hindi, no en/tel; open fixes listed in stotras/bin/mahabharata/README.md"
metadata:
  node_type: memory
  type: project
  originSessionId: a93ba669-d1a4-40f7-90ad-b27dfbaa8d94
  modified: 2026-12-26T14:25:26.129Z
---

Written in full on 26 Dec 2026 (S117), on the user's ask to "finish mahabharatha by 10:30pm" with as many agents as possible. GP is the base ("gita press is authentic"); GRETIL's Poona text is a witness only and has not been collated yet.

- The 2,113 files sit in 18 parvan folders under `stotras/mahabharata/`. They hold about 83k numbered verses and 6.6k bracketed Southern readings. `hi` is GP's own Hindi translation; English and Telugu meanings are not written.
- Vols 1 and 4 are Noto re-typesets, read by `decode.py`. Vol 4's digital copy is in archive.org `mahabharata-gita-press-gorakhpur`.
- Vols 2, 3, 5 and 6 are GP's own Chanakya layer, read by `chanakya.py`, which was cross-checked against `bin/bhagavata/chanakya.py`.
- Pipeline: `structure.py` → `write_files.py`. Regenerating means deleting `stotras/mahabharata/` first, which is safe while these files are only ours.

**Why:** six blind page-read agents found the Sanskrit glyphs exact. The faults they found were structural, and the main ones are fixed.

**How to apply:** the README's "still open" list is the work queue. Do not hand-edit the files while the pipeline can regenerate them; fix the scripts instead. Once anyone else edits these files, [[stuti-never-merge-files]] applies. Related: [[stuti-valmiki-ramayana-build]], [[stuti-ramayana-critical-edition]], [[stuti-gloss-pass]].
