# V-A2 — independent check of A2 (six smarta puja files), 5 Dec 2026

Method: own script (scratchpad V-A2/v.py and t.py), not A2's. Every accented `deva:` line of each file is levelled
(colon to visarga, U+201D to U+1CDA, spaces/dandas/digits/hyphens/ZWJ out, accent before anusvara/visarga) and looked for
as a whole in the levelled cached page. All Devanagari below is machine output; none was typed.

## Result in one paragraph
A2's verdicts stand for all six files. The shared tool was rerun for every page A2 names and every count is exactly as A2
wrote it (cited page alone and final run). My own script gives the same cited-page counts: 41 11/16, 42 37/39, 47 81/85,
48 129/131, 54 93/94, 55 60/62 lines identical in words and accents. Every residue line is a line the cited page prints
without accent, or a one-letter spelling slip of the page; each is recorded in the file's own header (words found, see below).
No unrecorded word difference. Sakha: every page carries Taittiriya marks (suvah never svah, the gm nasal, U+1CDA; the
Purusha Sukta pages have the two Taittiriya-only verses) and each cited page is the file's own base page.
A2 used the shared tool unmodified (extra --url only) and /hi/ Devanagari pages only; no Telugu transliteration, no altered copy.

## What A2 understated
1. File 41, pranayama (lines 165-166, vignanam text). Against stotranidhi's own accented pranayama on the smarta purvanga
   page the corpus differs at 9 places (4 on line 165, 5 on line 166). Line 165 has no accent in the corpus, so the tool never
   tests it. A2 reported this but counted it as 0 class (b) because the cited page is unaccented there. If stotranidhi is the
   base, these two lines are the one real accent difference in the six files. Against the Pitru Tarpanam page line 165 agrees
   (both unaccented) and line 166 differs by one anudatta.
2. A2's note (g) says lines 166 and 168 of file 41 stay `text` in the final run only because the tool aligns to the cited
   page. For 168 that is right (nasal spelling only against the purvanga page). For 166 it is not: it differs in accent too.
3. A2's closing note lists one accent difference between the three cited puja pages and stotranidhi's abhisheka page.
   There are more: the sugar mantra line (48 L293, 54 L251, 55 L235) differs by four mark operations, and 55 L213 (honey) by two.
   Also 47 L188 and L352 differ by one mark each from stotranidhi's own Purusha Sukta page. In each case the corpus is
   identical to its cited page, so these are disagreements inside stotranidhi, not corpus errors.
4. 42 L308 against the Durga page: udatta before or after the g+virama of the gm nasal; same syllable, placement only.

## Header words found for each "recorded" claim
- 41 header line 17: prāṇāyāma "Lifted from vignanam.org's accented Taittirīya Āraṇyaka 10" and "vignanam's own orthography is kept exactly as it stands, including its hyphenated sandhi". Line 18: Īśāna mantra "Lifted from `17_shiva_shodashopachara_puja.txt`".
- 42 header line 27: "This page prints ... (Ṛgveda 9.97.50) without accent" and "taken by machine, byte for byte, from `19_durga_shodashopachara_puja.txt` unit 17".
- 47 header line 24: "The one line not lifted from the page. The eighteenth ṛc ..." and "taken by machine from verse 19 of `../../veda/taittiriya/01_purusha_suktam.txt`".
- 48 header lines 50-51: the two spelling corrections (curd, fruit water), "The accent mark is on the same syllable", "No accent mark was moved".
- 54 header line 28: the fruit-water correction, "No accent mark was moved".
- 55 header lines 28 and 31: the one-letter slip at the curd mantra and the fruit-water correction.

## Where each header says the accented text came from
41 stotranidhi cited page (11 lines); pranayama from vignanam; Isana mantra from corpus file 17 (identical to stotranidhi Shiva page).
42 stotranidhi cited page; one rc through corpus file 19 (identical to stotranidhi Durga page).
47 stotranidhi cited page; one rc from the corpus Taittiriya Purusha Sukta (identical to stotranidhi Purusha Sukta page).
48, 54, 55 stotranidhi cited page throughout.

## Tool reruns (shared tool, out dir scratchpad V-A2/out)
41 cited {same 11, accent 1, text 4}; 3 pages {same 14, accent 0, text 2}   holds
42 cited {same 37, accent 2};          2 pages {same 39}                     holds
47 cited {same 81, accent 2, text 2}; 2 pages {same 85}                     holds
48 cited {same 129, text 2};           2 pages {same 130, text 1}            holds
54 cited {same 93, text 1};            2 pages {same 94}                     holds
55 cited {same 60, text 2};            2 pages {same 61, text 1}             holds

