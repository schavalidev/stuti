---
name: stuti-valmiki-ramayana-build
description: "The six remaining Vālmīki kāṇḍas COMPLETE 22 Oct 2026 (S59): GP text voted across every archive.org scan and read off page images by agents; pipeline in stotras/bin/valmiki_ramayana/; audit list open"
metadata:
  node_type: memory
  type: project
  originSessionId: 36e42421-79c4-4917-9e9d-fb7de6f77bbe
  modified: 2026-10-26T17:53:57.173Z
---

Started 3 Oct 2026 (S59), user: "use agents and run for all kandas". **COMPLETE 22 Oct 2026**:
Bāla 77, Ayodhyā 119, Araṇya 75, Kiṣkindhā 67, Yuddha 128, Uttara 111 + 2 prakṣipta (in
`valmiki_uttarakanda/prakshipta/`), all in `stotras/rama/valmiki_<kanda>kanda/`, **text only**
(deva + IAST) like the Bhāgavata; meanings still to come. Sundarakāṇḍa (68) was already done.

**Audit** (in `bin/cache/gitapress_ramayana/work/AUDIT_LIST.txt`, git-ignored, so also in commit
messages and each file's recension note): the fuse-dropped sargas typed from the page alone —
**Ayodhyā 50 (vv.28–51), 101 and 102 were given their independent second reading 26 Oct 2026 (S59)
and CLEARED**: each re-read off the gp1 page images (leaves 384–386, 519–521) transcribe-first by a
fresh agent, all verses confirmed akṣara-for-akṣara, 0 discrepancies, so no file changed. Yuddha 87's
heading/colophon ordinal misprint ससाशीतितमः was corrected to सप्ताशीतितमः on the user's ruling 26 Oct
2026 (commit d9863cf; note records the departure). **All text-build audit items are now closed.**
Scattered in-file misprints kept faithful (दीस-for-दीप्त etc.) remain as printed unless the user rules
otherwise. The whole corpus is also now glossed+audited in en/tel/hi — see [[stuti-gloss-pass]].

**The fuse-drop bug** (worth knowing if this pipeline is reused): `fuse.py`'s alignment follows a
digital witness; where that witness divides a kāṇḍa differently from the print, GP lines with no
anchor get zero fused rows and vanish. Detect by scanning fused rows per leaf for zero-row content
leaves, cross-checked against the per-sarga count vs ebook in `qa.py`. Recover by reading the page
images directly.

**Why it is built this way:** asked to "check internet" for a clean Gītā Press text, I found none:
no born-digital GP Sanskrit exists (the `wg966` / code-77 PDFs are the Hindi-only ebook; the other
"Text PDF" items are scans). So GP is established from **10–11 independent scans per volume**,
voted, and every line the scans do not settle is **read blind off a page crop by an agent**, then
adjudicated against the page.

**How to apply:**
- Read `stotras/bin/valmiki_ramayana/README.md` (pipeline section, "S59") first. Run tools with
  `stotras/bin/.venv/bin/python` (rapidfuzz, Pillow). Caches are in `bin/cache/gitapress_ramayana/`.
- `remaining.py <kanda>` lists sargas without a written file → args for the workflow script
  (copy of `valmiki_batch.js`; reader → `merge.py` → adjudicator → `write_sarga.py`).
- `qa.py <kanda>` after each batch: duplicate lines across adjacent sargas (the machine's sarga cut
  can be off by a verse), counts vs ebook, spot-check disagreement rate.
- The IITK and sa.wikisource **Uttarakāṇḍa is the critical edition**, not the vulgate; there the
  skeleton is GP's own best scan and confirmation needs three scans.
- The GP ebook numbers sargas wrongly in places (Uttara 65/66 swapped, 101 printed 102): number by
  position.
- Pilot cost ≈ 240k tokens per sarga with single crops; sheets of 8 crops cut the reader's share.
- Open question for the user: GP prints ॐ before Bāla 1.1; kept as printed.

Related: [[stuti-valmiki-sundarakanda-sources]], [[stuti-ramayana-critical-edition]],
[[stuti-agents-read-with-the-crib-open]], [[workflow-resume-is-session-bound]], [[stuti-bhagavata-sources]].
