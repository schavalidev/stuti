---
name: stuti-valmiki-sundarakanda-sources
description: "Source ladder for Vālmīki's Sanskrit Sundarakāṇḍa in the Stuti corpus — which Gītā Press scan is readable, why GRETIL's Southern file does not carry it, and where the cached 68-sarga collation lives"
metadata:
  type: project
---

The Sanskrit **Vālmīki Sundarakāṇḍa** lives in `stotras/rama/valmiki_sundarakanda/`, opened
2026-09-12. It is **not** `stotras/rama/sundarkand/`, which is Tulsīdās's Awadhi Sundarkāṇḍ from
the Rāmcaritmānas. Two poets, two languages, one story. Never collate one against the other.

**Why:** the sourcing for this kāṇḍa took most of a session to settle and two of the findings are
dead ends that look like live options. Repeating them costs hours.

**How to apply:**

- **Gītā Press, Part 2** (*Sundarakāṇḍa to Uttarakāṇḍa*, archive.org item
  `WTRU_srimad-valmiki-ramayana-of-maharshi-valmiki-with-hindi-trans.-part-2-sundara-khn`) has a
  real `_djvu.txt` OCR and is the authority for readings. The OCR is **not clean**, so it settles a
  word and is never transcribed from; a reading that cannot be read without doubt goes in the
  `Recension note`, not into the verse. Its Sundarakāṇḍa spans lines 1340–22740 of that file.
- **The 1975 *Sundara Kāṇḍa Mūlamātram*** (`gzjz_shrimad-valmikiya-ramayanasya-sundara-kandam-mula-matram-by-valmiki-sanskri`)
  is a trap. Its `_text.pdf` looks like a text-layer PDF but the font is `GlyphLessFont` — zero
  recoverable characters, unlike the Chanakya-encoded Rāmcaritmānas PDF. Its **page images are
  legible** and are the thing to read when a reading must be settled. See
  [[stuti-sourcing-authority]] for the general rule about running `pdffonts` first.
- **GRETIL does not carry this kāṇḍa.** `sa_vAlmIki-rAmAyaNa-southern-2` is named for the Southern
  recension but its file is the **Ayodhyākāṇḍa**. Check the content, not the filename.
  `valmiki.iitk.ac.in` did not resolve at all.
- **The independent witness that does work** is valmikiramayan.net as served at
  `sanskritdocuments.org/sites/valmikiramayan/sundara/sarga<N>/sundarasans<N>.htm` — Southern
  lineage, one page per sarga, plain GET.

**The collation is cached — read it before re-fetching.** `stotras/bin/valmiki_sundarakanda/`
holds the eleven pipeline scripts and `collation_cache.json`, covering **all 68 sargas / 2,824
verse units**: titles, verse units, and every half-line's matched Gītā Press and Southern readings
with word-level differences already sorted into real variants and OCR damage.

Two things that bite when comparing these witnesses. The three group the paired half-lines
differently, so **unit counts differ by a few per sarga and that is not a text difference** —
number sequentially by position and say what each witness counted. And normalising must fold
anusvāra against the conjunct nasals (`संकाश` vs `सङ्काश`) or clean agreement reads as divergence.

Related: [[stuti-never-merge-files]], [[stuti-variant-bracket-audit]], [[stuti-header-numbers-are-claims]].
