---
name: stuti-rudram-written
description: Śrī Rudram (Namakam TS 4.5, Camakam TS 4.7) is in the corpus since 5 Dec 2026 (S109), accented, with meanings; one inclusion question awaits the user; Medhā Sūktam, ṚV 10.90 and the laghunyāsa are still absent.
metadata:
  type: project
---

Written 5 Dec 2026 (S109): `stotras/veda/taittiriya/08_sri_rudram_namakam.txt` and `09_sri_rudram_chamakam.txt`, one unit per anuvāka, en/tel/hi meanings checked by two agents plus a judge per anuvāka.

Text lifted by script from stotranidhi's Devanāgarī pages (`hi/sri-rudra-prashna-namakam-in-sanskrit/`, `…-chamakam-…`; the default slugs serve Kannada script), collated with accents against vignanam TS 4.5/4.7 (`bin/rudram_collate.py`) and by word against Weber's TS on TITUS (`bin/rudram_collate_titus.py`; TITUS pages ts024 = 4.5, ts026 = 4.7; read only, no republication). TITUS's digital text has its own slips where it stands alone.

Ruled 6 Dec 2026: the recited closing "नमस्ते अस्तु भगवन्…" after Namakam anuvāka 1 stays (recitation books print it, the Saṁhitā does not).

Still absent: Medhā Sūktam, ṚV 10.90, the laghunyāsa and Rudram's closing mantras. The Mysore Mahānyāsādi print (2007, see the Mahānyāsa file) also carries the Rudram and was not read.

**Why:** the user's ruling of 23 Oct 2026 — an unaccented Rudram is not the text ([[stuti-suktas-carry-accent]], [[stuti-lift-accented-text-dont-type]]).
**How to apply:** don't rebuild it; read the files' Recension notes. The new files still need `build_corpus.py --write-ids` and the next corpus upload ([[stuti-corpus-delivery-state]]).
