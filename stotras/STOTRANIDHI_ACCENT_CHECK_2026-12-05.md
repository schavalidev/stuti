# Accented Vedic text checked against stotranidhi

5 December 2026, session S107. This was a check only. No corpus file was changed.

## What was asked

Does the accented (svara-marked) Devanāgarī in this corpus agree with what stotranidhi.com prints? The user wishes to treat stotranidhi as the base for accented text, and asked how close the two are.

## The answer in short

The corpus has 79 files with accented text. They hold 3,730 accented lines.

1. **52 files agree with stotranidhi in every accent mark.**
2. **7 files agree except for a few marks.** Each difference is listed below.
3. **16 files took their accented text from vignanam.org, not from stotranidhi.** In these, between half and five-sixths of the lines agree with stotranidhi. The rest differ. This is where the two sites really part.
4. **4 files cannot take stotranidhi as their base.** Three are in a śākhā stotranidhi does not carry. One is printed there in another notation.

Four more files (`devi/durga/39`, `devi/durga/42`, `vidhi/samanya/09`, `puja/vrata/13`) have an accent mark only in a header note. Their verse text is unaccented, so there was nothing to compare.

One thing must be said plainly. **stotranidhi does not always agree with itself.** It prints the Gāyatrī, the prāṇāyāma mantra and several abhiṣeka mantras with different accents on different pages. So "stotranidhi" is not one reading. For these mantras a base would have to name the page.

## How it was done

- A new tool, `bin/stotranidhi_accent_check.py`, takes every accented `deva:` line of a corpus file and finds the same words on the stotranidhi page. It says whether the accent marks are the same. `bin/stotranidhi_accent_reverse.py` goes the other way, from the page to the file.
- 14 agents then took the files the tool could not settle. Each wrote a findings file.
- 3 more agents tried to break the tool. They changed about 17,000 single accent marks in copies of clean files. The tool caught every one. Its real limits are given at the end.
- 14 further agents, one for each findings file, re-derived every claimed difference with their own scripts and tried to refute it. No verdict was overturned. A few counts moved by one, and those corrections are in this report.

The agents' findings and the checkers' records are kept as they were written in `accent_check_2026-12-05/`. Every reading quoted there was lifted by machine. Nothing in this report was typed from memory.

## 1. Files that agree in every accent mark (52)

**30 files agreed line for line on the first pass**, 1421 accented lines in all, and agreed again in the reverse direction:

- `puja/smarta/15_mahaganapati_shodashopachara_puja.txt` — 21 lines
- `puja/smarta/16_anjaneya_shodashopachara_puja.txt` — 7 lines
- `puja/smarta/17_shiva_shodashopachara_puja.txt` — 85 lines
- `puja/smarta/18_mahalakshmi_visesha_shodashopachara_puja.txt` — 49 lines
- `puja/smarta/19_durga_shodashopachara_puja.txt` — 50 lines
- `puja/smarta/20_saraswati_shodashopachara_puja.txt` — 15 lines
- `puja/smarta/21_subrahmanya_shodashopachara_puja.txt` — 7 lines
- `puja/smarta/22_surya_shodashopachara_puja.txt` — 84 lines
- `puja/smarta/26_sravana_mangalagauri_vrata_kalpam.txt` — 13 lines
- `puja/smarta/27_ayyappa_shodashopachara_puja_1.txt` — 123 lines
- `puja/smarta/29_bagalamukhi_shodashopachara_puja.txt` — 32 lines
- `puja/smarta/30_bala_tripurasundari_shodashopachara_puja.txt` — 44 lines
- `puja/smarta/31_dakshinamurti_shodashopachara_puja.txt` — 22 lines
- `puja/smarta/32_dattatreya_shodashopachara_puja.txt` — 81 lines
- `puja/smarta/33_gayatri_panchopachara_puja.txt` — 38 lines
- `puja/smarta/34_gayatri_shodashopachara_puja.txt` — 48 lines
- `puja/smarta/35_gauri_puja_vidhanam.txt` — 13 lines
- `puja/smarta/36_krishna_shodashopachara_puja.txt` — 75 lines
- `puja/smarta/37_kubera_puja_vidhanam.txt` — 44 lines
- `puja/smarta/38_lalita_shodashopachara_puja.txt` — 48 lines
- `puja/smarta/40_narasimha_shodashopachara_puja.txt` — 89 lines
- `puja/smarta/43_rama_shodashopachara_puja.txt` — 80 lines
- `puja/smarta/45_shyamala_devi_puja_vidhanam.txt` — 48 lines
- `puja/smarta/46_varahi_shodashopachara_puja.txt` — 48 lines
- `puja/smarta/50_panchamrita_abhisheka_mantrah.txt` — 23 lines
- `puja/vaishnava/01_purvanga_vidhanam.txt` — 3 lines
- `puja/vaishnava/02_vishvaksena_laghu_shodashopachara_puja.txt` — 25 lines
- `veda/taittiriya/01_purusha_suktam.txt` — 108 lines
- `veda/taittiriya/02_narayana_suktam.txt` — 32 lines
- `veda/taittiriya/07_mantra_pushpam.txt` — 66 lines

