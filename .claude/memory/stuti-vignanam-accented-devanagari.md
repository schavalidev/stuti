---
name: stuti-vignanam-accented-devanagari
description: vignanam.org does carry accented Devanāgarī Vedic text — 80 Taittirīya pāṭha pages reachable via its sitemap — which corrects the CLAUDE.md note saying its accent could not be confirmed.
metadata: 
  node_type: memory
  type: reference
  originSessionId: d27753ff-1db6-4f8f-bfa8-e4d331626ef5
  modified: 2026-09-12T10:13:57.979Z
---

`CLAUDE.md`'s svara section says "vignanam.org was checked and could not be confirmed to carry
accent." That is out of date. Verified live on 2026-09-12: vignanam has **80 accented Devanāgarī
Kṛṣṇa-Yajurveda pāṭha pages** — 42 Taittirīya Saṁhitā, 28 Brāhmaṇa, 10 Āraṇyaka — totalling
2,473,437 Devanāgarī characters, richly marked, and labelled on the page "शुद्ध देवनागरी with the
right anusvaras marked."

How to reach them, because guessing slugs fails:

- `https://vignanam.org/sitemap.xml` returns HTTP 200 (2.2 MB, 27,096 entries). `sitemap_index.xml`
  and per-directory sitemaps 403. So does `devanagari/index.html`, which is why an index scan looks
  like a dead end.
- Its `<loc>` values are **relative paths with surrounding whitespace** (`devanagari/kyts-1.1-….html`),
  not absolute URLs, so a regex expecting `https://` finds nothing and the sitemap reads as empty.
  Parse with `re.findall(r'<loc>(.*?)</loc>', x, re.S)` and `.strip()`.
- Slug shapes: `devanagari/kyts-<kāṇḍa>.<praśna>-<incipit>-krishna-yajurveda-taittiriya-samhita-patha.html`,
  `kytb-` for the Brāhmaṇa, `kyta-` for the Āraṇyaka. Every page also exists in ~20 other scripts.
- Fetching needs a Chrome `User-Agent`; a plain curl or WebFetch gets 403.

Why it matters: this is a **same-śākhā, accented, native-Devanāgarī witness in an editorial lineage
separate from stotranidhi**, which is what the cross-śākhā accent prohibition in
[[stuti-sakha-beats-gita-press]] otherwise leaves the Taittirīya files short of. Its own conventions
differ and must not be copied over: it spells the nasal before a spirant `ग्ं` (sanskritdocuments
uses `ꣳ`, this corpus uses `ᳪं᳭`), it hyphenates pada splits (`देवभा॒ग-मूर्ज॑स्वतीः`), and it writes
visarga where a ritual manual assimilates it. Used as the accent witness for
`stotras/vidhi/taittiriya/02_brahma_yajna_vidhi.txt`.
