# V-C1 — independent check of C1 (S107, 5 Dec 2026)

Method: my own script (/private/tmp/claude-501/s/906886173119/scratchpad/V-C1/rederive.py and rederive_all.py), not C1's. It lifts the corpus line by file line number, finds the best-matching stretch of the cached stotranidhi page, and prints both with the code points that differ. Colon-for-visarga, U+201D-for-U+1CDA, nasal spelling and mark/anusvāra order are levelled. All 41 lines C1 lists were re-derived (no sampling), and every accented deva line of all six files was run as well. The official tool was rerun on all six files with the pages C1 names (output in /private/tmp/claude-501/s/906886173119/scratchpad/V-C1/out).

Result in one line: C1's conclusions stand for all six files. Totals re-derived: 35 lines with an accent difference, 13 lines with a word difference (2 of the 13 recorded in the header).

## Official tool rerun (counts unchanged from C1's, line for line)
- devi/lakshmi/06_sri_suktam.txt: same 5, accent 4, text 41, absent 3 (53 lines)
- puja/smarta/02_sankshipta_puja_vidhanam.txt: same 0, accent 1, text 3, absent 0 (4)
- puja/smarta/13_navagraha_nitya_puja.txt: same 6, accent 1, text 7, absent 0 (14)
- puja/smarta/56_annapurna_shodashopachara_puja.txt: same 39, accent 3, text 3, absent 0 (45)
- puja/smarta/57_mahishasuramardini_shodashopachara_puja.txt: same 43, accent 0, text 2, absent 0 (45)
- puja/smarta/58_rajarajeshvari_shodashopachara_puja.txt: same 43, accent 0, text 2, absent 0 (45)

## Per file
### devi/lakshmi/06_sri_suktam.txt — verdict stands
- Lineage: header names vignanam.org as primary text; stotranidhi was cross-checked in IAST only.
- My run: 25 lines with an accent difference (L68 78 90 100 101 143 176 187 197 198 208 209 219 220 230 231 252 263 264 274 275 285 286 296 297), the same 25 C1 lists. 22 of 53 agree.
- Word differences confirmed: L24, L165, L176 (one reading three times), L100, L230, L231, L252, L275; L209 and L219 as well. L122, L403, L404 are not on the page (searched by accent-stripped incipit: 0 hits).
- Class (d) claims checked in the header: both hold. Source / recension says stotranidhi reads "padmāsane" where vignanam reads "padmānane", and "svayaṁ śrīdevi devatā" where vignanam reads "svayaṁ śrīreva devatā". The header records the words only, not the accent differences on those two lines.
- The header calls these the only wording variants and says the accent was confirmed at two sources. Neither holds against the Devanāgarī page: 8 further lines differ in words and 25 in accent. C1 said this; confirmed.
- Unaccented corpus lines where the page is accented: sample L242, L253, L318 re-derived, all three confirmed (8, 2 and 5 page marks).
- L414 (śānti line) and L112 looked like differences in my first pass; by code points they are not. L414: same three marks, visarga and mark in the other order, sibilant sandhi. L112: the udātta U+0951 sits after the nasal in the corpus and before it on the page, same syllable.
- The -in-sanskrit twin page has the same 70 accented lines, identical. Confirmed.
- Śākhā: the header has no `Recension / śākhā` field. It calls the hymn a Ṛgveda khila also carried in the Taittirīya Āraṇyaka. "South Indian (Taittirīya) recitation" is C1's wording, not the header's. The page itself marks the dīrgha svarita 13 times and uses the g-nasal, as the corpus file does, so it is the same accented recitation.

### puja/smarta/02_sankshipta_puja_vidhanam.txt — verdict stands
- Lineage: vignanam.org. L387 (1 mark: U+0952 against U+0951) and L388 (2 marks) confirmed; L182 and its second line agree. 2 of 4.
- The Mahāgaṇapati, Haridrā Gaṇapati and pūrvāṅga pages all print the Gāyatrī the page's way. The Parameśvara page prints it unaccented.
- Śākhā: page has the suvaḥ vyāhṛti, the g-nasal and the dīrgha svarita: Taittirīya form, as the file.

### puja/smarta/13_navagraha_nitya_puja.txt — verdict stands
- Lineage: vignanam.org. L331 (4 marks, against the pūrvāṅga page), L486 (udātta U+0951 missing in the corpus, with a word-division difference), L852, L853 confirmed. 10 of 14.

