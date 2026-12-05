# V-B2 — independent check of B2 (puja/smarta 09, 10, 11, 12, 14), 5 Dec 2026

Method. My own script (scratch: /private/tmp/claude-501/s/906886173119/scratchpad/V-B2/v.py, all.py, m2.py), not B2's.
It lifts the corpus line by file line number, finds the matching stretch of the cached page, aligns the
letters, and compares the accent marks letter by letter. Only two things are levelled: the page's ASCII
colon (visarga) and U+201D (U+1CDA) on accented lines, and the order of a mark against anusvara, visarga
or virama. No accented text in this record was typed; the block at the foot is machine output.
I ran it on every accented deva line of the five files (80 lines), not only on the lines B2 lists.

Result in one line: I could not refute B2. Every D1-D6 difference is real, and I found no other.

## Counts
Shared tool, rerun today with the pages B2 names (deity twin + PV + HG + MP; for 14: PV + HG + Maha Ganapati + MP):
- 09: 18 {same 10, accent 1, text 7, absent 0}  = B2's figure
- 10: 16 {same 6, accent 1, text 9, absent 0}   = B2's figure
- 11: 22 {same 7, accent 2, text 13, absent 0}  = B2's figure
- 12: 14 {same 6, accent 1, text 7, absent 0}   = B2's figure
- 14: 10 {same 1, accent 0, text 9, absent 0}   = B2's figure
The tool still reads most lines as `text` because of the vignanam spelling, so these counts say little.
My own letter-by-letter pass, lines with identical marks / accented lines:
09: 14/18. 10: 12/16. 11: 17/22. 12: 10/14. 14: 6/10 (one of the six, L1293, has one extra letter, marks the same).
These equal B2's "nasal-levelled copy" figures. Its mantra counts (38 mantras, 21 same, 17 differ, 45 marks) also hold.

## The differences, re-derived (all confirmed)
- D1, 4 marks, 09 L314, 10 L314, 11 L322, 12 L324, 14 L264, against PV cache line 74: corpus U+0952 on the
  second syllable of savitur, page on the third; page U+0952 on bha of bhargo and on dhi of dhimahi, corpus none.
  Confirmed also: the same corpus line agrees mark for mark with the Gayatri on the deity pages
  (Sarasvati line 119, Subrahmanya 105, Surya 183, Anjaneya 106, Maha Ganapati 102). So stotranidhi itself prints two markings.
- D2, 1 mark, 09 L468, 10 L469, 11 L477, 12 L479, 14 L352, against HG cache lines 21-22: page U+0951 on mu
  (kavinam-upa joined); corpus prints anusvara + independent u with no mark.
- D3, 3 marks, 09 L857-858, 10 L858-859, 11 L901-902, 12 L883-884, against the deity twin: on suvah corpus
  U+0952, page U+0951; corpus U+0952 on dhi of dhiyo, page on yo.
- D4, 1 mark, 11 L620, against Surya page line 37: page U+0952 on ya of yadannena, corpus none.
  Confirmed: stotranidhi's Purusha Suktam page (cache line 19) prints it without the mark, as the corpus does.
- D5, 1 mark, 14 L213, against PV line 5: corpus U+1CDA on stha of sarvavastham, page has no mark (the page line is unaccented).
- D6, 6 marks, 14 L252, against PV line 73: page U+0951 on bhuvah, suvah, mahah, janah, tapah, corpus none;
  corpus U+0952 on sa of satyam, page none.
Lines that differ in accent: 09 four, 10 four, 11 five, 12 four, 14 four = 21 lines, 17 mantras, 45 marks.
Word differences: none. 14 L1293 has a doubled final n against HG line 156; marks the same; spelling only.

## "Recorded" claims (class d) checked against the headers
- D2 in 09 (header L30), 10 (L30), 11 (L37): the header says the page splits the word and that this is
  "a word-division difference in the printed sandhi, kept as printed". It records the split. It does NOT
  say that stotranidhi carries an udatta there which this text lacks. So (d) covers the spelling only;
  the missing U+0951 is an unrecorded accent difference. B2 says the same in its own words, so its
  "(b)/(d)" label should be read as (b). Headers of 12 and 14 say nothing of it, as B2 states.
