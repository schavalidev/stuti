# V-B4 — independent check of B4 (S107, 5 Dec 2026)

Method: my own script (scratch: /private/tmp/claude-501/s/906886173119/scratchpad/V-B4/v.py and v2.py), not B4's.
It lifts every accented `deva:` line from the corpus file, levels only the visarga colon, the Latin ” for U+1CDA,
the order of accent and anusvāra/visarga, spaces, daṇḍas, digits and hyphens, and compares mark for mark with the
cached page. A Telugu page is carried to Devanāgarī by plain code-point offset (U+0C00 block minus 0x300), not by
bin/tel2dev.py. It also counts page accent marks not covered by any matched corpus line.
Negative control: one U+0952 removed in memory from one corpus line; the script reported that line as an accent
difference on both files, so it can see a dropped anudātta.

### vidhi/taittiriya/02_brahma_yajna_vidhi.txt
Page: https://stotranidhi.com/yajurveda-brahma-yagna-vidhi-in-telugu/ (cache yajurveda-brahma-yagna-vidhi-in-telugu-9302b9.txt)
- B4 verdict "agrees throughout": STANDS. My script: 30 accented lines, 30 same, 0 accent, 0 text. Corpus marks 375;
  page marks 375 (134 U+0951, 216 U+0952, 25 U+201D); 0 page marks left uncovered. No line occurs twice on the page.
- Stock tool rerun with --url on the Telugu page: same 0, absent 30. This is expected and is not a finding: the stock
  tool does not read Telugu script. The current stock tool's own comparison, run in memory on my offset transliteration,
  gives same 30, accent 0, text 0, absent 0 (marks 375 / 375). B4's "29 same + 1 text" is now 30 same, because the
  `”:` bug it reported has since been fixed in the tool.
- B4's tool copy: differs from the stock tool only in the bin path, the output folder, and accepting a local page file.
  The other two diff lines are the two bugs fixed in the stock tool afterwards. Nothing in the copy can hide an accent
  difference. The transliteration route cannot either: my separate offset route gives the same answer.
- (g) line 225: re-derived. Corpus ends U+093E U+0903 U+1CDA; page ends U+0C3E U+201D U+003A. Same visarga, same
  svarita. It is the only `”:` on the page. Artefact confirmed.
- (d) Latin `o` for anusvāra: re-derived. The page has 24 Latin `o`, all on 9 accented page lines. Without the mapping
  exactly corpus lines 173, 175, 213, 225, 236, 247, 258, 269, 282, 645 fail to match; with it all match. The header
  does record it, in `Source / recension`: "Twenty-four occurrences of Latin `o` (U+006F) standing where the Telugu
  anusvāra ... all twenty-four were corrected". Claim confirmed.
- Śākhā: the page is Taittirīya by its own text. It names తైత్తిరీయ three times, prints సువః (not స్వః), the గ్ం nasal,
  and the South Indian ” svarita. File header: Taittirīya (Kṛṣṇa-Yajurveda). Same śākhā.
- Header's stated source of the accented text: this stotranidhi Telugu page, carried into Devanāgarī by machine.
  vignanam, sanskritdocuments, a second printed manual and sa.wikisource are named as collation witnesses only.
- "No Devanāgarī twin": checked offline only. B4's saved HTML of this page carries hreflang="te" and no other
  language; its saved HTML of the file-05 Telugu page carries en, hi, kn, ta and te. The file header says the same.
  I did not re-request the 404 addresses.
- Real accent differences: 0. Real word differences: 0.

### vidhi/taittiriya/05_malapakarshana_snana_vidhi.txt
Page: https://stotranidhi.com/hi/mahanyasam-24-malapakarshana-snanam-in-sanskrit/ (cache hi-mahanyasam-24-...-2d7ecb.txt)
- B4 verdict "agrees throughout": STANDS. Stock tool rerun: 95 accented lines, same 95, accent 0, text 0, absent 0,
  page marks 650. My script: 95 same; corpus marks 650; page marks 650 (246 U+0951, 382 U+0952, 22 U+1CDA); 0 page
  marks left uncovered.
- Control: the Telugu page of the same item through my offset route also gives 95 same (22 Latin `o`, 22 ”, 3 `”:`).
- Repeated phrases: 15 corpus lines occur more than once on the page. In 14 every occurrence carries the same accents.
  Line 202 has a second occurrence of the same letters across a line break with other marks; the coverage count
  (0 uncovered) shows no corpus line was matched to the wrong place.
- Śākhā: the page is Taittirīya by its own text. It prints तै.सं. twice, तै.ब्रा. twice, तै.आ. once, and the ग्ं nasal
  13 times. File header: Taittirīya (Kṛṣṇa-Yajurveda). Same śākhā.
- Header's stated source of the accented text: the stotranidhi Telugu page of this item, carried into Devanāgarī with
  bin/tel2dev.py and checked against this same Devanāgarī page. sanskritdocuments is the independent collation, for
  words only (accents stripped).
- Real accent differences: 0. Real word differences: 0.

Nothing in B4 was refuted. B4 lists no class (b) or (c) differences, and I found none.

DONE