### puja/smarta/56_annapurna_shodashopachara_puja.txt — verdict stands
- Lineage: poojalu.com Telugu PDF through tel2dev.py; not stotranidhi.
- L74, L155, L176, L196 confirmed: the corpus has fewer marks than the Bālā page (5 U+0952, 1 U+0951). 41 of 45.
- (d) at L155 holds: the header's "Observed and deliberately not emended" paragraph records the wrong word in the second ṛc.
- One correction to C1 at L196: the header's Independent collation does speak of this arghya line and says it has one mark fewer than `30`. The words it quotes are in this line. What is off is that the header's quotation carries different marks from the file, and the missing mark (U+0952 on the first syllable) is outside the quoted words. So the difference is real and loosely recorded.

### puja/smarta/57 and 58 — verdict stands
- 45 of 45 in my run on each: no accent difference on any line. The two official "text" lines in each are nasal spelling only (anusvāra against class nasal).
- C1's note holds: both headers repeat 56's sentence about the wrong word, but both files print the page's word (57 L154, 58 L157).

## C1's modified tool copy
acc_level.py strips candrabindu, levels the g-nasal and class nasals to anusvāra, and turns a doubled sibilant into visarga. None of these touches an accent mark. It lacks the two later fixes to the shared tool (quote before colon; keep a line-final accent). My script shares no code with it and found no accent difference C1 missed, so nothing was hidden. No Telugu page or machine transliteration was used by C1.

## Machine-lifted readings (all 41 listed lines)

###### devi/lakshmi/06_sri_suktam.txt
L23 ratio=0.727 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: ओम् ॥ हिर॑ण्यवर्णां॒ हरि॑णीं सु॒वर्ण॑रज॒तस्र॑जाम् ।
  page  : ere to buy .) / हिर॑ण्यवर्णां॒ हरि॑णीं सु॒वर्ण॑रज॒तस्र॑जाम् । / च॒न्द्रा
  WORD  : corpus «ओं» [U+0913 U+0902] / page «eretobuy» [U+0065 U+0072 U+0065 U+0074 U+006F U+0062 U+0075 U+0079] ; corpus «म» [U+092E] / page «ंच॒ंद» [U+0902 U+091A U+0952 U+0902 U+0926]
  ACCENT: none
L24 ratio=0.750 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: च॒न्द्रां हि॒रण्म॑यीं-लँ॒क्ष्मी-ञ्जात॑वेदो म॒माव॑ह ॥
  page  : च॒न्द्रां हि॒रण्म॑यीं ल॒क्ष्मीं जात॑वेदो म॒ आव॑ह ॥
  WORD  : corpus «मा» [U+092E U+093E] / page «आ» [U+0906]
  ACCENT: none
L68 ratio=0.859 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: ता-म्प॒द्मिनी॑मीं॒ शर॑णमह-म्प्रप॑द्ये-ऽल॒क्ष्मीर्मे॑ नश्यता॒-न्त्वां-वृँ॑णे ॥
  page  : तां प॒द्मिनी॑मीं॒ शर॑णम॒हं प्रप॑द्येऽल॒क्ष्मीर्मे॑ नश्यतां॒ त्वां वृ॑णे ॥
  WORD  : none
  ACCENT: after «शरणम» corpus [-] page [U+0952]
L78 ratio=0.839 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: आ॒दि॒त्यव॑र्णे॒ तप॒सो-ऽधि॑जा॒तो वन॒स्पति॒स्तव॑ वृ॒क्षो-ऽथ॑ बि॒ल्वः ।
  page  : आ॒दि॒त्यव॑र्णे॒ तप॒सोऽधि॑जा॒तो वन॒स्पति॒स्तव॑ वृ॒क्षोऽथ बि॒ल्वः ।
  WORD  : none
  ACCENT: after «षोऽथ» corpus [U+0951] page [-]
L90 ratio=0.850 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: प्रा॒दु॒र्भू॒तो-ऽस्मि॑ राष्ट्रे॒-ऽस्मिन् की॒र्ति॒मृ॑द्धि-न्द॒दातु॑ मे ॥
  page  : प्रा॒दु॒र्भू॒तोऽस्मि॑ राष्ट्रे॒ऽस्मिन् की॒र्तिमृ॑द्धिं द॒दातु॑ मे ॥
  WORD  : none
  ACCENT: after «र्ति» corpus [U+0952] page [-]
