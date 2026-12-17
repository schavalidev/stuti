---
name: stuti-header-numbers-are-claims
description: Every count and every "corrected here" in a file header is a claim about the built output and must be verified against it after the build.
metadata:
  type: feedback
---

A header written before the build is a set of predictions. Read every number back off the
finished file before calling the file done.

**Why:** this has now gone wrong twice in a row. In `24_anaghashtami_vrata_kalpam.txt` a
`vidhi:` note said a slip was "corrected here" when the repair was never in the pipeline. In
`26_sravana_mangalagauri_vrata_kalpam.txt` the header claimed 52 units, 62 accent marks and
six repaired ASCII colons; the build gave 55 units, 75 marks and zero repaired colons — the
colons on that page turned out to be ordinary punctuation, so the whole claim was wrong rather
than merely miscounted. None of this is caught by a field-completeness check or by
`reader_view.py --audit`, because the file is well formed either way.

**How to apply:** after the last build, recount from the output file — units, accent marks,
each repair class — and correct the header. Count accent marks in the **units only**: a header
that quotes accented text inflates a whole-file count. For any note saying something was
corrected, grep the output for the corrected reading. Section unit ranges shift whenever a unit
is split, so recompute them from the unit delimiters rather than from the plan.
Related: [[stuti-lift-accented-text-dont-type]], [[stuti-parallel-sessions]].