**22 more agree in accent once the agents had looked at what was left.** What was left was spelling, or a change the file's own header already records:

- `puja/smarta/28_ayyappa_shodashopachara_puja_2.txt` — one line replaced from stotranidhi's first Ayyappa page; the header records it.
- `puja/smarta/42_haridra_ganapati_puja.txt`, `47_venkateshvara_puja_vidhanam.txt` — one ṛc each that the cited page prints unaccented, taken from another stotranidhi page with the same marks; recorded.
- `puja/smarta/48`, `54`, `55` (the Puruṣa Sūkta and Śrī Sūkta vidhāna pūjās) — 727, 418 and 466 marks on each side. Only recorded spelling corrections differ.
- `puja/smarta/57_mahishasuramardini…`, `58_rajarajeshvari…` — written from a poojalu.com PDF, yet 45 of 45 lines agree with stotranidhi's Bālā page.
- `veda/rigveda/01_agni_suktam.txt` — all 97 marks agree; three recorded spellings.
- `veda/rigveda/02_ratri_suktam.txt` — agrees. At the three kampa numerals (lines 24, 35, 79) the same two marks are keyed in a different order. This is notation, and the header says the numerals are kept as the base prints them.
- `veda/taittiriya/03_bhu_suktam.txt`, `04_nila_suktam.txt`, `05_durga_suktam.txt`, `06_gayatri_mala_mantrah.txt` — agree. One recorded letter or word in each. In `06`, the first unit (lines 25–26) is not on the page; the header says so.
- `pitr/04_pitr_suktam_rigveda.txt` — agrees in words and accent with stotranidhi's Pitṛ Sūktam page. 14 recorded spelling conventions.
- `vidhi/samanya/01_gayatri_tarpanam.txt` — agrees. One recorded change of sign on the same syllable.
- `vidhi/samanya/03_bhasma_dharana_vidhi.txt` — both lines agree, 15 marks.
- `vidhi/taittiriya/02_brahma_yajna_vidhi.txt` — 30 of 30. The page exists in Telugu script only, so it was compared through a machine transliteration.
- `vidhi/taittiriya/03_yajnopavita_dharana_vidhi.txt` — 298 marks on each side.
- `vidhi/taittiriya/05_malapakarshana_snana_vidhi.txt` — 95 of 95 against the Devanāgarī page.
- `vidhi/taittiriya/01_krishna_yajurveda_sandhyavandanam.txt` — 100 of 100 lines agree in accent. Telugu page only, compared through a transliteration. See "Other things found" for two lines that stop short.
- `vidhi/kanva/01_shukla_yajurveda_sandhyavandanam.txt` — 657 of 657 marks agree, each on the same akṣara. The header names vignanam as its base, and the page is Kāṇva by its own words. Lines 783 and 785 differ in one letter.

## 2. Files that agree except for a few marks (7)

