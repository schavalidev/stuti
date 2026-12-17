---
name: stuti-gita-sangraha-volume
description: Gītā Press publishes a Gītā-Saṅgraha of 25 Gītās (archive.org gita-sangraha-gitapress) — the authority for Gaṇeśa, Rāma, Uttara, Avadhūta, Yama, Nārada, Haṁsa, Bhagavatī and other minor Gītās this corpus has not written.
metadata:
  type: reference
---

Gītā Press, Gorakhpur publishes **Gītā-Saṅgraha**, a single volume collecting **25 different
Gītās**, Sanskrit with Hindi anuvāda. archive.org item `gita-sangraha-gitapress`, 675 leaves,
with a `_djvu.txt` OCR that is clean of Latin noise (634,542 Devanāgarī characters, zero Latin)
though it drops mātrās and reads the avagraha as `5` or `<`.

Its contents include Gaṇeśa Gītā, Haṁsa Gītā, Nārada Gītā, Rāma Gītā, Uttara Gītā, **Aṣṭāvakra
Gītā** (entry 22, pp. 472–536 — written to the corpus on 13 Oct 2026, see
[[stuti-ashtavakra-gita-done]]), Avadhūta Gītā, Hārīta Gītā, Yama Gītā and Bhagavatī Gītā. So
for any minor Gītā this corpus still lacks, **this volume is the Gītā Press authority and should
be reached for before concluding Gītā Press has not published the text** — the rule in
`stotras/CLAUDE.md` only permits another printed edition where Gītā Press has not.

Two things that made it usable:

- **Leaf number equals printed page number** in this item. `_scandata.xml` (242 KB, fetches fine)
  confirms it; `_page_numbers.json` stalled repeatedly and is not worth waiting for.
- **Single page images fetch cleanly** at
  `https://archive.org/download/gita-sangraha-gitapress/page/leaf<N>.jpg` and are sharp enough to
  transcribe from directly. That is how the Aṣṭāvakra Gītā's 21st prakaraṇa was read when its OCR
  proved damaged past repair and no second witness existed — see
  [[stuti-measure-what-you-cannot-read]] and [[stuti-pdfimages-not-pdftoppm]].
