# V-C3a — independent check of C3a.md (the four non-Taittirīya files)

Checker script: /private/tmp/claude-501/s/906886173119/scratchpad/V-C3a/v.py (my own; not the first agent's, and it does not import the shared tool).
It levels only: ASCII colon to visarga, U+201D to U+1CDA on accented page lines, spaces, daṇḍas, hyphens, brackets, ZWJ, a trailing verse number, and the keying ORDER of an accent mark against anusvāra/visarga/candrabindu. Every accent mark is kept.
All readings below are lifted by that script. Shared tool reruns went to the scratch folder (--out).

### pitr/04_pitr_suktam_rigveda.txt — VERDICT STANDS
Page: https://stotranidhi.com/hi/pitru-suktam-in-sanskrit/ . Page śākhā, from the page: Ṛgveda 10.15 (cites itself with a Ṛgveda reference, reads the Ṛgvedic `agnidagdhā` / `kalpayasva`, 0 × U+1CDA, 0 × U+201D). Same śākhā as the file. A true witness.
Tool rerun: 28 lines {"same": 17, "accent": 0, "text": 11, "absent": 0} page-marks 274. The first agent's count holds exactly.
My script: corpus accented lines 28 page accented lines 29 page marks 274 corpus marks 271. 17 lines identical with accents kept; 11 lines differ, in 14 places, and not one of the 14 touches an accent mark. The page's 3 extra marks are its closing śānti line.
Accent differences: 0. Word differences: 0. Each of the 14 places is a spelling habit, and each is in the header's Recension note: (2) "Class nasal vs anusvāra … consistently" (11 places, `juṣadhvam` named there), (3) the Ṛgvedic ḷa at ṛk 12 and 14 (2 places), (4) the epenthetic t at ṛk 3 (1 place). (5) the kampa numeral is the same three code points on both sides once the page's brackets are removed.
Small correction: the first agent wrote "15 places"; it lists 14 and there are 14.
The first agent's second check (verify04.py) changes letters only (ḷa to la, nts to ns, class nasal to anusvāra) and compares with accents kept. It cannot hide an accent difference.
Lineage per header: text and accent from sa.wikisource (Ṛgveda 10.15 with Sāyaṇa); stotranidhi is the second witness, cited as a bare path, which is why the first pass said no_page.
The 14 places, by machine:
- line 25 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «ेनो॑ऽवंतुपि॒त» page «ेनो॑ऽवन्तुपि॒त»
- line 46 delete | corpus «्त» [U+094D U+0924] | page «» [(nothing)] | ctx corpus «पि॒तॄन्त्सु॑वि» page «पि॒तॄन्सु॑वि»
- line 47 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «्य॒भज॑ंतपि॒त्» page «्य॒भज॑न्तपि॒त्»
- line 57 replace | corpus «ं» [U+0902] | page «म्» [U+092E U+094D] | ctx corpus «॒षध्व॑ं» page «॒षध्व॑म्»
- line 58 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «व॑सा॒शंत॑मे॒न» page «व॑सा॒शन्त॑मे॒न»
- line 69 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «तआग॑मंतु॒तइ॒» page «तआग॑मन्तु॒तइ॒»
- line 69 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «्रु॑व॒ंत्वधि॑» page «्रु॑व॒न्त्वधि॑»
- line 69 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «॑ब्रुवंतु॒ते॑» page «॑ब्रुवन्तु॒ते॑»
- line 69 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «॒ते॑ऽवंत्व॒स्» page «॒ते॑ऽवन्त्व॒स्»
- line 123 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «॒ष्पाइंद्रे॑ण» page «॒ष्पाइन्द्रे॑ण»
- line 124 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «ंदेवव॒ंदैःपरै» page «ंदेवव॒न्दैःपरै»
- line 145 replace | corpus «ळ» [U+0933] | page «ल» [U+0932] | ctx corpus «म॑ग्नईळि॒तोजा» page «म॑ग्नईलि॒तोजा»
- line 167 replace | corpus «ं» [U+0902] | page «न्» [U+0928 U+094D] | ctx corpus «मा॒दय॑ंते» page «मा॒दय॑न्ते»
- line 168 replace | corpus «ळ» [U+0933] | page «ल» [U+0932] | ctx corpus «स्व॒राळसु॑नीत» page «स्व॒रालसु॑नीत»

### pitr/03_pitr_suktam_vajasaneyi.txt — VERDICT STANDS (other śākhā, not a witness)
Page looked at: the same Ṛgvedic Pitṛ Sūktam page. The file reads `anagniṣvāttā`, `kalpayāti` and `aṅgiraso naḥ pitaro`; the page has none of these. No page in the 100-page cache has them.
Tool rerun: 26 lines {"same": 7, "accent": 2, "text": 8, "absent": 9} page-marks 274. Holds exactly.
One statement in the findings is wrong, and it does not change the verdict: "the 7 same lines fall in the mantras the header says the two Vedas share". The header names mantras 1, 3, 7, 8. The 7 identical lines are file lines 24, 25, 46, 91, 102, 113, 134, which are mantras 1, 3, 7, 8, 9 and 11. Mantras 9 and 11 are also word-for-word on the Ṛgvedic page, and the header does not list them. The accent line 112 is in mantra 9. This is an undercount in the header of both pitr/03 and pitr/04; it is not an accent matter. Reported, not edited.
For information only (a Ṛgvedic page against a Mādhyandina file, so NOT errors): the accent marks differ at four places inside words the two share. At each the page prints U+0951 (or the kampa numeral) where the file prints U+0952 or no mark. Lines 124 and 146 sit in lines whose other words differ, so the tool classed them as text, not accent.
- line 90 insert | corpus «» [(nothing)] | page «१॒॑» [U+0967 U+0952 U+0951] | ctx corpus «रऊ॒त्यर्वागि» page «रऊ॒त्य१॒॑र्वागि»
- line 112 replace | corpus «॒» [U+0952] | page «॑» [U+0951] | ctx corpus «ि॒ष्ये॒षुनि॒ध» page «ि॒ष्ये॑षुनि॒ध»
- line 124 replace | corpus «॒» [U+0952] | page «॑» [U+0951] | ctx corpus «्तु॒ते॒ऽवन्त्» page «्तु॒ते॑ऽवन्त्»
- line 146 replace | corpus «॒» [U+0952] | page «॑» [U+0951] | ctx corpus «ंत॒न्व॒ंकल्पय» page «ंत॒न्व॑ंकल्पय»
The file's own Mādhyandina source (sa.wikisource, Śukla-Yajurveda 19) was not consulted by either agent. These four places could be checked against it if the user wishes; stotranidhi cannot settle them.
Lineage per header: text Gītā Press (Antya-karma Śrāddha-prakāśa p. 423), accent sa.wikisource Śukla-Yajurveda adhyāya 19.

### veda/madhyandina/01_purusha_suktam.txt — VERDICT STANDS (other śākhā, not a witness)
Pages looked at: /hi/purusha-suktam-in-sanskrit/ and /hi/mahanyasam-14-purusha-suktam-in-sanskrit/. Both cite Taittirīya Āraṇyaka 3.12, both read `viśvato vṛtvā`, `tasmād virāḍ`, `kau bāhū`, both carry U+1CDA (29 and 16). The file reads `sarvataḥ spṛtvā`, `tato virāḍ`, `kiṁ bāhū kimūrū` and has no U+1CDA.
Tool rerun: against the sūkta page 32 lines {"same": 1, "accent": 9, "text": 21, "absent": 1} page-marks 432, as the first agent gave. Against Mahānyāsa 14: {"same": 1, "accent": 10, "text": 20, "absent": 1} page-marks 278 (the first agent gave no count for this page). Cross-śākhā, not errors.
Lineage per header: text the Khelāṛīlāl print (Banaras), accent and Devanāgarī sa.wikisource Śukla-Yajurveda adhyāya 31, collated with TITUS.

### veda/madhyandina/02_purusha_suktam_uttarabhaga.txt — VERDICT STANDS (other śākhā, not a witness)
Pages looked at: the sūkta page (ṛcs 19–24) and /hi/mahanyasam-15-uttara-narayanam-in-sanskrit/ (cites Taittirīya Āraṇyaka 3.13, reads `sambhūtaḥ` and `hrīśca te`, 9 × U+1CDA). The file reads `sambhṛtaḥ` and `śrīśca te`, no U+1CDA.
Tool rerun: 12 lines {"same": 0, "accent": 2, "text": 8, "absent": 2} against both pages (page-marks 432 and 112). Holds exactly.
Lineage per header: text and accent sa.wikisource Śukla-Yajurveda adhyāya 31, collated with TITUS.

### What I could not re-establish
"No Śukla-Yajurveda page of either hymn exists on the site" rests on the first agent's live searches. Offline I could only confirm that none of the 100 cached pages carries a Mādhyandina reading of either hymn.

Summary: all four verdicts stand. (b) 0, (c) 0. One side remark about pitr/03 refuted, and one count (15 for 14) corrected.
DONE
