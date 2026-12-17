---
name: stuti-lists-are-listed
description: Ritual lists (ācamana names, aṅga-pūjā, upacāras, tarpaṇa runs) are printed one numbered item to a line in deva/iast only — never as a run-on paragraph.
metadata:
  type: feedback
---

Where the text is a list, print one item to a line and number them (user, 2026-09-13). Only the
stotra fields — `deva:`, `iast:`, and `tel:` where it carries the text rather than a meaning.
Translations stay as running prose: "meaning need not be listed... just the stotra part".

**Why:** a reciter follows a list item by item, and a wall of daṇḍa-separated text is hard to keep
a place in. The reader is often an elder — see [[stuti-prose-register]].

**How to apply:** run `stotras/bin/listify.py` (inverse: `unlistify.py`); full rule in CLAUDE.md
under "A list is set out as a list". Four traps, each of which bit during the first pass:
never number an accented line (Vedic chant — daṇḍas divide pādas, not items, and the test must be
per *line*, since service lists sit under accented mantras); decide `deva:` and `iast:` together or
they fall out of step; an item must *end* on the ritual formula, or Hindi prose about the rite gets
numbered; and a source that prints its own numerals keeps them. Verify losslessness by stripping the
numbering back out and comparing — that guard caught three real bugs, including `॥३॥` being split.
