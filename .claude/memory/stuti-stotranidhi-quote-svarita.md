---
name: stuti-stotranidhi-quote-svarita
description: "stotranidhi prints the dīrgha svarita ᳚ as a Latin right double quote ” — but the same mark is also a real closing quote in its Telugu prose, so convert it only on lines that already carry an accent mark."
metadata:
  node_type: memory
  type: reference
---

On stotranidhi's accented Telugu pages the **dīrgha svarita `᳚` (U+1CDA) is printed as a Latin
right double quotation mark `”` (U+201D)**. Found on the Anaghāṣṭamī vrata-kalpa page, 2026-09-12:
25 occurrences were svaritas.

**The trap: the same character is also a genuine closing quotation mark in the page's Telugu
prose** — 12 more on that one page, inside the kathā's reported speech. A blanket
`”` → `᳚` replacement puts svarita marks inside a story, and nothing downstream flags it, because
the result is still well-formed. It has to be caught by reading the output.

**The rule: convert `”` only on lines that already contain an accent mark (`॒` or `॑`).** The Vedic
lines all do; the prose lines never do.

**Verify the reading rather than assuming it.** `stotras/veda/taittiriya/01_purusha_suktam.txt`
prints `सर्वम्᳚`, `भव्यम्᳚`, `पादो᳚ऽस्य॒` and `तस्मा᳚द्वि॒राड॑जायत` at exactly the places the
Telugu page writes `”` — an independent same-śākhā witness already in the corpus.

**Two sibling defects on the same pages, both counted rather than applied silently.** A **Latin `o`
for the anusvāra `ం`** inside Telugu words (`భూమి॑o`, `అమృత॑o`, `పురు॑ష॒o`) — the same class as the
29 repaired in `vidhi/taittiriya/01`, and **the count comes out wrong if the regex requires a Telugu
letter after the `o`**, since half of them are followed by a space. And **`గ్` + ZWJ before a
spirant**, which spells the guttural nasal and transliterates to a bare `g` unless handled.

Related: [[stuti-stotranidhi-ascii-colon]] (the same site writes visarga as `:`), and
[[stuti-sourcing-authority]] on why a second witness, not a well-formedness check, is what catches a
substitution that produces legal output.
