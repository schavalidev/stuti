# V-B3 — independent check of findings/B3.md (S107, 5 Dec 2026)

Method. Own script /private/tmp/claude-501/s/906886173119/scratchpad/V-B3/v.py (not the first agent's). It strips spaces, hyphens,
dandas, digits, ZWJ and avagraha, attaches each accent mark to its syllable (mark/anusvara order levelled), aligns corpus line
and page stretch with difflib, and prints every syllable whose marks differ and every letter that differs. Page habits levelled:
ASCII colon -> visarga, U+201D -> U+1CDA on accented lines. Telugu pages were mapped to Devanagari by code-point offset only
(not tel2dev), so this is independent of the tool the corpus was built with. All readings below are lifted by machine.
Stock tool rerun (after its two fixes) into /private/tmp/claude-501/s/906886173119/scratchpad/V-B3/out.

## Result: nothing in B3.md is refuted. Its three verdicts stand.

### puja/smarta/24_anaghashtami_vrata_kalpam.txt
- Stock tool, the five Devanagari pages: 76 {same 73, accent 0, text 2, absent 1}, page-marks 1999. Same as B3 reported.
- Own script, own Telugu page: 76 lines, 0 accent differences. 7 letter differences, all recorded in the header: 6 Latin `o`
  for anusvara on the page (header: "six Latin `o` for the anusvara"), and line 548 (header: "two ... followed by a zero-width joiner").
- Own script, Purusha Sukta page alone: 68 lines found; 67 agree in accent, 1 differs (line 358). B3's count holds.
- Line 358 (b): REAL against hi-purusha-suktam-in-hindi and also against hi-sri-raama-shodasopachara-puja; agrees on two other
  pages. The header does record it ("this source carries an anudatta on the first syllable which that copy does not"). B3's
  "9 other pages" holds (see the recount at the foot of this summary).
- Line 801 (b): REAL against the Maha Lakshmi page (3 syllables) and the Purusha Sukta vidhana page (2 syllables); identical on the
  Sri Rama puja page and on the file's own Telugu page. Not in the header. B3's 20/4/2 page tally holds.
- Line 892 (c): REAL. Corpus dative ending, Devanagari page the nominative; accent marks the same. Not in the header.
  The corpus equals its own Telugu page.
- Line 891: on no Devanagari page compared; identical on the own Telugu page.
- Closing rc unaccented: the header says so ("printed here without any accent").
- Shakha: the pages are Taittiriya by their own text (guttural nasal g+ZWJ before a sibilant, suvah in the Gayatri,
  dirgha svarita, vasanto/saptasyasan verses adjacent as in the Aranyaka). Same as the file.
- Lineage per header: stotranidhi, its Telugu page, machine-transliterated (tel2dev). No other accent source named.

### puja/vrata/04_vaibhava_lakshmi_vrata_kalpam.txt
- Stock tool, the six Devanagari pages: 63 {same 34, accent 3, text 26, absent 0}, page-marks 2549. Same as B3 reported.
- Own script, six Devanagari pages: 45 same, 10 accent, 8 letters, 0 absent. Of the 8, 7 are nasal spelling or line division
  (132, 133, 134, 135, 401, 489, 736) and 1 is a real word (741). That is B3's 52 / 10 / 1.
- Own script, own Telugu page: 0 accent differences on all 63 lines once lines 735, 737, 738 are set against the SECOND
  printing of the verse (the page prints it twice with different marks; B3 said so and it is true). All letter differences
  are the page's Latin `o` for anusvara, which the header records (39 repaired).
- The 10 (b) lines 729, 730, 731, 732, 733, 734, 735, 737, 738, 739: all REAL against the Devanagari Sri Sukta page, and in
  every one the corpus equals its own Telugu page. None is recorded in the header.
- Line 741 (c): REAL, same word as file 24 line 892. Not in the header.
- U+201D for the dirgha svarita: CONFIRMED, 17 places on 12 lines (97x2, 98, 99, 186, 236, 401, 637x2, 641x3, 642x2, 677, 678, 742);
  the file has no U+1CDA at all. The header does not mention it. A fault in the corpus file, not an accent disagreement.
- One small slip in B3: at line 734 it lists U+092A (the letter pa) as a differing code point. The real differences there are
  accent marks only, on five syllables (see below).
- Shakha: the header says shakha does not apply. Page and file carry the same South Indian marking (dirgha svarita, g+anusvara).
- Lineage per header: stotranidhi, its Telugu page, machine-transliterated. vignanam was searched and has no such vrata.

### vidhi/samanya/03_bhasma_dharana_vidhi.txt
- Stock tool, the three Devanagari pages: 2 {same 0, accent 0, text 2, absent 0}, page-marks 1065. Same as B3 reported.
- Own script: both lines agree in every accent mark with the Shiva puja page and with the own Telugu page. Letter differences:
  142 anusvara against m; 143 avagraha, which the header records.
- New, and not in B3: the Telugu page has a Latin `o` for the anusvara in line 142's first word (U+0C2F U+0951 U+006F U+0C2C).
  The header says "that defect does not occur anywhere on this page". The corpus line is right; the header sentence is not.
- Shakha: the Shiva puja page prints the Taittiriya marking; the Mrityunjaya page prints the Rigvedic marking first, as B3 said.
- Lineage per header: stotranidhi, its Telugu page, transliterated by block offset.

### The first agent's modified tool copy (scratchpad/B3/acc_b3.py)
--tel turns the page's Latin `o` into anusvara and runs tel2dev; --nasal levels nasal spellings and keeps any mark that sits
between g and anusvara; --cquote reads a corpus U+201D as U+1CDA. None of these removes or moves an accent mark, so none can
hide an accent difference. --cquote does hide the corpus's own U+201D fault, which B3 reported separately. The copy lacks the
stock tool's later fix that keeps a line-final accent mark on the page; a page-only final mark could have been missed. My script
keeps final marks and found no such case in these three files.

Recounted afterwards with tally.py over all 79 cached hi- pages: line 358 — 9 pages print it as the corpus does, 3 do not
(Purusha Sukta in-hindi, in-sanskrit, Sri Rama puja); line 801 — 20 pages differ on three syllables, 4 on two, 2 are identical
(Sri Rama puja, yagnopaveetha dharana); line 892 — 5 pages carry it, all with the other word and the same marks. These are B3's
figures exactly. Not re-derived: B3's whole-file best.py totals beyond the pages it names.

## Re-derived readings (lifted by /private/tmp/claude-501/s/906886173119/scratchpad/V-B3/v.py; Telugu page mapped to Devanagari by code-point offset only, not by tel2dev)

### puja/smarta/24_anaghashtami_vrata_kalpam.txt
- line 358 · (b), recorded in header — CONFIRMED real against this page · page hi-purusha-suktam-in-hindi
    corpus: `य॒दन्ने॑नाति॒रोह॑ति ।`
    page:   `यदन्ने॑नाति॒रोह॑ति ॥`
    accent, after …य: corpus [U+0952] / page [—]
- line 358 · same difference on a second page · page hi-sri-raama-shodasopachara-puja-in-sanskrit
    corpus: `य॒दन्ने॑नाति॒रोह॑ति ।`
    page:   `यदन्ने॑नाति॒रोह॑ति । /`
    accent, after …य: corpus [U+0952] / page [—]
- line 358 · agrees on this page · page hi-purusha-sukta-vidhana-purvaka-shodasopachara-puja-in-sanskrit
    corpus: `य॒दन्ने॑नाति॒रोह॑ति ।`
    page:   `य॒दन्ने॑नाति॒रोह॑ति । /`
    identical in letters and marks
- line 358 · own Telugu page · page sri-anagha-vratam-anaghashtami-vratham
    corpus: `य॒दन्ने॑नाति॒रोह॑ति ।`
    page:   `य॒दन्ने॑नाति॒रोह॑ति | /`
    identical in letters and marks
- line 801 · (b) against this page — CONFIRMED · page hi-sri-maha-lakshmi-visesha-shodasopachara-puja-in-sanskrit
    corpus: `ओं भूर्भुव॒स्सुवः॑ । तत्स॑वितु॒र्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धी॒महि ।`
    page:   `ओं भूर्भुव॒स्सुव॑ः । तत्स॑वि॒तुर्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि । /`
    accent, after …सवि: corpus [—] / page [U+0952]
    accent, after …ितु: corpus [U+0952] / page [—]
    accent, after …यधी: corpus [U+0952] / page [—]
- line 801 · (b) against this page — CONFIRMED · page hi-purusha-sukta-vidhana-purvaka-shodasopachara-puja-in-sanskrit
    corpus: `ओं भूर्भुव॒स्सुवः॑ । तत्स॑वितु॒र्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धी॒महि ।`
    page:   `ओं भूर्भुव॑स्सुव॑ः । तत्स॑वितु॒र्वरे᳚ण्य॒म् । भ॒र्गो॑ दे॒वस्य॑ धी॒महि । /`
    accent, after …भुव: corpus [U+0952] / page [U+0951]
    accent, after …यंभ: corpus [—] / page [U+0952]
    letters: corpus «ं» [U+0902] / page «म्» [U+092E U+094D]
- line 801 · agrees on this page · page hi-sri-raama-shodasopachara-puja-in-sanskrit
    corpus: `ओं भूर्भुव॒स्सुवः॑ । तत्स॑वितु॒र्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धी॒महि ।`
    page:   `ओं भूर्भुव॒स्सुव॑ः । तत्स॑वितु॒र्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धी॒महि । /`
    identical in letters and marks
- line 801 · own Telugu page (Latin o is the page defect the header records) · page sri-anagha-vratam-anaghashtami-vratham
    corpus: `ओं भूर्भुव॒स्सुवः॑ । तत्स॑वितु॒र्वरे᳚ण्यं॒ भर्गो॑ दे॒वस्य॑ धी॒महि ।`
    page:   `ओं भूर्भुव॒स्सुव॑ः | तत्स॑वितु॒र्वरे᳚ण्य॒o भर्गो॑ दे॒वस्य॑ धी॒महि | /`
    letters: corpus «ं» [U+0902] / page «o» [U+006F]
- line 892 · (c) — CONFIRMED, not in header · page hi-sri-maha-lakshmi-visesha-shodasopachara-puja-in-sanskrit
    corpus: `ओं म॒हा॒दे॒व्यै च॑ वि॒द्महे॑ विष्णु-प॒त्न्यै च॑ धीमहि तन्नो॑ लक्ष्मीः प्रचो॒दया᳚त् ॥`
    page:   `ओं म॒हा॒दे॒व्यै च॑ वि॒द्महे॑ विष्णुप॒त्नी च॑ धीमहि । / तन्नो॑ लक्ष्मीः प्रचो॒दया᳚त् ॥ /`
    letters: corpus «्यै» [U+094D U+092F U+0948] / page «ी» [U+0940]
- line 892 · own Telugu page · page sri-anagha-vratam-anaghashtami-vratham
    corpus: `ओं म॒हा॒दे॒व्यै च॑ वि॒द्महे॑ विष्णु-प॒त्न्यै च॑ धीमहि तन्नो॑ लक्ष्मीः प्रचो॒दया᳚त् ॥`
    page:   `ओं म॒हा॒दे॒व्यै च॑ वि॒द्महे॑ विष्णुप॒त्न्यै च॑ धीमहि तन्नो॑ लक्ष्मीः प्रचो॒दया᳚त् ||`
    identical in letters and marks
- line 548 · (a)/(d) — nasal spelling only, header records it · page hi-purusha-suktam-in-hindi
    corpus: `प॒शूग्ंस्ताग्ंश्च॑क्रे वाय॒व्यान्॑ ।`
    page:   `प॒शूग्‍स्ताग्‍श्च॑क्रे वाय॒व्यान्॑ ।`
    letters: corpus «ं» [U+0902] / page «» [—]
    letters: corpus «ं» [U+0902] / page «» [—]
- line 523 · (a) — page doubles the final n; the mark sits on the second n · page hi-purusha-suktam-in-hindi
    corpus: `तं य॒ज्ञं ब॒र्हिषि॒ प्रौक्षन्॑ ।`
    page:   `तं य॒ज्ञं ब॒र्हिषि॒ प्रौक्षन्न्॑`
    accent, after …षन्: corpus [U+0951] / page [—]

### puja/vrata/04_vaibhava_lakshmi_vrata_kalpam.txt
- line 729 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `पद्म-प्रिये पद्मिनि पद्म॒-हस्ते प॑द्मालये पद्मदळायताक्षि |`
    page:   `पद्म॑प्रिये पद्मिनि पद्म॒हस्ते पद्मा॑लये पद्मदलाय॑ताक्षि । /`
    accent, after …द्म: corpus [—] / page [U+0951]
    accent, after …तेप: corpus [U+0951] / page [—]
    accent, after …्मा: corpus [—] / page [U+0951]
    accent, after …ळाय: corpus [—] / page [U+0951]
    letters: corpus «ळ» [U+0933] / page «ल» [U+0932]
- line 730 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `वि॒श्व॒-प्रिये॑ विष्णु मनो॑ऽनुकूले॒ त्वत्पा॑द-प॒द्मं मयि॒ सन्नि॑धत्स्व ||`
    page:   `विश्व॑प्रिये॒ विष्णु मनो॑ऽनुकू॒ले त्वत्पा॑दप॒द्मं मयि॒ सन्नि॑धत्स्व ॥ /`
    accent, after …वि: corpus [U+0952] / page [—]
    accent, after …श्व: corpus [U+0952] / page [U+0951]
    accent, after …िये: corpus [U+0951] / page [U+0952]
    accent, after …ुकू: corpus [—] / page [U+0952]
    accent, after …ूले: corpus [U+0952] / page [—]
- line 731 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `या॒ सा॒ पद्मा॑सन॒-स्था॑ विपुल-कटि-तटी॑ प॒द्म-पत्रा॑यता॒क्षी |`
    page:   `या सा पद्मा॑सन॒स्था विपुलकटितटी पद्म॒पत्रा॑यता॒क्षी । /`
    accent, after …या: corpus [U+0952] / page [—]
    accent, after …ासा: corpus [U+0952] / page [—]
    accent, after …्था: corpus [U+0951] / page [—]
    accent, after …तटी: corpus [U+0951] / page [—]
    accent, after …टीप: corpus [U+0952] / page [—]
    accent, after …द्म: corpus [—] / page [U+0952]
- line 732 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `गंभीरा व॒र्तनाभिः स्तन-भर नमिता शुभ्र व॒स्त्रोत्तरी॑या |`
    page:   `गम्भीरा व॑र्तना॒भिः स्तनभर नमिता शुभ्र वस्त्रो॑त्तरी॒या । /`
    accent, after …राव: corpus [U+0952] / page [U+0951]
    accent, after …तना: corpus [—] / page [U+0952]
    accent, after …्रव: corpus [U+0952] / page [—]
    accent, after …्रो: corpus [—] / page [U+0951]
    accent, after …तरी: corpus [U+0951] / page [U+0952]
    letters: corpus «ं» [U+0902] / page «म्» [U+092E U+094D]
- line 733 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `लक्ष्मीर्दि॒व्यै॑र्गजेन्द्रैर्म॒णि-गण खचितैः स्नापिता हे॑म-कु॒म्भैः |`
    page:   `लक्ष्मीर्दि॒व्यैर्गजेन्द्रैर्म॒णिगण खचितैस्स्नापिता हे॑मकु॒म्भैः । /`
    accent, after …्यै: corpus [U+0951] / page [—]
    letters: corpus «ः» [U+0903] / page «स्» [U+0938 U+094D]
- line 734 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `नि॒त्यं सा॑ पद्म-हस्ता मम वस॑तु गृ॒हे सर्व-मा॒ङ्गल्य॑-युक्ता ||`
    page:   `नि॒त्यं सा प॑द्मह॒स्ता मम वस॑तु गृ॒हे सर्व॒माङ्गल्य॑युक्ता ॥ /`
    accent, after …ंसा: corpus [U+0951] / page [—]
    accent, after …साप: corpus [—] / page [U+0951]
    accent, after …्मह: corpus [—] / page [U+0952]
    accent, after …र्व: corpus [—] / page [U+0952]
    accent, after …वमा: corpus [U+0952] / page [—]
- line 735 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `ल॒क्ष्मीं॒ क्षी॑र-समुद्र-राज-तनयां श्री॒रंग-धामे॒श्वरीं॑`
    page:   `ल॒क्ष्मीं क्षीरसमुद्रराजतनयां श्री॒रङ्गधामे॑श्वरीम्`
    accent, after …्मी: corpus [U+0952] / page [—]
    accent, after …्षी: corpus [U+0951] / page [—]
    accent, after …ामे: corpus [U+0952] / page [U+0951]
    accent, after …वरी: corpus [U+0951] / page [—]
    letters: corpus «ं» [U+0902] / page «ङ्» [U+0919 U+094D]
- line 737 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `श्री॒मन्म॑न्द-कटाक्ष-लब्ध विभव ब्र॒ह्मेन्द्र-गङ्गा॑धरां`
    page:   `श्रीमन्मन्दकटाक्षलब्ध विभव ब्र॒ह्मेन्द्रगङ्गा॑धराम् । / त्वां त्`
    accent, after …्री: corpus [U+0952] / page [—]
    accent, after …न्म: corpus [U+0951] / page [—]
    letters: corpus «» [—] / page «म्त्वा» [U+092E U+094D U+0924 U+094D U+0935 U+093E]
- line 738 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `त्वां॒ त्रै॒लोक्य॒ कुटुं॑बिनीं स॒रसिजां व॒न्दे मुकु॑न्द-प्रियाम् ||`
    page:   `त्वां त्रै॒लोक्य॒ कुटु॑म्बिनीं स॒रसिजां व॒न्दे मुकु॑न्दप्रियाम् ॥ /`
    accent, after …्वा: corpus [U+0952] / page [—]
    letters: corpus «ं» [U+0902] / page «म्» [U+092E U+094D]
- line 739 · (b) — CONFIRMED real against the Devanagari Sri Sukta page · page hi-sri-suktam-in-sanskrit
    corpus: `सिद्धल॒क्ष्मीर्मो॑क्षल॒क्ष्मी॒र्ज॒यल॑क्ष्मीः स॒रस्व॑ती |`
    page:   `सि॒द्ध॒ल॒क्ष्मीर्मो॑क्षल॒क्ष्मी॒र्ज॒यल॑क्ष्मीस्स॒रस्व॑ती । /`
    accent, after …सि: corpus [—] / page [U+0952]
    accent, after …द्ध: corpus [—] / page [U+0952]
    letters: corpus «ः» [U+0903] / page «स्» [U+0938 U+094D]
- line 729 · own Telugu page · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `पद्म-प्रिये पद्मिनि पद्म॒-हस्ते प॑द्मालये पद्मदळायताक्षि |`
    page:   `पद्मप्रिये पद्मिनि पद्म॒हस्ते प॑द्मालये पद्मदळायताक्षि | /`
    identical in letters and marks
- line 730 · own Telugu page · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `वि॒श्व॒-प्रिये॑ विष्णु मनो॑ऽनुकूले॒ त्वत्पा॑द-प॒द्मं मयि॒ सन्नि॑धत्स्व ||`
    page:   `वि॒श्व॒प्रिये॑ विष्णु मनो॑ऽनुकूले॒ त्वत्पा॑दप॒द्मं मयि॒ सन्नि॑धत्स्व ||`
    identical in letters and marks
- line 731 · own Telugu page · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `या॒ सा॒ पद्मा॑सन॒-स्था॑ विपुल-कटि-तटी॑ प॒द्म-पत्रा॑यता॒क्षी |`
    page:   `या॒ सा॒ पद्मा॑सन॒स्था॑ विपुलकटितटी॑ प॒द्मपत्रा॑यता॒क्षी | /`
    identical in letters and marks
- line 732 · own Telugu page · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `गंभीरा व॒र्तनाभिः स्तन-भर नमिता शुभ्र व॒स्त्रोत्तरी॑या |`
    page:   `गंभीरा व॒र्तनाभिः स्तनभर नमिता शुभ्र व॒स्त्रोत्तरी॑या | /`
    identical in letters and marks
- line 733 · own Telugu page · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `लक्ष्मीर्दि॒व्यै॑र्गजेन्द्रैर्म॒णि-गण खचितैः स्नापिता हे॑म-कु॒म्भैः |`
    page:   `लक्ष्मीर्दि॒व्यै॑र्गजेन्द्रैर्म॒णिगण खचितैः स्नापिता हे॑मकु॒म्भैः | /`
    identical in letters and marks
- line 734 · own Telugu page · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `नि॒त्यं सा॑ पद्म-हस्ता मम वस॑तु गृ॒हे सर्व-मा॒ङ्गल्य॑-युक्ता ||`
    page:   `नि॒त्यं सा॑ पद्महस्ता मम वस॑तु गृ॒हे सर्वमा॒ङ्गल्य॑युक्ता ||`
    identical in letters and marks
- line 739 · own Telugu page · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `सिद्धल॒क्ष्मीर्मो॑क्षल॒क्ष्मी॒र्ज॒यल॑क्ष्मीः स॒रस्व॑ती |`
    page:   `सिद्धल॒क्ष्मीर्मो॑क्षल॒क्ष्मी॒र्ज॒यल॑क्ष्मीः स॒रस्व॑ती | /`
    identical in letters and marks
- line 735 · own Telugu page, SECOND printing of the verse · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `ल॒क्ष्मीं॒ क्षी॑र-समुद्र-राज-तनयां श्री॒रंग-धामे॒श्वरीं॑`
    page:   `ल॒क्ष्मी॒o क्षी॑रसमुद्रराजतनयां श्री॒रंगधामे॒श्वरी॑o /`
    letters: corpus «ं» [U+0902] / page «o» [U+006F]
- line 737 · own Telugu page, SECOND printing of the verse · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `श्री॒मन्म॑न्द-कटाक्ष-लब्ध विभव ब्र॒ह्मेन्द्र-गङ्गा॑धरां`
    page:   `श्री॒मन्म॑न्दकटाक्षलब्ध विभव ब्र॒ह्मेन्द्रगङ्गा॑धरां / त्`
    identical in letters and marks
- line 738 · own Telugu page, SECOND printing of the verse · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `त्वां॒ त्रै॒लोक्य॒ कुटुं॑बिनीं स॒रसिजां व॒न्दे मुकु॑न्द-प्रियाम् ||`
    page:   `त्वा॒o त्रै॒लोक्य॒ कुटु॑oबिनीं स॒रसिजां व॒न्दे मुकु॑न्दप्रियाम् ||`
    letters: corpus «ं» [U+0902] / page «o» [U+006F]
    letters: corpus «ं» [U+0902] / page «o» [U+006F]
- line 741 · (c) — CONFIRMED, not in header · page hi-sri-maha-lakshmi-visesha-shodasopachara-puja-in-sanskrit
    corpus: `ओं म॒हा॒दे॒व्यै च॑ वि॒द्महे॑ विष्णु-प॒त्न्यै च॑ धीमहि |`
    page:   `ओं म॒हा॒दे॒व्यै च॑ वि॒द्महे॑ विष्णुप॒त्नी च॑ धीमहि । /`
    letters: corpus «्यै» [U+094D U+092F U+0948] / page «ी» [U+0940]
- line 741 · own Telugu page · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `ओं म॒हा॒दे॒व्यै च॑ वि॒द्महे॑ विष्णु-प॒त्न्यै च॑ धीमहि |`
    page:   `ओं म॒हा॒दे॒व्यै च॑ वि॒द्महे॑ विष्णुप॒त्न्यै च॑ धीमहि | /`
    identical in letters and marks
- line 97 · corpus U+201D for U+1CDA (levelled here) — own Telugu page · page sri-vaibhava-lakshmi-vratham-puja-katha-in-telugu
    corpus: `पुनः॑ प्रा॒णमि॒ह नो” धेहि॒ भोग”म् |`
    page:   `पुन॑ः प्रा॒णमि॒ह नो᳚ धेहि॒ भोग᳚म् | /`
    identical in letters and marks

### vidhi/samanya/03_bhasma_dharana_vidhi.txt
- line 142 · (a) · page hi-sri-shiva-shodasopachara-puja-in-sanskrit
    corpus: `ओं त्र्यं॑बकं यजामहे सुग॒न्धिं पु॑ष्टि॒ वर्ध॑नम् |`
    page:   `ओं त्र्य॑म्बकं यजामहे सुग॒न्धिं पु॑ष्टि॒ वर्ध॑नम् । /`
    letters: corpus «ं» [U+0902] / page «म्» [U+092E U+094D]
- line 143 · (a), header records the avagraha · page hi-sri-shiva-shodasopachara-puja-in-sanskrit
    corpus: `उ॒र्वा॒रु॒कमि॑व॒ बन्ध॑नान्मृ॒त्योर्मु॑क्षीय॒ मामृता᳚त् ||`
    page:   `उ॒र्वा॒रु॒कमि॑व॒ बन्ध॑नान्मृ॒त्योर्मु॑क्षीय॒ माऽमृता᳚त् ॥ /`
    identical in letters and marks
- line 142 · own Telugu page · page bhasma-dharana-vidhi-in-telugu
    corpus: `ओं त्र्यं॑बकं यजामहे सुग॒न्धिं पु॑ष्टि॒ वर्ध॑नम् |`
    page:   `ओं त्र्य॑oबकं यजामहे सुग॒न्धिं पु॑ष्टि॒ वर्ध॑नम् | /`
    letters: corpus «ं» [U+0902] / page «o» [U+006F]
- line 143 · own Telugu page · page bhasma-dharana-vidhi-in-telugu
    corpus: `उ॒र्वा॒रु॒कमि॑व॒ बन्ध॑नान्मृ॒त्योर्मु॑क्षीय॒ मामृता᳚त् ||`
    page:   `उ॒र्वा॒रु॒कमि॑व॒ बन्ध॑नान्मृ॒त्योर्मु॑क्षीय॒ मामृता᳚त् ||`
    identical in letters and marks
DONE
