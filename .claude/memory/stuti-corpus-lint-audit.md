---
name: stuti-corpus-lint-audit
description: "bin/corpus_lint.py is the whole-corpus mechanical check (run after authoring); the S75 audit report lists ~150 text faults awaiting the user's ruling on who fixes them."
metadata:
  node_type: memory
  type: project
  originSessionId: d739e6b9-c477-4b37-ac2d-6173a90664c6
  modified: 2026-10-16T19:03:39.642Z
---

On 17 Oct 2026 (S75) the whole corpus was linted with the new `stotras/bin/corpus_lint.py`
(read-only, 15 s). Report: `stotras/CORPUS_AUDIT_2026-10-17.md`.

**Why:** correctness by collation was done per file; nobody had checked the mechanical layer
across all 1,830 files. Two findings matter most: (1) `reader_view.parse()` was handing the
reader the recension note inside the last verse's `hi:` field in 509 files — fixed in the parser,
no corpus file touched; (2) 183 files carry sourcing talk inside `en`/`tel`/`hi`/`vidhi`, which
the header-only leak gate never saw — not fixed.

**How to apply:** run `python3 stotras/bin/corpus_lint.py` after any batch of authoring; `high`
should be zero on a new file. The user ruled on 17 Oct 2026 to apply the mechanical classes, and
S75 did: 124 replacements in 74 files, listed in the report's §7. Still open, in the report:
33 Devanāgarī/IAST disagreements needing a witness (§2b-W), the Lakṣmī Gadyam ellipsis and the
visual-order Tamil file (§1c, §2d), sourcing inside translation fields in 183 files (§1b), and
markdown in reader fields (§1d). The no-rewrite rule ([[stuti-never-merge-files]]) still holds for
anything beyond a mechanical, one-word, witness-free fix. Related: [[stuti-reader-never-sees-sources]].
