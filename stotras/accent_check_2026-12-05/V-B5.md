# V-B5 — independent check of B5 (S107, 5 Dec 2026)

### vidhi/kanva/01_shukla_yajurveda_sandhyavandanam.txt
Page: https://stotranidhi.com/shukla-yajurveda-sandhya-vandanam-in-telugu/ (cached, Telugu script only)
Header lineage: base text is vignanam.org (Devanagari); stotranidhi is named only as collation witness (1).
Sakha: file header says Kanva, Sukla-Yajurveda. Page says the same in its own words: line 1 (Katyayana sutra)
  and the abhivadana at page line 386 (Kanva sakhadhyayi). Same sakha: yes, by the page's own text.

Shared tool rerun (fixed version) with --url: 82 {"same": 0, "accent": 0, "text": 0, "absent": 82} page-marks 657.
  Holds as B5 reported. The shared tool cannot compare Devanagari with a Telugu page, so it says nothing either way.

My own check (script /private/tmp/claude-501/s/906886173119/scratchpad/V-B5/v.py and v2.py; not B5's scripts, not tel2dev):
  Telugu page mapped to Devanagari by plain code point offset (U+0C00 block to U+0900 block), U+201D to U+1CDA, colon to visarga.
  - Corpus: 82 accented deva lines, 657 marks (360 U+0952, 293 U+0951, 4 U+1CDA). Page: 657 marks (360, 293, 4 as U+201D).
  - The 657 (mark, aksara it sits on) pairs were aligned in order across the whole text: 0 differences.
    No mark missing, added, changed in type, or sitting on another aksara. B5's "accent agrees throughout" STANDS.
  - The 4 U+201D on the page are all on lines that carry other svara marks (page lines 81, 82, 102, 107), so they are svarita, not quotes.
  - Letters, after levelling nasal spelling and visarga-before-sibilant only: 79 lines found on the page, 3 not: 439, 783, 785. Same three as B5.

The three letter differences, re-derived with code points:
  - line 785: corpus U+0932 (la) in the word after U+0905 U+0939 U+0947 U+0951; page line 217 has U+0C33 (lla). Header does not mention this word. REAL, unrecorded.
  - line 783: corpus U+092E U+0943 U+0932 U+092F; page line 215 U+0C2E U+0C43 U+0C33 U+0C2F. The header records the corpus spelling as a slip left as printed,
    but then says the Telugu witness "carries every one of them too". That is not true of this word on the page as cached. So the
    difference from stotranidhi is NOT recorded; the header denies it. Counted as real. B5 said the same ("(d) in part").
  - line 439: corpus U+092D U+0942 ...; page line 106 U+0C2D U+0C41 ... (short u). Header records it: the long vowel was restored, "the only reading changed". (d) holds.

B5's modified tool copy (diffed against the shared tool): it levels Latin o after a svara mark to anusvara (16 on the page, none elsewhere),
  class nasal / candrabindu / final m / visarga-before-sibilant, and rewrites the ga-virama nasal cluster keeping every accent mark in it.
  None of these steps can drop a mark or change its type; the cluster step can only move a mark across the anusvara inside one cluster.
  My check used no such levelling for marks and reached the same 657 of 657, so nothing was hidden.
  B5's transliterated page (sn_dev.txt) carries 293 / 360 / 4 marks, the same as the raw cached page.

Not refuted: anything. One caution kept from the header and B5: the two sites are one underlying text, so this agreement is not an independent proof of the Kanva accent.

DONE
