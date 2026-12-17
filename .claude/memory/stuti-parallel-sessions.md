---
name: stuti-parallel-sessions
description: "The Stuti corpus is written by several Claude sessions at once, so file counts drift constantly and another session may already have written the text you are about to author"
metadata:
  type: project
---

The user runs **several Claude sessions against the Stuti corpus in parallel** (stated
2026-09-08: *"we are working in parallel with other sessions.. so count will keep drifting"*).

**Why it matters:** two turns in a row I stopped to trace a mismatch between
`PROJECT_TRACKING.md`'s TOTAL and `find . -name '*.txt' | wc -l`, and reported each as a finding.
Both were just another session's writes landing mid-turn. That is noise, not a discrepancy.

**How to apply:**
- Do not hand-reconcile counts and do not report drift. Run `python3 stotras/bin/recount.py`
  (`--write` to sync rows and TOTAL from disk). Only an **untracked** file — a `.txt` under no
  table row — needs raising, since it means a new genre folder appeared.
- **Check disk before authoring.** Another session may have written the same work from a
  different printed source. Where a file exists, collate your witness into it rather than
  creating a second file; a second independent edition is worth more than a duplicate. First
  real case: `devi/durga/37_durga_ashtottarashatanama_stotram.txt` (Gītā Press *Durgā
  Saptaśatī*) is the same Viśvasāra Tantra text as entry 29 of *Śatanāma Stotra Saṅgraha*.

- **Stage explicit paths when you commit, and expect your own edits to be committed by someone
  else.** On 2026-09-19, mid-audit, a parallel session committed my in-progress edits to
  `stuti-app/src/` inside its own commit ("Ship the seven texts the port had been dropping"),
  message and all. Nothing was lost, but the history now attributes those hunks to that work.
  So: `git add <each path>` rather than `-a` or `.`, check `git status` again right before
  committing, and do not be surprised when a file you edited is already in `HEAD`.

Both points are written into `CLAUDE.md` under "Parallel sessions", so prefer editing there over
re-deriving. Related: [[stuti-sourcing-authority]], [[stuti-push-needs-the-user]].
