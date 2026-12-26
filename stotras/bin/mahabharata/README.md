# Mahābhārata build — started 26 Dec 2026 (S117)

Authority: **Gītā Press**, the six-volume Mahābhārata with Hindi translation by Rāmanārāyaṇadatta
Śāstrī Pāṇḍeya (user, S117: "gita press is authentic"). The GRETIL Poona critical edition
(`gretil.py`, key `mahabharata`, one file per parvan) is a witness for collation, never the base.

## The GP source

archive.org item `20221031_20221031_0328`, "महाभारत (सम्पूर्ण, सटीक)", creator गीताप्रेस, गोरखपुर.
The uploader describes it as the digital form of the six GP volumes and calls **volume 1 a draft**
("प्रथम खंड फ़िलहाल प्रारूप है") and volumes 2–6 final. Copies are in
`../cache/gitapress_mahabharata/v1.pdf` … `v6.pdf` (git-ignored).

The six files are of three kinds, so they need different readers:

| Vol | Parvans | Pages | Kind |
|---|---|---|---|
| 1 | Ādi, Sabhā | 2256 | Unicode re-typesetting in Noto Sans Devanāgarī 1.06 (iText, 2022). Decoded, see below. |
| 2 | Vana, Virāṭa | 1216 | Chanakya / ChanakyaBold (Type 1C, legacy 8-bit Hindi encoding): looks like GP's own ebook PDF |
| 3 | Udyoga, Bhīṣma | 1184 | Chanakya, as vol 2 |
| 4 | Droṇa, Karṇa, Śalya, Sauptika, Strī | 1504 | **Scan only** (GlyphLessFont OCR layer) |
| 5 | Śānti | 1168 | Chanakya, as vol 2 |
| 6 | Anuśāsana … Svargārohaṇa | 1232 | Chanakya, as vol 2 |

**Open question on vol 1:** a Unicode re-typesetting is probably someone's conversion of GP's
file, not GP's own typesetting. Before vol 1 is written to the corpus, collate it against a GP
scan of the same volume (many on archive.org, e.g. `mahabharata-sanskrit-hindi-pandit-ramnarayan-gita-press`,
`AXSM_mahabharata-part-1-gita-press-gorakhpur`), or against a Chanakya-set vol 1 if one is found.

## Reading vol 1 exactly: `decode.py`

The PDF's own text layer drops conjuncts. The glyph ids, though, are exact: all 260 regular and
270 bold glyphs the PDF uses are identical, outline for outline, to the **Noto Sans Devanāgarī 1.05**
release (googlefonts/noto-fonts tag `v2015-09-29-license-adobe`), whose shaping tables survive.

1. `gen_syls.py` writes every syllable of one to three consonants with every vowel sign and mark.
2. `syldict.py <font> <out.json> <texts…>` shapes those syllables, plus every syllable in the
   corpus and the OCR, with HarfBuzz, giving a glyph-sequence → syllable dictionary (3.66M keys).
   The generated `sd_regular.json` and `sd_bold.json` are in the cache.
3. `decode.py <pdf> <first> <last>` segments each glyph run into dictionary syllables, then
   **re-shapes the whole run and accepts it only if the glyph ids equal the printed ones**. A run
   that fails is printed as `⟦gid.gid…⟧`, never guessed.

Result for vol 1 (`v1.jsonl` in the cache): 62,695 lines in 26 s, **43 failing**, 25 of them in
verse lines. Most are a reph before an independent vowel (निर्ऋति: glyphs `15.181`). The fix is to add
`र्` + independent vowel syllables, and four-consonant clusters, to `gen_syls.py`.

Run with `stotras/bin/.venv/bin/python` (PyMuPDF, fontTools, uharfbuzz).

## Next steps, in order

1. Fix the 43 failures (above), then re-run vol 1 to zero.
2. Build a Chanakya reader for vols 2, 3, 5, 6. Check the Type 1C glyph names first. If they are not
   meaningful, use the same method: match glyph outlines, or align with that volume's archive.org OCR.
3. Vol 4: no born-digital copy found. Search for a Chanakya copy first (other archive.org items
   list "Text PDF"), else fall back to the Rāmāyaṇa pipeline (`valmiki_ramayana/`: voted scans plus
   agent page-reads).
4. Split the decoded lines into adhyāyas by GP's own colophons, separating verse from Hindi, and
   write the files. Collate against GRETIL by opening line, never by number.

Size: the vulgate runs to about 100,000 verses, about four times the Vālmīki Rāmāyaṇa.