- `ganesha/08_ganapati_atharvashirsha.txt` — 99 of 100 lines. **Line 74:** one udātta stands one akṣara later than on the page. All three script pages of stotranidhi agree against the file. The header does not record it.
- `puja/smarta/03_purvanga_vidhanam.txt` — 10 of 12 lines. **Lines 420–421:** the file has an udātta where the page has an anudātta, on a word ending in visarga. Not recorded.
- `puja/smarta/41_parameshvara_shighra_puja_vidhanam.txt` — the 11 lines its own page accents all agree. **Lines 165–166**, the prāṇāyāma, were taken from vignanam and differ from stotranidhi's pūrvāṅga page at 9 places. stotranidhi's Pitṛ Tarpaṇam page prints the same mantra a third way.
- `vidhi/rigveda/01_rigveda_sandhyavandanam.txt` — 92 of 97 lines. **Lines 383, 655, 656, 658** lack six marks that the page prints. They were missing from the first commit of the file. **Line 302** has one consonant changed by the October audit; the header does not say so. Four accented passages of the page are not in the file at all (at lines 479, 482, 523, 657; 55 marks). The header says the file carries 822 marks as the source prints them. The file carries 761.
- `puja/smarta/24_anaghashtami_vrata_kalpam.txt` — 74 of 76 lines against stotranidhi's Devanāgarī pages. **Line 358** lacks one anudātta, which the header records. **Line 801**, a Gāyatrī, follows the less common of stotranidhi's two accentuations. One line differs in a word, and one line is on no stotranidhi page.
- `puja/vrata/04_vaibhava_lakshmi_vrata_kalpam.txt` — 52 of 63 lines. **Lines 729–739**, the verses after the Śrī Sūkta, differ from stotranidhi's Devanāgarī Śrī Sūkta pages in 10 lines. They agree with stotranidhi's own Telugu page for this vrata, so the two stotranidhi pages differ. **17 svaritas in this file stand as a Latin closing quote (U+201D) and not as the Vedic sign (U+1CDA).** That is a defect of the file, carried over from the Telugu page. One line differs in a word.
- `puja/smarta/56_annapurna_shodashopachara_puja.txt` — 41 of 45 lines against stotranidhi's Bālā page. Four lines lack six marks.

## 3. Files whose accented text is from vignanam (16)

Each header names vignanam.org as the base. The spelling shows it too: these files write sandhi nasals with a hyphen, as vignanam does. The counts below are after that spelling was levelled, so they count accent marks only.

- `puja/smarta/01_nitya_puja_vidhanam.txt` — 13 of 16 lines agree. Lines 334, 798, 799 differ.
- `puja/smarta/02_sankshipta_puja_vidhanam.txt` — 2 of 4. The naivedya Gāyatrī differs on every stotranidhi page.
- `puja/smarta/04_ganapati_nitya_puja.txt` — 12 of 20 (6 differ, 2 are not on the pages).
- `puja/smarta/05_shiva_nitya_puja.txt` — 17 of 21.
- `puja/smarta/06_vishnu_nitya_puja.txt` — 14 of 24 (4 differ, 6 are not on the pages).
- `puja/smarta/07_lakshmi_nitya_puja.txt` — 20 of 28.
- `puja/smarta/08_durga_nitya_puja.txt` — 14 of 20 (4 differ, 2 are not on the pages).
- `puja/smarta/09_saraswati_nitya_puja.txt` — 14 of 18.
- `puja/smarta/10_subrahmanya_nitya_puja.txt` — 12 of 16.
- `puja/smarta/11_surya_nitya_puja.txt` — 17 of 22.
- `puja/smarta/12_hanuman_nitya_puja.txt` — 10 of 14.
- `puja/smarta/13_navagraha_nitya_puja.txt` — 10 of 14 lines. stotranidhi has no navagraha pūjā page; the mantras were found on its other pages.
- `puja/smarta/14_vinayaka_chaviti_vrata.txt` — 6 of 10. stotranidhi's own vrata page is unaccented, so the mantras were found on its pūrvāṅga pages.
- `devi/lakshmi/06_sri_suktam.txt` — **22 of 53 lines agree.** In the fifteen ṛcs, 8 lines differ in accent. In the phalaśruti, only 3 of 22 lines agree. 25 lines differ in accent and 11 in words. The header says the accent was "confirmed at two sources". That does not hold: the stotranidhi check was made on its unaccented IAST page.
- `vidhi/taittiriya/04_mahanyasa_vidhi.txt` — **423 of 510 lines agree (83%).** 48 places differ in accent only. 33 lines differ in words, most of them in the Śivasaṅkalpa, where stotranidhi prints another reading, and 17 of those lines differ in accent as well. The checker moved line 2740 from the word list to the accent list. Every section of the file has a matching part among stotranidhi's 21 Mahānyāsam pages. Line 424 still has a spelling the header says was corrected.
- `vidhi/taittiriya/07_tarpana_vidhi.txt` — of its 6 accented mantras, 2 are on stotranidhi's Yajurveda pages and agree, 1 is only on its Ṛgveda Pitṛ Sūktam page, and 3 are nowhere on the site. One accent differs at line 363, and there stotranidhi's own pages are divided.

