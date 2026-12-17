---
name: stuti-never-merge-files
description: "On the Stuti corpus, never rewrite an existing file from a new witness — write a separate file, cross-reference both ways, and ask the user when the witnesses conflict"
metadata:
  type: feedback
---

On the Stuti corpus, a file that already exists is **not yours to rewrite**. When you have a better
or more authoritative witness for a text the corpus already holds, write it as its **own file** and
cross-reference the two in both directions, saying that neither supersedes the other. Where the two
disagree in a way that matters — a difference of sense, a verse present in one and not the other, a
different verse count — **stop and ask the user**. Do not adjudicate by overwriting.

**Why:** the user's words on 2026-09-08, immediately after I did the opposite: *"donot merge with
prev written .. ask in case of conflict."* I had rewritten `hanuman/02_hanuman_chalisa.txt` and
`rama/19_tulasidasa_krta_rama_stuti.txt` in place, replacing text another session had authored with
the Gītā Press recension. Both were recovered from subagent transcripts and the pairs now stand as
`hanuman/02` + `hanuman/32` and `rama/19` + `rama/27`.

The mistake was a category error, and it is worth naming precisely so it is not repeated: **"Gītā
Press is the authority" governs which reading you adopt in the file you are writing. It is not a
licence to edit somebody else's file.** See [[stuti-sourcing-authority]]. It also mattered here that
the two texts were a genuine recension difference (Sanskritised चरण/वरणौं/यश against Avadhi
चरन/बरनउँ/जसु), so the overwrite destroyed evidence rather than correcting an error — but the rule
holds even when your reading is certainly right.

**How to apply:** the rule is written into `CLAUDE.md` under "Never rewrite an existing file from a
new witness", which *replaces* the older "Parallel sessions" instruction to collate into the existing
file — prefer editing that over re-deriving this. The one permitted change to another session's file
is an **additive cross-reference**, clearly marked as added and altering not one character of the
text. That exception does not stretch to fixing defects you notice in passing (a dropped daṇḍa, a
non-house IAST convention): report those, leave them. Related: [[stuti-parallel-sessions]].
