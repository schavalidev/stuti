# V-A3 — independent check of A3 (S107, 5 Dec 2026)

Method: my own script (/private/tmp/claude-501/s/906886173119/scratchpad/V-A3/v.py), not A3's. It diffs every
accented `deva:` line against the cached page by code point, levelling only spaces, dandas, the ASCII colon and
U+201D on accented lines. Digits, hyphens, ZWJ and mark order were left in, so the tool's levelling could not hide
anything. A reverse pass checked that every accented page line is in the corpus. The shared tool was rerun on all
six files with --out to scratch. Nothing in the corpus or the shared tools was edited.

Result: A3's verdicts stand for all six files. No accent mark differs on any line. No unrecorded word difference.
Tool counts after the two fixes are unchanged: 15/18, 15/16, 37/38, 5/6, 15/16, 32/36 `same` (119 of 130).
Mark counts corpus/page: 97/97, 88/88, 265/265, 49/49, 156/156, 145/144 (Gayatri explained below).
A3's check run used scratch copies of the corpus files (revert.py), not a changed tool; its edits touch letters on
the named lines only, plus the kampa key order on Ratri 79, so they could not hide an accent difference elsewhere.

### veda/rigveda/01_agni_suktam.txt — stands
Page hi/agni-suktam-in-hindi, headed with a Rgveda 1.1.1 citation; two-mark Rgvedic notation, no U+1CDA. Same sakha.
Header: base text is sa.wikisource; stotranidhi is collation witness (2). So the accent lineage is wikisource.
Re-derived: line 24 corpus U+0933, page U+0932 (header note 3 says the retroflex l "is kept"); line 35 corpus
U+0930 U+094D U+090B, page U+0930 U+0943 (header note 5: "The base text's spelling is kept"); line 36 corpus U+0901,
page U+0964 U+0923 U+094D (header note 4: "garbled anunasika", "neither adopted"). All three are in the header.

### veda/rigveda/02_ratri_suktam.txt — stands
Page hi/ratri-suktam-in-sanskrit, headed Rgveda 10-127, kampa numerals, no U+1CDA, none of the Devi-Suktam signs.
Header: base text is sa.wikisource; stotranidhi is witness (3). Accent lineage is wikisource.
Re-derived: lines 24, 35, 79 — the same two marks at the kampa numeral in a different key order. Corpus keys
U+0967 U+0952 U+0951, page keys U+0952 U+0967 U+0951. So on the page the anudatta stroke sits under the syllable,
in the corpus under the numeral. Same marks, same syllable; a notation habit, as A3 said. The tool flags only line
79 because it drops digits. Header note 2 says the numerals are kept "as the base text prints them".

### veda/taittiriya/03_bhu_suktam.txt — stands
Page carries Taittiriya citations (TS 1-5-3-1, TB 3-1-2-6, EK 2-15), the g+anusvara nasal, th-s sandhi, U+1CDA.
Header: stotranidhi is the base text. Line 41 corpus U+0928, page U+091E — in the header ("has been restored").
One thing A3 did not list: the page has a ZWJ U+200D at line 52 (after the nasal, before sha) that the corpus has
not. It is invisible and inaudible, but the header says the line-41 fix "is the only change to any character",
which is not exact.

### veda/taittiriya/04_nila_suktam.txt — stands
Page text is TS 4.4.12 with U+1CDA; Taittiriya. Header: stotranidhi is the base text.
Line 47 page has U+094D U+092F the corpus has not; line 37 page has U+002D. Both are in the header note (1), (2).

### veda/taittiriya/05_durga_suktam.txt — stands
Page has the g+anusvara nasal, U+1CDA; Taittiriya. Header: stotranidhi is the base text.
Line 50 corpus has U+094D U+0925 the page has not — in the header ("The Aranyaka form has been adopted").
Line 29 page ZWJ — in the header ("it has been removed"). The line-50 "missing U+1CDA" was a tool artefact: the
page does print it, and the fixed tool now shows it. The page's one U+201D is in the Hindi book note, not in a
mantra. The header's "142 marks" is the sukta section alone (142 + 11 + 3 = 156); it is right.

### veda/taittiriya/06_gayatri_mala_mantrah.txt — stands, with one refinement
Page has U+1CDA 18 times, Taittiriya. Header: stotranidhi is the base text for 17 mantras; unit 1 is from the
Aranyaka on sanskritdocuments.
Lines 124, 146, 213: the only difference is the bracketed variant itself; the reading outside the bracket equals
the page. Header records the brackets. Line 25 is not on the page; header records it. Page lines 35-36 (the 18th
mantra) are not in the file; header says "It is therefore not printed here."
Refinement: line 26 (the closing line of unit 1) is counted `same`, but its words are identical to line 37 and the
page has that line once only. So the whole of unit 1 (lines 25-26), not just line 25, has no stotranidhi witness.
That is why the corpus has 145 marks and the page 144: 145 - 5 (line 25) - 3 (line 26) - 4 (in brackets) = 133,
and 144 - 11 (18th mantra) = 133.

DONE
