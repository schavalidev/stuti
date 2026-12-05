# V-B1 — independent check of B1 (puja/smarta 04–08), 5 Dec 2026

Checker's own scripts: /private/tmp/claude-501/s/906886173119/scratchpad/V-B1/v.py and e.py
(akṣara-level comparison written afresh; B1's cmp.py was read but not used). No corpus file or
shared tool was edited. No accented text was typed. Network not used; cached pages only.

## Result in one line
B1's verdict stands on all five files. All 26 class (b) lines were re-derived (not a sample) and
all 26 are real. Class (c) is 0: confirmed. Nothing in B1 was refuted; three small understatements
are listed at the foot.

## Counts
Shared tool rerun (after its two fixes), same three pages per file as B1 names. Every count is
unchanged from B1's:

| file | tool count line | my own count: on pages / same marks / different / not on pages |
|---|---|---|
| 04 | 20 same 6 accent 1 text 13 absent 0, page-marks 419 | 18 / 12 / 6 / 2 |
| 05 | 21 same 9 accent 1 text 11 absent 0, page-marks 707 | 21 / 17 / 4 / 0 |
| 06 | 24 same 6 accent 1 text 11 absent 6, page-marks 725 | 18 / 14 / 4 / 6 |
| 07 | 28 same 7 accent 2 text 19 absent 0, page-marks 666 | 28 / 20 / 8 / 0 |
| 08 | 20 same 8 accent 1 text 9 absent 2, page-marks 685 | 18 / 14 / 4 / 2 |

My count is stricter than B1's: a line is "same" only if no page that carries it differs. It
still gives B1's numbers exactly (77 same, 26 different, 10 not on the pages).

## The 26 (b) lines, re-derived by machine
- Prāṇāyāma Gāyatrī — 04 L318, 05 L320, 06 L318, 07 L325, 08 L317. Against the pūrvāṅga page:
  corpus U+0952 on vi where the page has it on tu; page has U+0952 on bha and on dhī, corpus none.
  Four marks. Real. The deity pages of 04, 05, 07, 08 and the Haridrā page print the same words
  (in the naivedya Gāyatrī, without the opening praṇava) with the corpus marks.
- gaṇānāṁ tvā — 04 L473, L550, L946; 05 L475; 06 L473; 07 L480; 08 L472. Corpus prints the hiatus
  (anusvāra, then the vowel u) with no mark; the page joins them and carries U+0951. One mark. Real.
  No cached stotranidhi page agrees with the corpus (3 carry the line, all differ).
- bhūr bhuvas suvaḥ line — 04 L872, 05 L879, 06 L843, 07 L889, 08 L863. Corpus U+0952 on the last
  akṣara of suvaḥ, page U+0951. Real. 0 of 28 cached pages carrying the line agree with the corpus.
  On 06 the Telugu Nārāyaṇa page differs by 6 marks, the Haridrā page by 1.
- dhiyo yo naḥ — 04 L873, 05 L880, 06 L844, 07 L890, 08 L864. Corpus U+0952 on dhi, page on yo.
  Real. 0 of 33 cached pages agree. The corpus's own prāṇāyāma line (04 L319) prints it the page's
  way and agrees with 30 cached pages: confirmed.
- Śrī Sūkta, file 07 — L591 (6 marks), L727 (4 marks), L838 (2 marks), L857 (1 mark), all against
  the Mahālakṣmī page. Real. L727 agrees with no cached page (11 others differ by one mark).

## Class (d) claim — holds
All five headers carry the words "`उपमश्रवस्तवम्` → `उपमश्रवस्तमम्`" (04: "at units 27, 30 and 52";
05–08: "at unit 27"). The header records the word only. It does not record the missing accent on
the hiatus, so those 7 lines stay class (b), as B1 has them.

## Class (c) — 0 holds
Every letter-level mismatch on the 103 on-page lines was listed by machine. There are five kinds
and none is a word: hiatus anusvāra+u against mu (7), a guttural-nasal spelling (5), visarga against
a doubled sibilant (1), a Latin o for anusvāra on the Telugu page (1), page context (1).

## B1's modified copy and the Telugu page
- cmp.py levels nasal spellings, drops avagraha and candrabindu, joins the hiatus, doubles a
  sibilant after visarga, and turns a Latin o beside an accent into anusvāra. None of these adds,
  drops or moves an accent mark off its akṣara. My script does not share that code and gives the
  same counts.
- tel2dev.py on the Nārāyaṇa page (file 06): the sequence of accent marks is identical before and
  after conversion (148 U+0951, 247 U+0952, 28 Latin quotes), and no Telugu letter is left over.
  The conversion cannot hide an accent difference.
- Not checked: B1's statement that the Nārāyaṇa pūjā has no Devanāgarī page. The cache holds none.

## Śākhā
The five headers name no śākhā, only "Recension / paddhati: Smārta, South Indian". Decided from the
page text: all seven pages print suvaḥ (never svaḥ) and the guttural-nasal praṇava, as the corpus
does. Same Taittirīya-form recitation on both sides. B1's statement holds.

## Lineage
All five headers: "Source / recension: base text `https://vignanam.org/devanagari/…-nitya-puja-vidhanam.html`
… a native accented Devanāgarī edition". stotranidhi is cited only under "Independent collation".
Lineage is vignanam. B1's class (e) holds.

## Small corrections to B1 (none changes a count)
1. 07 L591: B1 says three other pages print the corpus marks. I find 11.
2. 04 L318: B1 names two other pages with the corpus marks. I find three (pitru-tarpanam also).
3. 06 L318: "same page reading as 04 L318" is true of the pūrvāṅga page, but on 06 the deity
   (Nārāyaṇa) page also differs by the same four marks; only the Haridrā page agrees there.

DONE
