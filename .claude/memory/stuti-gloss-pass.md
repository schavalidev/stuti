---
name: stuti-gloss-pass
description: "How the Bhāgavata/Vālmīki meanings pass is run: bin/bhagavata/add_meanings.py plus a written brief handed to parallel agents; DONE 26 Oct 2026 — all 335 Bhāgavata adhyāyas and the whole corpus; the Vālmīki Rāmāyaṇa is done."
metadata:
  node_type: memory
  type: project
  originSessionId: 36e42421-79c4-4917-9e9d-fb7de6f77bbe
  modified: 2026-11-14T16:31:37.970Z
---

The user asked on 22 Oct 2026 (S78) to "gloss all the unglossed corpus" — add `en:`, `tel:`,
`hi:` to every verse unit that has only `deva:` and `iast:`. Measured scope at the start: 26,441
units in 681 files (Bhāgavata 14,339 and the five Vālmīki kāṇḍas 12,102). The ~79 other flagged
units are `names` tables that carry their glosses in their own columns and are not work.

**How it is run.** `stotras/bin/bhagavata/add_meanings.py <file> <meanings.json>` is the engine:
it refuses a file that already carries meanings, requires a meaning for every unit including the
colophon, holds each field to one line, verifies the Devanāgarī and IAST come out byte for byte
apart from declared `edits`, and rewrites the note's pending clause. `stotras/bin/unglossed.py`
says what is left, so a later run resumes instead of re-surveying.

**The user authorised parallel agents** for throughput on 22 Oct. Give each agent two or three
adhyāyas and the written brief (kept in the session scratchpad as `GLOSS_BRIEF.md`; rewrite it
from this memory if lost). The brief must carry: the register rules, the edit discipline (extract
every old string from the file by machine, never type it; confirm against GRETIL first), and the
measured test for broken words — **a virāma join is what the script requires and never a defect,
while a vowel or visarga standing directly against the next consonant is a space the layer lost,
and a word with its own case ending cannot begin a compound.** Agents must run no git command;
the parent commits, naming paths explicitly, because other sessions in this checkout commit with
`git add -A` and will otherwise sweep half-finished files into unrelated commits.

**DONE 26 Oct 2026 (S78): the whole corpus is glossed.** All 335 Bhāgavata adhyāyas carry en/tel/hi
on all 14,434 units, and `bin/unglossed.py` returns 0 units in 0 files for the entire corpus — the
Vālmīki Rāmāyaṇa included (finished by a separate session on 23 Oct). 332 words the print's text
layer had broken were put right along the way, every one confirmed against GRETIL first.

**Throughput actually measured, 23–24 Oct:** 143 files glossed and audited in a day across eight
batches of 14 to 28 files, which took the weekly meter from 29% to 98%. So **a file costs about
half a point of the weekly allowance**, and a 28-file batch (56 agents) runs clean in roughly an
hour. Batches of 28 are the better unit: same cost per file, half the banking overhead.

**The weekly allowance is account-wide, so do not attribute its movement to your own batches.**
On 23 Oct the meter went 29% to 78% while this session ran two 16-file batches — but another
session was glossing the whole Vālmīki Rāmāyaṇa (188 files) on the same account in that window, and
the third batch here, 14 files and 28 agents, moved it only 78% to 81%. So **a 14-file batch costs
roughly 3 points**, not the 25 first inferred, and a week holds far more than the 64 files that
inference implied. Read `mcp__ccd_session_mgmt__get_usage` before and after a batch if you want
the real cost, and check [[stuti-parallel-sessions]] before blaming your own run.

**The Fable weekly limit is its own, and far smaller than the all-models one (measured 14 Nov
2026, S99).** About twenty gloss, audit and hyphenation agents inheriting Fable took "Weekly ·
Fable" from 23% to 100% while "Weekly · all models" went only 25% to 66%, and eight agents died
mid-file. Run agent batches with `model: "opus"` set explicitly, and read `get_usage` first.
add_meanings.py writes only at the end, so a killed glosser leaves the file untouched; its part
files in the scratchpad can be handed to a fresh agent as a draft it must re-read.

Batch size is not the problem: 32 agents ran clean twice. The five-hour window is the lesser risk
and is survivable — when it killed 4 audits mid-run, relaunching the same script with
`resumeFromRunId` replayed the 28 finished agents from cache and re-ran only the 4, for a fifth of
the cost. Bank and commit each batch before starting the next.

**One trap in launching the workflow:** `args` must be a real JSON object. A missing closing
brace made it arrive as a *string*, `args.files` was undefined, and the run finished in 11 ms with
0 agents and no error. Check the agent count in the result before believing a fast, clean finish.

**The audit stage is worth its cost.** One agent per file glosses; a second, independent agent
audits it against the pre-pass commit (`git show <base>:<file>`), checks the three languages say
the same thing at the same length, and reads four units against the Devanāgarī and GRETIL. Over the 49 files that have had one it found an English sentence stopping mid-clause, a malformed Telugu
accusative, two Hindi lines naming a person the verse does not name, a gloss that gave the
wife what the verse says of her husband, and at 9.4.69 a line in all three languages that sent
Durvāsā back to whomever the weapon came from, which is to himself, where the verse sends him to
the king he had attacked. Telugu case endings are its most frequent catch; మిగిలినదిని for
మిగిలినదానిని has now appeared in two separate batches. The workflow script is saved and resumes by runId.

**A corpus-wide doubt the audit turned up:** every Bhāgavata file's header states how many of
its verses agree with GRETIL "once spacing and the spelling of nasals are set aside", and in 7.8
that tally is wrong under its own criterion (37 agree, the note says 30). The number comes from
the 1 Oct text-only build, so the same doubt hangs over all 335 headers. It wants a sweep that
recomputes each tally and rewrites it. See [[stuti-header-numbers-are-claims]].

