---
name: stuti-audit-s106
description: "The 5 Dec 2026 corpus audit — where the report and evidence live, what it found, and that its second-reader pass never ran."
metadata:
  node_type: memory
  type: project
  originSessionId: 80f8385e-93c8-48b3-9221-ed50569e9de6
  modified: 2026-12-05T16:46:33.608Z
---

The whole-corpus audit of 5 December 2026 (S106) is reported at
`stotras/CORPUS_AUDIT_2026-12-05.md`, with its evidence and re-run scripts in
`stotras/audit_s106/`. Its five open rulings are also in `LAUNCH_CHECKLIST.md`
(see [[launch-checklist]]). **Read those rather than re-surveying.**

**What it did:** the lint and header checks over all 2,144 files; a machine collation of all
593 files citing a stotranidhi page against that page, letters only (12,245 verses identical,
714 places differing, and of 390 ruled: 186 faults on stotranidhi's pages against 14 in the
corpus — the site is the weaker witness, as [[stuti-sourcing-authority]] says); 28 agents
reading a stratified ~5% sample closely (142 files, 3,023 units); 16 agents ruling on the
lint's high findings.

**What it found:** a thin, even scatter of one-letter slips in the Devanāgarī, with the IAST
beside it slipping the same way because it was copied rather than generated. 27 are certain
with no witness needed. Two larger faults: the Tamil of `devi/goda/04_naacciyar_tirumozhi.txt`
is broken in all 143 units, and passage 10 of `devi/lakshmi/18_lakshmi_gadyam.txt` has an
English placeholder for its middle.

**The gap to close:** the second-reader (refutation) pass never ran — the Fable limit was
reached at the 10:30 pm stop and all 28 agents failed without starting. So §2's 161 serious
findings are each one reader's judgement; on an earlier pass of this kind a second reader
overturned about one in ten. Re-run it from `audit_s106/` before acting on anything in §2
not marked certain. Nothing was edited, per [[stuti-never-merge-files]].

**Method worth reusing:** the collation is cheap and strong — `stn_fetch.py` pulls the page
each header cites, `stn_collate.py` strips spaces, hyphens, accents, punctuation and levels
the nasals, so only letters are weighed. Every agent finding carries a quote checked by
machine against the file, which throws out hallucinated findings before they reach the report.
