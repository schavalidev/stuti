# V-A4 — independent check of A4.md (5 Dec 2026, written 21:55 IST)

Method. My own script (/private/tmp/claude-501/s/906886173119/scratchpad/V-A4/v.py, and r.py for the reverse direction); it does not import the shared tool or A4's scripts. It levels only the two stotranidhi habits, spaces, daṇḍas, digits, hyphens and the order of tone mark against anusvāra/visarga, finds each accented corpus `deva:` line on the cached page, and prints the differing code points. The shared tool was also rerun with --out to the scratch folder. No corpus file and no shared tool was changed. Nothing here was typed; every reading is lifted by machine.

Result: none of A4's conclusions could be refuted. All three verdicts stand.

### vidhi/rigveda/01_rigveda_sandhyavandanam.txt
Tool rerun: 97 accented lines {"same": 92, "accent": 3, "text": 2, "absent": 0} page-marks 822. Holds. My script: 92 of 97 identical; corpus 761 marks, page 822.
Confirmed (b), all four are marks the page has and the corpus lacks:
- line 383 · page line 113 · page has U+0951 after `ते` in the word before `तो॒काय॒`
- line 655 · page line 244 · page has U+0951, U+0952, U+0952 on the last word (the third is line-final); corpus has none on that word
- line 656 · page line 245 · page has U+0951 on the second `…मुनि·भ्यश्च`; corpus none
- line 658 · page line 248 · page has one more U+0951, on `र` of the last word
Confirmed (c):
- line 302 · page line 86 · corpus U+0924, page U+0925 (`त्स` against `थ्स`). The file header does not record it (no such words in the header). CORPUS_AUDIT_2026-10-17.md line 430 does list it. The first committed version (b870e7ee) reads as the page.
- Four page passages the corpus does not print, 55 marks, re-derived: tail of page line 147 after corpus line 479 (5 marks); tail of page line 154 after corpus line 482 (5); page lines 194–207, the nyāsa printed a second time, ending `दिग्विमोकः`, where the corpus prints it once ending at line 523 (24); ten further salutations in page line 246 after corpus line 657 (21). 6 + 55 = 61 = 822 − 761. The header does not record any of the four.
(a) line 655: class nasal against anusvāra. Convention only.
Header claim that fails: the `Accent:` field says "822 accent marks ... exactly as the source prints them". The `deva:` fields carry 761. A4 said this too.
First committed version (b870e7ee): same four (b) lines, same 761 marks. A4's claim holds.
Śākhā: page line 280 names Āśvalāyana-sūtra and Ṛk śākhā. Same as the file. Yes.
Lineage per header: stotranidhi (the Devanāgarī page is the base).
Not re-derived: A4's remark that the Telugu twin prints all six marks; A4's count of 77 unaccented page pieces.

### vidhi/samanya/01_gayatri_tarpanam.txt
Tool rerun: 5 accented lines {"same": 3, "accent": 2, "text": 0, "absent": 0} page-marks 23. Holds. My script: 3 of 5 identical; 23 marks each side; reverse direction nothing missing.
- line 150 · page line 30 · corpus U+0940 U+0903 U+1CDA, page U+0940 U+0953 U+0903. Sign change, and the mark stands after the visarga in the corpus and before it on the page (order only; corpus-wide convention, commit 926f93c4).
- line 152 · page line 32 · corpus U+1CDA, page U+0953.
(d) claim checked: the header `Accent:` field does say the base writes U+0953 at these two places and both are given as U+1CDA. Recorded. No (b), no (c).
Small point: the header quotes the base as visarga-then-mark; the page prints mark-then-visarga. Order only.
Śākhā: the page names no śākhā; its line 1 says the paddhati is in Devī Bhāgavata 11.17, as the header says. File is declared not śākhā-specific. The page is the file's own base, so no cross-śākhā question arises. Not established from the page for the closing mantra.
Lineage per header: stotranidhi.

### vidhi/taittiriya/03_yajnopavita_dharana_vidhi.txt
Tool rerun: 35 accented lines {"same": 34, "accent": 0, "text": 1, "absent": 0} page-marks 298. Holds. My script: 298 marks each side.
- line 207 · page line 44 · corpus has U+0902 inside the first nasal cluster, page does not. Header `Accent:` field records exactly this ("once as `ग्` followed only by an accent ... all eight are written `ग्ं` here"). Recorded.
- line 207, line-final U+0951: present on both sides (corpus tail and page tail both 094D 0928 094D 0951). A4's (g) holds; no difference.
- line 441 (Gāyatrī): my script first matched it to the unaccented copy on page line 20; the accented copy on page line 112 is identical. My artefact, not a difference.
Śākhā: page lines 29 and 71 cite `तै.आ.४-४२-४` and `तै.ब्रा.३-७-६-२२`. Taittirīya. Yes.
Lineage per header: stotranidhi.

A4's scratch scripts (reverse.py, align.py) import the shared tool's levelling and do not edit it; A4 used no modified copy and no Telugu transliteration for any verdict. My script shares no code with them and reaches the same lines.

DONE
