# V-A1 — independent check of A1's findings (S107, 5 Dec 2026)

Checker's own scripts are in /private/tmp/claude-501/s/906886173119/scratchpad/V-A1/ (v.py, lev2.py, raw.py). No corpus file and no shared tool was edited. Every Devanāgarī reading in this record was lifted by script; none was typed. The vignanam page was not fetched again: the copy A1 saved in its scratch folder was searched by script.

Result in one line: nothing in A1.md was refuted. All 6 class (b) differences are real, the one class (d) claim is in the header, and every count holds after the tool's two fixes.

## ganesha/08_ganapati_atharvashirsha.txt
- Tool rerun, Devanāgarī page: 100 lines, same 99, accent 1, text 0, absent 0. Holds. My own comparer (v.py): 99 same, 1 accent, 0 not found.
- Line 74, class (b): REAL. The udātta U+0951 stands after U+0935 in the corpus and after U+092E on the page. See lifted readings below.
- The header does not record a change at this line (searched for the words; 0 hits). The header says the marks are kept as printed, so this line departs from the file's own source without a note.
- Lineage: stotranidhi (the header names its three script pages as the source).
- Śākhā: the header says "Atharvaveda tradition; a minor/late Upaniṣad" and has no `Recension / śākhā` field. The page is the same work, all 100 lines found on it. Neither the header nor the page names a śākhā for the marking; the page marks in the South Indian manner (26 dīrgha svaritas). It is the file's own source, so it is a proper witness.

## puja/smarta/03_purvanga_vidhanam.txt
- Tool rerun: 12 lines, same 10, accent 2. Holds. v.py: 10 same, 2 accent.
- Lines 420 and 421, class (b): both REAL. Corpus prints U+0951 on the visarga-final word; the page prints U+0952 before its colon. On the same line 420 the page's other accented visargas carry U+0951 and the corpus agrees with them, so the tool's colon levelling is not what makes the difference.
- The header's correction 1 records only the colon-to-visarga change. It says nothing about a change of mark at these two words (searched; 0 hits), and the `Accent` field says every mark stands where the source put it. So (b), not (d): A1 is right.
- Lineage: stotranidhi (base page named in `Source / recension`).
- Śākhā: header says Smārta, South Indian. The page prints the vyāhṛti in the Taittirīya form (3 times, never the other form) and the guttural praṇava. Same śākhā.

