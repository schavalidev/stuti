---
name: reader-hindi-awadhi-selector
description: On the next design dump, remind the user and add a text-language control to the reader views holding the 31 non-Sanskrit files — four languages, not two.
metadata:
  type: project
---

When the next design dump arrives, **remind the user about this** and add a
text-language control to the reader — **only on the reader views that contain
the non-Sanskrit files**, not globally (user, 2026-09-12).

**Why:** most of the corpus is Sanskrit, where the choice is meaningless, so a
global selector would offer a choice that does not apply to the other thousand
files.

**How to apply:** measured on 2026-09-19 — **31 files, in four languages**, not
the ~27 in two this note first recorded: Awadhi 14 (the whole `rama/sundarkand/`
plus the Gītā Press Cālīsā), Hindi 11 (the Saptaśatī vidhi prose, the āratīs,
the Durgā and Gāyatrī Cālīsās), **Braj 3** (the Saṅkaṭamocana Aṣṭak and the two
Rāma-stutis) and **Tamil 2** (Āṇḍāḷ's Tiruppāvai and Nācciyār Tirumoḻi). So it
is not a Hindi/Awadhi toggle but a label of the language the text is in.
The language is in each file's `Language:` header, but that field currently
holds a whole explanatory paragraph, not a token — it needs a short canonical
value before the reader can key off it. A reader wanting modern Hindi for an
Awadhi or Braj text is served by that file's existing `hi:` field; no
counterpart is ever manufactured. See [[stuti-vernacular-language-split]].