## Corpus accent mark counts (own script)
41 accented deva lines 16 corpus accent marks 95
42 accented deva lines 39 corpus accent marks 233
47 accented deva lines 85 corpus accent marks 352
48 accented deva lines 131 corpus accent marks 727
54 accented deva lines 94 corpus accent marks 418
55 accented deva lines 62 corpus accent marks 466

## Residue lines against each cited page (own script, code points)
```
## puja/smarta/41_parameshvara_shighra_puja_vidhanam.txt accented deva lines: 16
  page hi-sri-parameshwara-seeghra-pooja-vidhanam-in-sanskrit : identical 11 accent-only-diff 1 not-found-as-words 4 | page accent marks 61
   L166 WORDS corpus: ओ-न्तपः । ओग्ं स॒त्यम् । ओ-न्त-थ्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
        page~ : ओंजनःओंतपःओंसत्यम्ओंतत्सवितुर्वरेण्यंभर्गोदेवस्यधीमहिधियोयोन
        diff corpus[—] page[U+0902 U+091C] near «ओन्तपःओ»
        diff corpus[U+094D] page[U+0903 U+0913 U+0902] near «ओन्तपःओग्»
        diff corpus[U+0917 U+094D] page[—] near «न्तपःओग्ंस॒त्य»
        diff corpus[U+0952] page[—] near «ःओग्ंस॒त्यम्ओ»
        diff corpus[U+0928 U+094D] page[U+0902] near «त्यम्ओन्तथ्स॑व»
        diff corpus[U+0925] page[U+0924] near «म्ओन्तथ्स॑वि॒»
        diff corpus[U+0951] page[—] near «न्तथ्स॑वि॒तुर»
        diff corpus[U+0952] page[—] near «थ्स॑वि॒तुर्वर»
        diff corpus[U+1CDA] page[—] near «ुर्वरे᳚ण्य॒म्»
        diff corpus[U+0952 U+092E U+094D] page[U+0902] near «रे᳚ण्य॒म्भर्गो॑»
        diff corpus[U+0951] page[—] near «्भर्गो॑दे॒वस्»
        diff corpus[U+0952] page[—] near «्गो॑दे॒वस्य॑ध»
        diff corpus[U+0951] page[—] near «े॒वस्य॑धीमहि»
        diff corpus[—] page[U+0927 U+093F U+092F U+094B U+092F U+094B U+0928] near «॑धीमहि»
   L167 ACCENT corpus: धियो॒ यो नः॑ प्रचो॒दया᳚त् ।
        page  : धियोयोनःप्रचोदयात्  (page stretch accent marks: 0, corpus: 4)
        diff corpus[U+0952] page[—] near «धियो॒योन॑ःप»
        diff corpus[U+0951] page[—] near «यो॒योन॑ःप्रचो»
        diff corpus[U+0952] page[—] near «ःप्रचो॒दया᳚त्»
        diff corpus[U+1CDA] page[—] near «चो॒दया᳚त्»
   L168 WORDS corpus: ओमापो॒ ज्योती॒ रसो॒-ऽमृत॒-म्ब्रह्म॒ भूर्भुव॒स्सुव॒रोम् ॥
        page~ : त्ओमापोज्योतीरसोमृतंब्रह्मभूर्भुवस्सुवरोम्लघुसङ्क
        diff corpus[—] page[U+0924 U+094D] near «ओमापो॒»
        diff corpus[U+0952] page[—] near «ओमापो॒ज्योती»
        diff corpus[U+0952] page[—] near «ज्योती॒रसो॒ऽम»
        diff corpus[U+0952 U+093D] page[—] near «ती॒रसो॒ऽमृत॒म्»
        diff corpus[U+0952 U+092E U+094D] page[U+0902] near «ो॒ऽमृत॒म्ब्रह्म»
        diff corpus[U+0952] page[—] near «ब्रह्म॒भूर्भु»
        diff corpus[U+0952] page[—] near «ूर्भुव॒स्सुव॒»
        diff corpus[U+0952] page[—] near «॒स्सुव॒रोम्»
        diff corpus[—] page[U+0932 U+0918 U+0941 U+0938 U+0919 U+094D U+0915] near «व॒रोम्»
   L378 WORDS corpus: ईशानः सर्व॑-विद्या॒ना॒मीश्वरः सर्व॑-भूता॒नां॒
        page~ : ईशानःसर्वविद्यानांईश्वरःसर्वभूतानांब्रह्मा
        diff corpus[U+0951] page[—] near «नःसर्व॑विद्या»
        diff corpus[U+0952] page[—] near «विद्या॒ना॒मीश»
        diff corpus[U+0952 U+092E U+0940] page[U+0902 U+0908] near «्या॒ना॒मीश्वरःस»
        diff corpus[U+0951] page[—] near «रःसर्व॑भूता॒न»
        diff corpus[U+0952] page[—] near «व॑भूता॒ना॒ं»
        diff corpus[U+0952] page[—] near «ूता॒ना॒ं»
        diff corpus[—] page[U+092C U+094D U+0930 U+0939 U+094D U+092E U+093E] near «ा॒ना॒ं»
   L379 WORDS corpus: ब्रह्माधि॑पति॒र्ब्रह्म॒णोऽधि॑पति॒र्ब्रह्मा॑ शि॒वो मे॑ अस्तु सदाशि॒वोम् ॥
        page~ : ्रह्माऽधिपतिर्ब्रह्मणोऽधिपतिर्ब्रह्माशिवोमेअस्तुसदाशिवोम्ओंनमःशि
        diff corpus[U+092C] page[—] near «ब्रह्मा»
        diff corpus[—] page[U+093D] near «्रह्माधि॑पति»
        diff corpus[U+0951] page[—] near «ह्माधि॑पति॒र्»
        diff corpus[U+0952] page[—] near «धि॑पति॒र्ब्रह»
        diff corpus[U+0952] page[—] near «ब्रह्म॒णोऽधि॑»
        diff corpus[U+0951] page[—] near «॒णोऽधि॑पति॒र्»
        diff corpus[U+0952] page[—] near «धि॑पति॒र्ब्रह»
        diff corpus[U+0951] page[—] near «्रह्मा॑शि॒वोम»
        diff corpus[U+0952] page[—] near «्मा॑शि॒वोमे॑अ»
        diff corpus[U+0951] page[—] near «ि॒वोमे॑अस्तुस»
        diff corpus[U+0952] page[—] near «ुसदाशि॒वोम्»
        diff corpus[—] page[U+0913 U+0902 U+0928 U+092E U+0903 U+0936 U+093F] near «ि॒वोम्»
## puja/smarta/42_haridra_ganapati_puja.txt accented deva lines: 39
  page hi-sri-haridra-ganapati-puja-in-sanskrit : identical 37 accent-only-diff 2 not-found-as-words 0 | page accent marks 214
   L265 ACCENT corpus: अ॒भि वस्त्रा॑ सुवस॒नान्य॑र्षा॒भि धे॒नूः सु॒दुघाः॑ पू॒यमा॑नः ।
        page  : अभिवस्त्रासुवसनान्यर्षाभिधेनूःसुदुघाःपूयमानः  (page stretch accent marks: 0, corpus: 10)
        diff corpus[U+0952] page[—] near «अ॒भिवस्त»
        diff corpus[U+0951] page[—] near «स्त्रा॑सुवस॒न»
        diff corpus[U+0952] page[—] near «ा॑सुवस॒नान्य॑»
        diff corpus[U+0951] page[—] near «॒नान्य॑र्षा॒भ»
        diff corpus[U+0952] page[—] near «य॑र्षा॒भिधे॒न»
        diff corpus[U+0952] page[—] near «ा॒भिधे॒नूःसु॒»
        diff corpus[U+0952] page[—] near «॒नूःसु॒दुघा॑ः»
        diff corpus[U+0951] page[—] near «ु॒दुघा॑ःपू॒यम»
        diff corpus[U+0952] page[—] near «घा॑ःपू॒यमा॑नः»
        diff corpus[U+0951] page[—] near «पू॒यमा॑नः»
   L266 ACCENT corpus: अ॒भि च॒न्द्रा भर्त॑वे नो॒ हिर॑ण्या॒भ्यश्वा॑न्र॒थिनो॑ देव सोम ॥
        page  : अभिचन्द्राभर्तवेनोहिरण्याभ्यश्वान्रथिनोदेवसोम  (page stretch accent marks: 0, corpus: 9)
        diff corpus[U+0952] page[—] near «अ॒भिच॒न्»
        diff corpus[U+0952] page[—] near «अ॒भिच॒न्द्रा»
        diff corpus[U+0951] page[—] near «राभर्त॑वेनो॒ह»
        diff corpus[U+0952] page[—] near «त॑वेनो॒हिर॑ण्»
        diff corpus[U+0951] page[—] near «नो॒हिर॑ण्या॒भ»
        diff corpus[U+0952] page[—] near «र॑ण्या॒भ्यश्व»
        diff corpus[U+0951] page[—] near «्यश्वा॑न्र॒थि»
        diff corpus[U+0952] page[—] near «वा॑न्र॒थिनो॑द»
        diff corpus[U+0951] page[—] near «र॒थिनो॑देवसोम»
## puja/smarta/47_venkateshvara_puja_vidhanam.txt accented deva lines: 85
  page hi-sri-venkateshwara-puja-vidhanam-in-sanskrit : identical 81 accent-only-diff 2 not-found-as-words 2 | page accent marks 334
   L850 ACCENT corpus: य॒ज्ञेन॑ य॒ज्ञम॑यजन्त दे॒वाः ।
        page  : यज्ञेनयज्ञमयजन्तदेवाः  (page stretch accent marks: 0, corpus: 5)
        diff corpus[U+0952] page[—] near «य॒ज्ञेन॑»
        diff corpus[U+0951] page[—] near «॒ज्ञेन॑य॒ज्ञम»
        diff corpus[U+0952] page[—] near «्ञेन॑य॒ज्ञम॑य»
        diff corpus[U+0951] page[—] near «य॒ज्ञम॑यजन्तद»
        diff corpus[U+0952] page[—] near «जन्तदे॒वाः»
   L851 ACCENT corpus: तानि॒ धर्मा॑णि प्रथ॒मान्या॑सन् ।
        page  : तानिधर्माणिप्रथमान्यासन्  (page stretch accent marks: 0, corpus: 4)
        diff corpus[U+0952] page[—] near «तानि॒धर्मा॑»
        diff corpus[U+0951] page[—] near «॒धर्मा॑णिप्रथ»
        diff corpus[U+0952] page[—] near «णिप्रथ॒मान्या»
        diff corpus[U+0951] page[—] near «मान्या॑सन्»
   L852 WORDS corpus: ते ह॒ नाकं॑ महि॒मानः॑ सचन्ते ।
        page~ : तेहनाकंमहिमानस्सचन्तेयत्रपू
        diff corpus[U+0952] page[—] near «तेह॒नाक॑ंम»
        diff corpus[U+0951] page[—] near «ेह॒नाक॑ंमहि॒म»
        diff corpus[U+0952] page[—] near «क॑ंमहि॒मान॑ःस»
        diff corpus[U+0951 U+0903] page[U+0938 U+094D] near «हि॒मान॑ःसचन्ते»
        diff corpus[—] page[U+092F U+0924 U+094D U+0930 U+092A U+0942] near «सचन्ते»
   L853 WORDS corpus: यत्र॒ पूर्वे॑ सा॒ध्याः सन्ति॑ दे॒वाः ॥
        page~ : यत्रपूर्वेसाध्यास्सन्तिदेवाःओंश्री
        diff corpus[U+0952] page[—] near «यत्र॒पूर्वे»
        diff corpus[U+0951] page[—] near «पूर्वे॑सा॒ध्य»
        diff corpus[U+0952] page[—] near «्वे॑सा॒ध्याःस»
        diff corpus[U+0903] page[U+0938 U+094D] near «ा॒ध्याःसन्ति॑»
        diff corpus[U+0951] page[—] near «ःसन्ति॑दे॒वाः»
        diff corpus[U+0952] page[—] near «्ति॑दे॒वाः»
        diff corpus[—] page[U+0913 U+0902 U+0936 U+094D U+0930 U+0940] near «दे॒वाः»
## puja/smarta/48_purushasukta_sahita_srisukta_vidhana_puja.txt accented deva lines: 131
  page hi-purusha-sukta-sahita-sri-sukta-vidhana-puja-in-sanskrit : identical 129 accent-only-diff 0 not-found-as-words 2 | page accent marks 727
   L240 WORDS corpus: सु॒र॒भि नो॒ मुखा॑ कर॒त्प्राण॒ आयूग्ं॑षि तारिषत् ॥
        page~ : सु॒र॒भिनो॒मुखा॑कर॒त्प्राण॒आयूग्॑म्षितारिषत्ओंश्री
        diff corpus[U+0902] page[U+092E U+094D] near «आयूग्॑ंषितारि»
        diff corpus[—] page[U+0913 U+0902 U+0936 U+094D U+0930 U+0940] near «ारिषत्»
   L312 WORDS corpus: बृह॒स्पति॑ प्रसूता॒स्तानो॑ मुञ्च॒न्त्वग्ं ह॑सः ॥
        page~ : बृह॒स्पति॑प्रसूता॒स्तानो॑मुन्च॒न्त्वग्ंह॑सःओंश्री_
        diff corpus[U+091E] page[U+0928] near «ानो॑मुञ्च॒न्त»
        diff corpus[—] page[U+0913 U+0902 U+0936 U+094D U+0930 U+0940 U+005F] near «्ंह॑सः»
## puja/smarta/54_purushasukta_vidhana_shodashopachara_puja.txt accented deva lines: 94
  page hi-purusha-sukta-vidhana-purvaka-shodasopachara-puja-in-sanskrit : identical 93 accent-only-diff 0 not-found-as-words 1 | page accent marks 418
   L270 WORDS corpus: बृह॒स्पति॑ प्रसूता॒स्तानो॑ मुञ्च॒न्त्वग्ं ह॑सः ॥
        page~ : बृह॒स्पति॑प्रसूता॒स्तानो॑मुन्च॒न्त्वग्ंह॑सःओंश्री_
        diff corpus[U+091E] page[U+0928] near «ानो॑मुञ्च॒न्त»
        diff corpus[—] page[U+0913 U+0902 U+0936 U+094D U+0930 U+0940 U+005F] near «्ंह॑सः»
## puja/smarta/55_srisukta_vidhana_shodashopachara_puja.txt accented deva lines: 62
  page hi-sri-sukta-vidhana-purvaka-shodasopachara-puja-in-sanskrit : identical 60 accent-only-diff 0 not-found-as-words 2 | page accent marks 466
   L182 WORDS corpus: सु॒र॒भि नो॒ मुखा॑ कर॒त्प्राण॒ आयूग्ं॑षि तारिषत् ॥
        page~ : सु॒र॒भिनो॒मुखा॑कर॒त्प्राण॒आयूग्॑ंहितारिषत्ओंश्री_
        diff corpus[U+0937] page[U+0939] near «यूग्॑ंषितारिष»
        diff corpus[—] page[U+0913 U+0902 U+0936 U+094D U+0930 U+0940 U+005F] near «ारिषत्»
   L254 WORDS corpus: बृह॒स्पति॑ प्रसूता॒स्तानो॑ मुञ्च॒न्त्वग्ं ह॑सः ॥
        page~ : बृह॒स्पति॑प्रसूता॒स्तानो॑मुन्च॒न्त्वग्ंह॑सःओंश्री_
        diff corpus[U+091E] page[U+0928] near «ानो॑मुञ्च॒न्त»
        diff corpus[—] page[U+0913 U+0902 U+0936 U+094D U+0930 U+0940 U+005F] near «्ंह॑सः»
```

