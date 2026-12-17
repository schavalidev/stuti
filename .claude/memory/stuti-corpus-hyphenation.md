---
name: stuti-corpus-hyphenation
description: The whole Sanskrit corpus carries compound hyphens since 31 Oct 2026, decided once per word and checked by a verify pass; how it was done, how to undo it, and what is still open.
metadata:
  type: project
---

On 31 Oct 2026 the user had the corpus's Sanskrit compounds hyphenated, as the bundled
app texts are — `महिषासुर-मर्दिनि`, `शिति-कण्ठ-कुटुम्बिनि` — so a reciter sees where a long
word breaks. Prefixes stacked on a standalone word are split too (`शिरोधि-निवासिनि`), the user's
ruling of 27 Oct; a single prefix stays attached; a vowel-merged join stays solid.

**State:** DONE for the whole Sanskrit corpus, 31 Oct 2026 (commits `40fcdc1` stotra wave, then
the final one on top): 1,418 files, 284,908 IAST hyphens, 162,200 Devanāgarī, 145,271 word
decisions in `stotras/hyphenation/decisions.tsv`. A verify pass read every stotra-wave decision;
its 701 disputes went to three blind judges, who overturned 628 (`corrections.tsv`). The epic
wave's 76,790 hyphenated words were NOT given the same second reading — the deadline — so a
verify pass over the `e*` batches is the open follow-up. Telugu, Tamil, Hindi, Awadhi, Braj texts
and accented Vedic lines are excluded by design (`hyphenation/inventory.py`), as the user ruled.
Telugu-script verse is generated from the Devanāgarī at read time, so it carries the hyphens.

**How:** `hyphenation/inventory.py` → batches → agents decide words (one decision per distinct
word, corpus-wide) → `hyphenation/merge.py` validates (every word answered, hyphens only) and
builds an analysis → `bin/hyphenate.py apply` projects onto deva/iast with a ledger. The
decider brief that worked (Opus 5.5, effort high, 750-word batches, no repo exploration, ~9 min
a batch, 64 agents at once) is in the workflow script `hyphenate-wave-*.js`. The slow trial
(32 min a batch) was the agents reading the pilot and grepping the corpus — forbid that.

**Undo:** `git checkout corpus-before-hyphens -- stotras` restores everything, or
`bin/hyphenate.py undo stotras/hyphenation/analysis_core_c_e.ledger.json --write` takes back
exactly what was added (proved: the texts came back byte-identical to commit 4edfd9c) and leaves
the ~3,600 author-placed hyphens in vidhi/pūjā alone. The merge skips any line that already has
a hyphen, so to change decisions: undo with the ledger first, edit decisions/corrections,
re-merge, re-apply — never apply on top.

**Open:** verify pass over the epic wave (`work/verify/` has none for `e*`); the corpus upload,
Netlify deploy and APK (the user said leave the upload for now); the Satyanārāyaṇa vrata source
runs words together without spaces (found by the agents, left alone). A Fable-vs-Opus bake-off on
240 words settled the model: judges gave Opus 8, Fable 2 — use Opus 5.5 for this work.
`corpus_lint.py` was taught to ignore hyphens before its nasal rule.
