# V-C3b — independent check of C3b (S107, 5 Dec 2026)

Read-only. Own scripts in /private/tmp/claude-501/s/906886173119/scratchpad/V-C3b/ (v.py, devi2.py, tar.py, rest.py). Accented strings below were lifted by script.
The first agent used no modified copy of the tool and no Telugu transliteration for these files (its scratch folder holds only fetched pages).

### veda/rigveda/03_devi_suktam.txt
Tool rerun: 16 lines, same 3, accent 6, text 7, absent 0, page-marks 168. Count holds.
Evidence counts on the cached page all hold (the five readings 1/0 each; U+1CDA 21 on page, 0 in corpus verses; page opens with om and ends with a santi).
Header: accent from sa.wikisource RV 10.125 (base) and sanskritdocuments r10.itx (Aufrecht). The Recension note does record that the stotranidhi page was examined and not used, and names the avagraha spellings, the sru/sr spelling, the kampa printing and "marks the double svarita throughout". Class (d) holds.
My own line-by-line comparison:
- raw: 3 of 16 lines identical (file lines 69, 79, 91).
- with U+1CDA read as U+0951: 7 of 16 identical (adds 24, 25, 68, 80).
- lines 35 and 47: same svarita, but the page puts the mark after the closing consonant of the same syllable. Notation.
- line 36: kampa printed with an extra U+090F U+0952. line 90: extra U+093D U+0952. lines 57, 101: U+093D. Recorded in header.
- line 57: corpus U+0936 U+0943 / page U+0936 U+094D U+0930 U+0941 (the sr/sru spelling). Recorded in header.
- lines 46, 58, 102: anusvara against class nasal. Convention.
So no syllable carries a different accent once the double svarita is read as a svarita. The page is the same eight rcs in the same order.
Sakha claim: NOT ESTABLISHED as "another recension". The page names no sakha. What the page shows is another notation (double svarita, avagraha, kampa), not other words. The decision not to use it is recorded in the header and is unaffected.
(b) 0 real · (c) 0 real. Verdict stands; the label "other recension" is stronger than the page supports.

### devi/durga/39_vedokta_ratri_suktam.txt · devi/durga/42_rgvedokta_devi_suktam.txt
Tool rerun: 0 accented deva lines each. Own count: marks only on header line 9 in each (3 marks and 1 mark). Holds.

### vidhi/samanya/09_snana_bheda_... · puja/vrata/13_shitala_saptami_vrata_kalpam.txt
Tool rerun: 0 accented deva lines each. Own count: one U+0952 each, header line 29 and header line 23. Header `Accent:` lines say none. Holds.

### vidhi/taittiriya/07_tarpana_vidhi.txt
Tool rerun, five pages: 6 lines, same 0, accent 0, text 4, absent 2, page-marks 6377. Without the Rgveda page: text 3, absent 3, page-marks 6103. Both counts hold.
Header: accent lifted by machine from vignanam.org's Taittiriya patha. Lineage vignanam. The header does not mention the madhu-verse mark below.
Own search of all 100 cached stotranidhi pages plus the 52 pages in the first agent's scratch folder:
- line 218: on Pitru Tarpanam and Pitru Suktam pages. Every accent mark agrees. Only U+092E U+094D against U+0902, and an extra U+0917 U+094D. Class (a) holds. The Pitru Tarpanam page prints this verse in the Rgveda page's spelling, so its sakha for this verse is doubtful.
- line 279: only on the Rgveda Pitru Suktam page. Accents agree there. Holds.
- lines 292, 335, 438: on no page I could search. Holds. The line-335 hit on the Mahanarayana page is a false match on the first word. Holds.
- line 363: against the Trisuparna page every accent mark agrees (only the extra U+0926 U+094D, twice). Holds.
- line 363, REAL ACCENT DIFFERENCE, confirmed: corpus `नक्त॑मु॒तोषसि॒` [U+0928 U+0915 U+094D U+0924 U+0951 U+092E U+0941 U+0952 U+0924 U+094B U+0937 U+0938 U+093F U+0952]
  - hi-trisuparna-mantra-in-sanskrit: `नक्त॑मु॒तोषसि॒` [U+0928 U+0915 U+094D U+0924 U+0951 U+092E U+0941 U+0952 U+0924 U+094B U+0937 U+0938 U+093F U+0952] — same as corpus
  - hi-maha-narayana-upanishat-in-sanskrit: `नक्त॑मु॒तोष॑सि॒` [U+0928 U+0915 U+094D U+0924 U+0951 U+092E U+0941 U+0952 U+0924 U+094B U+0937 U+0951 U+0938 U+093F U+0952] — differs
  - hi-panchamrutha-abhishekam-mantras-in-sanskrit: `नक्त॑मु॒तोष॑सि॒` [U+0928 U+0915 U+094D U+0924 U+0951 U+092E U+0941 U+0952 U+0924 U+094B U+0937 U+0951 U+0938 U+093F U+0952] — differs
  - hi-sri-sukta-vidhana-purvaka-shodasopachara-puja: `नक्त॑मु॒तोष॑सि॒` [U+0928 U+0915 U+094D U+0924 U+0951 U+092E U+0941 U+0952 U+0924 U+094B U+0937 U+0951 U+0938 U+093F U+0952] — differs
  - hi-purusha-sukta-vidhana-purvaka-shodasopachara-: `नक्त॑मु॒तोष॑सि॒` [U+0928 U+0915 U+094D U+0924 U+0951 U+092E U+0941 U+0952 U+0924 U+094B U+0937 U+0951 U+0938 U+093F U+0952] — differs
  - hi-purusha-sukta-sahita-sri-sukta-vidhana-puja-i: `नक्त॑मु॒तोष॑सि॒` [U+0928 U+0915 U+094D U+0924 U+0951 U+092E U+0941 U+0952 U+0924 U+094B U+0937 U+0951 U+0938 U+093F U+0952] — differs
  5 of 6 pages print U+0951 after U+0937; the Trisuparna page and the corpus do not. Two of the five (Mahanarayana, Sri-sukta-vidhana puja) also drop both U+0952 in the next word but one. Holds exactly as the first agent wrote it.
Sakha: Trisuparna page is headed with a Taittiriya Aranyaka reference; Mahanarayana uses the Taittiriya nasal spelling 122 times; Pitru Tarpanam has the Taittiriya pranayama ending once; Pitru Suktam is labelled Rgveda. One slip in the first agent's file: the Pancamrta page does name its source (it carries Taittiriya Samhita references), it does not "name none". This strengthens the match.
(b) 1 real (line 363, stotranidhi split 5 to 1) · (c) 0. Verdict stands.

DONE