## Residue passages against the second page A2 names (own script)
```
== 41 L165-165 vs hi-puja-vidhanam-poorvangam-in-sanskrit
   corpus: ओम्भूःओम्भुवःओग्ंसुवःओम्महःओञ्जनः
   page  : ्–ओंभूःओंभुव॑ःओग्ंसुव॑ःओंमह॑ःओंजन॑ःओं
   marks corpus 0 page 4
   spelling corpus[—] page[U+094D U+2013] near «ओम्भू» / «्–ओंभूः»
   spelling corpus[U+092E U+094D] page[U+0902] near «ओम्भूःओम» / «्–ओंभूःओं»
   spelling corpus[U+092E U+094D] page[U+0902] near «्भूःओम्भुवःओ» / «ंभूःओंभुव॑ः»
   ACCENT   corpus[—] page[U+0951] near «म्भुवःओग्ं» / «ओंभुव॑ःओग्ं»
   ACCENT   corpus[—] page[U+0951] near «्ंसुवःओम्म» / «्ंसुव॑ःओंमह»
   spelling corpus[U+092E U+094D] page[U+0902] near «सुवःओम्महःओञ» / «ुव॑ःओंमह॑ःओ»
   ACCENT   corpus[—] page[U+0951] near «ओम्महःओञ्ज» / «ःओंमह॑ःओंजन»
   spelling corpus[U+091E U+094D] page[U+0902] near «्महःओञ्जनः» / «मह॑ःओंजन॑ःओ»
   ACCENT   corpus[—] page[U+0951] near «ओञ्जनः» / «ःओंजन॑ःओं»
   spelling corpus[—] page[U+0913 U+0902] near «ञ्जनः» / «ंजन॑ःओं»
== 41 L165-165 vs hi-pitru-tarpanam-in-sanskrit
   corpus: ओम्भूःओम्भुवःओग्ंसुवःओम्महःओञ्जनः
   page  : ामं–ओंभूःओंभुवःओंसुवःओंमहःओंजनःओं
   marks corpus 0 page 0
   spelling corpus[—] page[U+093E U+092E U+0902 U+2013] near «ओम्भू» / «ामं–ओंभूः»
   spelling corpus[U+092E U+094D] page[U+0902] near «ओम्भूःओम» / «ामं–ओंभूःओं»
   spelling corpus[U+092E U+094D] page[U+0902] near «्भूःओम्भुवःओ» / «ंभूःओंभुवःओ»
   spelling corpus[U+0917 U+094D] page[—] near «भुवःओग्ंसुवः» / «भुवःओंसुवः»
   spelling corpus[U+092E U+094D] page[U+0902] near «सुवःओम्महःओञ» / «सुवःओंमहःओं»
   spelling corpus[U+091E U+094D] page[U+0902] near «्महःओञ्जनः» / «ंमहःओंजनःओं»
   spelling corpus[—] page[U+0913 U+0902] near «ञ्जनः» / «ओंजनःओं»
== 41 L166-166 vs hi-puja-vidhanam-poorvangam-in-sanskrit
   corpus: ओन्तपःओग्ंस॒त्यम्ओन्तथ्स॑वि॒तुर्वरे᳚ण्य॒म्भर्गो॑दे॒वस्य॑धीमहि
   page  : ःओंतप॑ःओग्ंसत्यम्ओंतत्स॑वितु॒र्वरे᳚ण्य॒ंभ॒र्गो॑दे॒वस्य॑धी॒महि
   marks corpus 8 page 10
   spelling corpus[—] page[U+0903] near «ओन्तप» / «ःओंतप॑»
   spelling corpus[U+0928 U+094D] page[U+0902] near «ओन्तपःओग» / «ःओंतप॑ःओ»
   ACCENT   corpus[—] page[U+0951] near «ओन्तपःओग्ं» / «ःओंतप॑ःओग्ं»
   ACCENT   corpus[U+0952] page[—] near «ओग्ंस॒त्यम्» / «ओग्ंसत्यम्»
   spelling corpus[U+0928 U+094D] page[U+0902] near «्यम्ओन्तथ्स॑» / «्यम्ओंतत्स॑»
   spelling corpus[U+0925] page[U+0924] near «्ओन्तथ्स॑वि» / «म्ओंतत्स॑वि»
   ACCENT   corpus[U+0952] page[—] near «्स॑वि॒तुर्व» / «्स॑वितु॒र्»
   ACCENT   corpus[—] page[U+0952] near «वि॒तुर्वरे» / «॑वितु॒र्वरे»
   spelling corpus[U+092E U+094D] page[U+0902] near «᳚ण्य॒म्भर्गो» / «᳚ण्य॒ंभ॒र्ग»
   ACCENT   corpus[—] page[U+0952] near «य॒म्भर्गो॑» / «्य॒ंभ॒र्गो॑»
   ACCENT   corpus[—] page[U+0952] near «्य॑धीमहि» / «्य॑धी॒महि»
== 41 L166-166 vs hi-pitru-tarpanam-in-sanskrit
   corpus: ओन्तपःओग्ंस॒त्यम्ओन्तथ्स॑वि॒तुर्वरे᳚ण्य॒म्भर्गो॑दे॒वस्य॑धीमहि
   page  : जनःओंतपःओंसत्यम्तत्स॑वि॒तुर्वरे᳚ण्य॒ंभर्गो॑दे॒वस्य॑धीमहि
   marks corpus 8 page 7
   spelling corpus[—] page[U+091C U+0928 U+0903] near «ओन्तप» / «जनःओंतपः»
   spelling corpus[U+0928 U+094D] page[U+0902] near «ओन्तपःओग» / «जनःओंतपःओं»
   spelling corpus[U+0917 U+094D] page[—] near «्तपःओग्ंस॒त्» / «ंतपःओंसत्य»
   ACCENT   corpus[U+0952] page[—] near «ओग्ंस॒त्यम्» / «पःओंसत्यम्»
   spelling corpus[U+0913 U+0928 U+094D] page[—] near «त्यम्ओन्तथ्स॑» / «त्यम्तत्स॑»
   spelling corpus[U+0925] page[U+0924] near «्ओन्तथ्स॑वि» / «्यम्तत्स॑वि»
   spelling corpus[U+092E U+094D] page[U+0902] near «᳚ण्य॒म्भर्गो» / «᳚ण्य॒ंभर्गो»
== 41 L167-167 vs hi-puja-vidhanam-poorvangam-in-sanskrit
   IDENTICAL after levelling (accents and words). corpus marks 4
== 41 L167-167 vs hi-pitru-tarpanam-in-sanskrit
   IDENTICAL after levelling (accents and words). corpus marks 4
== 41 L168-168 vs hi-puja-vidhanam-poorvangam-in-sanskrit
   corpus: ओमापो॒ज्योती॒रसो॒ऽमृत॒म्ब्रह्म॒भूर्भुव॒स्सुव॒रोम्
   page  : ओमापो॒ज्योती॒रसो॒ऽमृत॒ंब्रह्म॒भूर्भुव॒स्सुव॒रोम्
   marks corpus 7 page 7
   spelling corpus[U+092E U+094D] page[U+0902] near «ऽमृत॒म्ब्रह्» / «ऽमृत॒ंब्रह्»
== 41 L168-168 vs hi-pitru-tarpanam-in-sanskrit
   corpus: ओमापो॒ज्योती॒रसो॒ऽमृत॒म्ब्रह्म॒भूर्भुव॒स्सुव॒रोम्
   page  : ओमापो॒ज्योती॒रसो॒मृत॒ंब्रह्म॒भूर्भुव॒स्सुव॒रोम्
   marks corpus 7 page 7
   spelling corpus[U+093D] page[—] near «॒रसो॒ऽमृत॒म» / «॒रसो॒मृत॒ं»
   spelling corpus[U+092E U+094D] page[U+0902] near «ऽमृत॒म्ब्रह्» / «॒मृत॒ंब्रह्»
== 41 L378-379 vs hi-sri-shiva-shodasopachara-puja-in-sanskrit
   IDENTICAL after levelling (accents and words). corpus marks 15
== 42 L265-266 vs hi-sri-durga-devi-shodashopachara-puja-in-sanskrit
   IDENTICAL after levelling (accents and words). corpus marks 19
== 47 L850-853 vs hi-purusha-suktam-in-hindi
   IDENTICAL after levelling (accents and words). corpus marks 18
== 48 L240-240 vs hi-panchamrutha-abhishekam-mantras-in-sanskrit
   corpus: सु॒र॒भिनो॒मुखा॑कर॒त्प्राण॒आयूग्॑ंषितारिषत्
   page  : सु॒र॒भिनो॒मुखा॑कर॒त्प्रण॒आयूग्॑ंषितारिषत्
   marks corpus 7 page 7
   spelling corpus[U+093E] page[—] near «त्प्राण॒आयू» / «त्प्रण॒आयू»
== 48 L312-312 vs hi-panchamrutha-abhishekam-mantras-in-sanskrit
   IDENTICAL after levelling (accents and words). corpus marks 6
== 54 L270-270 vs hi-panchamrutha-abhishekam-mantras-in-sanskrit
   IDENTICAL after levelling (accents and words). corpus marks 6
== 55 L182-182 vs hi-panchamrutha-abhishekam-mantras-in-sanskrit
   corpus: सु॒र॒भिनो॒मुखा॑कर॒त्प्राण॒आयूग्॑ंषितारिषत्
   page  : सु॒र॒भिनो॒मुखा॑कर॒त्प्रण॒आयूग्॑ंषितारिषत्
   marks corpus 7 page 7
   spelling corpus[U+093E] page[—] near «त्प्राण॒आयू» / «त्प्रण॒आयू»
== 55 L254-254 vs hi-panchamrutha-abhishekam-mantras-in-sanskrit
   IDENTICAL after levelling (accents and words). corpus marks 6
```