- D5 in 14: the words B2 quotes are at L211, which is the `vidhi:` line of unit 8, not the header.
  The header (L28) says only that the base page's svara marks sit in five places, the first being the
  sarirasuddhi verse (unit 8). So the header records that the mark is the base page's own; it does not
  name the word. Not a header record in B2's words; I count the line as a real accent difference.

## What B2's own copy changed, and whether it could hide anything
accent_tool_copy.py differs from the shared tool in two lines only, both now in the shared tool too.
levelled.py removes candrabindu and avagraha, turns class nasal + virama and final m into anusvara
(keeping the marks), turns a doubled sibilant into visarga, and joins anusvara + vowel. None of these
drops a mark: marks inside a respelled stretch are still compared. One thing it does level away:
10 L933, where the corpus puts U+1CDA before the final m of pushpam and MP line 34 puts it after.
Same syllable, same mark; B2 lists it as convention and I agree. My script, which levels none of
this, finds the same set of differences and no more.
No Telugu page was machine-transliterated; all comparisons are against Devanagari pages.

## Sakha
Headers of 09-12 name a paddhati ("Smarta, South Indian"), not a sakha; 14 adds a citation of
Taittiriya Aranyaka 6.29.1. Decided from the page text: every page compared prints suvah (never svah)
in the vyahritis, and PV, HG, MP, Surya and Maha Ganapati print the g-anusvara nasal and U+1CDA.
The corpus lines print the same forms. Same tradition (Taittiriya-style, South Indian). Holds.
File 14's cited page (vinayaka vrata kalpam one/two/three): Telugu only, 0 accent marks in all three
texts (counted). Not a witness for accent, as B2 says.
The Telugu pages cited by 09-12 do link to the Devanagari twins B2 used (hreflang hi, seen in B2's saved HTML).

## Where the accented text came from (headers)
All five: vignanam.org is the base text (`Source / recension`); stotranidhi is named only under
`Independent collation`. Lineage: vignanam.

DONE

## Machine output (corpus line, page stretch, code points)
=== puja/smarta/09_saraswati_nitya_puja.txt L314 vs PV cache line 74 (+0) cover 0.892
 corpus: ओ-न्तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
 page  : ओं तत्स॑वितु॒र्वरे᳚ण्यं॒ भ॒र्गो॑ दे॒वस्य॑ धी॒महि ।
   ACCENT on ि (U+093F): corpus [U+0952] page [-]   ctx corpus ्स॑वि॒तु | page ्स॑वितु॒
   ACCENT on ु (U+0941): corpus [-] page [U+0952]   ctx corpus वि॒तुर् | page वितु॒र्
   ACCENT on भ (U+092D): corpus [-] page [U+0952]   ctx corpus य॒म्भर् | page ्य॒ंभ॒र्
   ACCENT on ी (U+0940): corpus [-] page [U+0952]   ctx corpus ्य॑धीमह | page ्य॑धी॒मह
   => accent diffs 4, letter diffs 2
=== puja/smarta/09_saraswati_nitya_puja.txt L468 vs HG cache line 21 (+1) cover 0.766
 corpus: ओ-ङ्ग॒णाना᳚-न्त्वा ग॒णप॑तिग्ं हवामहे क॒वि-ङ्क॑वी॒नां उप॒मश्र॑वस्तमम् ।
 page  : ओं ग॒णानां᳚ त्वा ग॒णप॑तिग्ं हवामहे / क॒विं क॑वी॒नामु॑प॒मश्र॑वस्तमम् ।
   => accent diffs 0, letter diffs 4
=== puja/smarta/09_saraswati_nitya_puja.txt L857 vs SAR cache line 119 (+0) cover 0.920
 corpus: ओ-म्भूर्भुव॒स्सुवः॒ । तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
 page  : ओं भूर्भुव॒स्सुव॑: । तत्स॑वि॒तुर्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि ।
   ACCENT on व (U+0935): corpus [U+0952] page [U+0951]   ctx corpus ्सुव॒ःत | page ्सुव॑ःत
   => accent diffs 1, letter diffs 2
=== puja/smarta/09_saraswati_nitya_puja.txt L858 vs SAR cache line 120 (+0) cover 1.000
 corpus: धि॒यो यो नः॑ प्रचो॒दया᳚त् ॥
 page  : धियो॒ यो न॑: प्रचो॒दया᳚त् ॥
   ACCENT on ि (U+093F): corpus [U+0952] page [-]   ctx corpus धि॒यो | page धियो॒
   ACCENT on ो (U+094B): corpus [-] page [U+0952]   ctx corpus धि॒योयो | page धियो॒यो
   => accent diffs 2, letter diffs 0
=== puja/smarta/10_subrahmanya_nitya_puja.txt L314 vs PV cache line 74 (+0) cover 0.892
 corpus: ओ-न्तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
 page  : ओं तत्स॑वितु॒र्वरे᳚ण्यं॒ भ॒र्गो॑ दे॒वस्य॑ धी॒महि ।
   ACCENT on ि (U+093F): corpus [U+0952] page [-]   ctx corpus ्स॑वि॒तु | page ्स॑वितु॒
   ACCENT on ु (U+0941): corpus [-] page [U+0952]   ctx corpus वि॒तुर् | page वितु॒र्
   ACCENT on भ (U+092D): corpus [-] page [U+0952]   ctx corpus य॒म्भर् | page ्य॒ंभ॒र्
   ACCENT on ी (U+0940): corpus [-] page [U+0952]   ctx corpus ्य॑धीमह | page ्य॑धी॒मह
   => accent diffs 4, letter diffs 2
=== puja/smarta/10_subrahmanya_nitya_puja.txt L469 vs HG cache line 21 (+1) cover 0.766
 corpus: ओ-ङ्ग॒णाना᳚-न्त्वा ग॒णप॑तिग्ं हवामहे क॒वि-ङ्क॑वी॒नां उप॒मश्र॑वस्तमम् ।
 page  : ओं ग॒णानां᳚ त्वा ग॒णप॑तिग्ं हवामहे / क॒विं क॑वी॒नामु॑प॒मश्र॑वस्तमम् ।
   => accent diffs 0, letter diffs 4
=== puja/smarta/10_subrahmanya_nitya_puja.txt L858 vs SUB cache line 105 (+0) cover 0.920
 corpus: ओ-म्भूर्भुव॒स्सुवः॒ । तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
 page  : ओं भूर्भुव॒स्सुव॑: । तत्स॑वि॒तुर्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि ।
   ACCENT on व (U+0935): corpus [U+0952] page [U+0951]   ctx corpus ्सुव॒ःत | page ्सुव॑ःत
   => accent diffs 1, letter diffs 2
=== puja/smarta/10_subrahmanya_nitya_puja.txt L859 vs SUB cache line 106 (+0) cover 1.000
 corpus: धि॒यो यो नः॑ प्रचो॒दया᳚त् ॥
 page  : धियो॒ यो न॑: प्रचो॒दया᳚त् ॥
   ACCENT on ि (U+093F): corpus [U+0952] page [-]   ctx corpus धि॒यो | page धियो॒
   ACCENT on ो (U+094B): corpus [-] page [U+0952]   ctx corpus धि॒योयो | page धियो॒यो
   => accent diffs 2, letter diffs 0
=== puja/smarta/11_surya_nitya_puja.txt L322 vs PV cache line 74 (+0) cover 0.892
 corpus: ओ-न्तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
 page  : ओं तत्स॑वितु॒र्वरे᳚ण्यं॒ भ॒र्गो॑ दे॒वस्य॑ धी॒महि ।
   ACCENT on ि (U+093F): corpus [U+0952] page [-]   ctx corpus ्स॑वि॒तु | page ्स॑वितु॒
   ACCENT on ु (U+0941): corpus [-] page [U+0952]   ctx corpus वि॒तुर् | page वितु॒र्
   ACCENT on भ (U+092D): corpus [-] page [U+0952]   ctx corpus य॒म्भर् | page ्य॒ंभ॒र्
   ACCENT on ी (U+0940): corpus [-] page [U+0952]   ctx corpus ्य॑धीमह | page ्य॑धी॒मह
   => accent diffs 4, letter diffs 2
=== puja/smarta/11_surya_nitya_puja.txt L477 vs HG cache line 21 (+1) cover 0.766
 corpus: ओ-ङ्ग॒णाना᳚-न्त्वा ग॒णप॑तिग्ं हवामहे क॒वि-ङ्क॑वी॒नां उप॒मश्र॑वस्तमम् ।
 page  : ओं ग॒णानां᳚ त्वा ग॒णप॑तिग्ं हवामहे / क॒विं क॑वी॒नामु॑प॒मश्र॑वस्तमम् ।
   => accent diffs 0, letter diffs 4
=== puja/smarta/11_surya_nitya_puja.txt L620 vs SUR cache line 36 (+1) cover 0.920
 corpus: उ॒तामृ॑त॒त्व स्येशा॑नः । यदन्ने॑नाति॒रोह॑ति ॥
 page  : उ॒तामृ॑त॒त्वस्येशा॑नः । / य॒दन्ने॑नाति॒रोह॑ति ॥
   ACCENT on य (U+092F): corpus [-] page [U+0952]   ctx corpus ा॑नःयदन | page ा॑नःय॒दन
   => accent diffs 1, letter diffs 0
=== puja/smarta/11_surya_nitya_puja.txt L620 vs PS cache line 18 (+1) cover 0.920
 corpus: उ॒तामृ॑त॒त्व स्येशा॑नः । यदन्ने॑नाति॒रोह॑ति ॥
 page  : उ॒तामृ॑त॒त्वस्येशा॑नः । / यदन्ने॑नाति॒रोह॑ति ॥ २ ॥
   => accent diffs 0, letter diffs 0
=== puja/smarta/11_surya_nitya_puja.txt L901 vs SUR cache line 183 (+0) cover 0.920
 corpus: ओ-म्भूर्भुव॒स्सुवः॒ । तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
 page  : ओं भूर्भुव॒स्सुव॑: । तत्स॑वि॒तुर्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि ।
   ACCENT on व (U+0935): corpus [U+0952] page [U+0951]   ctx corpus ्सुव॒ःत | page ्सुव॑ःत
   => accent diffs 1, letter diffs 2
=== puja/smarta/11_surya_nitya_puja.txt L902 vs SUR cache line 184 (+0) cover 1.000
 corpus: धि॒यो यो नः॑ प्रचो॒दया᳚त् ॥
 page  : धियो॒ यो न॑: प्रचो॒दया᳚त् ॥
   ACCENT on ि (U+093F): corpus [U+0952] page [-]   ctx corpus धि॒यो | page धियो॒
   ACCENT on ो (U+094B): corpus [-] page [U+0952]   ctx corpus धि॒योयो | page धियो॒यो
   => accent diffs 2, letter diffs 0
=== puja/smarta/12_hanuman_nitya_puja.txt L324 vs PV cache line 74 (+0) cover 0.892
 corpus: ओ-न्तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
 page  : ओं तत्स॑वितु॒र्वरे᳚ण्यं॒ भ॒र्गो॑ दे॒वस्य॑ धी॒महि ।
   ACCENT on ि (U+093F): corpus [U+0952] page [-]   ctx corpus ्स॑वि॒तु | page ्स॑वितु॒
   ACCENT on ु (U+0941): corpus [-] page [U+0952]   ctx corpus वि॒तुर् | page वितु॒र्
   ACCENT on भ (U+092D): corpus [-] page [U+0952]   ctx corpus य॒म्भर् | page ्य॒ंभ॒र्
   ACCENT on ी (U+0940): corpus [-] page [U+0952]   ctx corpus ्य॑धीमह | page ्य॑धी॒मह
   => accent diffs 4, letter diffs 2
=== puja/smarta/12_hanuman_nitya_puja.txt L479 vs HG cache line 21 (+1) cover 0.766
 corpus: ओ-ङ्ग॒णाना᳚-न्त्वा ग॒णप॑तिग्ं हवामहे क॒वि-ङ्क॑वी॒नां उप॒मश्र॑वस्तमम् ।
 page  : ओं ग॒णानां᳚ त्वा ग॒णप॑तिग्ं हवामहे / क॒विं क॑वी॒नामु॑प॒मश्र॑वस्तमम् ।
   => accent diffs 0, letter diffs 4
=== puja/smarta/12_hanuman_nitya_puja.txt L883 vs ANJ cache line 106 (+0) cover 0.920
 corpus: ओ-म्भूर्भुव॒स्सुवः॒ । तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
 page  : ओं भूर्भुव॒स्सुव॑: । तत्स॑वि॒तुर्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि ।
   ACCENT on व (U+0935): corpus [U+0952] page [U+0951]   ctx corpus ्सुव॒ःत | page ्सुव॑ःत
   => accent diffs 1, letter diffs 2
=== puja/smarta/12_hanuman_nitya_puja.txt L884 vs ANJ cache line 107 (+0) cover 1.000
 corpus: धि॒यो यो नः॑ प्रचो॒दया᳚त् ॥
 page  : धियो॒ यो न॑: प्रचो॒दया᳚त् ॥
   ACCENT on ि (U+093F): corpus [U+0952] page [-]   ctx corpus धि॒यो | page धियो॒
   ACCENT on ो (U+094B): corpus [-] page [U+0952]   ctx corpus धि॒योयो | page धियो॒यो
   => accent diffs 2, letter diffs 0
=== puja/smarta/14_vinayaka_chaviti_vrata.txt L213 vs PV cache line 5 (+0) cover 0.946
 corpus: अपवित्रः पवित्रो वा सर्वावस्था᳚-ङ्गतो-ऽपिवा ।
 page  : अपवित्रः पवित्रो वा सर्वावस्थां गतोऽपि वा ।
   ACCENT on ा (U+093E): corpus [U+1CDA] page [-]   ctx corpus स्था᳚ङ् | page स्थांग
   => accent diffs 1, letter diffs 1
=== puja/smarta/14_vinayaka_chaviti_vrata.txt L252 vs PV cache line 73 (+0) cover 0.796
 corpus: ओ-म्भूः । ओ-म्भुवः । ओग्ं सुवः । ओ-म्महः । ओ-ञ्जनः । ओ-न्तपः । ओग्ं स॒त्यम् ।
 page  : ओं भूः ओं भुव॑: ओग्ं सुव॑: ओं मह॑: ओं जन॑: ओं तप॑: ओग्‍ं सत्यम् ।
   ACCENT on व (U+0935): corpus [-] page [U+0951]   ctx corpus ्भुवःओ | page ंभुव॑ःओ
   ACCENT on व (U+0935): corpus [-] page [U+0951]   ctx corpus ंसुवःओ | page ंसुव॑ःओ
   ACCENT on ह (U+0939): corpus [-] page [U+0951]   ctx corpus म्महःओ | page ओंमह॑ःओ
   ACCENT on न (U+0928): corpus [-] page [U+0951]   ctx corpus ञ्जनःओ | page ओंजन॑ःओ
   ACCENT on प (U+092A): corpus [-] page [U+0951]   ctx corpus न्तपःओ | page ओंतप॑ःओ
   ACCENT on स (U+0938): corpus [U+0952] page [-]   ctx corpus ग्ंस॒त् | page ग्ंसत्
   => accent diffs 6, letter diffs 5
=== puja/smarta/14_vinayaka_chaviti_vrata.txt L264 vs PV cache line 74 (+0) cover 0.892
 corpus: ओ-न्तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
 page  : ओं तत्स॑वितु॒र्वरे᳚ण्यं॒ भ॒र्गो॑ दे॒वस्य॑ धी॒महि ।
   ACCENT on ि (U+093F): corpus [U+0952] page [-]   ctx corpus ्स॑वि॒तु | page ्स॑वितु॒
   ACCENT on ु (U+0941): corpus [-] page [U+0952]   ctx corpus वि॒तुर् | page वितु॒र्
   ACCENT on भ (U+092D): corpus [-] page [U+0952]   ctx corpus य॒म्भर् | page ्य॒ंभ॒र्
   ACCENT on ी (U+0940): corpus [-] page [U+0952]   ctx corpus ्य॑धीमह | page ्य॑धी॒मह
   => accent diffs 4, letter diffs 2
=== puja/smarta/14_vinayaka_chaviti_vrata.txt L352 vs HG cache line 21 (+1) cover 0.766
 corpus: ओ-ङ्ग॒णाना᳚-न्त्वा ग॒णप॑तिग्ं हवामहे क॒वि-ङ्क॑वी॒नां उप॒मश्र॑वस्तमम् ।
 page  : ओं ग॒णानां᳚ त्वा ग॒णप॑तिग्ं हवामहे / क॒विं क॑वी॒नामु॑प॒मश्र॑वस्तमम् ।
   => accent diffs 0, letter diffs 4
=== puja/smarta/14_vinayaka_chaviti_vrata.txt L1293 vs HG cache line 155 (+1) cover 0.877
 corpus: य॒ज्ञेन॑ य॒ज्ञम॑यजन्त दे॒वाः । तानि॒ धर्मा॑णि प्रथ॒मान्या॑सन्न् ।
 page  : ओं य॒ज्ञेन॑ य॒ज्ञम॑यजन्त दे॒वाः । / तानि॒ धर्मा॑णि प्रथ॒मान्या॑सन् ।
   => accent diffs 0, letter diffs 0

### extra windows
=== 14_vinayaka_chaviti_vrata.txt L322 vs PV lines 92-96; corpus marks 38 page marks 38
   LETTERS delete: corpus 'ँ' page '' [U+0901 | ]
   LETTERS replace: corpus 'स्' page 'ः' [U+0938 U+094D | U+0903]
   LETTERS replace: corpus 'स्' page 'ः' [U+0938 U+094D | U+0903]
   => accent diffs 0
=== 09_saraswati_nitya_puja.txt L678(+0) vs HG lines 41-41
 corpus: उ॒श॒तीरि॑व मा॒त॑रः ॥
 page  : उ॒श॒तीरि॑व मा॒त॑रः ॥
   => accent diffs 0
=== 09_saraswati_nitya_puja.txt L678(+0) vs PV lines 78-78
 corpus: उ॒श॒तीरि॑व मा॒त॑रः ॥
 page  : मम उपात्त समस्त दुरितक्षय द्वारा श्रीपरमेश्वरमुद्दिश्य श्रीपरमेश्वर प्रीत्यर्थं शुभाभ्यां शुभे शोभने मुहूर्ते श्रीम
--
=== 10_subrahmanya_nitya_puja.txt L679(+0) vs HG lines 41-41
 corpus: उ॒श॒तीरि॑व मा॒त॑रः ॥
 page  : उ॒श॒तीरि॑व मा॒त॑रः ॥
   => accent diffs 0
=== 11_surya_nitya_puja.txt L686(+0) vs HG lines 41-41
 corpus: उ॒श॒तीरि॑व मा॒त॑रः ॥
 page  : उ॒श॒तीरि॑व मा॒त॑रः ॥
   => accent diffs 0
=== 12_hanuman_nitya_puja.txt L684(+0) vs HG lines 41-41
 corpus: उ॒श॒तीरि॑व मा॒त॑रः ॥
 page  : उ॒श॒तीरि॑व मा॒त॑रः ॥
   => accent diffs 0
=== 10_subrahmanya_nitya_puja.txt L932(+1) vs MP lines 32-36
 corpus: यो॑-ऽपा-म्पुष्पं॒-वेँद॑ । पुष्प॑वा-न्प्र॒जावा᳚-न्पशु॒मा-न्भ॑वति । च॒न्द्रमा॒ वा अ॒पा-म्पुष्प᳚म् । पुष्प॑वा-न्प्र॒जावा�
 page  : यो॑ऽपां पुष्पं॒ वेद॑ । / पुष्प॑वान् प्र॒जावा᳚न् पशु॒मान् भ॑वति । / च॒न्द्रमा॒ वा अ॒पां पुष्पम्᳚ । / पुष्प॑वान् प्र॒जावा᳚न
   LETTERS replace: corpus 'म्' page 'ं' [U+092E U+094D | U+0902]
   LETTERS delete: corpus 'ँ' page '' [U+0901 | ]
   LETTERS replace: corpus 'म्' page 'ं' [U+092E U+094D | U+0902]
   ACCENT on प: corpus [U+1CDA] page [-] ctx ुष्प᳚म् | ुष्पम्᳚
--
=== 14_vinayaka_chaviti_vrata.txt L1293(+1) vs HG lines 155-158
 corpus: य॒ज्ञेन॑ य॒ज्ञम॑यजन्त दे॒वाः । तानि॒ धर्मा॑णि प्रथ॒मान्या॑सन्न् । ते ह॒ नाक॑-म्महि॒मानः॑ सचन्ते । यत्र॒ पूर्वे॑ सा॒ध्�
 page  : ओं य॒ज्ञेन॑ य॒ज्ञम॑यजन्त दे॒वाः । / तानि॒ धर्मा॑णि प्रथ॒मान्या॑सन् । / ते ह॒ नाकं॑ महि॒मान॑स्सचन्ते । / यत्र॒ पूर्वे॑ सा॒�
   LETTERS delete: corpus 'न्' page '' [U+0928 U+094D | ]
   LETTERS replace: corpus 'म्' page 'ं' [U+092E U+094D | U+0902]
   LETTERS replace: corpus 'ः' page 'स्' [U+0903 | U+0938 U+094D]