**The nitya pūjās 01–14 share the same few differences.** In files 04–08 there are 26 differing lines but only 8 distinct differences. In files 09–12 and 14 there are 21 differing lines but only 6 distinct differences. They are the opening Gāyatrī and prāṇāyāma, `gaṇānāṁ tvā`, and a few Śrī Sūkta lines. In 8 of the 26, other stotranidhi pages print the mantra as the corpus does. For line 334 of file 01 the corpus reading stands on 23 stotranidhi pages and only the pūrvāṅga page differs.

## 4. Files that cannot take stotranidhi as base (4)

- `veda/madhyandina/01_purusha_suktam.txt` and `02_purusha_suktam_uttarabhaga.txt` — stotranidhi prints the Puruṣa Sūkta only in the Taittirīya form (its page cites the Taittirīya Āraṇyaka). It is not a witness for the Mādhyandina text.
- `pitr/03_pitr_suktam_vajasaneyi.txt` — stotranidhi's only Pitṛ Sūktam is Ṛgveda 10.15. It is not a witness for the Vājasaneyi text.
- `veda/rigveda/03_devi_suktam.txt` — the first agent called stotranidhi's Devī Sūktam page another recension, as `CLAUDE.md` does. The checker did not agree on the reason. It found the same eight ṛcs in the same order with the same words but one, and the accent on the same syllable in all 16 lines. What differs is the notation: 21 double svaritas, the avagraha spellings, the kampa. Both agree the file should stay as it is. The corpus and stotranidhi do not disagree on any accent position in this hymn.

## Other things found

- **`vidhi/taittiriya/01_krishna_yajurveda_sandhyavandanam.txt`** — line 416 lacks the page's last two words (3 marks). Line 582 closes where the page runs on for 26 more marks. Five accented page lines (83 marks) are not in the file. The header does not record any of this.
- **stotranidhi against itself.** The prāṇāyāma is printed three ways on three pages. The curd, sugar and honey mantras differ between its pūjā pages and its abhiṣeka page. `puja/smarta/37_kubera_puja_vidhanam.txt` lines 138 and 444 copy one page that prints the same words with two accentuations.
- **Headers that say more than the file does.** `devi/lakshmi/06` ("confirmed at two sources"), `vidhi/rigveda/01` (822 marks), `vidhi/taittiriya/04` line 424, and `puja/smarta/57` and `58`, which repeat a note about a slip at line 155 that belongs only to `56`.
- **`veda/taittiriya/07_mantra_pushpam.txt`** — the file agrees on all 66 of its lines, but the page has 68 accented pieces the file does not carry. Nobody has read them yet to say whether they belong.

## What this check cannot tell

- Where a file was copied from a stotranidhi page, agreement shows the copy was faithful. It does not show that stotranidhi's accents are right. No independent accented edition was consulted tonight.
- The tool reads only lines that carry an accent mark. A line that lost every mark would be missed by it, and is caught only by the reverse tool. The reverse tool found one such line in the whole corpus, in the Ṛgveda sandhyāvandana.
- The tool does not notice a line that has lost its first or last word. The two short lines in the Taittirīya sandhyā were found by the agents, not by the tool.
- The tool drops numerals before comparing, so it does not see how a kampa numeral is keyed.
- Two faults in the tool were found and mended during the run: a svarita printed as a Latin quote followed by a colon, and a line-final accent mark dropped in one branch.

## What is left to decide

Nothing was changed, because the standing rule is that an existing file is not rewritten from another witness.

**Next action:** rule on the 16 vignanam files in section 3. The choice is to leave them as they are, or to write stotranidhi-based files beside them. For the mantras where stotranidhi prints two accentuations, the ruling must also name which page is the base.

The small, certain items do not wait on that ruling. They are the 17 Latin quotes in `puja/vrata/04`, the six missing marks in `vidhi/rigveda/01`, the two short lines in `vidhi/taittiriya/01`, line 74 of `ganesha/08` and lines 420–421 of `puja/smarta/03`. Each is a place where a file departs from its own stated source.
