---
name: stuti-two-text-lineages
description: The 75 bundled app texts and the 2,015 corpus texts are two separate lineages with different readings; they cannot be matched by script, and the user ruled on 31 Oct 2026 to leave both in place.
metadata:
  type: project
---

Stuti holds the same hymns twice. The ~75 texts compiled into the app live in
`design_handoff_stuti/app/stuti-text-*.js` (ported to `stuti-app/src/stuti-text-*.ts`);
the 2,015 corpus texts live in `stotras/**/*.txt` and are served from corpus.stutiapp.com.
They are separate sourcing lineages and they have drifted.

**Why:** the bundled set exists so common texts open offline on first launch, before the
app has fetched anything. That delivery split is sound. The duplication of *authoring* is
not, and it is invisible until two copies of one hymn disagree.

**How to apply:** when a question is about what a reader sees, first establish which copy
they are looking at — the answer can differ. Mahiṣāsuramardinī is `stotras/devi/main/01`
and also `stuti-text-devi.js`, and they differ: corpus `कल्मषमोषिणि`/`घोररते` against the
bundled `किल्बिषमोषिणि`/`घोषरते`, and the corpus drops an avagraha the bundled copy keeps.
Compound hyphens were added to 61 bundled texts on 27 Oct 2026 and exist nowhere in the
corpus — see [[stuti-corpus-delivery-state]].

**The two sets cannot be matched by script.** Title matching and opening-line matching were
both tried on 31 Oct 2026 and both returned false misses, disagreeing with each other:
titles differ by sandhi (`Gaṇapati Atharvaśīrṣa` is `Śrī Gaṇapatyatharvaśīrṣopaniṣat` in the
corpus), dhyāna verses are present in one copy and not the other, and readings differ.
Pairing them is a text-by-text reconciliation, not a lookup.

**The user ruled on 31 Oct 2026 to leave both in place.** Generating the bundled set from
the corpus and deleting the hand-authored copies was discussed and declined for now: it
reopens the text layer of the project nearest launch, nothing on LAUNCH_CHECKLIST.md needs
it, and some bundled texts would have to be authored into the corpus first. Do not start it
unasked. If it is revived, the first step is an audit pairing the 75 against the corpus with
the corpus untouched — never a deletion.
