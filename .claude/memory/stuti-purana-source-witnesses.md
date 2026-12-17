---
name: stuti-purana-source-witnesses
description: "When a Gita Press stotra names a Purana in its colophon, look for that Purana itself on archive.org — a commentarial edition's _djvu.txt OCR is a real independent witness, and often the only one"
metadata: 
  node_type: memory
  type: reference
  originSessionId: 2ae9fb3a-3610-469b-a5e3-3844a906f485
  modified: 2026-09-12T04:38:09.956Z
---

For the Stuti corpus: when a Gītā Press entry's colophon names a Purāṇa, **look for that Purāṇa
itself on archive.org before concluding no witness exists**. Hindi commentarial editions
(Chaukhambā, Paṇḍit Pustakālaya and the like) are scanned there with a `_djvu.txt` OCR beside the
PDF, and they are a genuinely independent editorial line — usually more independent than any
stotra collection.

Confirmed 2026-09-12 on the **Ānanda Rāmāyaṇa**: archive.org `srimad-ananda-ramayana` (Rāmateja
Pāṇḍeya's `Jyotsnā` Hindi commentary) carries the whole work, ~6.3 MB of OCR, Devanāgarī verse
plus a numbered Hindi gloss under it. Two texts of code 1850 were collated against it in one
session — the Hanumān Dvādaśanāma Stotra (Manoharakāṇḍa 13.8–11) and the Sītā
Aṣṭottaraśatanāma Stotra (Manoharakāṇḍa 14.35–59). The per-kāṇḍa items
(`saar-kanda-of-valmiki-ananda-ramayana` and its siblings) are **not** a substitute; the one
searched had no OCR hit for either text. GRETIL has no Ānanda Rāmāyaṇa at all, only Vālmīki.

**Why:** the Sītā stotra had been written as single-witness with the user's approval because
"no independent witness was found" — but only the stotra collections and wikisource had been
searched, never the Purāṇa the colophon names. The witness existed the whole time.

**How to apply:** search with `https://archive.org/advancedsearch.php?q=title:(<work>)&output=json`,
then take `server` + `dir` from `https://archive.org/metadata/<id>` to build the `_djvu.txt` URL.
Devanāgarī OCR is heavily garbled — grep for several distinctive names at once rather than a whole
pāda, and read the **Hindi gloss beside the verse**, which often numbers the names and survives OCR
better than the Sanskrit. Per [[stuti-sourcing-authority]] an OCR locates a disputed reading and
never settles one: where it differs from Gītā Press by a letter, record the variant and keep the
print. Related: [[stuti-never-merge-files]].