**Open for the user:** at 3.30.23 the print reads तमसा and GRETIL तरसा — a difference of sense,
not spelling; the print stands unbracketed and the file's note says so. Also still open from the
first run: the two intrusive half-lines at 1.11.32.

**Vālmīki gloss, separate tooling in `bin/valmiki_ramayana/` (S59, to 23 Oct 2026).** Not
add_meanings.py — it uses `gloss_merge.py <kanda> <sid>` (agent writes `work/<kanda>/<sid>.gloss.json`,
the script inserts en/tel/hi and refuses if any deva/iast line changes) and, for the audit, a second
independent agent writes `<sid>.audit.json` of corrections and runs `gloss_fix.py <kanda> <sid>`
(replaces only the flagged meaning lines, same text-safety guard). The audited two-stage pipeline is
`valmiki_gloss2.js` (phases Gloss → Audit; pass `toGloss` = sids still needing stage-1, omit it to
audit-only). The gloss-only `valmiki_gloss.js` is the earlier single-agent version. sid = the FILE's
leading number (print sarga no.), from `unglossed.py --all`.

**DONE 23 Oct 2026 (S59): the whole Vālmīki Rāmāyaṇa is glossed.** All seven kāṇḍas (645 regular
sargas + the 2 Uttara prakṣipta) carry en/tel/hi, each glossed and audited by a second independent
agent via `valmiki_gloss2.js`. The prakṣipta pair was done with the Agent tool directly (the workflow's
`ls ${folder}/${sid}_*.txt` prompt misses the `prakshipta/` subfolder; gloss_merge/gloss_fix DO handle
it via sid "01"/"02"). The stale "meanings are still to be added" clause was struck from all 579
recension notes that carried it (scratchpad `strike_meanings_clause.py`, editorial field only, one note
line per file, verse text untouched). unglossed.py returns 0 for every kāṇḍa. Committed through 461f93a.
NOTE on the ok-check false-negative: valmiki_gloss2.js's `failed`/`audited` arrays under-report because
agents don't echo "FIXED"/"no corrections" verbatim; TRUST DISK (unglossed.py + git numstat deletions),
not the workflow summary. Bāla/Ayodhyā/Araṇya/Kiṣkindhā (glossed single-agent before the auditor) got their dedicated
audit-only pass 26 Oct 2026 (S59), `toGloss:[]` over every sarga: all 338 auditors completed with
zero limit failures; corrections — Bāla 8 lines/6 sargas, Kiṣkindhā 5/5, Araṇya 22/11, Ayodhyā
13/13 — all meaning-line only (verse text untouched), committed through a8b4d7f. **So every one of
the seven kāṇḍas is now glossed AND independently audited.** Text-build audit items (AUDIT_LIST.txt:
Ayodhyā 50/101/102, Yuddha 87 misprinted ordinal) are a separate matter and still open.

**A three-stage script for the Uddhava Gītā** is written at
`<scratchpad>/gloss_uddhava_3stage.js`: gloss, audit, then a third reader who construes each
doctrinal verse independently and must say what settles it before changing a gloss. Pass
`{files: [...]}`; pass `{files, verifyOnly: true}` to run the third stage alone over files already
glossed and audited, which is what 11.1, 11.4, 11.12 and 11.24 still want.

**The third reader is what catches a wrong doctrine, and it is worth its cost on teaching text.**
The glosser and the auditor both read the gloss before judging it, so neither sees a rendering that
is fluent, grammatical and consistent in all three languages and still commits to the wrong
doctrine. The third agent construes the verse cold, must try to refute itself, and may change
nothing without saying what settles it. Over the 42 Uddhava Gītā files it changed 6 readings and
upheld everything else. Two findings are the pattern to remember: at 11.7.48 the first line's
negation carries into the simile (waxing and waning belong to the moon's phases, not the moon), and
a gloss that drops it leaves a bare resemblance; and at 11.24.15 **the print's own sandhi settled a
reading the grammar left open** — guṇapravāha before etasmin is -aḥ + e-, so a nominative, where a
locative would have been printed guṇapravāhe 'tasmin. Read the spelling, not just the words.

**One reader is not enough, and this was measured, not assumed.** The 138 adhyāyas of skandhas
1 to 6 were glossed before the audit stage existed, by a single agent each. On 26 Oct every one of
them was given a second reader: **all 138 needed correcting, 561 corrections in total, about four
an adhyāya**, in files that read perfectly well on their own. The audit touched no Devanāgarī or
IAST and changed no unit count. Script: `<scratchpad>/audit_skandhas_1_6.js`, which takes
`{files: [{path}]}` and runs one independent reader per file.

The fault families, in order of how often they appeared: the malformed Telugu accusative
(పరమైనదిని for పరమైన దానిని), 33 lines in skandhas 1 to 3 alone; Hindi perfective transitives
missing ने, and ने carried on into a following intransitive; a Telugu or Hindi word that does not
mean what the verse means; a Sanskrit term left untranslated in one language where the other two
render it; a name supplied that the verse withholds; the vocative aṅga read as a name; a
measurement rounded or converted. **A fault found late is systematic in everything glossed before
it was known** — that is the lesson. When a new fault turns up, sweep the files already done.

See [[stuti-bhagavata-sources]], [[stuti-parallel-sessions]], [[stuti-header-numbers-are-claims]],
[[workflow-resume-is-session-bound]], [[stuti-agents-read-with-the-crib-open]], [[stuti-valmiki-ramayana-build]].
