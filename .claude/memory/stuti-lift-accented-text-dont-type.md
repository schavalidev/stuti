---
name: stuti-lift-accented-text-dont-type
description: "Never hand-type accented Vedic text; lift it from the fetched source by machine and diff, because a dropped anudatta is invisible on review."
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 039acea9-ad80-48da-8bf5-95a05b8eb970
  modified: 2026-09-12T13:55:19.538Z
---

When a mantra's accented text is already on disk from a fetch, take it into the file
programmatically and diff it against the source, byte for byte. Do not retype it.

**Why:** on 2026-09-12, building `puja/smarta/26_sravana_mangalagauri_vrata_kalpam.txt`, I
typed thirteen accented lines by hand from a fetched page. One had dropped the anudātta from
`चक्षु॒ः`. Nothing catches that on reading — the line still looks right, still transliterates,
still matches on an accent-stripped key, which is the comparison usually reached for. Only a
byte-for-byte diff against the source found it. Accent marks are the one kind of content in
this corpus where a silent omission is both easy to make and impossible to see.

**How to apply:** keep the fetched page in the scratchpad. Index its lines by an
accent-stripped key, look each needed line up, and substitute the page's exact bytes into the
unit data — then report how many differed from whatever was there before, so the substitution
is a check and not just a convenience. Map the source's ASCII colon to `ः` in the same pass
(see [[stuti-stotranidhi-ascii-colon]]). Related: [[stuti-suktas-carry-accent]].