L100 ratio=0.784 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: क्षु॒त्पि॒पा॒साम॑ला-ञ्ज्ये॒ष्ठाम॒ल॒क्षी-र्ना॑शया॒म्यहम् ।
  page  : क्षुत्पि॑पा॒साम॑लां ज्ये॒ष्ठाम॑ल॒क्ष्मीं ना॑शया॒म्यहम् ।
  WORD  : corpus «ीर» [U+0940 U+0930] / page «» [-] ; corpus «» [-] / page «मीं» [U+092E U+0940 U+0902]
  ACCENT: after «क्षु» corpus [U+0952] page [-] ; after «त्पि» corpus [U+0952] page [U+0951] ; after «्ठाम» corpus [U+0952] page [U+0951]
L101 ratio=0.800 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: अभू॑ति॒मस॑मृद्धि॒-ञ्च स॒र्वा॒-न्निर्णु॑द मे॒ गृहात् ॥
  page  : अभू॑ति॒मस॑मृद्धिं॒ च सर्वां॒ निर्णु॑द मे॒ गृहा॑त् ॥
  WORD  : none
  ACCENT: after «िंचस» corpus [U+0952] page [-] ; after «गृहा» corpus [-] page [U+0951]
L122 ratio=0.514 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: [श्री᳚र्मे भ॒जतु । अल॒क्षी᳚र्मे न॒श्यतु ।]
  page  : शर॑णम॒हं प्रप॑द्येऽल॒क्ष्मीर्मे॑ नश्यतां॒ त्वां वृ॑णे ॥ ५ ॥ / आ॒दि॒
  WORD  : corpus «» [-] / page «र॑णम॒हंप» [U+0930 U+0951 U+0923 U+092E U+0952 U+0939 U+0902 U+092A] ; corpus «ी᳚र» [U+0940 U+1CDA U+0930] / page «प॑द» [U+092A U+0951 U+0926] ; corpus «म» [U+092E] / page «य» [U+092F] ; corpus «भ॒जतुअ» [U+092D U+0952 U+091C U+0924 U+0941 U+0905] / page «ऽ» [U+093D] ; corpus «» [-] / page «्म» [U+094D U+092E] ; corpus «ु» [U+0941] / page «ा॒ंत्वांवृ॑णेआ॒द» [U+093E U+0952 U+0902 U+0924 U+094D U+0935 U+093E U+0902 U+0935 U+0943 U+0951 U+0923 U+0947 U+0906 U+0952 U+0926]
  ACCENT: after «क्षी» corpus [U+1CDA] page [-] ; after «र्मे» corpus [-] page [U+0951] ; after «्मेन» corpus [U+0952] page [-]
L143 ratio=0.786 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: श्रियं॑-वाँ॒सय॑ मे कु॒ले॒ मा॒तर॑-म्पद्म॒मालि॑नीम् ॥
  page  : श्रियं॑ वा॒सय॑ मे कु॒ले मा॒तरं॑ पद्म॒मालि॑नीम् ॥
  WORD  : none
  ACCENT: after «कुले» corpus [U+0952] page [-]
L165 ratio=0.750 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: च॒न्द्रां हि॒रण्म॑यीं-लँ॒क्ष्मी-ञ्जात॑वेदो म॒माव॑ह ॥
  page  : च॒न्द्रां हि॒रण्म॑यीं ल॒क्ष्मीं जात॑वेदो म॒ आव॑ह ॥
  WORD  : corpus «मा» [U+092E U+093E] / page «आ» [U+0906]
  ACCENT: none
L176 ratio=0.750 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: सू॒र्यां हि॒रण्म॑यीं-लँ॒क्ष्मी॒-ञ्जात॑वेदो म॒माव॑ह ॥
  page  : सू॒र्यां हि॒रण्म॑यीं ल॒क्ष्मीं॒ जात॑वेदो म॒ आवह ॥
  WORD  : corpus «मा» [U+092E U+093E] / page «आ» [U+0906]
  ACCENT: after «ममाव» corpus [U+0951] page [-]
