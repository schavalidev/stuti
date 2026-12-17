---
name: stuti-vignanam-rigveda-trap
description: "vignanam's Taittirīya pages are sound accented Devanāgarī, but its Ṛgvedic pages are machine-converted from Aufrecht IAST and print broken akṣaras — never take Ṛgvedic marking from it."
metadata: 
  node_type: memory
  type: reference
  originSessionId: 039acea9-ad80-48da-8bf5-95a05b8eb970
  modified: 2026-09-13T19:20:37.908Z
---

**vignanam.org is two different things depending on the page, and only one half is usable.**

- **Its Taittirīya pages are a genuine accented Devanāgarī source.** `devanagari/shiva-panchamruta-snanam.html`
  carries 1,108 accent marks and holds the seven bath mantras — `āpyāyasva`, `dadhikrāvṇo`,
  `śukram asi`, `madhu vātā`, `svāduḥ pavasva`, `yāḥ phalinīḥ`, `āpo hi ṣṭhā` — in order, at the
  same seven services of a Śiva pūjā, which makes it an exact fit for any pañcāmṛta-snāna in
  `puja/smarta/`. This is the same site the corpus already uses for the Mahānyāsa and the
  Mantrapuṣpam.
- **Its Ṛgvedic pages are machine-converted from the Aufrecht IAST and are corrupt.**
  `devanagari/rigvediya-pancha-rudram.html` prints `कद्रु॒द्राय॒ प्रच्᳚एतसे मी॒ल्​हुष्ट्॑अमाय` — consonant
  plus virāma plus an independent vowel, where the text is `प्रचे॑तसे मी॒ळ्हुष्ट॑माय`. The akṣaras
  are broken because the separated combining marks of the source were transliterated blind.
  **Never take Ṛgvedic Devanāgarī marking from it.** Use sa.wikisource instead.

**Reaching sa.wikisource's Ṛgveda**: `titles=ऋग्वेदः सूक्तं १.४३` returns "page doesn't exist"
even though the page is there. Use `list=search` to get the **pageid**, then
`prop=revisions&rvslots=main&pageids=<id>`. Sūkta 1.43 is pageid 635 and 1.164 is pageid 755.

**Its sitemap needs care too:** `vignanam.org/sitemap.xml` has 27,096 relative-path locs with
newlines inside each `<loc>`, so a `<loc>(.*?)</loc>` regex without `re.S` returns zero and reads
as "the site has nothing". 1,349 of them are under `devanagari/`.

Related: [[stuti-vignanam-accented-devanagari]], [[stuti-suktas-carry-accent]],
[[stuti-lift-accented-text-dont-type]], [[stuti-ramayana-critical-edition]].
