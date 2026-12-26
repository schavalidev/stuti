---
name: stuti-mahabharata-build
description: "Mahābhārata: text 2,109 adhyāya files (S117, 26 Dec 2026); en/tel meanings pass STARTED S117 via workflows, saved in bin/mahabharata/meanings/ and merged by write_files.py; read bin/mahabharata/GLOSS_BRIEF.md first"
metadata:
  node_type: memory
  type: project
  originSessionId: a93ba669-d1a4-40f7-90ad-b27dfbaa8d94
  modified: 2026-12-26T14:51:54.178Z
---

The user asked on 26 Dec 2026 (S117) for the Mahābhārata to be done "end to end and very thoroughly", with as many agents as possible. GP is the base ("gita press is authentic"). GRETIL Poona is a witness only and has not been collated yet.

**Text.** There are 2,109 files in `stotras/mahabharata/`, about 83.6k numbered verses. `hi` is GP's Hindi.

The pipeline is in `stotras/bin/mahabharata/`, with cache in `bin/cache/gitapress_mahabharata/`. It runs in this order:
1. `chanakya.py` (vols 2/3/5/6) or `decode.py` (vols 1/4) → `v<N>.jsonl`
2. `structure.py v<N>.jsonl s<N>.json`
3. `collate_witness.py <N> --repair`
4. `apply_verdicts.py <N>`, which reads `page_verdicts.json`, 1,212 page-read verdicts
5. `rm -rf stotras/mahabharata && write_files.py`

**Never rebuild while gloss agents run**, because they read the .txt files.

**Meanings.** The rules are in `GLOSS_BRIEF.md`, and the tool is `mbh_gloss.py` (`skeleton` / `check` / `path`). Each adhyāya's meanings are saved to `bin/mahabharata/meanings/<folder>/<NNN>.json`, keyed by verse number, `none.k` and `colophon`. `write_files.py` merges them in.

Every adhyāya is glossed by one agent and then checked by a second.

The workflow scripts are in the session workflows dir:
- `mbh-gloss-folder.js` takes `{folder, names}`.
- `mbh-gloss-model.js` takes `{folder, from, to, model}`.

Use `model:'opus'`. On Fable, the Fable weekly meter went from 6% to 18% in 20 minutes.

Launched in S117: Ādi 2–233, Sabhā, Vana and Virāṭa. Ādi 1 is held back because front matter overlaps it.

**Missing verses.** The `mbh-missing-verses` workflow ran page readers over 467 missing numbers, with outcomes merged / absent / not_printed. The step that applies these at the s<N>.json stage is not yet written. Ādi 3 (119 missing) and Ādi 95 (53 missing) are prose adhyāyas.

**How to apply:** after batches finish, run `write_files.py` and `corpus_lint`, then commit `stotras/mahabharata` and `bin/mahabharata/meanings` with explicit paths. Related: [[stuti-gloss-pass]], [[workflow-resume-is-session-bound]], [[stuti-agents-read-with-the-crib-open]].