L187 ratio=0.836 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: यस्यां॒ हिर॑ण्य॒-म्प्रभू॑त॒-ङ्गावो॑ दा॒स्यो-ऽश्वा᳚न्, वि॒न्देय॒-म्पुरु॑षान॒हम् ॥
  page  : यस्यां॒ हि॑रण्यं॒ प्रभू॑तं॒ गावो॑ दा॒स्योऽश्वा᳚न्वि॒न्देयं॒ पुरु॑षान॒हम् ॥ १५ ॥ / —- / यः शुचि॒: प्रय
  WORD  : corpus «म» [U+092E] / page «ंयःशुचि॒ःप» [U+0902 U+092F U+0903 U+0936 U+0941 U+091A U+093F U+0952 U+0903 U+092A]
  ACCENT: after «ांहि» corpus [-] page [U+0951] ; after «ंहिर» corpus [U+0951] page [-]
L197 ratio=0.739 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: यश्शुचिः॑ प्रयतो भू॒त्वा॒ जु॒हुया॑-दाज्य॒-मन्व॑हम् ।
  page  : यः शुचि॒: प्रय॑तो भू॒त्वा जु॒हुया॑दाज्य॒ मन्व॑हम् । / श्रि
  WORD  : corpus «श्» [U+0936 U+094D] / page «ः» [U+0903] ; corpus «म» [U+092E] / page «ंश» [U+0902 U+0936]
  ACCENT: after «शुचि» corpus [U+0951] page [U+0952] ; after «प्रय» corpus [-] page [U+0951] ; after «त्वा» corpus [U+0952] page [-]
L198 ratio=0.744 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: श्रियः॑ प॒ञ्चद॑शर्चं च श्री॒काम॑स्सत॒तं॒ ज॑पेत् ॥
  page  : श्रिय॑: प॒ञ्चद॑शर्चं॒ च श्री॒काम॑: सत॒तं ज॑पेत् ॥
  WORD  : corpus «स्» [U+0938 U+094D] / page «ः» [U+0903]
  ACCENT: after «शर्च» corpus [-] page [U+0952] ; after «्सतत» corpus [U+0952] page [-]
L208 ratio=0.791 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: आनन्दः कर्द॑मश्चै॒व चिक्ली॒त इ॑ति वि॒श्रुताः ।
  page  : आन॑न्द॒: कर्द॑मश्चैव चि॒क्लीत॑ इति॒ विश्रु॑ताः ।
  WORD  : none
  ACCENT: after «आन» corpus [-] page [U+0951] ; after «आनंद» corpus [-] page [U+0952] ; after «श्चै» corpus [U+0952] page [-] ; after «ैवचि» corpus [-] page [U+0952] ; after «क्ली» corpus [U+0952] page [-] ; after «्लीत» corpus [-] page [U+0951] ; after «लीतइ» corpus [U+0951] page [-] ; after «तइति» corpus [-] page [U+0952] ; after «तिवि» corpus [U+0952] page [-] ; after «श्रु» corpus [-] page [U+0951]
L209 ratio=0.696 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: ऋष॑य॒स्ते त्र॑यः पुत्रा-स्स्व॒यं॒ श्रीरे॑व दे॒वता ॥
  page  : ऋष॑य॒: ते त्रयः पुत्राः स्वयं श्रीदेवि देवता ॥
  WORD  : corpus «स्» [U+0938 U+094D] / page «ः» [U+0903] ; corpus «स्» [U+0938 U+094D] / page «ः» [U+0903] ; corpus «र» [U+0930] / page «द» [U+0926] ; corpus «» [-] / page «ि» [U+093F]
  ACCENT: after «ेत्र» corpus [U+0951] page [-] ; after «्स्व» corpus [U+0952] page [-] ; after «स्वय» corpus [U+0952] page [-] ; after «रीरे» corpus [U+0951] page [-] ; after «ेवदे» corpus [U+0952] page [-]
L219 ratio=0.762 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: पद्मानने प॑द्म ऊ॒रू॒ प॒द्माक्षी प॑द्मस॒म्भवे ।
  page  : प॒द्मा॒स॒ने प॑द्म ऊ॒रू॒ प॒द्माक्षी॑ पद्म॒सम्भ॑वे ।
  WORD  : corpus «न» [U+0928] / page «स॒» [U+0938 U+0952]
  ACCENT: after «प» corpus [-] page [U+0952] ; after «द्मा» corpus [-] page [U+0952] ; after «क्षी» corpus [-] page [U+0951] ; after «्षीप» corpus [U+0951] page [-] ; after «पद्म» corpus [-] page [U+0952] ; after «द्मस» corpus [U+0952] page [-] ; after «मसंभ» corpus [-] page [U+0951]
