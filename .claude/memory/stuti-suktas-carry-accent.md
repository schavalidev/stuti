---
name: stuti-suktas-carry-accent
description: "A sūkta is Vedic by nature, so the corpus's copy of it carries the accent wherever the hymn has one; an unaccented sūkta file is incomplete, not finished."
metadata:
  type: feedback
---

**User, 2026-09-12: "suktams are vedic by nature so should have accents where they carry one."**
Said after the Durgā and Agni Sūktas were found in the corpus without svara.

**Why:** a sūkta is Vedic chant, not stotra. Accent is part of the text there, so a file that drops
it has lost information, not merely formatting. The rule is the mirror of the svara rule already in
`CLAUDE.md`: that one forbids adding accent that is not attested, this one forbids leaving out
accent that is.

**How to apply:**
- Before writing any sūkta, look for an accented source **in its own śākhā**, and treat an
  unaccented copy as unfinished.
- A volume that prints the hymn unaccented proves nothing about the hymn. Gītā Press prints the
  whole *Durgā Saptaśatī* without svara, and its āhnika manuals likewise. Authority for the text,
  silent on the accent.
- **Not everything called a sūkta is Vedic.** The Tantrokta Rātri and Devī Sūktas are Purāṇic. No
  accent belongs to them and none is to be supplied.
- Where the corpus already holds the hymn unaccented, **write the accented text as its own file**
  under `veda/<śākhā>/` and cross-reference both ways — see [[stuti-never-merge-files]].
- Accented Ṛgveda, both Śākala and independent of each other: sa.wikisource.org's
  `ऋग्वेदः सूक्तं <m>.<n>` pages (accented saṁhitā-pāṭha and pada-pāṭha inside the Sāyaṇa-bhāṣya
  block) and sanskritdocuments.org's `doc_veda/r01.itx`…`r10.itx` (Aufrecht/van Nooten–Holland;
  needs a full browser User-Agent or the server answers HTTP 406).
- **Check the page, not the site.** stotranidhi's *Devī Sūktam* page is accented but is not the
  Śākala text (`सोऽअन्न`, `वातऽइव`, `श्रुणोति`, double svarita `᳚` throughout); its *Rātri Sūktam*
  page is. See [[stuti-sakha-beats-gita-press]] and [[stuti-stotranidhi-ascii-colon]].