## puja/smarta/28_ayyappa_shodashopachara_puja_2.txt
- Tool rerun, both pages: 10 lines, same 10. Own page alone: same 9, text 1. Both hold. v.py gives the same split.
- Line 422, class (d): CONFIRMED as recorded. Header, correction 1: "The accented line was replaced, by script, with the same line as printed on the publisher's first Ayyappa page". The header also lists the four marks its own page prints differently. The lifted readings below show the corpus equal to the first Ayyappa page, line 217, and different from its own page, lines 106-107.
- Lineage: stotranidhi (base page named; the Gāyatrī from stotranidhi's first Ayyappa page).
- Śākhā: Taittirīya form of the vyāhṛti on both pages. Same śākhā.

## puja/smarta/01_nitya_puja_vidhanam.txt
- Tool rerun, five pages: 16 lines, same 6, accent 1, text 9, absent 0. Holds exactly.
- A1 compared through its own levelling script (A1/lev.py). What it changes: it drops candrabindu, writes the two long nasal spellings as the short one, and turns a class nasal + virāma before a consonant into anusvāra, keeping any accent mark and moving it after the anusvāra. It cannot turn U+0951 into U+0952 or move a mark to another akṣara, so it cannot hide an accent difference of the kinds found here. One limit: it counts a line as agreeing if ANY cached page prints it so, not the cited page.
- My own leveller (lev2.py), written separately, on the five named pages: 13 lines agree in accent, 3 differ (334, 798, 799), none missing. A1's "13 of 16" holds. (Two pieces of 872-873 needed a direct check because of the hyphen before the final nasal; their accent maps equal the Mantra Puṣpam page, line 33.)
- Line 798, class (b): REAL. Corpus ends the phrase U+0903 U+0952; the pages end it U+0951 + colon. Of 79 cached Devanāgarī pages now, 27 print it as the first Ayyappa page does and 4 print the other form; none prints the corpus reading. A1's counts hold.
- Line 799, class (b): REAL. U+0952 on the first akṣara in the corpus, on the second on the page. 28 cached pages print the page's form with these exact spaces (A1 says 31; I did not chase the 3); none prints the corpus form. Corpus line 335 prints the page's form, so the file disagrees with itself, as A1 says.
- Line 334, class (b) against the pūrvāṅga page: REAL against that page (four mark positions). The corpus reading of the same words is on 23 cached pages, the first Ayyappa page among them; the pūrvāṅga reading is on 6, part of it on 3. A1's counts hold.
- No word differences: with nasal spellings levelled every one of the 16 lines is found on a stotranidhi page.
- Lineage: vignanam. `Source / recension` names https://vignanam.org/devanagari/nitya-puja-vidhanam-smarta-paddhati.html as base text; stotranidhi's pūrvāṅga is named only as a collation witness. The corpus stretches of lines 334, 335, 798 and 799 each occur exactly once in A1's saved copy of that vignanam page, and the deva lines carry 109 marks, the vignanam copy 109.
- Śākhā: header says Smārta, South Indian (Taittirīya mantras). All five pages print the Taittirīya vyāhṛti and the guttural praṇava. Same śākhā.

## Lifted readings (machine output of raw.py)
    FILE ganesha/08_ganapati_atharvashirsha.txt line 74
       corpus: अवानूचानमव॑  [U+0905 U+0935 U+093E U+0928 U+0942 U+091A U+093E U+0928 U+092E U+0935 U+0951]
       page hi-sri-ganapathi-atharva-seershopanishat l.21: अवानूचानम॑व  [U+0905 U+0935 U+093E U+0928 U+0942 U+091A U+093E U+0928 U+092E U+0951 U+0935]
    FILE puja/smarta/03_purvanga_vidhanam.txt line 420
       corpus: स॒त्यमापः॑  [U+0938 U+0952 U+0924 U+094D U+092F U+092E U+093E U+092A U+0903 U+0951]
       page hi-puja-vidhanam-poorvangam-in-sanskrit- l.95: स॒त्यमाप॒:  [U+0938 U+0952 U+0924 U+094D U+092F U+092E U+093E U+092A U+0952 U+003A]
    FILE puja/smarta/03_purvanga_vidhanam.txt line 421
       corpus: भूर्भुवः॑  [U+092D U+0942 U+0930 U+094D U+092D U+0941 U+0935 U+0903 U+0951]
       page hi-puja-vidhanam-poorvangam-in-sanskrit- l.96: भूर्भुव॒:  [U+092D U+0942 U+0930 U+094D U+092D U+0941 U+0935 U+0952 U+003A]
    FILE puja/smarta/28_ayyappa_shodashopachara_puja_2.txt line 422
       corpus: भूर्भुव॒स्सुवः॑  [U+092D U+0942 U+0930 U+094D U+092D U+0941 U+0935 U+0952 U+0938 U+094D U+0938 U+0941 U+0935 U+0903 U+0951]
       page hi-sri-ayyappa-shodasa-upchara-puja-vidh l.106: भूर्भुव॑स्सुव॑:  [U+092D U+0942 U+0930 U+094D U+092D U+0941 U+0935 U+0951 U+0938 U+094D U+0938 U+0941 U+0935 U+0951 U+003A]
       page hi-sri-ayyappa-shodasopachara-puja-1-in- l.217: भूर्भुव॒स्सुव॑:  [U+092D U+0942 U+0930 U+094D U+092D U+0941 U+0935 U+0952 U+0938 U+094D U+0938 U+0941 U+0935 U+0951 U+003A]
    FILE puja/smarta/28_ayyappa_shodashopachara_puja_2.txt line 422
       corpus: तत्स॑वि॒तुर्वरे᳚ण्य  [U+0924 U+0924 U+094D U+0938 U+0951 U+0935 U+093F U+0952 U+0924 U+0941 U+0930 U+094D U+0935 U+0930 U+0947 U+1CDA U+0923 U+094D U+092F]
       page hi-sri-ayyappa-shodasa-upchara-puja-vidh l.106: तत्स॑वितु॒र्वरे᳚ण्य॒  [U+0924 U+0924 U+094D U+0938 U+0951 U+0935 U+093F U+0924 U+0941 U+0952 U+0930 U+094D U+0935 U+0930 U+0947 U+1CDA U+0923 U+094D U+092F U+0952]
       page hi-sri-ayyappa-shodasopachara-puja-1-in- l.217: तत्स॑वि॒तुर्वरे᳚ण्य  [U+0924 U+0924 U+094D U+0938 U+0951 U+0935 U+093F U+0952 U+0924 U+0941 U+0930 U+094D U+0935 U+0930 U+0947 U+1CDA U+0923 U+094D U+092F]
    FILE puja/smarta/01_nitya_puja_vidhanam.txt line 334
       corpus: तत्स॑वि॒तुर्वरे᳚ण्य॒  [U+0924 U+0924 U+094D U+0938 U+0951 U+0935 U+093F U+0952 U+0924 U+0941 U+0930 U+094D U+0935 U+0930 U+0947 U+1CDA U+0923 U+094D U+092F U+0952]
       page hi-puja-vidhanam-poorvangam-in-sanskrit- l.74: तत्स॑वितु॒र्वरे᳚ण्य  [U+0924 U+0924 U+094D U+0938 U+0951 U+0935 U+093F U+0924 U+0941 U+0952 U+0930 U+094D U+0935 U+0930 U+0947 U+1CDA U+0923 U+094D U+092F]
       page hi-sri-ayyappa-shodasopachara-puja-1-in- l.217: तत्स॑वि॒तुर्वरे᳚ण्य  [U+0924 U+0924 U+094D U+0938 U+0951 U+0935 U+093F U+0952 U+0924 U+0941 U+0930 U+094D U+0935 U+0930 U+0947 U+1CDA U+0923 U+094D U+092F]
    FILE puja/smarta/01_nitya_puja_vidhanam.txt line 334
       corpus: भर्गो॑  [U+092D U+0930 U+094D U+0917 U+094B U+0951]
       page hi-puja-vidhanam-poorvangam-in-sanskrit- l.74: भ॒र्गो॑  [U+092D U+0952 U+0930 U+094D U+0917 U+094B U+0951]
       page hi-sri-ayyappa-shodasopachara-puja-1-in- l.217: भर्गो॑  [U+092D U+0930 U+094D U+0917 U+094B U+0951]
    FILE puja/smarta/01_nitya_puja_vidhanam.txt line 334
       corpus: धीमहि  [U+0927 U+0940 U+092E U+0939 U+093F]
       page hi-puja-vidhanam-poorvangam-in-sanskrit- l.74: धी॒महि  [U+0927 U+0940 U+0952 U+092E U+0939 U+093F]
    FILE puja/smarta/01_nitya_puja_vidhanam.txt line 798
       corpus: भूर्भुव॒स्सुवः॒  [U+092D U+0942 U+0930 U+094D U+092D U+0941 U+0935 U+0952 U+0938 U+094D U+0938 U+0941 U+0935 U+0903 U+0952]
       page hi-sri-ayyappa-shodasopachara-puja-1-in- l.217: भूर्भुव॒स्सुव॑:  [U+092D U+0942 U+0930 U+094D U+092D U+0941 U+0935 U+0952 U+0938 U+094D U+0938 U+0941 U+0935 U+0951 U+003A]
       page hi-sri-maha-ganapathi-shodashopachara-pu l.102: भूर्भुव॒स्सुव॑:  [U+092D U+0942 U+0930 U+094D U+092D U+0941 U+0935 U+0952 U+0938 U+094D U+0938 U+0941 U+0935 U+0951 U+003A]
    FILE puja/smarta/01_nitya_puja_vidhanam.txt line 799
       corpus: धि॒यो यो नः॑  [U+0927 U+093F U+0952 U+092F U+094B U+0020 U+092F U+094B U+0020 U+0928 U+0903 U+0951]
       page hi-puja-vidhanam-poorvangam-in-sanskrit- l.75: धियो॒ यो न॑:  [U+0927 U+093F U+092F U+094B U+0952 U+0020 U+092F U+094B U+0020 U+0928 U+0951 U+003A]
       page hi-sri-ayyappa-shodasopachara-puja-1-in- l.218: धियो॒ यो न॑:  [U+0927 U+093F U+092F U+094B U+0952 U+0020 U+092F U+094B U+0020 U+0928 U+0951 U+003A]
       page hi-sri-maha-ganapathi-shodashopachara-pu l.103: धियो॒ यो न॑:  [U+0927 U+093F U+092F U+094B U+0952 U+0020 U+092F U+094B U+0020 U+0928 U+0951 U+003A]

DONE — written 21:55 IST

## Two further checks (added 21:56)
- Mark totals, counted by my own script, to catch a line that lost all its marks (the tool skips such a line): file 08 corpus 398, page 398; file 03 corpus 88, page 88; file 28 corpus 60, own page 62. The gap of 2 in file 28 is the recorded Gāyatrī replacement (its own page has one more mark on each of two words). No hidden loss.
- File 08 line 74 against the Telugu twin in the cache: the needle was transliterated by code-point offset, not typed; the Telugu page prints U+0951 after U+0C2E, as the Devanāgarī page does. A1's statement that the site's script pages agree with each other holds for the Telugu page (the IAST page was not rechecked).

DONE (final) — 21:56 IST