L220 ratio=0.809 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: त्व-म्मा᳚-म्भ॒जस्व॑ पद्मा॒क्षी ये॒न सौख्यं॑-लँभा॒म्यहम् ॥
  page  : त्वं मां᳚ भ॒जस्व॑ प॒द्मा॒क्षी॒ ये॒न सौ॑ख्यं ल॒भाम्य॑हम् ॥
  WORD  : none
  ACCENT: after «स्वप» corpus [-] page [U+0952] ; after «क्षी» corpus [-] page [U+0952] ; after «ेनसौ» corpus [-] page [U+0951] ; after «ौख्य» corpus [U+0951] page [-] ; after «्यंल» corpus [-] page [U+0952] ; after «ंलभा» corpus [U+0952] page [-] ; after «भांय» corpus [-] page [U+0951]
L230 ratio=0.722 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: अ॒श्वदा॑यी च गोदा॒यी॒ ध॒नदा॑यी म॒हाध॑ने ।
  page  : अश्व॑दा॒यी गो॑दा॒यी॒ ध॒नदा॑यी म॒हाध॑ने ।
  WORD  : corpus «च» [U+091A] / page «» [-]
  ACCENT: after «अ» corpus [U+0952] page [-] ; after «अश्व» corpus [-] page [U+0951] ; after «्वदा» corpus [U+0951] page [U+0952] ; after «ीचगो» corpus [-] page [U+0951]
L231 ratio=0.762 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: धन॑-म्मे॒ जुष॑ता-न्दे॒वी स॒र्वका॑मार्थ॒ सिद्ध॑ये ॥
  page  : धनं मे॒ जुष॑तां दे॒वि॒ स॒र्वका॑मार्थ सिद्धये ॥
  WORD  : corpus «ी» [U+0940] / page «ि॒» [U+093F U+0952]
  ACCENT: after «धन» corpus [U+0951] page [-] ; after «ार्थ» corpus [U+0952] page [-] ; after «िद्ध» corpus [U+0951] page [-]
L252 ratio=0.800 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: चन्द्राभां-लँक्ष्मीमीशानां सूर्याभां᳚ श्रियमीश्वरीम् ।
  page  : च॒न्द्राभां लक्ष्मीमी॑शा॒नां सु॒र्याभां᳚ श्रियमीश्वरीम् । / चन्द्र 
  WORD  : corpus «ू» [U+0942] / page «ु॒» [U+0941 U+0952] ; corpus «म» [U+092E] / page «ंचंद» [U+0902 U+091A U+0902 U+0926]
  ACCENT: after «च» corpus [-] page [U+0952] ; after «मीमी» corpus [-] page [U+0951] ; after «मीशा» corpus [-] page [U+0952]
L263 ratio=0.791 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: धन-मग्नि-र्धनं-वाँयु-र्धनं सूर्यो॑ धनं-वँसुः ।
  page  : धन॑म॒ग्निर्ध॑नं वा॒युर्ध॑नं॒ सूर्यो॑ धनं॒ वसु॑: ।
  WORD  : none
  ACCENT: after «धन» corpus [-] page [U+0951] ; after «धनम» corpus [-] page [U+0952] ; after «िर्ध» corpus [-] page [U+0951] ; after «नंवा» corpus [-] page [U+0952] ; after «ुर्ध» corpus [-] page [U+0951] ; after «र्धन» corpus [-] page [U+0952] ; after «योधन» corpus [-] page [U+0952] ; after «ंवसु» corpus [-] page [U+0951]
L264 ratio=0.786 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: धनमिन्द्रो बृहस्पति-र्वरु॑ण-न्धनम॑श्नुते ॥
  page  : धन॒मिन्द्रो॒ बृह॒स्पति॒र्वरु॑णं॒ धन॒मश्नु॑ ते ॥
  WORD  : none
  ACCENT: after «धन» corpus [-] page [U+0952] ; after «द्रो» corpus [-] page [U+0952] ; after «ोबृह» corpus [-] page [U+0952] ; after «्पति» corpus [-] page [U+0952] ; after «वरुण» corpus [-] page [U+0952] ; after «णंधन» corpus [-] page [U+0952] ; after «ंधनम» corpus [U+0951] page [-] ; after «श्नु» corpus [-] page [U+0951]
