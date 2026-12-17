---
name: stuti-variant-bracket-audit
description: The near-duplicate sweep is written and has run (bin/variant_sweep.py, 2026-09-19); nine candidate pairs await the user's go, which waits on sourcing finishing.
metadata:
  type: project
---

The corpus-wide sweep for files holding the same text in a few different words —
which under the 2026-09-12 bracket rule belong in one file with the other reading
in round brackets — is written as `stotras/bin/variant_sweep.py` and was run on
2026-09-19. Its findings are in `stotras/VARIANT_BRACKET_SWEEP_2026-09-19.md`.
**Still pending: the merges themselves**, which wait on sourcing finishing and on
the user saying go, since each one retires a file.

**Why:** a merge retires a file, which is the "ask on conflict" case in CLAUDE.md,
so the detection and the decision are deliberately separate steps.

**How to apply:** rerun `python3 bin/variant_sweep.py [min-similarity]` from
`stotras/` after any large authoring round — it reads only. **Nine pairs stand as of 3 Oct 2026**, the four long-known ones —
Aparājitā Stotra against Tantrokta Devī Sūktam, Kārtikeyāṣṭakam against
Ṣaḍānanāṣṭakam, the two Prajñāvivardhana files, the two Durgā
aṣṭottaraśatanāma prints — plus the two Kanakadhārā files, Aparādha
Kṣamāpaṇa against Kṣamā Prārthanā, Tantrokta Rātri Sūktam against Mahākālī
Stotram, and two the Bhāgavata created by laying the whole text down:
`krishna/15` against `vishnu/bhagavata/1040` (Akrūra's hymn) and `krishna/12`
against `vishnu/bhagavata/1031` (Gopī Gīta). The last two are cross-reference
decisions, not merges — a chapter of the Bhāgavata is not a stotra file. **The pair previously recorded here as the known
candidate — `rama/19` and `rama/27` — is not one**: the Gītā Press file is half
as long again and the overlapping differences are the tatsama-tadbhava
correspondence, the same reason the two Hanumān Cālīsā files stay apart. Leave
the older `variant:` field in the four sahasranāma files and `devi/varahi/12`
alone. Related: [[stuti-never-merge-files]], [[stuti-vernacular-language-split]].
