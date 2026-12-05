# V-C2 — independent check of findings/C2.md

Scratch: /private/tmp/claude-501/s/906886173119/scratchpad/V-C2/ (rederive.py, allrun.py — my own code, not C2's). No corpus file or shared tool was edited.

### vidhi/taittiriya/04_mahanyasa_vidhi.txt

Verdict of C2 ("different lineage, vignanam; 423 of 510 agree; 45 accent-only lines; 34 word lines"): STANDS, with one line reclassified and three small undercounts.

1. Lineage. The header's `Source / recension` names vignanam.org as the base text and a Mysore 2007 print as the collation. The header does not mention stotranidhi at all.

2. Shared tool rerun (21 pages, fixed tool): 510 accented lines · same 246, accent 12, text 245, absent 7 · page marks 6016. Identical to C2's shared-tool line.

3. C2's levelled count (423 same). My own all-lines run with lighter levelling (class nasal to anusvāra only): 383 lines identical on the line's own part, 385 on any part. A further 39 lines differ on the own part only in letters, with no mark difference; a seeded sample of 10 of these (seed 906886: L316 455 589 777 994 1170 1246 1534 2785 2867) were all doubled sibilant against visarga, or an avagraha. 383 + 39 = 422. C2's 423 holds within a line or two.

4. Could C2's levelling hide an accent difference? No. Its `level_nasals` rewrites only letters (candrabindu, virāma nasals, doubled sibilant, `ग्ं`, `द्ध`, avagraha, `थ्स`, `फ्स`) and never deletes or moves U+0951, U+0952 or U+1CDA. Its fault runs the other way: the plain replace of `ग्ं` fails when an accent sits on it, so an accent-only line becomes a "words" line (L2740 below). Independent proof: every line where my run finds a mark difference on its own part (68 lines) is mentioned in C2. C2's copy lacks the two later fixes to the shared tool; neither changes a count here.
   One caution. C2's main run takes the first identical hit on any of the 21 parts. The page prints some passages more than once with different marks, so two lines pass on another part and differ on their own: L701 (part 4 differs, part 20 agrees) and L926 (part 5 has the two marks the other way round; 50 other printings agree). C2 found and listed both.

5. Class (b), accent only. Re-derived all 45 lines plus L701 and L926, from the corpus line and the cached page with code points. All are real mark differences against the accented printing on the page. Raw page checked for the line-final cases (L660, L673, L2754, L2927, L2206 bracket). Not judged which side is right. Note: at L441 and L2927 the corpus ends the line where the page runs on, so the differing mark sits on the last akṣara.

6. REFUTED as class (c): L2740. Raw page part 13 line 117 has the same words and the same `ग्ं` spelling. The only difference is two corpus marks, U+0951 and U+0952, one on each `ग्ं`; the page has neither. It is class (b). So accent-only is 48 places (46 lines, plus L701 and L926), and class (c) is 33 lines, not 34.

7. Undercount in C2's "14 word lines that differ in accent as well": L762, L2435 and L2487 also have mark differences (C2's own bullets for L762 and L2487 show them). So 17, not 14.

8. Class (c), words. Read with code points: L140 (U+0903 after the dative, page has none), L424, L852, L2316, L2487 (anusvāra one akṣara out of place), L1023 (visarga missing), L135, L761, L762, L1076, L2081, L926 (rubric not on the page), and in the Śivasaṅkalpa L2250 2303 2315 2396 2421 2435 2447. All real. The other 14 (c) lines were not read one by one; my all-lines run finds a letter-level difference or no match on each.

9. Class (d), header claims. The header does say them. Note 5: "Two word-level differences in 7.1 are shown in round brackets in the line itself" (L2302, L2499; the page has the bracketed reading in both). Note 4: "Verse 13 is shorter in the book" (L2381; the page stops where the book does). L2499 also has a mark difference outside the bracket (corpus U+0952, page none) that the header does not record; C2 counts it among its "accent as well" lines.
   L424: the header lists this word among seven corrections applied. L424 still prints the uncorrected form (U+092C before U+0919); L2525 prints the corrected form. C2 is right.

10. Śākhā. Parts 1, 4, 8–13 and 20 cite `तै.सं.`, `तै.ब्रा.` and `तै.आ.` loci, and the eight loci of the direction mantras on parts 8–9 are the same ones the file header lists from its base. The pages write `ग्ं`/`ग्ग्`, `थ्स` and `सुवः`. Same śākhā, same rite. One thing to weigh: part 13 cites its verses to `शु.य.वे.३४` and `ऋ.वे.खि.४-११`. The file header also gives a Ṛgveda-khila locus for this hymn. So the Śivasaṅkalpa is a khila hymn on both sides, the page prints another reading of it, and 16 of the accent-only lines (15 in C2, plus L2740) and 19 of the word lines are in that one section.

DONE