L274 ratio=0.763 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: वैनतेय सोम-म्पिब सोम॑-म्पिबतु वृत्रहा ।
  page  : वैन॑तेय॒ सोमं॑ पिब॒ सोमं॑ पिबतु वृत्र॒हा ।
  WORD  : none
  ACCENT: after «वैन» corpus [-] page [U+0951] ; after «नतेय» corpus [-] page [U+0952] ; after «यसोम» corpus [-] page [U+0951] ; after «ंपिब» corpus [-] page [U+0952] ; after «ृत्र» corpus [-] page [U+0952]
L275 ratio=0.750 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: सोम॒-न्धनस्य सोमिनो॒ मह्य॑-न्ददातु सोमिनी॑ ॥
  page  : सोमं॒ धन॑स्य सो॒मिनो॒ मह्यं॒ ददा॑तु सो॒मिन॑: ॥ / न क्रोधो न च॑ मात्स
  WORD  : corpus «ी॑» [U+0940 U+0951] / page «ःनक्रोधोनच॑मात» [U+0903 U+0928 U+0915 U+094D U+0930 U+094B U+0927 U+094B U+0928 U+091A U+0951 U+092E U+093E U+0924]
  ACCENT: after «मंधन» corpus [-] page [U+0951] ; after «्यसो» corpus [-] page [U+0952] ; after «मह्य» corpus [U+0951] page [U+0952] ; after «ंददा» corpus [-] page [U+0951] ; after «तुसो» corpus [-] page [U+0952] ; after «ोमिन» corpus [-] page [U+0951]
L285 ratio=0.786 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: न क्रोधो न च मात्स॒र्य-न्न लोभो॑ नाशुभा मतिः ।
  page  : न क्रोधो न च॑ मात्स॒र्यं न॒ लोभो॑ नाशु॒भा म॑तिः ।
  WORD  : none
  ACCENT: after «धोनच» corpus [-] page [U+0951] ; after «्यंन» corpus [-] page [U+0952] ; after «नाशु» corpus [-] page [U+0952] ; after «ुभाम» corpus [-] page [U+0951]
L286 ratio=0.824 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: भवन्ति कृत पुण्याना-म्भ॒क्तानां श्री सू᳚क्त-ञ्जपेत्सदा ॥
  page  : भव॑न्ति॒ कृत॑पुण्या॒नां भ॒क्तानां श्रीसू᳚क्तं ज॒पेत्स॑दा ॥
  WORD  : none
  ACCENT: after «भव» corpus [-] page [U+0951] ; after «वंति» corpus [-] page [U+0952] ; after «िकृत» corpus [-] page [U+0951] ; after «ुंया» corpus [-] page [U+0952] ; after «्तंज» corpus [-] page [U+0952] ; after «ेत्स» corpus [-] page [U+0951]
L296 ratio=0.773 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: वर्ष᳚न्तु॒ ते वि॑भाव॒रि॒ दि॒वो अभ्रस्य विद्यु॑तः ।
  page  : वर्षन्᳚तु॒ ते वि॑भाव॒रि॒ दि॒वो अ॑भ्रस्य॒ विद्यु॑तः ।
  WORD  : corpus «ं» [U+0902] / page «न्᳚» [U+0928 U+094D U+1CDA]
  ACCENT: after «वर्ष» corpus [U+1CDA] page [-] ; after «िवोअ» corpus [-] page [U+0951] ; after «रस्य» corpus [-] page [U+0952]
L297 ratio=0.756 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: रोह᳚न्तु सर्व॑बीजान्यव ब्रह्म द्वि॒षो᳚ ज॑हि ॥
  page  : रोहन्᳚तु॒ सर्व॑बी॒जा॒न्य॒व ब्र॑ह्म द्वि॒षो᳚ ज॑हि ॥
  WORD  : corpus «ं» [U+0902] / page «न्᳚» [U+0928 U+094D U+1CDA]
  ACCENT: after «रोह» corpus [U+1CDA] page [-] ; after «हंतु» corpus [-] page [U+0952] ; after «्वबी» corpus [-] page [U+0952] ; after «बीजा» corpus [-] page [U+0952] ; after «जांय» corpus [-] page [U+0952] ; after «वब्र» corpus [-] page [U+0951]
