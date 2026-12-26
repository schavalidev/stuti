---
name: stuti-telugu-spoken-register
description: "Telugu meanings must be spoken Telugu, not the old grānthika/missionary register; rules the user approved on samples, 26 Dec 2026 (S112)."
metadata:
  node_type: memory
  type: feedback
  originSessionId: 630c3c08-97fe-43e0-84e0-b890e27a74fa
  modified: 2026-12-26T03:47:12.489Z
---

The user read the corpus `tel:` lines and said they sound like Christian pravacanam Telugu
(చూడుడు, కాపాడుడు), not how Telugu people speak. They asked for the whole corpus to be moved to
colloquial Telugu. Measured 26 Dec 2026: 46,758 of 68,357 `tel:` lines carry the old forms.

Rules the user approved on samples (S112):
- Spoken verb forms: చూసింది / చూడండి / కాపాడాలి, never చూచెను / చూడుము / రక్షించుగాక; no యొక్క, no -బడిన passives.
- Short sentences, simplest level ("show me the simpler version" was chosen).
- Respect by relationship: మీరు to gurus, deities in a polite voice, Sītā; an elder to a younger uses నువ్వు (Sītā to Hanumān).
- When a verse's image would confuse a literal reader, say what it means. Example: the chātaka chick waiting for rain in Kanakadhārā 9; a "little bird in rain" alone makes no sense, because a little bird in rain just gets wet and can't fly.
- A short explanation the verse does not state is allowed only where the reader needs it (Rāvaṇa lifting Kailāsa).
- **Keep real Telugu words.** పులకలు is a real word, so it stays. Replace old grammar and bookish constructions, not genuine vocabulary just because it is less common.

**Why:** the readers are Telugu elders at home; book Telugu reads as foreign to them.
**How to apply:** brief every gloss-rewrite agent with these rules; change only `tel:` lines. See [[stuti-prose-register]], [[stuti-gloss-pass]].

**RULING CHANGED later the same day (26 Dec 2026, S112): book Telugu is fine; only the Bible
style is not.** The user saw ప్రణామము చేసి … నమస్కరించిరి and said "this style is fine … just not
the bible style". So the full colloquial rewrite was STOPPED and its unchecked output reverted.
What counts as Bible style: the -ుడు/-ుడి polite imperative (చూడుడు, కాపాడుడు, వినుడు) and
ఏలయన/ఏలయనగా. `stotras/bin/tel_bible_sweep.py` changes exactly those (→ -ండి, → ఎందుకంటే) and
nothing else; it ran on all files: 970 lines in 463 (two passes; the second added a hand-read list of commands the -ుము test missed, e.g. తీసుకొనిపోవుడు). -ుము, -ెను, -గాక, యొక్క stay. The five files
of the first batch (8d137ca8) stay in spoken Telugu, which the user had approved. Do not restart
the colloquial rewrite unless the user asks again.
