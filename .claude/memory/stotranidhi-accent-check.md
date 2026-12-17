---
name: stotranidhi-accent-check
description: "S107 (5 Dec 2026) compared every accented corpus file with stotranidhi; report and tools exist, 16 vignanam-lineage files await the user's ruling."
metadata:
  node_type: memory
  type: project
  originSessionId: f2d0724d-c569-4ec6-9f7b-322ea9f56625
  modified: 2026-12-05T16:29:23.844Z
---

On 5 Dec 2026 (S107) the user said stotranidhi is to be the base for accented Vedic text ("everyone is using stotranidhi for accented texts as well so lets make it the base") and asked for a check of how close the corpus is. Check only; no corpus file was changed.

Result: of 79 accented files, 52 agree in every mark, 7 agree but for a few marks, 16 were written from vignanam.org and differ (nitya pūjās 01–14, `devi/lakshmi/06` Śrī Sūktam, `vidhi/taittiriya/04` Mahānyāsa, `vidhi/taittiriya/07`), 4 cannot take stotranidhi as base (two Mādhyandina Puruṣa Sūkta files, Vājasaneyi Pitṛ Sūkta, Ṛgveda Devī Sūkta).

stotranidhi disagrees with itself: Gāyatrī, prāṇāyāma and some abhiṣeka mantras carry different accents on different pages. A "stotranidhi base" must name the page.

Many stotranidhi pages exist in Telugu script only (both Yajurveda sandhyāvandanas, brahma-yajña, the vrata kalpas). Compare those through `bin/tel2dev.py`; its Telugu pages also write anusvāra after a svara as Latin `o`.

**Why:** saves re-surveying; the open decision is the user's.
**How to apply:** read `stotras/STOTRANIDHI_ACCENT_CHECK_2026-12-05.md` first (raw findings in `stotras/accent_check_2026-12-05/`). Tools: `bin/stotranidhi_accent_check.py` (corpus → page) and `bin/stotranidhi_accent_reverse.py` (page → corpus). Do not edit the 16 files until the user rules; [[stuti-never-merge-files]] still governs. Small certain fixes also await a go: 17 Latin-quote svaritas in `puja/vrata/04`, six missing marks in `vidhi/rigveda/01`, two short lines in `vidhi/taittiriya/01`, line 74 of `ganesha/08`, lines 420–421 of `puja/smarta/03`. Related: [[stuti-stotranidhi-quote-svarita]], [[stuti-stotranidhi-ascii-colon]], [[stuti-sakha-beats-gita-press]].