L403 ratio=0.351 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: श्री-र्वर्च॑स्व॒-मायु॑ष्य॒-मारो᳚ग्य॒-मावी॑धा॒त्-शोभ॑मान-म्मही॒यते᳚ ।
  page  : श्रीर्मा॑दे॒वीर्जु॑षताम् ॥ ३ ॥ / कां॒ सो᳚स्मि॒तां हिर॑ण्यप्रा॒कारा॑मा॒र्द्रां ज्वल॑न्तीं
  WORD  : corpus «वर्च॑स्व॒» [U+0935 U+0930 U+094D U+091A U+0951 U+0938 U+094D U+0935 U+0952] / page «» [-] ; corpus «य» [U+092F] / page «दे॒वीर्ज» [U+0926 U+0947 U+0952 U+0935 U+0940 U+0930 U+094D U+091C] ; corpus «» [-] / page «तांका॒ंसो᳚स» [U+0924 U+093E U+0902 U+0915 U+093E U+0952 U+0902 U+0938 U+094B U+1CDA U+0938] ; corpus «» [-] / page «मि॒तांहिर॑ं» [U+092E U+093F U+0952 U+0924 U+093E U+0902 U+0939 U+093F U+0930 U+0951 U+0902] ; corpus «» [-] / page «प्रा॒कारा॑» [U+092A U+094D U+0930 U+093E U+0952 U+0915 U+093E U+0930 U+093E U+0951] ; corpus «ो᳚ग» [U+094B U+1
  ACCENT: after «्वमा» corpus [-] page [U+0951] ; after «ुष्य» corpus [U+0952] page [-] ; after «्यमा» corpus [-] page [U+0952]
L404 ratio=0.302 page=hi-sri-suktam-in-hindi-078696.txt
  corpus: धा॒न्य-न्ध॒न-म्प॒शु-म्ब॒हुपु॑त्रला॒भं श॒तसं᳚वँत्स॒र-न्दी॒र्घमायुः॑ ॥
  page  : ि॒ विश्रु॑ताः । / ऋष॑य॒: ते त्रयः पुत्राः स्वयं श्रीदेवि देवता ॥ / प॒द्मा॒स॒ने प॑द्म ऊ॒रू॒ प॒द
  WORD  : corpus «धा॒ंयंध॒नंप॒» [U+0927 U+093E U+0952 U+0902 U+092F U+0902 U+0927 U+0952 U+0928 U+0902 U+092A U+0952] / page «ि॒वि» [U+093F U+0952 U+0935 U+093F] ; corpus «» [-] / page «्र» [U+094D U+0930] ; corpus «ंब॒हु» [U+0902 U+092C U+0952 U+0939 U+0941] / page «ताःऋष॑य॒ःतेत्रयः» [U+0924 U+093E U+0903 U+090B U+0937 U+0951 U+092F U+0952 U+0903 U+0924 U+0947 U+0924 U+094D U+0930 U+092F U+0903] ; corpus «ल» [U+0932] / page «» [-] ; corpus «भ» [U+092D] / page «ःस्वय» [U+0903 U+0938 U+094D U+0935 U+092F] ; corpus «तस᳚ं» [U+0924 U+0938 U+1CDA U+0902] / page «्रीद�
  ACCENT: after «ंपशु» corpus [-] page [U+0951] ; after «हुपु» corpus [U+0951] page [-] ; after «्रला» corpus [U+0952] page [-] ; after «ाभंश» corpus [U+0952] page [-] ; after «्घमा» corpus [-] page [U+0952]

###### puja/smarta/02_sankshipta_puja_vidhanam.txt
L387 ratio=0.862 page=hi-sri-haridra-ganapati-puja-in-sanskrit
  corpus: नैवेद्यम् — ओ-म्भूर्भुव॒स्सुवः॒ । तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
  page  : नैवेद्यम् – / ओं भूर्भुव॒स्सुव॑: । तत्स॑वि॒तुर्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि ।
  WORD  : none
  ACCENT: after «्सुव» corpus [U+0952] page [U+0951]
L388 ratio=0.667 page=hi-sri-maha-ganapathi-shodashopachara-pu
  corpus: धि॒यो यो नः॑ प्रचो॒दया᳚त् ॥
  page  : धियो॒ यो न॑: प्रचो॒दया᳚त् ॥
  WORD  : none
  ACCENT: after «धि» corpus [U+0952] page [-] ; after «धियो» corpus [-] page [U+0952]

###### puja/smarta/13_navagraha_nitya_puja.txt
L331 ratio=0.791 page=hi-puja-vidhanam-poorvangam-in-sanskrit-
  corpus: ओ-न्तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
  page  : ओं तत्स॑वितु॒र्वरे᳚ण्यं॒ भ॒र्गो॑ दे॒वस्य॑ धी॒महि ।
  WORD  : none
  ACCENT: after «्सवि» corpus [U+0952] page [-] ; after «वितु» corpus [-] page [U+0952] ; after «ंयंभ» corpus [-] page [U+0952] ; after «्यधी» corpus [-] page [U+0952]
L486 ratio=0.786 page=hi-sri-maha-ganapathi-shodashopachara-pu
  corpus: ओ-ङ्ग॒णाना᳚-न्त्वा ग॒णप॑तिग्ं हवामहे क॒वि-ङ्क॑वी॒नां उप॒मश्र॑वस्तमम् ।
  page  : ओं ग॒णानां᳚ त्वा ग॒णप॑तिग्ं हवामहे / क॒विं क॑वी॒नामु॑प॒मश्र॑वस्तमम् । / ज्ये
  WORD  : corpus «ंउ» [U+0902 U+0909] / page «मु॑» [U+092E U+0941 U+0951] ; corpus «म» [U+092E] / page «ंज» [U+0902 U+091C]
  ACCENT: none
L852 ratio=0.839 page=hi-sri-maha-ganapathi-shodashopachara-pu
  corpus: ओ-म्भूर्भुव॒स्सुवः॒ । तत्स॑वि॒तुर्वरे᳚ण्य॒-म्भर्गो॑ दे॒वस्य॑ धीमहि ।
  page  : ओं भूर्भुव॒स्सुव॑: । तत्स॑वि॒तुर्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि ।
  WORD  : none
  ACCENT: after «्सुव» corpus [U+0952] page [U+0951]
L853 ratio=0.667 page=hi-sri-maha-ganapathi-shodashopachara-pu
  corpus: धि॒यो यो नः॑ प्रचो॒दया᳚त् ॥
  page  : धियो॒ यो न॑: प्रचो॒दया᳚त् ॥
  WORD  : none
  ACCENT: after «धि» corpus [U+0952] page [-] ; after «धियो» corpus [-] page [U+0952]

###### puja/smarta/56_annapurna_shodashopachara_puja.txt
L74 ratio=0.700 page=hi-sri-bala-tripura-sundari-shodasopacha
  corpus: अ॒मृतं वै प्रा॒णा अ॒मृत॒मापः॑
  page  : अ॒मृतं॒ वै प्रा॒णा अ॒मृत॒माप॑: / प
  WORD  : none
  ACCENT: after «अमृत» corpus [-] page [U+0952]
L155 ratio=0.739 page=hi-sri-bala-tripura-sundari-shodasopacha
  corpus: यस्यां हिर॑ण्यं वि॒न्देयं गामश्यां पुरु॑षान॒हम् ॥
  page  : यस्यां॒ हिर॑ण्यं वि॒न्देयं॒ गामश्वं॒ पुरु॑षान॒हम् ॥ / बालाम्बिके महादेव
  WORD  : corpus «या» [U+092F U+093E] / page «व॒» [U+0935 U+0952] ; corpus «» [-] / page «ंबालांबिके» [U+0902 U+092C U+093E U+0932 U+093E U+0902 U+092C U+093F U+0915 U+0947] ; corpus «्» [U+094D] / page «हाद» [U+0939 U+093E U+0926]
  ACCENT: after «स्या» corpus [-] page [U+0952] ; after «ंदेय» corpus [-] page [U+0952]
L176 ratio=0.792 page=hi-sri-bala-tripura-sundari-shodasopacha
  corpus: श्रियं दे॒वीमुप॑ह्वये॒ श्रीर्मा॑-दे॒वीर्जु॑षताम् ॥
  page  : श्रियं॑ दे॒वीमुप॑ह्वये॒ श्रीर्मा॑दे॒वीर्जु॑षताम् ॥ / सूर्या
  WORD  : corpus «म» [U+092E] / page «ंसूर» [U+0902 U+0938 U+0942 U+0930]
  ACCENT: after «्रिय» corpus [-] page [U+0951]
L196 ratio=0.791 page=hi-sri-bala-tripura-sundari-shodasopacha
  corpus: कांसो᳚स्मि॒तां हिर॑ण्य-प्रा॒कारा॑मा॒र्द्रां
  page  : कां॒ सो᳚स्मि॒तां हिर॑ण्यप्रा॒कारा॑मा॒र्द्रां / ज
  WORD  : none
  ACCENT: after «का» corpus [-] page [U+0952]

DONE
