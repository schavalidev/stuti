---
name: stuti-vernacular-language-split
description: The ~27 non-Sanskrit files are labelled Awadhi or Hindi and separated by folder; neither is ever translated into the other.
metadata:
  type: project
---

The corpus's non-Sanskrit files are split into **Awadhi** and **Hindi**, so a
reader who prefers one is not served the other (user, 2026-09-12). Every such
file carries a `Language:` header field, and the split is also made at folder
level.

**Why:** these are different languages, not variant readings — the same
reasoning CLAUDE.md already applies to śākhā in `stotras/vidhi/`.

**How to apply:** label each file with the language it is actually in. Do **not**
manufacture a counterpart in the other language: Tulsīdās's Sundarkāṇḍ, Hanumān
Cālīsā and Rāma-stuti exist only in Awadhi, and the Durgā/Gāyatrī Cālīsās, the
āratīs and the Saptaśatī vidhi prose only in Khaṛī Bolī Hindi. A reader wanting
modern Hindi for an Awadhi text is served by that file's existing `hi:` field.
Where a text genuinely mixes registers (the Cālīsās), say so plainly rather than
forcing a binary. See [[reader-hindi-awadhi-selector]] and
[[stuti-never-merge-files]].