## Accent-only differences against non-cited stotranidhi pages (corpus equals its cited page on these lines)
```
# r48 vs abhisheka page
   L293 ACCENT corpus: स्वा॒दुरिन्द्रा᳚य सु॒हवी᳚तु नाम्ने ।
        page  : स्वा॒दुरिन्द्रा॑यसु॒हवी॑तु॒नाम्ने᳚  (page stretch accent marks: 6, corpus: 4)
        diff corpus[U+1CDA] page[U+0951] near «न्द्रा᳚यसु॒हव»
        diff corpus[U+1CDA] page[U+0951] near «सु॒हवी᳚तुनाम्»
        diff corpus[—] page[U+0952] near «हवी᳚तुनाम्ने»
        diff corpus[—] page[U+1CDA] near «नाम्ने»
   L311 ACCENT corpus: याः फ॒लिनी॒र्या अ॑फ॒ला अ॑पु॒ष्पायाश्च॑ पु॒ष्पिणीः॑ ।
        page  : याःफ॒लिनी॒र्याअ॑फ॒लाअ॑पु॒ष्पायाश्च॑पु॒ष्पिणी᳚ः  (page stretch accent marks: 9, corpus: 9)
        diff corpus[U+0951] page[U+1CDA] near «ष्पिणी॑ः»
# r54 vs abhisheka page
   L251 ACCENT corpus: स्वा॒दुरिन्द्रा᳚य सु॒हवी᳚तु नाम्ने ।
        page  : स्वा॒दुरिन्द्रा॑यसु॒हवी॑तु॒नाम्ने᳚  (page stretch accent marks: 6, corpus: 4)
        diff corpus[U+1CDA] page[U+0951] near «न्द्रा᳚यसु॒हव»
        diff corpus[U+1CDA] page[U+0951] near «सु॒हवी᳚तुनाम्»
        diff corpus[—] page[U+0952] near «हवी᳚तुनाम्ने»
        diff corpus[—] page[U+1CDA] near «नाम्ने»
   L269 ACCENT corpus: याः फ॒लिनी॒र्या अ॑फ॒ला अ॑पु॒ष्पायाश्च॑ पु॒ष्पिणीः॑ ।
        page  : याःफ॒लिनी॒र्याअ॑फ॒लाअ॑पु॒ष्पायाश्च॑पु॒ष्पिणी᳚ः  (page stretch accent marks: 9, corpus: 9)
        diff corpus[U+0951] page[U+1CDA] near «ष्पिणी॑ः»
# r55 vs abhisheka page
   L213 ACCENT corpus: मधु॒ नक्त॑मु॒तोष॑सि॒ मधु॑म॒त्पार्थि॑वग्ं रजः॑ ।
        page  : मधु॒नक्त॑मु॒तोष॑सि॒मधु॑म॒त्पार्थि॑व॒ग्॒ंरज॑ः  (page stretch accent marks: 11, corpus: 9)
        diff corpus[—] page[U+0952] near «र्थि॑वग्ंरज॑»
        diff corpus[—] page[U+0952] near «थि॑वग्ंरज॑ः»
   L235 ACCENT corpus: स्वा॒दुरिन्द्रा᳚य सु॒हवी᳚तु नाम्ने ।
        page  : स्वा॒दुरिन्द्रा॑यसु॒हवी॑तु॒नाम्ने᳚  (page stretch accent marks: 6, corpus: 4)
        diff corpus[U+1CDA] page[U+0951] near «न्द्रा᳚यसु॒हव»
        diff corpus[U+1CDA] page[U+0951] near «सु॒हवी᳚तुनाम्»
        diff corpus[—] page[U+0952] near «हवी᳚तुनाम्ने»
        diff corpus[—] page[U+1CDA] near «नाम्ने»
   L253 ACCENT corpus: याः फ॒लिनी॒र्या अ॑फ॒ला अ॑पु॒ष्पायाश्च॑ पु॒ष्पिणीः॑ ।
        page  : याःफ॒लिनी॒र्याअ॑फ॒लाअ॑पु॒ष्पायाश्च॑पु॒ष्पिणी᳚ः  (page stretch accent marks: 9, corpus: 9)
        diff corpus[U+0951] page[U+1CDA] near «ष्पिणी॑ः»
# r47 vs Purusha Sukta page
   L188 ACCENT corpus: य॒दन्ने॑नाति॒रोह॑ति ।
        page  : यदन्ने॑नाति॒रोह॑ति  (page stretch accent marks: 3, corpus: 4)
        diff corpus[U+0952] page[—] near «य॒दन्ने॑»
   L352 ACCENT corpus: तं य॒ज्ञं ब॒र्हिषि॒ प्रौक्षन्॑ ।
        page  : तंय॒ज्ञंब॒र्हिषि॒प्रौक्षन्  (page stretch accent marks: 3, corpus: 4)
        diff corpus[U+0951] page[—] near «ौक्षन्॑»
# r42 vs Durga page
   L308 ACCENT corpus: ई॒श्वरी॑ग्ं सर्व॑-भूता॒नां॒ तामि॒होप॑ह्वये॒ श्रियम् ॥
        page  : ई॒श्वरीग्॑ंसर्व॑भूता॒ना॒ंतामि॒होप॑ह्वये॒श्रियम्  (page stretch accent marks: 8, corpus: 8)
        diff corpus[U+0951] page[—] near «॒श्वरी॑ग्ंसर्»
        diff corpus[—] page[U+0951] near «वरी॑ग्ंसर्व॑»
```

DONE
